/**
 * Chess.com Pro - Online Multiplayer Module
 * Uses Supabase Realtime (postgres_changes) for live sync
 * Depends on window.AuthSupabase from auth.js
 */

// ============================================================================
// STATE
// ============================================================================
let onlineChannel = null;
let currentRoomCode = null;
let currentGameId = null;
let myColor = null;           // 'w' or 'b'
let opponentId = null;
let onMoveCallback = null;    // Called when opponent moves
let onGameOverCallback = null;
let onOpponentJoinCallback = null;
let onStatusChangeCallback = null;

// ============================================================================
// UTILITIES
// ============================================================================
function assertAuth() {
  if (!window.AuthSupabase) {
    throw new Error('Supabase client not initialized. Ensure auth.js loaded first.');
  }
  const user = window.AuthUser;
  if (!user) throw new Error('Not authenticated');
  return user;
}

function generateRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

// ============================================================================
// ROOM CREATION
// ============================================================================

/**
 * Create a new room, host plays as White
 * @returns {Promise<{roomCode: string, gameId: string}>}
 */
export async function createRoom() {
  const user = assertAuth();
  const supabase = window.AuthSupabase;
  const roomCode = generateRoomCode();

  const { data, error } = await supabase
    .from('games')
    .insert({
      room_code: roomCode,
      white_id: user.id,
      fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      turn: 'w',
      status: 'waiting',
    })
    .select('id, room_code')
    .single();

  if (error) throw error;

  currentRoomCode = data.room_code;
  currentGameId = data.id;
  myColor = 'w';

  await subscribeToGame(data.id);
  return { roomCode: data.room_code, gameId: data.id };
}

/**
 * Join an existing room by code, guest plays as Black
 * @param {string} roomCode - 6-character room code
 * @returns {Promise<{gameId: string, fen: string, turn: string}>}
 */
export async function joinRoom(roomCode) {
  const user = assertAuth();
  const supabase = window.AuthSupabase;
  const code = roomCode.toUpperCase().trim();

  // First, fetch the game to validate
  const { data: game, error: fetchError } = await supabase
    .from('games')
    .select('id, room_code, fen, turn, white_id, black_id, status')
    .eq('room_code', code)
    .single();

  if (fetchError || !game) {
    throw new Error('Room not found');
  }
  if (game.status !== 'waiting') {
    throw new Error('Game already started or finished');
  }
  if (game.black_id) {
    throw new Error('Room is full');
  }
  if (game.white_id === user.id) {
    throw new Error('You are already the host');
  }

  // Claim black seat
  const { error: updateError } = await supabase
    .from('games')
    .update({ black_id: user.id, status: 'active' })
    .eq('id', game.id);

  if (updateError) throw updateError;

  currentRoomCode = game.room_code;
  currentGameId = game.id;
  myColor = 'b';
  opponentId = game.white_id;

  await subscribeToGame(game.id);

  // Notify opponent joined
  if (onOpponentJoinCallback) onOpponentJoinCallback();

  return {
    gameId: game.id,
    fen: game.fen,
    turn: game.turn,
  };
}

/**
 * Get current game state without joining
 * @param {string} roomCode
 * @returns {Promise<Object|null>}
 */
export async function getGameState(roomCode) {
  const supabase = window.AuthSupabase;
  const { data, error } = await supabase
    .from('games')
    .select('*')
    .eq('room_code', roomCode.toUpperCase())
    .single();
  if (error) return null;
  return data;
}

// ============================================================================
// REALTIME SUBSCRIPTION
// ============================================================================

async function subscribeToGame(gameId) {
  const supabase = window.AuthSupabase;

  // Unsubscribe from any existing channel
  if (onlineChannel) {
    supabase.removeChannel(onlineChannel);
  }

  onlineChannel = supabase
    .channel(`game:${gameId}`)
    .on(
      'postgres_changes',
      {
        event: 'UPDATE',
        schema: 'public',
        table: 'games',
        filter: `id=eq.${gameId}`,
      },
      handleRealtimeUpdate
    )
    .subscribe((status) => {
      console.log('[Online] Realtime status:', status);
    });
}

function handleRealtimeUpdate(payload) {
  const newRecord = payload.new;
  const oldRecord = payload.old;

  console.log('[Online] Realtime update:', newRecord);

  // Opponent joined
  if (oldRecord.black_id === null && newRecord.black_id !== null) {
    opponentId = newRecord.black_id;
    if (onOpponentJoinCallback) onOpponentJoinCallback();
  }

  // Turn changed / move made
  if (newRecord.fen !== oldRecord.fen || newRecord.turn !== oldRecord.turn) {
    const isMyTurn = newRecord.turn === myColor;
    if (!isMyTurn && onMoveCallback) {
      onMoveCallback(newRecord.fen, newRecord.turn);
    }
    if (onStatusChangeCallback) {
      onStatusChangeCallback(newRecord);
    }
  }

  // Game finished
  if (newRecord.status === 'finished' && oldRecord.status !== 'finished') {
    if (onGameOverCallback) {
      onGameOverCallback(newRecord.winner, newRecord.fen);
    }
  }
}

// ============================================================================
// GAME ACTIONS (only call when it's your turn)
// ============================================================================

/**
 * Make a move - updates FEN and turn
 * @param {string} newFen - Full FEN after move
 * @param {string} nextTurn - 'w' or 'b'
 */
export async function makeMove(newFen, nextTurn) {
  if (!currentGameId) throw new Error('Not in a game');
  if (nextTurn === myColor) throw new Error('Not your turn');

  const supabase = window.AuthSupabase;
  const { error } = await supabase
    .from('games')
    .update({ fen: newFen, turn: nextTurn })
    .eq('id', currentGameId);

  if (error) throw error;
}

/**
 * Offer draw
 */
export async function offerDraw() {
  if (!currentGameId) return;
  // Could add a draw_offered column or use a separate table
  // For now, just notify via toast
  console.log('[Online] Draw offered');
}

/**
 * Resign game
 */
export async function resign() {
  if (!currentGameId) return;

  const supabase = window.AuthSupabase;
  const winner = myColor === 'w' ? 'black' : 'white';

  const { error } = await supabase
    .from('games')
    .update({
      status: 'finished',
      winner,
      finished_at: new Date().toISOString(),
    })
    .eq('id', currentGameId);

  if (error) throw error;
}

/**
 * End game in draw
 */
export async function endInDraw() {
  if (!currentGameId) return;

  const supabase = window.AuthSupabase;
  const { error } = await supabase
    .from('games')
    .update({
      status: 'finished',
      winner: 'draw',
      finished_at: new Date().toISOString(),
    })
    .eq('id', currentGameId);

  if (error) throw error;
}

// ============================================================================
// CALLBACK REGISTRATION
// ============================================================================

export function onMove(cb) { onMoveCallback = cb; }
export function onGameOver(cb) { onGameOverCallback = cb; }
export function onOpponentJoin(cb) { onOpponentJoinCallback = cb; }
export function onStatusChange(cb) { onStatusChangeCallback = cb; }

// ============================================================================
// CLEANUP
// ============================================================================

export function leaveRoom() {
  if (onlineChannel) {
    window.AuthSupabase?.removeChannel(onlineChannel);
    onlineChannel = null;
  }
  currentRoomCode = null;
  currentGameId = null;
  myColor = null;
  opponentId = null;
}

// ============================================================================
// GETTERS
// ============================================================================

export function getMyColor() { return myColor; }
export function getRoomCode() { return currentRoomCode; }
export function getGameId() { return currentGameId; }
export function isMyTurn(currentFenTurn) { return currentFenTurn === myColor; }
export function isInGame() { return !!currentGameId; }

// Export for debugging
export const OnlineDebug = {
  getState: () => ({ currentRoomCode, currentGameId, myColor, opponentId }),
};