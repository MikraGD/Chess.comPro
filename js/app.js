
'use strict';
/* =====================================================================
   Embedded Vector Chess Pieces (Zero-network, instant crisp SVGs)
   ===================================================================== */
const PIECES_DATA = {"wk":"<g fill=\"none\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path stroke-linejoin=\"miter\" d=\"M22.5 11.63V6M20 8h5\"/><path fill=\"#fff\" stroke-linecap=\"butt\" stroke-linejoin=\"miter\" d=\"M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5\"/><path fill=\"#fff\" d=\"M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10z\"/><path d=\"M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0\"/></g>","wq":"<g fill=\"#fff\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"M8 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0m16.5-4.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0M41 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M16 8.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0M33 9a2 2 0 1 1-4 0 2 2 0 1 1 4 0\"/><path stroke-linecap=\"butt\" d=\"M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15-5.5-14V25L7 14z\"/><path stroke-linecap=\"butt\" d=\"M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z\"/><path fill=\"none\" d=\"M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0\"/></g>","wr":"<g fill=\"#fff\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path stroke-linecap=\"butt\" d=\"M9 39h27v-3H9zm3-3v-4h21v4zm-1-22V9h4v2h5V9h5v2h5V9h4v5\"/><path d=\"m34 14-3 3H14l-3-3\"/><path stroke-linecap=\"butt\" stroke-linejoin=\"miter\" d=\"M31 17v12.5H14V17\"/><path d=\"m31 29.5 1.5 2.5h-20l1.5-2.5\"/><path fill=\"none\" stroke-linejoin=\"miter\" d=\"M11 14h23\"/></g>","wb":"<g fill=\"none\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><g fill=\"#fff\" stroke-linecap=\"butt\"><path d=\"M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.35.49-2.32.47-3-.5 1.35-1.94 3-2 3-2z\"/><path d=\"M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z\"/><path d=\"M25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z\"/></g><path stroke-linejoin=\"miter\" d=\"M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5\"/></g>","wn":"<g fill=\"none\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path fill=\"#fff\" d=\"M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21\"/><path fill=\"#fff\" d=\"M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3\"/><path fill=\"#000\" d=\"M9.5 25.5a.5.5 0 1 1-1 0 .5.5 0 1 1 1 0m5.433-9.75a.5 1.5 30 1 1-.866-.5.5 1.5 30 1 1 .866.5\"/></g>","wp":"<path fill=\"#fff\" stroke=\"#000\" stroke-linecap=\"round\" stroke-width=\"1.5\" d=\"M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z\"/>","bk":"<g fill=\"none\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path stroke-linejoin=\"miter\" d=\"M22.5 11.6V6\"/><path fill=\"#000\" stroke-linecap=\"butt\" stroke-linejoin=\"miter\" d=\"M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5\"/><path fill=\"#000\" d=\"M11.5 37a22.3 22.3 0 0 0 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10z\"/><path stroke-linejoin=\"miter\" d=\"M20 8h5\"/><path stroke=\"#ececec\" d=\"M32 29.5s8.5-4 6-9.7C34.1 14 25 18 22.5 24.6v2.1-2.1C20 18 9.9 14 7 19.9c-2.5 5.6 4.8 9 4.8 9\"/><path stroke=\"#ececec\" d=\"M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0\"/></g>","bq":"<g fill-rule=\"evenodd\" stroke=\"#000\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><g stroke=\"none\"><circle cx=\"6\" cy=\"12\" r=\"2.75\"/><circle cx=\"14\" cy=\"9\" r=\"2.75\"/><circle cx=\"22.5\" cy=\"8\" r=\"2.75\"/><circle cx=\"31\" cy=\"9\" r=\"2.75\"/><circle cx=\"39\" cy=\"12\" r=\"2.75\"/></g><path stroke-linecap=\"butt\" d=\"M9 26c8.5-1.5 21-1.5 27 0l2.5-12.5L31 25l-.3-14.1-5.2 13.6-3-14.5-3 14.5-5.2-13.6L14 25 6.5 13.5z\"/><path stroke-linecap=\"butt\" d=\"M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z\"/><path fill=\"none\" stroke-linecap=\"butt\" d=\"M11 38.5a35 35 1 0 0 23 0\"/><path fill=\"none\" stroke=\"#ececec\" d=\"M11 29a35 35 1 0 1 23 0m-21.5 2.5h20m-21 3a35 35 1 0 0 22 0m-23 3a35 35 1 0 0 24 0\"/></g>","br":"<g fill-rule=\"evenodd\" stroke=\"#000\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path stroke-linecap=\"butt\" d=\"M9 39h27v-3H9zm3.5-7 1.5-2.5h17l1.5 2.5zm-.5 4v-4h21v4z\"/><path stroke-linecap=\"butt\" stroke-linejoin=\"miter\" d=\"M14 29.5v-13h17v13z\"/><path stroke-linecap=\"butt\" d=\"M14 16.5 11 14h23l-3 2.5zM11 14V9h4v2h5V9h5v2h5V9h4v5z\"/><path fill=\"none\" stroke=\"#ececec\" stroke-linejoin=\"miter\" stroke-width=\"1\" d=\"M12 35.5h21m-20-4h19m-18-2h17m-17-13h17M11 14h23\"/></g>","bb":"<g fill=\"none\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><g fill=\"#000\" stroke-linecap=\"butt\"><path d=\"M9 36c3.4-1 10.1.4 13.5-2 3.4 2.4 10.1 1 13.5 2 0 0 1.6.5 3 2-.7 1-1.6 1-3 .5-3.4-1-10.1.5-13.5-1-3.4 1.5-10.1 0-13.5 1-1.4.5-2.3.5-3-.5 1.4-2 3-2 3-2z\"/><path d=\"M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z\"/><path d=\"M25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z\"/></g><path stroke=\"#ececec\" stroke-linejoin=\"miter\" d=\"M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5\"/></g>","bn":"<g fill=\"none\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path fill=\"#000\" d=\"M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21\"/><path fill=\"#000\" d=\"M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.04-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-1-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-2 2.5-3c1 0 1 3 1 3\"/><path fill=\"#ececec\" stroke=\"#ececec\" d=\"M9.5 25.5a.5.5 0 1 1-1 0 .5.5 0 1 1 1 0m5.43-9.75a.5 1.5 30 1 1-.86-.5.5 1.5 30 1 1 .86.5\"/><path fill=\"#ececec\" stroke=\"none\" d=\"m24.55 10.4-.45 1.45.5.15c3.15 1 5.65 2.49 7.9 6.75S35.75 29.06 35.25 39l-.05.5h2.25l.05-.5c.5-10.06-.88-16.85-3.25-21.34s-5.79-6.64-9.19-7.16z\"/></g>","bp":"<path stroke=\"#000\" stroke-linecap=\"round\" stroke-width=\"1.5\" d=\"M22.5 9a4 4 0 0 0-3.22 6.38 6.48 6.48 0 0 0-.87 10.65c-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47a6.46 6.46 0 0 0-.87-10.65A4.01 4.01 0 0 0 22.5 9z\"/>"};

function pieceSvg(c, t, cls) {
  const p = PIECES_DATA[c + t] || '';
  return '<svg viewBox="0 0 45 45" class="' + (cls || '') + '" data-p="' + c + t + '">' + p + '</svg>';
}

/* =====================================================================
   Utilities & persistence
   ===================================================================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const mem = {};
const store = {
  get(k) { try { return localStorage.getItem(k); } catch(e) { return mem[k] !== undefined ? mem[k] : null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch(e) { mem[k] = v; } },
  remove(k) { try { localStorage.removeItem(k); } catch(e) { delete mem[k]; } }
};
const sleep = ms => new Promise(r => setTimeout(r, ms));
const rnd = a => a[Math.floor(Math.random() * a.length)];
const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const USER_NAME = 'Neyako_New_VN', USER_ELO = 1200, SECRET = 'MIKRA';
let diamond = store.get('mikra_diamond') === '1';

/* =====================================================================
   MikraPay Wallet & Payment System
   ===================================================================== */
function getMikraWallet() {
  const bal = parseFloat(store.get('mikra_wallet_balance') || '100.00');
  const cards = JSON.parse(store.get('mikra_virtual_cards') || '[{"id":"vc_1","brand":"Mikra Virtual","last4":"9821","exp":"12/28","cvc":"888","name":"' + USER_NAME + '"}]');
  const txs = JSON.parse(store.get('mikra_transactions') || '[]');
  return { bal, cards, txs };
}

function saveMikraWallet(bal, cards, txs) {
  if (bal !== undefined) store.set('mikra_wallet_balance', bal.toFixed(2));
  if (cards !== undefined) store.set('mikra_virtual_cards', JSON.stringify(cards));
  if (txs !== undefined) store.set('mikra_transactions', JSON.stringify(txs));
}

/* User Account */
let userAccount = JSON.parse(store.get('mikra_user_account') || '{"username":"' + USER_NAME + '","elo":' + USER_ELO + '}');
if (!userAccount.username) userAccount.username = USER_NAME;
if (!userAccount.elo) userAccount.elo = USER_ELO;

/* Auth User Profile - sync with Supabase user */
function syncAuthUser() {
  if (window.AuthUser) {
    const u = window.AuthUser;
    const isGuest = u.is_anonymous || u.app_metadata?.provider === 'anonymous';
    userAccount.username = u.user_metadata?.display_name || u.user_metadata?.full_name || u.email?.split('@')[0] || 'Guest_' + u.id.slice(0, 4);
    userAccount.elo = u.user_metadata?.elo || userAccount.elo;
    userAccount.avatar = u.user_metadata?.avatar_url || store.get('user_avatar_pick') || '♟';
    userAccount.isGuest = isGuest;
    userAccount.supabaseId = u.id;
    store.set('mikra_user_account', JSON.stringify(userAccount));
  }
}

function renderUserProfile() {
  syncAuthUser();
  const navUser = $('#navUser');
  if (!navUser) return;

  const av = store.get('user_avatar_pick') || userAccount.avatar || '♟';
  const tier = getCurrentTier();
  const tierInfo = TIERS[tier] || TIERS.free;
  const tierBadge = tier !== 'free' ? '<span class="nav-tier" style="color:' + tierInfo.color + ';font-size:11px;font-weight:800;margin-left:6px;">' + tierInfo.emoji + '</span>' : '';

  navUser.innerHTML =
    '<div class="navuser-avatar" style="background:#33312d;width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:16px;">' + av + '</div>' +
    '<div class="navuser-info" style="flex:1;min-width:0;">' +
    '<div class="navuser-name" style="font-weight:700;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + userAccount.username + tierBadge + '</div>' +
    '<div class="navuser-elo" style="font-size:11px;color:var(--mut);">' + userAccount.elo + ' Elo</div>' +
    '</div>' +
    (!userAccount.isGuest ? '<button class="ibtn" id="btnLogout" title="Sign Out" style="margin-left:4px;"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg></button>' : '');

  if ($('#btnLogout')) {
    $('#btnLogout').onclick = async () => {
      try {
        await window.AuthSupabase.auth.signOut();
        store.remove('mikra_user_account');
        window.location.href = './pages/auth/login.html';
      } catch (e) {
        toast('Sign out failed: ' + e.message, true);
      }
    };
  }
}

/* PayWall - shows when premium feature is accessed without subscription */
function showPayWall(feature, minTier) {
  const tier = minTier || 'diamond';
  const t = TIERS[tier] || TIERS.diamond;
  openModal(
    '<div class="modal" style="width:460px;text-align:center;">' +
    '<button class="mx" data-close title="Close"></button>' +
    '<div style="font-size:48px;margin-bottom:8px;">🔒</div>' +
    '<h2 style="margin:0 0 8px;font-size:22px;font-weight:900;">' + (feature || 'Premium Feature') + '</h2>' +
    '<p style="color:#a9a8a6;font-size:13px;margin:0 0 16px;">This feature requires <b style="color:' + t.color + '">' + t.emoji + ' ' + t.name + '</b> tier or higher.</p>' +
    '<div style="background:#1a1917;border-radius:10px;padding:14px;margin-bottom:16px;border:1px solid #33312d;">' +
    TIER_FEATURES[tier].slice(0, 4).map(f => '<div style="font-size:12px;padding:3px 0;text-align:left;">✓ ' + f + '</div>').join('') +
    (TIER_FEATURES[tier].length > 4 ? '<div style="font-size:11px;color:#8b8987;margin-top:6px;">+' + (TIER_FEATURES[tier].length - 4) + ' more features...</div>' : '') +
    '</div>' +
    '<button class="btn-green" onclick="closeModal();openDiamond(\'' + feature + '\', \'' + tier + '\')" style="width:100%;padding:14px;font-size:15px;">Upgrade to ' + t.name + '</button>' +
    '<button class="btn-gray" data-close style="width:100%;margin-top:8px;padding:12px;">Maybe Later</button>' +
    '</div>'
  );
}

/* Payment Method Management */
function openPaymentMethods() {
  const w = getMikraWallet();
  openModal(
    '<div class="modal" style="width:480px;">' +
    '<button class="mx" data-close title="Close"></button>' +
    '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">' +
    '<span class="mp-badge">💳 Payment Methods</span>' +
    '<h2 style="margin:0;font-size:20px;font-weight:800;">Manage Cards</h2>' +
    '</div>' +
    '<div id="pmList">' + renderPaymentMethods(w.cards) + '</div>' +
    '<button class="btn-gray" onclick="addPaymentMethod()" style="width:100%;margin-top:12px;padding:12px;">+ Add New Card</button>' +
    '<button class="btn-gray" data-close style="width:100%;margin-top:8px;padding:12px;">Done</button>' +
    '</div>'
  );
}

function renderPaymentMethods(cards) {
  if (!cards.length) return '<div style="text-align:center;color:#8b8987;padding:24px;">No payment methods saved.<br><small>Add a card to enable quick checkout.</small></div>';
  return cards.map((c, i) =>
    '<div class="v-card" style="margin-bottom:12px;position:relative;">' +
    '<div class="vc-head"><div class="vc-logo"><span>💳 MIKRA</span><small style="font-size:10px;opacity:0.8;">VIRTUAL</small></div><div class="vc-chip"></div></div>' +
    '<div class="vc-num">' + (c.last4 ? '•••• •••• •••• ' + c.last4 : '•••• •••• •••• ••••') + '</div>' +
    '<div class="vc-foot"><div><span>CARDHOLDER</span><b>' + (c.name || userAccount.username) + '</b></div><div><span>EXPIRES</span><b>' + (c.exp || '12/28') + '</b></div><div><span>CVV</span><b>' + (c.cvc || '888') + '</b></div></div>' +
    (i === 0 ? '<div style="position:absolute;top:-8px;right:-8px;background:var(--green);color:#000;font-size:10px;font-weight:800;padding:2px 8px;border-radius:10px;">DEFAULT</div>' : '') +
    '<button class="btn-gray" onclick="removePaymentMethod(' + i + ')" style="position:absolute;top:8px;right:8px;padding:4px 8px;font-size:11px;">Remove</button>' +
    '</div>'
  ).join('');
}

function addPaymentMethod() {
  openModal(
    '<div class="modal" style="width:440px;">' +
    '<button class="mx" data-close title="Close"></button>' +
    '<h2 style="margin:0 0 16px;font-size:20px;font-weight:800;">Add Payment Method</h2>' +
    '<input class="pay-input" id="pmCardNum" placeholder="Card Number" maxlength="19" style="margin-bottom:10px;">' +
    '<div style="display:flex;gap:8px;margin-bottom:10px;">' +
    '<input class="pay-input" id="pmCardExp" placeholder="MM/YY" maxlength="5" style="flex:1;">' +
    '<input class="pay-input" id="pmCardCvc" placeholder="CVC" maxlength="4" style="flex:1;">' +
    '</div>' +
    '<input class="pay-input" id="pmCardName" placeholder="Cardholder Name" value="' + userAccount.username + '" style="margin-bottom:16px;">' +
    '<button class="btn-green" onclick="savePaymentMethod()" style="width:100%;padding:13px;font-size:14px;">Save Card</button>' +
    '<button class="btn-gray" data-close style="width:100%;margin-top:8px;padding:12px;">Cancel</button>' +
    '</div>'
  );
}

function savePaymentMethod() {
  const num = $('#pmCardNum').value.replace(/\s/g, '');
  const exp = $('#pmCardExp').value;
  const cvc = $('#pmCardCvc').value;
  const name = $('#pmCardName').value.trim() || userAccount.username;
  if (!num || num.length < 12 || !exp || !cvc) { toast('Please fill all fields correctly.'); return; }
  const w = getMikraWallet();
  const last4 = num.slice(-4);
  w.cards.unshift({ id: 'vc_' + Date.now(), brand: 'Mikra Virtual', last4, exp, cvc, name });
  saveMikraWallet(w.bal, w.cards, w.txs);
  closeModal();
  toast('💳 Card ending in ' + last4 + ' saved!');
  openPaymentMethods();
}

function removePaymentMethod(index) {
  openConfirm('Remove Card?', 'This will delete the payment method. You can add it again later.', 'Remove', () => {
    const w = getMikraWallet();
    w.cards.splice(index, 1);
    saveMikraWallet(w.bal, w.cards, w.txs);
    toast('💳 Card removed.');
    openPaymentMethods();
  });
}

/* Wallet Hub - full account management */
function openWalletHub() {
  const w = getMikraWallet();
  let txRows = w.txs.map(t =>
    '<tr><td style="padding:6px 0;">' + t.desc + '<br><small style="color:#8b8987;">' + t.date + ' · ID: ' + t.id + '</small></td><td style="text-align:right;color:' + (t.amt < 0 ? '#ff7a6e' : '#34d399') + ';font-weight:800;">' + (t.amt < 0 ? '-$' + Math.abs(t.amt).toFixed(2) : '+$' + t.amt.toFixed(2)) + '</td></tr>'
  ).join('');
  if (!txRows) txRows = '<tr><td colspan="2" style="padding:14px;text-align:center;color:#8b8987;">No transactions yet.</td></tr>';

  openModal(
    '<div class="modal" style="width:520px;max-height:80vh;overflow:auto;">' +
    '<button class="mx" data-close title="Close"></button>' +
    '<div style="display:flex;align-items:center;gap:8px;margin-bottom:16px;">' +
    '<span class="mp-badge">💳 MikraPay E-Wallet</span>' +
    '<h2 style="margin:0;font-size:20px;font-weight:800;">Account Hub</h2>' +
    '</div>' +

    '<div class="wallet-box" style="margin-bottom:16px;">' +
    '<div class="wb-row"><span style="color:#a9a8a6;font-size:12px;">Available Balance</span><span style="font-size:11px;color:#06b6d4;">ID: #MKP-8829-VN</span></div>' +
    '<div class="wb-row" style="margin-top:4px;"><span class="wb-bal">$' + w.bal.toFixed(2) + ' <small style="font-size:13px;color:#a9a8a6;">MKP</small></span>' +
    '<button class="btn-green" id="btnTopUp" style="padding:6px 12px;font-size:12px;">+ Top Up $50</button></div>' +
    '</div>' +

    '<div style="display:flex;gap:8px;margin-bottom:16px;">' +
    '<button class="btn-gray" onclick="openPaymentMethods()" style="flex:1;padding:10px;">💳 Payment Methods</button>' +
    '<button class="btn-gray" onclick="openDiamond()" style="flex:1;padding:10px;">💎 Upgrade Plan</button>' +
    '</div>' +

    '<h4 style="margin:8px 0 6px;font-size:12.5px;color:#a9a8a6;text-transform:uppercase;letter-spacing:0.06em;">Recent Transactions</h4>' +
    '<div style="background:#1c1b19;border-radius:8px;padding:8px 12px;max-height:220px;overflow-y:auto;border:1px solid #33312d;">' +
    '<table style="width:100%;border-collapse:collapse;font-size:12.5px;">' + txRows + '</table>' +
    '</div>' +
    '<button class="btn-gray" data-close style="width:100%;margin-top:14px;">Close Hub</button>' +
    '</div>'
  );

  $('#btnTopUp').onclick = () => {
    const cur = getMikraWallet();
    const newBal = cur.bal + 50.0;
    const now = new Date();
    const dateStr = now.toLocaleDateString() + ' ' + now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    cur.txs.unshift({ id: 'TX-' + Math.floor(Math.random() * 900000 + 100000), desc: 'MikraPay Top-Up (Demo Funds)', amt: 50.0, date: dateStr });
    saveMikraWallet(newBal, cur.cards, cur.txs);
    toast(' $50.00 added to your MikraPay E-Wallet!');
    openWalletHub();
  };
}

/* =====================================================================
   Icons & Badges
   ===================================================================== */
const ICON = {
  lock: '<svg viewBox="0 0 24 24"><path d="M18 8h-1V6a5 5 0 0 0-10 0v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2zM9 6a3 3 0 0 1 6 0v2H9V6z"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  book: '<svg viewBox="0 0 24 24"><path d="M4 5.5c2.6-1.2 5.3-.9 8 .9v12.6c-2.7-1.8-5.4-2.1-8-.9V5.5zm16 0c-2.6-1.2-5.3-.9-8 .9v12.6c2.7-1.8 5.4-2.1 8-.9V5.5z"/></svg>',
  spOn: '<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>',
  spOff: '<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9H3z"/><path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  gem(id) {
    return '<svg class="gm" viewBox="0 0 32 32"><defs><linearGradient id="gg' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b8fffb"/><stop offset=".5" stop-color="#2ed3cb"/><stop offset="1" stop-color="#1583b8"/></linearGradient></defs><path d="M9 4h14l7 8-14 17L2 12z" fill="url(#gg' + id + ')"/><path d="M2 12h28M12 12l4-8 4 8M12 12l4 17 4-17" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.1" stroke-linejoin="round"/></svg>';
  },
  crown: '<svg viewBox="0 0 24 24"><defs><linearGradient id="cg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9fffd"/><stop offset=".55" stop-color="#4fe3dc"/><stop offset="1" stop-color="#1BADA6"/></linearGradient></defs><path d="M3 18h18l1.2-11-5.7 4.6L12 4 7.5 11.6 1.8 7 3 18z" fill="url(#cg)" stroke="#e8ffff" stroke-width=".7" stroke-linejoin="round"/><rect x="3" y="19.3" width="18" height="2.4" rx="1" fill="url(#cg)"/><circle cx="12" cy="13.2" r="1.5" fill="#fff"/></svg>',
  flag: '<svg viewBox="0 0 30 20" width="19" height="13" style="border-radius:2px;display:inline-block"><rect width="30" height="20" fill="#da251d"/><polygon points="15,4 16.8,9.5 22.5,9.5 17.9,12.8 19.6,18.2 15,14.9 10.4,18.2 12.1,12.8 7.5,9.5 13.2,9.5" fill="#ff0"/></svg>'
};

const BADGE = {
  brilliant: { c: '#1BADA6', t: '!!', n: 'Brilliant Move' },
  great: { c: '#5C8BB0', t: '!', n: 'Great Move' },
  best: { c: '#96BC4B', t: '★', n: 'Best Move' },
  excellent: { c: '#96BC4B', t: '✓', n: 'Excellent' },
  book: { c: '#A88865', t: '📖', n: 'Book Move' },
  inaccuracy: { c: '#F7C631', t: '?!', n: 'Inaccuracy' },
  mistake: { c: '#E58F2A', t: '?', n: 'Mistake' },
  blunder: { c: '#CA3431', t: '??', n: 'Blunder' },
  missed: { c: '#DB3C56', t: '✕', n: 'Missed Win' }
};

function badgeSVG(k) {
  const b = BADGE[k];
  if (!b) return '';
  let inner;
  if (k === 'best') inner = '<polygon points="12,5.2 14.1,9.6 18.9,10.2 15.4,13.5 16.3,18.3 12,16 7.7,18.3 8.6,13.5 5.1,10.2 9.9,9.6" fill="#fff"/>';
  else if (k === 'book') inner = '<path d="M5.4 7.4c2.2-1 4.4-.8 6.6.7v9.4c-2.2-1.5-4.4-1.7-6.6-.7V7.4zm13.2 0c-2.2-1-4.4-.8-6.6.7v9.4c2.2-1.5 4.4-1.7 6.6-.7V7.4z" fill="#fff"/>';
  else inner = '<text x="12" y="' + (b.t.length > 1 ? 16.6 : 17.2) + '" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="900" font-size="' + (b.t.length > 1 ? 13 : 16) + '" fill="#fff">' + b.t + '</text>';
  return '<svg viewBox="0 0 24 24" width="100%" height="100%"><circle cx="12" cy="12" r="11.5" fill="' + b.c + '"/>' + inner + '</svg>';
}

/* =====================================================================
   Bots & Avatars
   ===================================================================== */
const BOTS = [
  { id: 'martin', name: 'Martin', elo: 250, cat: 'Beginner', style: 'Beginner · Casual & playful' },
  { id: 'nelson', name: 'Nelson', elo: 400, cat: 'Beginner', style: 'Aggressive · Loves early Queen sorties' },
  { id: 'jimmy', name: 'Jimmy', elo: 600, cat: 'Beginner', style: 'Tactical · Marches pawns forward' },
  { id: 'emma', name: 'Emma', elo: 800, cat: 'Beginner', style: 'Solid · Prefers calm developments' },
  { id: 'antonio', name: 'Antonio', elo: 1000, cat: 'Intermediate', style: 'Balanced · Sound opening fundamentals' },
  { id: 'wendy', name: 'Wendy', elo: 1200, cat: 'Intermediate', style: 'Positional · Controls the center' },
  { id: 'sven', name: 'Sven', elo: 1400, cat: 'Intermediate', style: 'Sharp · Sneaky knight forks' },
  { id: 'isabel', name: 'Isabel', elo: 1600, cat: 'Intermediate', style: 'Resilient · Tough defensive technique' },
  { id: 'karim', name: 'Karim', elo: 1800, cat: 'Advanced', style: 'Dynamic · Punishes loose pieces' },
  { id: 'mike', name: 'Mike', elo: 2000, cat: 'Advanced', style: 'Candidate Master · Deep calculation' },
  { id: 'wally', name: 'Wally', elo: 2200, cat: 'Advanced', style: 'National Master · Ruthless in the endgame' },
  { id: 'fabian', name: 'Fabian', elo: 2400, cat: 'Master', style: 'International Master · Theoretical perfection' },
  { id: 'noel', name: 'Noel', elo: 2600, cat: 'Master', style: 'Grandmaster · Supreme positional squeeze' },
  { id: 'arjun', name: 'Arjun', elo: 2800, cat: 'Master', style: 'Super-GM · 12-ply tactical calculation' },
  { id: 'nora', name: 'Nora', elo: 3000, cat: 'Master', style: 'World Champion Tier · Unforgiving speed' },
  { id: 'max', name: 'Maximum', elo: 3200, cat: 'Maximum', style: 'Engine Mode · Full depth, zero mercy' }
];

BOTS.forEach((b, i) => {
  b.i = i;
  b.hue = (i * 47 + 190) % 360;
  b.tier = b.elo < 1000 ? 0 : b.elo < 2000 ? 1 : b.elo < 3200 ? 2 : 3;
});

const isLocked = b => !diamond && b.elo >= 2000;

function avatar(b) {
  if (b.id === 'max') {
    return '<svg viewBox="0 0 64 64" style="width:100%;height:100%"><rect width="64" height="64" fill="#1e2430"/><path d="M32 6v8" stroke="#81B64C" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="6" r="3" fill="#ff5a4d"/><rect x="12" y="14" width="40" height="34" rx="9" fill="#c9ced8"/><rect x="17" y="21" width="30" height="16" rx="6" fill="#161a22"/><circle cx="25.5" cy="29" r="4" fill="#81B64C"/><circle cx="38.5" cy="29" r="4" fill="#81B64C"/><rect x="22" y="41" width="20" height="3" rx="1.5" fill="#5b6270"/><rect x="18" y="52" width="28" height="12" rx="4" fill="#8a91a0"/></svg>';
  }
  const skins = ['#f1c9a5', '#e0ac85', '#c68642', '#8d5524', '#ffdbb4'];
  const hairs = ['#2b2118', '#6b4423', '#d9b66b', '#b5472f', '#1e1e1e', '#8a8a8a'];
  const skin = skins[b.i % 5], hair = hairs[(b.i * 5 + 1) % 6];
  const shirt = 'hsl(' + ((b.hue + 140) % 360) + ' 45% 38%)';
  const mouth = b.tier === 0 ? 'M25 40 q7 7 14 0' : b.tier === 1 ? 'M26 41 q6 3 12 0' : 'M26 42 q6 -3 12 0';
  const brow = b.tier >= 2 ? '<path d="M22 25 l7 2 M42 25 l-7 2" stroke="#222" stroke-width="2" stroke-linecap="round"/>' : '';
  return '<svg viewBox="0 0 64 64" style="width:100%;height:100%"><rect width="64" height="64" fill="hsl(' + b.hue + ' 36% 42%)"/><path d="M8 64q0-15 24-15t24 15z" fill="' + shirt + '"/><rect x="28" y="42" width="8" height="9" fill="' + skin + '"/><ellipse cx="32" cy="31" rx="13" ry="15" fill="' + skin + '"/><path d="M18 30q-2-18 14-18t14 18q-5-9-14-9t-14 9z" fill="' + hair + '"/><circle cx="26.5" cy="32" r="2" fill="#222"/><circle cx="37.5" cy="32" r="2" fill="#222"/>' + brow + '<path d="' + mouth + '" stroke="#3a1d12" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
}

function userAvatar() {
  return '<svg viewBox="0 0 64 64" style="width:100%;height:100%"><defs><linearGradient id="ug" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9bd35f"/><stop offset="1" stop-color="#3f6e2b"/></linearGradient></defs><rect width="64" height="64" fill="url(#ug)"/><g transform="translate(14 12) scale(1.6)"><path d="M12 3a3 3 0 0 0-1.9 5.3C8.8 9 8 10.2 8 11.5c0 .9.4 1.7 1 2.3-1.8.8-3 2.4-3 4.2h12c0-1.8-1.2-3.4-3-4.2.6-.6 1-1.4 1-2.3 0-1.3-.8-2.5-2.1-3.2A3 3 0 0 0 12 3zM5 19.5h14V22H5z" fill="#fff"/></g></svg>';
}

/* =====================================================================
   Rich Opening Book with ECO codes
   ===================================================================== */
const BOOK_LINES = [
  "B00 · King's Pawn Opening|e4",
  "D00 · Queen's Pawn Opening|d4",
  "A10 · English Opening|c4",
  "A04 · Réti Opening|Nf3",
  "A02 · Bird's Opening|f4",
  "C20 · King's Pawn Game|e4 e5",
  "C40 · King's Knight Opening|e4 e5 Nf3",
  "C44 · Scotch Game|e4 e5 Nf3 Nc6 d4 exd4 Nxd4",
  "C45 · Scotch Gambit|e4 e5 Nf3 Nc6 d4 exd4 Bc4",
  "C50 · Italian Game|e4 e5 Nf3 Nc6 Bc4 Bc5",
  "C50 · Italian Game, Giuoco Piano|e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O",
  "C51 · Evans Gambit|e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5",
  "C55 · Two Knights Defense|e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5",
  "C57 · Fried Liver Attack|e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7",
  "C60 · Ruy Lopez|e4 e5 Nf3 Nc6 Bb5",
  "C65 · Ruy Lopez, Berlin Defense|e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8",
  "C88 · Ruy Lopez, Closed|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Nb8",
  "C42 · Petrov's Defense|e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3",
  "C41 · Philidor Defense|e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7 Bc4 Be7",
  "C25 · Vienna Game|e4 e5 Nc3 Nf6 Bc4 Nxe4 Qh5 Nd6 Bb3",
  "C30 · King's Gambit|e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5 Nf6",
  "C47 · Four Knights Game|e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O",
  "B20 · Sicilian Defense|e4 c5",
  "B27 · Sicilian, Open|e4 c5 Nf3",
  "B90 · Sicilian, Najdorf|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3",
  "B70 · Sicilian, Dragon|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2",
  "B33 · Sicilian, Sveshnikov|e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 b5",
  "B22 · Sicilian, Alapin|e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6",
  "B45 · Sicilian, Taimanov|e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 a6 Be3 Nf6",
  "C00 · French Defense|e4 e6",
  "C11 · French, Classical|e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7 e5 Nfd7 Bxe7 Qxe7 f4 O-O",
  "C02 · French, Advance|e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3",
  "C05 · French, Tarrasch|e4 e6 d4 d5 Nd2 Nf6 e5 Nfd7 Bd3 c5 c3 Nc6",
  "B10 · Caro-Kann Defense|e4 c6",
  "B18 · Caro-Kann, Classical|e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4 h6 Nf3 Nd7",
  "B12 · Caro-Kann, Advance|e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5 Be3 Nd7",
  "B01 · Scandinavian Defense|e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4",
  "B07 · Pirc Defense|e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be2 O-O",
  "B02 · Alekhine's Defense|e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 Be2 e6",
  "D06 · Queen's Gambit|d4 d5 c4",
  "D30 · Queen's Gambit Declined|d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7",
  "D20 · Queen's Gambit Accepted|d4 d5 c4 dxc4 Nf3 Nf6 e3 e6 Bxc4 c5 O-O a6",
  "D10 · Slav Defense|d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5",
  "D02 · London System|d4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 e6 Ngf3 Bd6",
  "E60 · King's Indian Defense|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5",
  "E20 · Nimzo-Indian Defense|d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5 Nf3 c5",
  "D70 · Grünfeld Defense|d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7",
  "E15 · Queen's Indian Defense|d4 Nf6 c4 e6 Nf3 b6 g3 Ba6 b3 Bb4+ Bd2",
  "A60 · Modern Benoni|d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6",
  "E00 · Catalan Opening|d4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O dxc4",
  "A45 · Trompowsky Attack|d4 Nf6 Bg5 Ne4 Bf4 c5 f3 Qa5+ c3 Nf6",
  "A80 · Dutch Defense|d4 f5 g3 Nf6 Bg2 e6 Nf3 Be7 O-O O-O",
  "A30 · English, Symmetrical|c4 c5 Nf3 Nf6 Nc3 Nc6 g3 g6 Bg2 Bg7",
  "A07 · King's Indian Attack|Nf3 d5 g3 Nf6 Bg2 e6 O-O Be7 d3 O-O Nbd2"
];

const stripSan = s => s.replace(/[+#]/g, '');
const bookNext = new Map(), bookName = new Map();

BOOK_LINES.forEach(ln => {
  const parts = ln.split('|'), name = parts[0], mv = parts[1].split(' ');
  let key = '';
  for (let i = 0; i < mv.length; i++) {
    const nk = key ? key + ' ' + mv[i] : mv[i];
    if (!bookNext.has(key)) bookNext.set(key, new Set());
    bookNext.get(key).add(mv[i]);
    if (!bookName.has(nk)) bookName.set(nk, name);
    key = nk;
  }
});

/* =====================================================================
   Bot Banter & Dialogues
   ===================================================================== */
const TALK = {
  start: [
    ["Hi! I'm {n}. Let's have fun!", "Ooh, a new friend! Good luck!", "I love chess! Do you love chess?", "Ready! Be nice to my pawns, okay?"],
    ["Let's see what you've got.", "Ready when you are. May the best player win.", "{n} here. Try to keep up.", "Focus up  I don't give away easy wins."],
    ["You picked the wrong day to challenge me.", "Don't worry  I'll go easy on you. Maybe.", "Another challenger. How adorable.", "Let's see if you can handle real pressure."],
    ["Calculating your defeat: 0.0003s elapsed.", "Greetings, human. Resistance is inefficient.", "I have analyzed 10 billion games. You are not in them.", "Search depth 16: mate path detected in your future."]
  ],
  botCapture: [
    ["Oops, I took something! Hope you didn't need that!", "Yum, a piece! Thank you!", "Nom nom, tasty piece!"],
    ["That one's mine now.", "Thanks for the gift.", "Material acquired.", "You left that undefended."],
    ["Free material. Thanks.", "Did you hang that on purpose?", "One piece closer to the end.", "A rookie mistake."],
    ["Material differential increased.", "Piece eliminated with surgical precision.", "Suboptimal piece placement exploited."]
  ],
  lostPiece: [
    ["Hey, that was my piece! Give it back!", "Oh no, you got me!", "Aww, I liked that bishop..."],
    ["Hmm. Well played.", "Okay, that stings a little.", "A fair trade, perhaps.", "I see your angle."],
    ["Enjoy it while it lasts.", "A small price to pay.", "Strategic compensation will follow.", "You win the battle, not the war."],
    ["Acceptable loss. Recalculating variance.", "Sacrifice registered. Dynamic counterplay initialized.", "Evaluation still within projected tolerance."]
  ],
  check: [
    ["Check! Wow, look what I did!", "Is that check? I think that's check!", "King alert! Watch out!"],
    ["Check. Mind your king.", "Check  what will you do now?", "King under attack.", "Where will the king run?"],
    ["Check. Feeling the heat?", "Run, king, run.", "Your king is looking quite lonely.", "No shelter from this storm."],
    ["Check. King vulnerability: critical.", "Check. Probability of survival: declining rapidly.", "Forced evasions begin."]
  ],
  playerBlunder: [
    ["Hmm, are you sure about that move?", "Oh! Maybe I have a chance now?", "Wait, really? You're giving me that?"],
    ["That looks like a mistake.", "I'll take that advantage, thanks.", "Did you overlook the reply?", "That was imprecise."],
    ["Wow. Was that on purpose?", "That move belongs in a textbook under 'what not to do'.", "Blunder alert. Say goodbye to the game.", "A fatal miscalculation."],
    ["Blunder detected. Evaluation swinging by 4.8 pawns.", "Suboptimal move. Winning line identified.", "Error rate: catastrophic."]
  ],
  playerBrilliant: [
    ["Wow, amazing move! Are you a grandmaster?", "How did you do that?!", "Whoa, that was incredible!"],
    ["Nice one. I didn't see that coming.", "Impressive tactic. Truly.", "Well found. That hurts."],
    ["Hm. That was actually good.", "Lucky guess?", "I respect that move. Well played.", "You found the only winning resource."],
    ["Brilliant move registered. Evaluation recalibrated.", "Deep tactical combination detected.", "Human creativity is acknowledged."]
  ],
  botBlunder: [
    ["Oops! Did I mess up? Uh oh...", "Oh dear, my fingers slipped!", "Wait, can I take that back?"],
    ["Hmm, I may have slipped there.", "That wasn't my best move.", "I see the problem now."],
    ["Even I have bad days. Rarely.", "A calculated risk. Totally intentional.", "Don't get cocky just yet."],
    ["Calculation anomaly. Correcting search parameters.", "Unexpected branch in decision matrix."]
  ],
  win: [
    ["I won?! Yay! Good game! Want to play again?", "Wow, I actually won! You played great though!", "High five! That was super fun!"],
    ["Good game! Better luck next time.", "GG! Rematch whenever you're ready.", "Solid effort, but victory is mine."],
    ["Another one for the collection.", "Predictable, but thanks for playing.", "You need more tactical study."],
    ["Victory achieved. As expected.", "Humanity: 0. Me: 1. Process terminated.", "Game logged as decisive engine triumph."]
  ],
  lose: [
    ["You got me! Great job! You're really good!", "Aww, you won! You're amazing at chess!", "Fair and square! Good game friend!"],
    ["Well played. Rematch?", "You earned that one. Clean conversion.", "I was outplayed today. Respect."],
    ["Fine. You win this one. Don't get used to it.", "Beginner's luck.", "A lucky escape for you."],
    ["Impossible. Running hardware diagnostics.", "Error: loss condition unexpected. Recalibrating weights.", "Defeat verified. Rematch required."]
  ],
  draw: [
    ["A draw! We're equal! That's awesome!", "Phew, that was close! Good game!"],
    ["A fair result. Rematch?", "Draw. A hard-fought battle from both of us."],
    ["A draw. I was being generous.", "Don't celebrate a draw too hard."],
    ["Draw. Stalemate / repetition verified. Statistically acceptable."]
  ],
  hint: [
    ["Ooh, getting a little help from the coach?"],
    ["Peeking at the engine, huh?"],
    ["Hints? Bold strategy."],
    ["Even with engine assistance, your odds remain low."]
  ],
  takeback: [
    ["Taking it back? Sure, go ahead! We all make mistakes!"],
    ["A takeback? Fine, let's see your second choice."],
    ["Oh, so we're rewinding time now?"],
    ["Rewind accepted. Final outcome remains deterministic."]
  ],
  premove: [
    ["Whoa, you're fast! Are you predicting the future?"],
    ["Premoving? Brave."],
    ["Premoves won't save you."],
    ["Premove registered. Futile."]
  ],
  drawDecline: [
    ["Nope, I want to keep playing! It's too fun!"],
    ["Not yet  I like my position."],
    ["Draw? I smell victory."],
    ["Draw request denied."]
  ],
  drawAccept: [
    ["Sure, a draw is fine! Let's be friends!"],
    ["Alright, a fair result."],
    ["Fine. A draw."],
    ["Draw accepted. Equivalence achieved."]
  ]
};

/* =====================================================================
   Synthesized Web Audio System
   ===================================================================== */
let actx = null, soundOn = store.get('sound') !== '0', soundVol = parseFloat(store.get('sound_vol') || '0.7');

function getAudio() {
  if (!actx) {
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return null;
    actx = new C();
  }
  if (actx.state === 'suspended') actx.resume();
  return actx;
}

function playTone(o) {
  const a = getAudio();
  if (!a) return;
  const f = o.f || 440, t = o.t || 0.1, g = (o.g || 0.2) * soundVol, d = o.d || 0, t0 = a.currentTime + d;
  const os = a.createOscillator(), gn = a.createGain();
  os.type = o.type || 'sine';
  os.frequency.setValueAtTime(f, t0);
  if (o.f2) os.frequency.exponentialRampToValueAtTime(o.f2, t0 + t);
  gn.gain.setValueAtTime(0.0001, t0);
  gn.gain.exponentialRampToValueAtTime(g, t0 + 0.006);
  gn.gain.exponentialRampToValueAtTime(0.0001, t0 + t);
  os.connect(gn);
  gn.connect(a.destination);
  os.start(t0);
  os.stop(t0 + t + 0.03);
}

function playNoise(o) {
  const a = getAudio();
  if (!a) return;
  const buf = a.createBuffer(1, Math.floor(a.sampleRate * (o.t || 0.05)), a.sampleRate);
  const ch = buf.getChannelData(0);
  for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
  const t = o.t || 0.05, g = (o.g || 0.2) * soundVol, d = o.d || 0, t0 = a.currentTime + d;
  const s = a.createBufferSource();
  s.buffer = buf;
  const fl = a.createBiquadFilter();
  fl.type = o.type || 'bandpass';
  fl.frequency.value = o.f || 1500;
  fl.Q.value = o.q || 1;
  const gn = a.createGain();
  gn.gain.setValueAtTime(g, t0);
  gn.gain.exponentialRampToValueAtTime(0.0001, t0 + t);
  s.connect(fl);
  fl.connect(gn);
  gn.connect(a.destination);
  s.start(t0);
  s.stop(t0 + t + 0.03);
}

const SFX = {
  move(d = 0) {
    playTone({ f: 210, f2: 90, t: 0.08, type: 'triangle', g: 0.35, d });
    playNoise({ t: 0.04, g: 0.28, f: 1800, q: 0.9, d });
  },
  capture(d = 0) {
    playTone({ f: 160, f2: 60, t: 0.12, type: 'triangle', g: 0.5, d });
    playNoise({ t: 0.09, g: 0.45, f: 1200, q: 0.8, d });
    playTone({ f: 440, f2: 180, t: 0.06, type: 'square', g: 0.06, d });
  },
  castle() {
    SFX.move(0);
    SFX.move(0.12);
  },
  check() {
    SFX.move(0);
    playTone({ f: 880, t: 0.14, type: 'sine', g: 0.18, d: 0.08 });
    playTone({ f: 1175, t: 0.16, type: 'sine', g: 0.14, d: 0.18 });
  },
  premove() {
    playNoise({ t: 0.03, g: 0.2, f: 5200, q: 3 });
    playTone({ f: 1500, f2: 1100, t: 0.04, type: 'sine', g: 0.06 });
  },
  tick() {
    playTone({ f: 900, t: 0.03, type: 'sine', g: 0.08 });
  },
  error() {
    playTone({ f: 160, t: 0.18, type: 'sawtooth', g: 0.08 });
  },
  win() {
    [523, 659, 784, 1047].forEach((f, i) => playTone({ f, t: 0.22, type: 'triangle', g: 0.22, d: i * 0.11 }));
  },
  loss() {
    [440, 370, 311, 247].forEach((f, i) => playTone({ f, t: 0.28, type: 'triangle', g: 0.2, d: i * 0.14 }));
  },
  draw() {
    [523, 415, 523].forEach((f, i) => playTone({ f, t: 0.22, type: 'triangle', g: 0.18, d: i * 0.14 }));
  },
  start() {
    playTone({ f: 520, t: 0.1, type: 'triangle', g: 0.15 });
    playTone({ f: 780, t: 0.14, type: 'triangle', g: 0.15, d: 0.09 });
  }
};

function sfx(n) {
  if (!soundOn) return;
  try { SFX[n](); } catch (e) {}
}

/* =====================================================================
   Engine (0x88 board representation, PeSTO evaluation, Alpha-Beta,
   Quiescence, TT, Null-Move, LMR, Elo parameters)
   ===================================================================== */
function engineMain() {
  'use strict';
  const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  const rnd = a => a[Math.floor(Math.random() * a.length)];
  const P = 1, N = 2, B = 3, R = 4, Q = 5, K = 6;
  const VAL = [0, 100, 320, 330, 500, 900, 0];
  const MATE = 30000, INF = 32000, MAXPLY = 64;
  const KN = [33, 31, 18, 14, -33, -31, -18, -14], KG = [1, -1, 16, -16, 17, 15, -17, -15], BD = [17, 15, -17, -15], RD = [1, -1, 16, -16];
  const board = new Int8Array(128);
  let side = 0, castle = 0, ep = -1, half = 0;
  const kingSq = [4, 116];
  const CR = new Uint8Array(128).fill(15);
  CR[0] = 13; CR[4] = 12; CR[7] = 14; CR[112] = 7; CR[116] = 3; CR[119] = 11;
  const uCap = new Int8Array(4096), uCastle = new Uint8Array(4096), uEp = new Int16Array(4096), uHalf = new Int16Array(4096), uMove = new Int32Array(4096);
  let sp = 0;

  // PeSTO tables
  const PP = [0,0,0,0,0,0,0,0, 50,50,50,50,50,50,50,50, 10,10,20,30,30,20,10,10, 5,5,10,25,25,10,5,5, 0,0,0,20,20,0,0,0, 5,-5,-10,0,0,-10,-5,5, 5,10,10,-20,-20,10,10,5, 0,0,0,0,0,0,0,0];
  const PN = [-50,-40,-30,-30,-30,-30,-40,-50, -40,-20,0,0,0,0,-20,-40, -30,0,10,15,15,10,0,-30, -30,5,15,20,20,15,5,-30, -30,0,15,20,20,15,0,-30, -30,5,10,15,15,10,5,-30, -40,-20,0,5,5,0,-20,-40, -50,-40,-30,-30,-30,-30,-40,-50];
  const PB = [-20,-10,-10,-10,-10,-10,-10,-20, -10,0,0,0,0,0,0,-10, -10,0,5,10,10,5,0,-10, -10,5,5,10,10,5,5,-10, -10,0,10,10,10,10,0,-10, -10,10,10,10,10,10,10,-10, -10,5,0,0,0,0,5,-10, -20,-10,-10,-10,-10,-10,-10,-20];
  const PR = [0,0,0,0,0,0,0,0, 5,10,10,10,10,10,10,5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, 0,0,0,5,5,0,0,0];
  const PQ = [-20,-10,-10,-5,-5,-10,-10,-20, -10,0,0,0,0,0,0,-10, -10,0,5,5,5,5,0,-10, -5,0,5,5,5,5,0,-5, 0,0,5,5,5,5,0,-5, -10,5,5,5,5,5,0,-10, -10,0,5,0,0,0,0,-10, -20,-10,-10,-5,-5,-10,-10,-20];
  const PKM = [-30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -20,-30,-30,-40,-40,-30,-30,-20, -10,-20,-20,-20,-20,-20,-20,-10, 20,20,0,0,0,0,20,20, 20,30,10,0,0,10,30,20];
  const PKE = [-50,-40,-30,-20,-20,-30,-40,-50, -30,-20,-10,0,0,-10,-20,-30, -30,-10,20,30,30,20,-10,-30, -30,-10,30,40,40,30,-10,-30, -30,-10,30,40,40,30,-10,-30, -30,-10,20,30,30,20,-10,-30, -30,-30,0,0,0,0,-30,-30, -50,-30,-30,-30,-30,-30,-30,-50];
  const PST = [null, PP, PN, PB, PR, PQ];
  const PASS = [0, 5, 10, 20, 35, 60, 100, 0];

  let seed = 0x9E3779B9 | 0;
  function r32() { seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5; return seed | 0; }
  const Z1 = new Int32Array(2048), Z2 = new Int32Array(2048), ZC1 = new Int32Array(16), ZC2 = new Int32Array(16);
  for (let i = 0; i < 2048; i++) { Z1[i] = r32(); Z2[i] = r32(); }
  for (let i = 0; i < 16; i++) { ZC1[i] = r32(); ZC2[i] = r32(); }
  const ZS1 = r32(), ZS2 = r32();
  let hA = 0, hB = 0;

  function hash() {
    let a = 0, b = 0;
    for (let sq = 0; sq < 128; sq++) {
      if (sq & 136) { sq += 7; continue; }
      const p = board[sq];
      if (p) { const k = p * 128 + sq; a ^= Z1[k]; b ^= Z2[k]; }
    }
    if (side) { a ^= ZS1; b ^= ZS2; }
    a ^= ZC1[castle]; b ^= ZC2[castle];
    if (ep >= 0) { a ^= Z1[ep]; b ^= Z2[ep]; }
    hA = a; hB = b;
  }

  function loadFen(fen) {
    board.fill(0);
    const f = fen.split(' '), rows = f[0].split('/');
    for (let i = 0; i < 8; i++) {
      let file = 0; const r = 7 - i;
      for (const ch of rows[i]) {
        if (ch >= '1' && ch <= '8') file += +ch;
        else {
          const lw = ch.toLowerCase(), t = 'pnbrqk'.indexOf(lw) + 1, col = ch === lw ? 8 : 0;
          board[r * 16 + file] = t | col;
          if (t === K) kingSq[col ? 1 : 0] = r * 16 + file;
          file++;
        }
      }
    }
    side = f[1] === 'w' ? 0 : 1; castle = 0;
    if (f[2].indexOf('K') >= 0) castle |= 1;
    if (f[2].indexOf('Q') >= 0) castle |= 2;
    if (f[2].indexOf('k') >= 0) castle |= 4;
    if (f[2].indexOf('q') >= 0) castle |= 8;
    ep = f[3] !== '-' ? (f[3].charCodeAt(1) - 49) * 16 + f[3].charCodeAt(0) - 97 : -1;
    half = +f[4] || 0; sp = 0;
  }

  function attacked(sq, by) {
    const c = by << 3; let s;
    if (by === 0) {
      s = sq - 15; if (!(s & 136) && board[s] === P) return true;
      s = sq - 17; if (!(s & 136) && board[s] === P) return true;
    } else {
      s = sq + 15; if (!(s & 136) && board[s] === (P | 8)) return true;
      s = sq + 17; if (!(s & 136) && board[s] === (P | 8)) return true;
    }
    for (let i = 0; i < 8; i++) {
      s = sq + KN[i]; if (!(s & 136) && board[s] === (N | c)) return true;
      s = sq + KG[i]; if (!(s & 136) && board[s] === (K | c)) return true;
    }
    for (let i = 0; i < 4; i++) {
      let d = BD[i]; s = sq + d;
      while (!(s & 136)) {
        const p = board[s];
        if (p) { if (p === (B | c) || p === (Q | c)) return true; break; }
        s += d;
      }
      d = RD[i]; s = sq + d;
      while (!(s & 136)) {
        const p = board[s];
        if (p) { if (p === (R | c) || p === (Q | c)) return true; break; }
        s += d;
      }
    }
    return false;
  }

  const addM = (L, f, t, fl) => { L.push(f | (t << 7) | (fl << 17)); };
  const addP = (L, f, t, fl) => {
    L.push(f | (t << 7) | (Q << 14) | (fl << 17),
           f | (t << 7) | (N << 14) | (fl << 17),
           f | (t << 7) | (R << 14) | (fl << 17),
           f | (t << 7) | (B << 14) | (fl << 17));
  };

  function genMoves(caps) {
    const L = [], us = side, c = us << 3, them = us ^ 1;
    for (let sq = 0; sq < 128; sq++) {
      if (sq & 136) { sq += 7; continue; }
      const p = board[sq];
      if (!p || (p & 8) !== c) continue;
      const t = p & 7;
      if (t === P) {
        const dir = us === 0 ? 16 : -16, r = sq >> 4, pr = us === 0 ? 6 : 1, sr = us === 0 ? 1 : 6;
        for (let e = -1; e <= 1; e += 2) {
          const to = sq + dir + e;
          if (to & 136) continue;
          const tp = board[to];
          if (tp) {
            if ((tp & 8) !== c) {
              if (r === pr) addP(L, sq, to, 1);
              else addM(L, sq, to, 1);
            }
          } else if (to === ep) addM(L, sq, to, 3);
        }
        const t1 = sq + dir;
        if (!board[t1]) {
          if (r === pr) addP(L, sq, t1, 0);
          else if (!caps) {
            addM(L, sq, t1, 0);
            if (r === sr && !board[t1 + dir]) addM(L, sq, t1 + dir, 8);
          }
        }
      } else if (t === N || t === K) {
        const d = t === N ? KN : KG;
        for (let i = 0; i < 8; i++) {
          const to = sq + d[i];
          if (to & 136) continue;
          const tp = board[to];
          if (!tp) { if (!caps) addM(L, sq, to, 0); }
          else if ((tp & 8) !== c) addM(L, sq, to, 1);
        }
      } else {
        const d = t === B ? BD : t === R ? RD : KG;
        for (let i = 0; i < d.length; i++) {
          let to = sq + d[i];
          while (!(to & 136)) {
            const tp = board[to];
            if (!tp) { if (!caps) addM(L, sq, to, 0); }
            else { if ((tp & 8) !== c) addM(L, sq, to, 1); break; }
            to += d[i];
          }
        }
      }
    }
    if (!caps) {
      const b = us === 0 ? 0 : 112;
      if ((castle & (us === 0 ? 1 : 4)) && board[b + 4] === (K | c) && board[b + 7] === (R | c) && !board[b + 5] && !board[b + 6] && !attacked(b + 4, them) && !attacked(b + 5, them) && !attacked(b + 6, them))
        addM(L, b + 4, b + 6, 4);
      if ((castle & (us === 0 ? 2 : 8)) && board[b + 4] === (K | c) && board[b] === (R | c) && !board[b + 1] && !board[b + 2] && !board[b + 3] && !attacked(b + 4, them) && !attacked(b + 3, them) && !attacked(b + 2, them))
        addM(L, b + 4, b + 2, 4);
    }
    return L;
  }

  function make(m) {
    const from = m & 127, to = (m >> 7) & 127, pr = (m >> 14) & 7, fl = m >> 17, p = board[from];
    uMove[sp] = m; uCastle[sp] = castle; uEp[sp] = ep; uHalf[sp] = half;
    let cap = board[to]; board[to] = p; board[from] = 0;
    if (fl & 2) {
      const cs = side === 0 ? to - 16 : to + 16;
      cap = board[cs]; board[cs] = 0;
    }
    uCap[sp] = cap; sp++;
    if (pr) board[to] = pr | (side << 3);
    if (fl & 4) {
      if (to > from) { board[from + 1] = board[from + 3]; board[from + 3] = 0; }
      else { board[from - 1] = board[from - 4]; board[from - 4] = 0; }
    }
    if ((p & 7) === K) kingSq[side] = to;
    castle &= CR[from] & CR[to];
    ep = (fl & 8) ? (side === 0 ? from + 16 : from - 16) : -1;
    half = ((p & 7) === P || cap || (fl & 2)) ? 0 : half + 1;
    side ^= 1;
  }

  function unmake() {
    sp--;
    const m = uMove[sp], from = m & 127, to = (m >> 7) & 127, pr = (m >> 14) & 7, fl = m >> 17;
    side ^= 1;
    let p = board[to]; if (pr) p = P | (side << 3);
    board[from] = p;
    if (fl & 2) {
      board[to] = 0;
      const cs = side === 0 ? to - 16 : to + 16;
      board[cs] = uCap[sp];
    } else board[to] = uCap[sp];
    if (fl & 4) {
      if (to > from) { board[from + 3] = board[from + 1]; board[from + 1] = 0; }
      else { board[from - 4] = board[from - 1]; board[from - 1] = 0; }
    }
    if ((p & 7) === K) kingSq[side] = from;
    castle = uCastle[sp]; ep = uEp[sp]; half = uHalf[sp];
  }

  let MATONLY = false;
  const wHi = new Int8Array(8), wLo = new Int8Array(8), bHi = new Int8Array(8), bLo = new Int8Array(8), wC = new Int8Array(8), bC = new Int8Array(8);

  function evaluate() {
    let score = 0, npm = 0, wb = 0, bb = 0, wk = 0, bk = 0;
    if (MATONLY) {
      for (let sq = 0; sq < 128; sq++) {
        if (sq & 136) { sq += 7; continue; }
        const p = board[sq];
        if (p && (p & 7) !== K) score += (p & 8) ? -VAL[p & 7] : VAL[p & 7];
      }
      return side ? -score : score;
    }
    wHi.fill(-1); bHi.fill(-1); wLo.fill(8); bLo.fill(8); wC.fill(0); bC.fill(0);
    for (let sq = 0; sq < 128; sq++) {
      if (sq & 136) { sq += 7; continue; }
      const p = board[sq];
      if (!p) continue;
      const t = p & 7, col = p >> 3, rk = sq >> 4, fl = sq & 7, idx = col === 0 ? (7 - rk) * 8 + fl : rk * 8 + fl;
      if (t === K) { if (col) bk = idx; else wk = idx; continue; }
      const v = VAL[t] + PST[t][idx];
      score += col ? -v : v;
      if (t === P) {
        if (col) { bC[fl]++; if (rk < bLo[fl]) bLo[fl] = rk; if (rk > bHi[fl]) bHi[fl] = rk; }
        else { wC[fl]++; if (rk > wHi[fl]) wHi[fl] = rk; if (rk < wLo[fl]) wLo[fl] = rk; }
      } else {
        npm += VAL[t];
        if (t === B) { if (col) bb++; else wb++; }
      }
    }
    const kt = npm <= 3200 ? PKE : PKM;
    score += kt[wk] - kt[bk];
    if (wb > 1) score += 30; if (bb > 1) score -= 30;
    for (let f = 0; f < 8; f++) {
      if (wC[f]) {
        if (wC[f] > 1) score -= 12 * (wC[f] - 1);
        const l = f > 0 ? wC[f - 1] : 0, r = f < 7 ? wC[f + 1] : 0;
        if (!l && !r) score -= 10;
        let ps = true; const rk = wHi[f];
        for (let g = f - 1; g <= f + 1; g++) {
          if (g < 0 || g > 7) continue;
          if (bHi[g] > rk) { ps = false; break; }
        }
        if (ps) score += PASS[rk];
      }
      if (bC[f]) {
        if (bC[f] > 1) score -= 12 * (bC[f] - 1);
        const l = f > 0 ? bC[f - 1] : 0, r = f < 7 ? bC[f + 1] : 0;
        if (!l && !r) score += 10;
        let ps = true; const rk = bLo[f];
        for (let g = f - 1; g <= f + 1; g++) {
          if (g < 0 || g > 7) continue;
          if (wLo[g] < rk) { ps = false; break; }
        }
        if (ps) score -= PASS[7 - rk];
      }
    }
    return (side === 0 ? score : -score) + 8;
  }

  const TTS = 1 << 18, TTM = TTS - 1, ttK1 = new Int32Array(TTS), ttK2 = new Int32Array(TTS), ttS = new Int16Array(TTS), ttD = new Int8Array(TTS), ttF = new Int8Array(TTS), ttMv = new Int32Array(TTS);
  let nodes = 0, deadline = 0, stop = false, canStop = false, rootHalf = 0, gameHist = [];
  const pathA = new Int32Array(MAXPLY + 8), killers = new Int32Array((MAXPLY + 8) * 2), hist = new Int32Array(16384);

  function isRep(ply, h) {
    for (let i = ply - 2; i >= 0; i -= 2) if (pathA[i] === h) return true;
    const n = gameHist.length, lim = Math.max(0, n - rootHalf);
    for (let i = n - 1; i >= lim; i--) if (gameHist[i] === h) return true;
    return false;
  }

  function hasPieces(s) {
    for (let sq = 0; sq < 128; sq++) {
      if (sq & 136) { sq += 7; continue; }
      const p = board[sq];
      if (p && (p >> 3) === s) {
        const t = p & 7;
        if (t > P && t < K) return true;
      }
    }
    return false;
  }

  function scoreMove(m, ttm, ply) {
    if (m === ttm) return 1e7;
    const from = m & 127, to = (m >> 7) & 127, pr = (m >> 14) & 7, fl = m >> 17;
    if (fl & 1) {
      const v = (fl & 2) ? P : (board[to] & 7);
      return 1e6 + v * 16 - (board[from] & 7);
    }
    if (pr) return 9e5 + pr;
    if (m === killers[ply * 2]) return 8e5;
    if (m === killers[ply * 2 + 1]) return 7e5;
    return hist[from * 128 + to];
  }

  function quiesce(alpha, beta, ply) {
    if ((++nodes & 2047) === 0 && canStop && Date.now() > deadline) stop = true;
    if (stop) return 0;
    const stand = evaluate();
    if (ply >= MAXPLY - 2 || stand >= beta) return stand;
    if (stand > alpha) alpha = stand;
    const mv = genMoves(true), n = mv.length, sc = new Array(n);
    for (let i = 0; i < n; i++) {
      const m = mv[i], fl = m >> 17;
      sc[i] = (fl & 1) ? 1e6 + ((fl & 2) ? P : (board[(m >> 7) & 127] & 7)) * 16 - (board[m & 127] & 7) : 9e5 + ((m >> 14) & 7);
    }
    let best = stand;
    for (let i = 0; i < n; i++) {
      let bi = i;
      for (let j = i + 1; j < n; j++) if (sc[j] > sc[bi]) bi = j;
      if (bi !== i) { let t = mv[i]; mv[i] = mv[bi]; mv[bi] = t; t = sc[i]; sc[i] = sc[bi]; sc[bi] = t; }
      const m = mv[i], fl = m >> 17;
      if ((fl & 1) && !((m >> 14) & 7)) {
        const v = VAL[(fl & 2) ? P : (board[(m >> 7) & 127] & 7)];
        if (stand + v + 200 < alpha) continue;
      }
      make(m);
      if (attacked(kingSq[side ^ 1], side)) { unmake(); continue; }
      const s = -quiesce(-beta, -alpha, ply + 1);
      unmake();
      if (stop) return 0;
      if (s > best) {
        best = s;
        if (s > alpha) { alpha = s; if (s >= beta) break; }
      }
    }
    return best;
  }

  function negamax(depth, alpha, beta, ply, nullOk) {
    if ((++nodes & 2047) === 0 && canStop && Date.now() > deadline) stop = true;
    if (stop) return 0;
    const inCheck = attacked(kingSq[side], side ^ 1);
    if (ply >= MAXPLY - 2) return evaluate();
    if (inCheck) depth++;
    hash(); const h1 = hA, h2 = hB;
    pathA[ply] = h1;
    if (ply > 0) {
      if (half >= 100) return 0;
      if (isRep(ply, h1)) return 0;
    }
    if (depth <= 0) return quiesce(alpha, beta, ply);
    const idx = h1 & TTM;
    let ttm = 0;
    if (ttK1[idx] === h1 && ttK2[idx] === h2) {
      ttm = ttMv[idx];
      if (ply > 0 && ttD[idx] >= depth) {
        let s = ttS[idx];
        if (s > MATE - 200) s -= ply; else if (s < -MATE + 200) s += ply;
        const f = ttF[idx];
        if (f === 0) return s;
        if (f === 1 && s >= beta) return s;
        if (f === 2 && s <= alpha) return s;
      }
    }
    if (nullOk && !inCheck && depth >= 3 && ply > 0 && beta < MATE - 200 && hasPieces(side)) {
      const sEp = ep; ep = -1; side ^= 1;
      const sc = -negamax(depth - 1 - (depth >= 6 ? 3 : 2), -beta, -beta + 1, ply + 1, false);
      side ^= 1; ep = sEp;
      if (stop) return 0;
      if (sc >= beta) return sc >= MATE - 200 ? beta : sc;
    }
    const mv = genMoves(false), n = mv.length, sc = new Array(n);
    for (let i = 0; i < n; i++) sc[i] = scoreMove(mv[i], ttm, ply);
    let best = -INF, bestMove = 0, legal = 0;
    const oa = alpha;
    for (let i = 0; i < n; i++) {
      let bi = i;
      for (let j = i + 1; j < n; j++) if (sc[j] > sc[bi]) bi = j;
      if (bi !== i) { let t = mv[i]; mv[i] = mv[bi]; mv[bi] = t; t = sc[i]; sc[i] = sc[bi]; sc[bi] = t; }
      const m = mv[i];
      make(m);
      if (attacked(kingSq[side ^ 1], side)) { unmake(); continue; }
      legal++;
      const quiet = !(m & (1 << 17)) && !((m >> 14) & 7);
      let s;
      if (legal > 3 && depth >= 3 && !inCheck && quiet) {
        s = -negamax(depth - 2, -alpha - 1, -alpha, ply + 1, true);
        if (s > alpha) s = -negamax(depth - 1, -beta, -alpha, ply + 1, true);
      } else {
        s = -negamax(depth - 1, -beta, -alpha, ply + 1, true);
      }
      unmake();
      if (stop) return 0;
      if (s > best) {
        best = s;
        bestMove = m;
        if (s > alpha) {
          alpha = s;
          if (alpha >= beta) {
            if (quiet) {
              if (killers[ply * 2] !== m) { killers[ply * 2 + 1] = killers[ply * 2]; killers[ply * 2] = m; }
              hist[(m & 127) * 128 + ((m >> 7) & 127)] += depth * depth;
            }
            break;
          }
        }
      }
    }
    if (!legal) return inCheck ? -MATE + ply : 0;
    const f = best <= oa ? 2 : best >= beta ? 1 : 0;
    let ss = best;
    if (ss > MATE - 200) ss += ply; else if (ss < -MATE + 200) ss -= ply;
    ttK1[idx] = h1; ttK2[idx] = h2; ttS[idx] = ss; ttD[idx] = depth; ttF[idx] = f; ttMv[idx] = bestMove;
    return best;
  }

  function rootLegal() {
    const L = genMoves(false), out = [];
    for (let i = 0; i < L.length; i++) {
      make(L[i]);
      if (!attacked(kingSq[side ^ 1], side)) out.push(L[i]);
      unmake();
    }
    return out;
  }

  function rootSearch(legal, maxDepth, timeMs, full) {
    const t0 = Date.now();
    deadline = t0 + timeMs;
    stop = false; nodes = 0; canStop = false;
    hist.fill(0); killers.fill(0);
    rootHalf = half; hash(); pathA[0] = hA;
    let order = legal.slice(), result = null;
    for (let d = 1; d <= maxDepth; d++) {
      canStop = d > 1;
      if (d > 1 && Date.now() - t0 > timeMs * 0.5) break;
      let alpha = -INF, ok = true;
      const cur = [];
      for (let i = 0; i < order.length; i++) {
        const m = order[i];
        make(m);
        let s;
        if (full || i === 0) s = -negamax(d - 1, -INF, INF, 1, true);
        else {
          s = -negamax(d - 1, -alpha - 1, -alpha, 1, true);
          if (s > alpha && !stop) s = -negamax(d - 1, -INF, -alpha, 1, true);
        }
        unmake();
        if (stop) { ok = false; break; }
        cur.push({ m, s });
        if (s > alpha) alpha = s;
      }
      if (!ok) break;
      cur.sort((a, b) => b.s - a.s);
      order = cur.map(x => x.m);
      result = { list: cur, depth: d };
      if (Math.abs(cur[0].s) > MATE - 100) break;
    }
    canStop = false;
    return result;
  }

  const sqName = s => 'abcdefgh'[s & 7] + ((s >> 4) + 1);
  const toObj = m => ({
    from: sqName(m & 127),
    to: sqName((m >> 7) & 127),
    promo: ((m >> 14) & 7) ? 'pnbrqk'[((m >> 14) & 7) - 1] : ''
  });

  function gauss() {
    let u = 0, v = 0;
    while (!u) u = Math.random();
    while (!v) v = Math.random();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }

  function paramsFor(e) {
    if (e <= 300) return { depth: 1, time: 600, sigma: 420, randP: 0.18 };
    if (e <= 500) return { depth: 1, time: 650, sigma: 300, randP: 0.10 };
    if (e <= 700) return { depth: 2, time: 700, sigma: 240, randP: 0.05 };
    if (e <= 900) return { depth: 2, time: 800, sigma: 170, randP: 0.02 };
    if (e <= 1100) return { depth: 2, time: 900, sigma: 110, randP: 0 };
    if (e <= 1300) return { depth: 3, time: 1000, sigma: 100, randP: 0 };
    if (e <= 1500) return { depth: 3, time: 1100, sigma: 60, randP: 0 };
    if (e <= 1700) return { depth: 3, time: 1200, sigma: 30, randP: 0 };
    if (e <= 1900) return { depth: 4, time: 1300, sigma: 18, randP: 0 };
    if (e <= 2100) return { depth: 5, time: 700, sigma: 8, randP: 0 };
    if (e <= 2400) return { depth: 6, time: 1000, sigma: 0, randP: 0 };
    if (e <= 2800) return { depth: 8, time: 1500, sigma: 0, randP: 0 };
    return { depth: 12, time: 2400, sigma: 0, randP: 0 };
  }

  function setupMoves(moves) {
    loadFen(START_FEN);
    gameHist = [];
    for (const u of moves) {
      hash();
      gameHist.push(hA);
      const from = (u.charCodeAt(1) - 49) * 16 + u.charCodeAt(0) - 97;
      const to = (u.charCodeAt(3) - 49) * 16 + u.charCodeAt(2) - 97;
      const pc = u[4] ? 'pnbrqk'.indexOf(u[4]) + 1 : 0;
      const L = rootLegal();
      let f = 0;
      for (const m of L) {
        if ((m & 127) === from && ((m >> 7) & 127) === to && ((m >> 14) & 7) === pc) { f = m; break; }
      }
      if (!f) break;
      make(f);
    }
    sp = 0;
  }

  function chooseBot(elo, botId, moves) {
    setupMoves(moves);
    const pa = paramsFor(elo), legal = rootLegal();
    if (!legal.length) return { none: true };
    if (legal.length === 1) { const o = toObj(legal[0]); o.score = 0; return o; }

    // Nelson's Queen bias (in opening moves 1-6)
    if (botId === 'nelson' && moves.length <= 8) {
      const qMoves = legal.filter(m => (board[m & 127] & 7) === Q);
      if (qMoves.length && Math.random() < 0.75) {
        const o = toObj(rnd(qMoves));
        o.score = 50;
        return o;
      }
    }

    if (Math.random() < pa.randP) {
      const o = toObj(legal[Math.floor(Math.random() * legal.length)]);
      o.score = 0;
      return o;
    }

    const r = rootSearch(legal, pa.depth, pa.time, pa.sigma > 0);
    let pick = r.list[0];
    if (pa.sigma > 0) {
      let bv = -1e9;
      for (const x of r.list) {
        const v = x.s + gauss() * pa.sigma;
        if (v > bv) { bv = v; pick = x; }
      }
    }
    const o = toObj(pick.m);
    o.score = pick.s;
    o.depth = r.depth;
    return o;
  }

  function analyze(fen, depth, time) {
    loadFen(fen);
    gameHist = [];
    const legal = rootLegal(), inChk = attacked(kingSq[side], side ^ 1);
    stop = false; canStop = false; MATONLY = true;
    const ms = quiesce(-INF, INF, 0); MATONLY = false;
    const mat = side === 0 ? ms : -ms;
    if (!legal.length) return { cp: inChk ? (side === 0 ? -MATE : MATE) : 0, best: null, bestScore: 0, secondScore: null, mat };
    const r = rootSearch(legal, depth, time, true);
    const b = r.list[0], s2 = r.list[1];
    return {
      cp: side === 0 ? b.s : -b.s,
      best: toObj(b.m),
      bestScore: b.s,
      secondScore: s2 ? s2.s : null,
      mat,
      depth: r.depth
    };
  }

  self.onmessage = function (e) {
    const d = e.data;
    let out = {};
    try {
      if (d.type === 'bot') out = chooseBot(d.elo, d.botId, d.moves);
      else if (d.type === 'analyze') {
        out = analyze(d.fen, d.depth, d.time);
        out.fen = d.fen;
      }
    } catch (err) {
      out = { error: String(err) };
    }
    out.id = d.id;
    out.type = d.type;
    self.postMessage(out);
  };
}

let botW = null, anaW = null, uid = 0;
const waiters = new Map();

function makeWorker() {
  try {
    return new Worker(URL.createObjectURL(new Blob(['(' + engineMain.toString() + ')()'], { type: 'application/javascript' })));
  } catch (e) {
    console.warn('Worker creation blocked (falling back to inline):', e);
    return null;
  }
}

function initWorkers() {
  botW = makeWorker();
  anaW = makeWorker();
  [botW, anaW].forEach(w => {
    if (!w) return;
    w.onmessage = ev => {
      const r = waiters.get(ev.data.id);
      if (r) { waiters.delete(ev.data.id); r(ev.data); }
    };
    w.onerror = er => console.warn('Worker error:', er);
  });
}

function ask(w, msg, timeout) {
  return new Promise(res => {
    if (!w) { res({ error: 'noworker' }); return; }
    msg.id = ++uid;
    waiters.set(msg.id, res);
    w.postMessage(msg);
    setTimeout(() => {
      if (waiters.has(msg.id)) {
        waiters.delete(msg.id);
        res({ error: 'timeout' });
      }
    }, timeout || 20000);
  });
}

/* =====================================================================
   Game State
   ===================================================================== */
let game = new Chess(), plies = [], evals = [], viewIndex = 0;
let phase = 'setup', playerColor = 'w', orientation = 'w', colorChoice = store.get('color') || 'w';
let curBot = BOTS.find(b => b.id === store.get('bot')) || BOTS[5];
if (isLocked(curBot)) curBot = BOTS[5];

let timeChoice = parseInt(store.get('time_choice') || '0', 10);
let timeIncrement = 0;
let whiteTime = 0, blackTime = 0, clockInterval = null;

let thinking = false, botReq = 0, epoch = 0, hintBusy = false, hintMove = null, promoOpen = false;
let selected = null, targets = [], premoves = [], drag = null, evalCp = 0;
let freeHints = 1, freeTakes = 1, lastSayAt = -9, result = null, overDismissed = false;
let customArrows = [], customHighlights = {};

// Settings
let boardTheme = store.get('board_theme') || 'green';
let animSpeed = parseInt(store.get('anim_speed') || '160', 10);
let showDots = store.get('show_dots') !== '0';
let showCoords = store.get('show_coords') !== '0';
let showEvalBar = store.get('show_eval') !== '0';
let autoQueen = store.get('auto_queen') === '1';

const cells = [];
const sqName = (f, r) => 'abcdefgh'[f] + (r + 1);
const sqPx = () => cells[0] ? cells[0].offsetWidth : 76;
const winPct = cp => {
  cp = Math.max(-1500, Math.min(1500, cp));
  return 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * cp)) - 1);
};
const histKey = n => plies.slice(0, n).map(p => p.ssan).join(' ');
const fenAt = k => k === 0 ? START_FEN : plies[k - 1].fen;
const canMove = () => phase === 'playing' && viewIndex === plies.length && !promoOpen;

function sqToXY(sq) {
  const f = sq.charCodeAt(0) - 97, r = +sq[1] - 1;
  return { col: orientation === 'w' ? f : 7 - f, row: orientation === 'w' ? 7 - r : r };
}

function squareFromXY(x, y) {
  const rc = $('#board').getBoundingClientRect(), s = rc.width / 8;
  const col = Math.floor((x - rc.left) / s), row = Math.floor((y - rc.top) / s);
  if (col < 0 || col > 7 || row < 0 || row > 7) return null;
  const f = orientation === 'w' ? col : 7 - col, r = orientation === 'w' ? 7 - row : row;
  return sqName(f, r);
}

function virtualGame() {
  if (game.turn() === playerColor) return game;
  const mk = parts => {
    const p = parts.slice();
    p[1] = playerColor;
    p[3] = '-';
    return new Chess(p.join(' '));
  };
  let vg = mk(game.fen().split(' '));
  for (const pm of premoves) {
    const m = vg.move({ from: pm.from, to: pm.to, promotion: pm.promotion || 'q' });
    if (!m) break;
    vg = mk(vg.fen().split(' '));
  }
  return vg;
}

function dispGame() {
  return viewIndex === plies.length ? game : new Chess(fenAt(viewIndex));
}

/* =====================================================================
   Clocks & Time Control
   ===================================================================== */
function formatTime(s) {
  if (s <= 0) return '0:00';
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return m + ':' + (sec < 10 ? '0' : '') + sec;
}

function updateClockDisplay() {
  if (!timeChoice) {
    $('#topClock').classList.add('hidden');
    $('#botClock').classList.add('hidden');
    return;
  }
  $('#topClock').classList.remove('hidden');
  $('#botClock').classList.remove('hidden');

  const topColor = orientation === 'w' ? 'b' : 'w';
  const topSec = topColor === 'w' ? whiteTime : blackTime;
  const botSec = topColor === 'w' ? blackTime : whiteTime;

  $('#topClock').textContent = formatTime(topSec);
  $('#botClock').textContent = formatTime(botSec);

  const tTurn = game.turn();
  $('#topClock').classList.toggle('active', phase === 'playing' && tTurn === topColor);
  $('#botClock').classList.toggle('active', phase === 'playing' && tTurn !== topColor);

  $('#topClock').classList.toggle('low', topSec <= 15 && topSec > 0);
  $('#botClock').classList.toggle('low', botSec <= 15 && botSec > 0);
}

function startClock() {
  stopClock();
  if (!timeChoice) return;
  clockInterval = setInterval(() => {
    if (phase !== 'playing') { stopClock(); return; }
    if (game.turn() === 'w') {
      whiteTime--;
      if (whiteTime <= 0) { whiteTime = 0; finish('loss', 'timeout'); stopClock(); }
      else if (whiteTime <= 10) sfx('tick');
    } else {
      blackTime--;
      if (blackTime <= 0) { blackTime = 0; finish('win', 'timeout'); stopClock(); }
      else if (blackTime <= 10) sfx('tick');
    }
    updateClockDisplay();
  }, 1000);
}

function stopClock() {
  if (clockInterval) { clearInterval(clockInterval); clockInterval = null; }
  updateClockDisplay();
}

/* =====================================================================
   Rendering: Board
   ===================================================================== */
function buildBoard() {
  const b = $('#board');
  b.innerHTML = '';
  cells.length = 0;
  for (let i = 0; i < 64; i++) {
    const d = document.createElement('div');
    d.className = 'sq';
    b.appendChild(d);
    cells.push(d);
  }
}

function render(opts = {}) {
  const g = dispGame(), bd = g.board(), last = viewIndex > 0 ? plies[viewIndex - 1] : null;
  let chk = null;
  if (g.in_check()) {
    const t = g.turn();
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const s = bd[r][c];
        if (s && s.type === 'k' && s.color === t) chk = sqName(c, 7 - r);
      }
    }
  }

  const pm = new Set();
  premoves.forEach(p => { pm.add(p.from); pm.add(p.to); });
  const tg = new Map(targets.map(t => [t.to, t.cap]));

  for (let i = 0; i < 64; i++) {
    const row = i >> 3, col = i & 7;
    const file = orientation === 'w' ? col : 7 - col;
    const rank = orientation === 'w' ? 7 - row : row;
    const name = sqName(file, rank);
    const cell = cells[i];
    cell.dataset.sq = name;

    const dark = ((file + rank) % 2) === 0;
    cell.classList.toggle('d', dark);
    cell.classList.toggle('l', !dark);

    let h = '';
    if (customHighlights[name]) h += '<div class="hl custom-' + customHighlights[name] + '"></div>';
    else if (pm.has(name)) h += '<div class="hl pm"></div>';
    else if ((last && (last.from === name || last.to === name)) || selected === name) h += '<div class="hl"></div>';

    if (chk === name) h += '<div class="chk"></div>';

    if (showCoords) {
      if (col === 0) h += '<span class="co r">' + (rank + 1) + '</span>';
      if (row === 7) h += '<span class="co f">' + 'abcdefgh'[file] + '</span>';
    }

    if (showDots && tg.has(name)) {
      h += tg.get(name) ? '<div class="ring"></div>' : '<div class="dot"></div>';
    }

    const p = bd[7 - rank][file];
    if (p) {
      h += '<div class="pc' + (drag && drag.started && drag.from === name ? ' gh' : '') + '">' + pieceSvg(p.color, p.type) + '</div>';
    }

    if (last && last.cls && BADGE[last.cls] && last.to === name) {
      h += '<div class="bdg">' + badgeSVG(last.cls) + '</div>';
    }

    cell.innerHTML = h;
  }

  $('#board').classList.toggle('can', canMove());

  if (opts.anim && animSpeed > 0) {
    const to = opts.anim.to, tc = cells.find(c => c.dataset.sq === to);
    const pcEl = tc && tc.querySelector('.pc');
    if (pcEl) {
      const a = sqToXY(opts.anim.from), b = sqToXY(to), s = sqPx();
      pcEl.style.zIndex = 20;
      pcEl.style.transition = 'none';
      pcEl.style.transform = 'translate(' + ((a.col - b.col) * s) + 'px,' + ((a.row - b.row) * s) + 'px)';
      pcEl.getBoundingClientRect();
      pcEl.style.transition = 'transform ' + (animSpeed / 1000) + 's cubic-bezier(0.25, 0.8, 0.25, 1)';
      pcEl.style.transform = 'translate(0,0)';
      setTimeout(() => { if (pcEl) pcEl.style.zIndex = ''; }, animSpeed + 50);
    }
  }

  renderArrows();
}

function renderArrows() {
  const svg = $('#arrows');
  svg.innerHTML = '';
  const arrowsToDraw = [];

  if (hintMove && viewIndex === plies.length) {
    arrowsToDraw.push({ from: hintMove.from, to: hintMove.to, color: '#81B64C' });
  }

  customArrows.forEach(a => arrowsToDraw.push(a));

  let h = '';
  arrowsToDraw.forEach(ar => {
    const a = sqToXY(ar.from), b = sqToXY(ar.to);
    const x1 = a.col + 0.5, y1 = a.row + 0.5, x2 = b.col + 0.5, y2 = b.row + 0.5;
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
    if (!len) return;
    const ux = dx / len, uy = dy / len;
    const hl = 0.32, ex = x2 - ux * hl, ey = y2 - uy * hl, px = -uy, py = ux, w = 0.16;
    h += '<g opacity="0.88" fill="' + ar.color + '" stroke="none">' +
         '<circle cx="' + x1 + '" cy="' + y1 + '" r="0.1"/>' +
         '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + ex + '" y2="' + ey + '" stroke="' + ar.color + '" stroke-width="' + w + '" stroke-linecap="round"/>' +
         '<polygon points="' + x2 + ',' + y2 + ' ' + (ex + px * 0.26) + ',' + (ey + py * 0.26) + ' ' + (ex - px * 0.26) + ',' + (ey - py * 0.26) + '"/>' +
         '</g>';
  });
  svg.innerHTML = h;
}

/* =====================================================================
   Rendering: Player bars, Evaluation, Moves
   ===================================================================== */
function materialInfo(g) {
  const cnt = { w: { p: 0, n: 0, b: 0, r: 0, q: 0 }, b: { p: 0, n: 0, b: 0, r: 0, q: 0 } };
  g.board().forEach(row => row.forEach(s => { if (s && s.type !== 'k') cnt[s.color][s.type]++; }));
  const init = { p: 8, n: 2, b: 2, r: 2, q: 1 }, val = { p: 1, n: 3, b: 3, r: 5, q: 9 };
  const caps = { w: [], b: [] };
  let sw = 0, sb = 0;
  for (const t of ['q', 'r', 'b', 'n', 'p']) {
    for (let i = 0; i < Math.max(0, init[t] - cnt.b[t]); i++) caps.w.push(t);
    for (let i = 0; i < Math.max(0, init[t] - cnt.w[t]); i++) caps.b.push(t);
    sw += cnt.w[t] * val[t];
    sb += cnt.b[t] * val[t];
  }
  return { caps, diff: sw - sb };
}

function userNameHtml() {
  return diamond ? '<span class="dia-name">' + USER_NAME + '</span><span class="crown" title="Diamond VIP">' + ICON.crown + '</span>' : USER_NAME;
}

function renderBars() {
  const g = dispGame(), mi = materialInfo(g);
  const botColor = playerColor === 'w' ? 'b' : 'w';
  const top = orientation === 'w' ? 'b' : 'w';
  const bottom = top === 'w' ? 'b' : 'w';

  [['#topbarLeft', top], ['#botbarLeft', bottom]].forEach(pair => {
    const color = pair[1], isBot = color === botColor, opp = color === 'w' ? 'b' : 'w';
    const capHtml = mi.caps[color].map(t => '<span class="cap">' + pieceSvg(opp, t) + '</span>').join('');
    const adv = color === 'w' ? mi.diff : -mi.diff;
    const av = isBot ? avatar(curBot) : userAvatar();
    const nm = isBot ? curBot.name + (thinking && phase === 'playing' ? '<span class="dots"><i></i><i></i><i></i></span>' : '') : userNameHtml() + ' ' + ICON.flag;
    $(pair[0]).innerHTML = '<div class="pav' + (!isBot && diamond ? ' dia' : '') + '">' + av + '</div>' +
      '<div class="pinfo">' +
      '<div class="pn">' + nm + ' <span class="pe">(' + (isBot ? curBot.elo : USER_ELO) + ')</span></div>' +
      '<div class="caps">' + capHtml + (adv > 0 ? '<span class="adv">+' + adv + '</span>' : '') + '</div>' +
      '</div>';
  });
  updateClockDisplay();
}

function updateEval() {
  if (!showEvalBar) {
    $('#eval').classList.add('hidden');
    return;
  }
  $('#eval').classList.remove('hidden');

  const e = evals[viewIndex];
  let cp = evalCp;
  if (phase === 'over' && viewIndex === plies.length && game.in_checkmate()) {
    cp = game.turn() === 'w' ? -30000 : 30000;
  } else if (e) {
    cp = e.cp;
  }
  evalCp = cp;

  const mate = Math.abs(cp) >= 29000;
  const pct = mate ? (cp > 0 ? 100 : 0) : winPct(cp);
  const wb = orientation === 'w';
  const wEl = $('#evalw'), lab = $('#evl');

  wEl.style.top = wb ? 'auto' : '0';
  wEl.style.bottom = wb ? '0' : 'auto';
  wEl.style.height = pct + '%';

  const over = viewIndex === plies.length && game.in_checkmate();
  lab.textContent = mate ? (over ? (cp > 0 ? '1-0' : '0-1') : 'M' + Math.max(1, Math.ceil((30000 - Math.abs(cp)) / 2))) : (Math.abs(cp) / 100).toFixed(1);

  const wl = cp >= 0, atBottom = (wl === wb);
  lab.style.top = atBottom ? 'auto' : '4px';
  lab.style.bottom = atBottom ? '4px' : 'auto';
  lab.style.color = wl ? '#222' : '#fff';
}

function mcell(i) {
  const p = plies[i];
  const piecey = p.piece !== 'p' && p.san.indexOf('O') !== 0;
  return '<div class="mc' + (i === viewIndex - 1 ? ' act' : '') + '" data-i="' + i + '">' +
    (piecey ? '<span class="fig">' + pieceSvg(p.color, p.piece) + '</span>' : '') +
    '<span>' + (piecey ? p.san.slice(1) : p.san) + '</span>' +
    (p.cls && BADGE[p.cls] ? '<span class="mb" title="' + BADGE[p.cls].n + '">' + badgeSVG(p.cls) + '</span>' : '') +
    '</div>';
}

function renderMoves() {
  const box = $('#moves');
  let h = '';
  for (let i = 0; i < plies.length; i += 2) {
    h += '<div class="mrow">' +
      '<div class="mnum">' + (i / 2 + 1) + '</div>' +
      mcell(i) +
      (plies[i + 1] ? mcell(i + 1) : '<div class="mc" style="cursor:default"></div>') +
      '</div>';
  }
  box.innerHTML = h || '<div class="empty">Make a move to start playing.<br>Right-click drag on board to draw arrows.<br>Esc cancels premoves.</div>';
  const act = box.querySelector('.act');
  if (act) act.scrollIntoView({ block: 'nearest' });
  else if (viewIndex === plies.length) box.scrollTop = box.scrollHeight;
}

function updateOpening() {
  let name = '';
  for (let i = viewIndex; i >= 1; i--) {
    const k = histKey(i);
    if (bookName.has(k)) { name = bookName.get(k); break; }
  }
  $('#opening').innerHTML = name ? ICON.book + '<span>' + name + '</span>' : '';
}

function setBubble(t) {
  ['#setupBubble', '#gameBubble'].forEach(s => {
    const b = $(s);
    if (!b) return;
    b.textContent = t;
    b.classList.remove('pop');
    void b.offsetWidth;
    b.classList.add('pop');
  });
}

function say(ev, o = {}) {
  const lines = TALK[ev] && TALK[ev][curBot.tier];
  if (!lines) return;
  if (!o.force && !o.important && plies.length - lastSayAt < 3) return;
  lastSayAt = plies.length;
  setBubble(rnd(lines).replace('{n}', curBot.name));
}

function showView() {
  // Hide full pages when switching back to play view
  ['#pageLearn','#pagePuzzles','#pageSocial'].forEach(id => { const el = $(id); if(el) el.classList.remove('show'); });
  $('#center').style.display = '';

  $('#viewSetup').classList.toggle('hidden', phase !== 'setup');
  $('#viewGame').classList.toggle('hidden', phase !== 'playing' && phase !== 'over');
  $('#viewReview').classList.toggle('hidden', phase !== 'review');
  $('#overActions').classList.toggle('hidden', phase !== 'over');
  $('#liveActions').classList.toggle('hidden', phase === 'over');

  $('#pTitle').textContent = phase === 'setup' ? 'Play Bots' : (phase === 'review' ? 'Game Review' : 'vs ' + curBot.name);
  ['#setupAvatar', '#gameAvatar'].forEach(s => { const el = $(s); if (el) el.innerHTML = avatar(curBot); });
  $('#setupName').innerHTML = curBot.name + ' <span>(' + curBot.elo + ')</span>';
  $('#setupStyle').textContent = curBot.style;
}

function takebackPlan() {
  if (phase !== 'playing') return 0;
  if (game.turn() === playerColor) return plies.length >= (playerColor === 'w' ? 2 : 3) ? 2 : 0;
  return plies.length >= 1 && plies[plies.length - 1].color === playerColor ? 1 : 0;
}

function renderPanelState() {
  const playing = phase === 'playing';
  const badge = n => diamond ? '' : (n > 0 ? n : ICON.gem('c'));
  $('#hintCnt').innerHTML = badge(freeHints);
  $('#tbCnt').innerHTML = badge(freeTakes);
  $('#btnHint').disabled = !playing || hintBusy;
  $('#btnTake').disabled = !takebackPlan();
  $('#btnDraw').disabled = !playing;
  $('#btnResign').disabled = !playing;
  $('#btnSound').innerHTML = soundOn ? ICON.spOn : ICON.spOff;

  // Update wallet badge
  const w = getMikraWallet();
  const wb = $('#walletBadge');
  if (wb) {
    if (w.bal > 0) {
      wb.textContent = '$' + w.bal.toFixed(2);
      wb.style.display = '';
    } else {
      wb.style.display = 'none';
    }
  }
}

function adHtml(kind) {
  if (diamond) return '';
  if (kind === 'nav') return '<div class="navad" data-ad>' + ICON.gem('n') + '<b>Go Diamond</b><span>Unlimited hints, takebacks & game review.</span><i class="mini" style="font-style:normal">Upgrade</i></div>';
  return '<div class="ad" data-ad>' + ICON.gem('p' + kind) + '<div><b>Unlock Diamond</b><span>Unlimited hints, takebacks, 3200 Elo bots &amp; accuracy review.</span></div><div class="go">Try it</div></div>';
}

function renderAds() {
  $('#navAd').innerHTML = adHtml('nav');
  $('#adSetup').innerHTML = adHtml('s');
  $('#adGame').innerHTML = adHtml('g');
  $('#navUser').innerHTML = '<div class="nav-av pav' + (diamond ? ' dia' : '') + '">' + userAvatar() + '</div><div class="nu">' + userNameHtml() + '</div>';
}

function buildBotGrid() {
  const cats = ['Beginner', 'Intermediate', 'Advanced', 'Master', 'Maximum'];
  $('#botGrid').innerHTML = cats.map(c =>
    '<div class="cat">' + c + '</div>' +
    '<div class="bgrid">' +
    BOTS.filter(b => b.cat === c).map(b =>
      '<div class="bot' + (b === curBot ? ' sel' : '') + (isLocked(b) ? ' locked' : '') + '" data-id="' + b.id + '">' +
      '<div class="av">' + avatar(b) + '</div>' +
      '<div class="bn">' + b.name + '</div>' +
      '<div class="be">' + b.elo + '</div>' +
      (isLocked(b) ? '<div class="lk">' + ICON.lock + '</div>' : '') +
      '</div>'
    ).join('') +
    '</div>'
  ).join('');
}

function buildColorPick() {
  $('#colorPick').innerHTML = [
    ['w', pieceSvg('w', 'k')],
    ['r', '<svg viewBox="0 0 40 40" width="38" height="38"><circle cx="20" cy="20" r="17" fill="#e8e6e2"/><path d="M20 3a17 17 0 0 0 0 34z" fill="#232220"/><circle cx="20" cy="20" r="17" fill="none" stroke="#777" stroke-width="1.5"/></svg>'],
    ['b', pieceSvg('b', 'k')]
  ].map(x => '<button class="cbtn' + (colorChoice === x[0] ? ' sel' : '') + '" data-c="' + x[0] + '" title="' + ({ w: 'White', r: 'Random', b: 'Black' })[x[0]] + '">' + x[1] + '</button>').join('');
}

function renderAll() {
  render();
  renderBars();
  renderMoves();
  updateOpening();
  updateEval();
  renderPanelState();
  showView();
  renderOver();
}

/* =====================================================================
   Toasts, Modals, Confetti
   ===================================================================== */
function toast(msg) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = msg;
  $('#toasts').appendChild(t);
  setTimeout(() => t.remove(), 3300);
}

function openModal(html) {
  const r = $('#modalRoot');
  r.innerHTML = html;
  r.classList.add('show');
}

function closeModal() {
  const r = $('#modalRoot');
  r.classList.remove('show');
  r.innerHTML = '';
}

const modalOpen = () => $('#modalRoot').classList.contains('show');

function confetti() {
  const cols = ['#81B64C', '#1BADA6', '#F7C631', '#5C8BB0', '#fff', '#E58F2A', '#CA3431'];
  for (let i = 0; i < 90; i++) {
    const d = document.createElement('div');
    d.className = 'cf';
    d.style.left = Math.random() * 100 + 'vw';
    d.style.background = rnd(cols);
    d.style.setProperty('--dx', (Math.random() * 240 - 120) + 'px');
    d.style.animationDelay = (Math.random() * 0.5) + 's';
    d.style.animationDuration = (1.8 + Math.random() * 1.4) + 's';
    d.style.borderRadius = Math.random() < 0.4 ? '50%' : '2px';
    document.body.appendChild(d);
    setTimeout(() => d.remove(), 3800);
  }
}

function openConfirm(title, text, okLabel, cb) {
  openModal('<div class="modal cfm"><h3 style="margin:4px 0 6px;font-size:20px;">' + title + '</h3><p style="color:#bdbcba;margin:0 0 18px;font-size:14px;">' + text + '</p><div style="display:flex;gap:10px;"><button class="btn-gray" data-close style="flex:1">Cancel</button><button class="btn-green" id="cfmOk" style="flex:1">' + okLabel + '</button></div></div>');
  $('#cfmOk').onclick = () => { closeModal(); cb(); };
}

/* =====================================================================
   Multi-Tier Subscription System (Gold / Diamond / Platinum)
   ===================================================================== */
const TIERS = {
  gold:     { id: 'gold',    name: 'Gold',     emoji: '🥇', color: 'var(--gold)',   monthly: 4.99,  yearly: 39.99,  subscribers: 48219 },
  diamond:  { id: 'diamond', name: 'Diamond',  emoji: '💨', color: '#2ed3cb',       monthly: 9.99,  yearly: 79.99,  subscribers: 31847 },
  platinum: { id: 'platinum',name: 'Platinum', emoji: '💠', color: 'var(--plat)',   monthly: 19.99, yearly: 159.99, subscribers: 12504 },
};

const TIER_FEATURES = {
  gold:     ['🔒 Unlimited Hints & Takebacks', '🎨 All Board Themes', '🤖 Bots up to 2400 Elo', '📊 Basic Game Review', '⚡ Bullet & 15|10 Time Controls', '🌐 Unlimited Online Games'],
  diamond:  ['✅ Everything in Gold', '🤖 All Bots (up to 3200 Elo)', '🎩 Voice Announcer', '🎯 Unlimited Move Retries', '📥 PGN File Download', '📈 Full Accuracy Analysis', '🤝‍🏫 Unlimited Coach Advice', '🧩 Unlimited Daily Puzzles'],
  platinum: ['✅ Everything in Diamond', '🎅 Platinum Profile Badge', '🎨 Exclusive Board Skins', '📍 Priority Matchmaking', '📅 Custom Profile Titles', '🤝 Social: Challenge Anyone', '🗺 Opening Explorer (Full)', '🧬 AI Personalized Training'],
};

function getCurrentTier() {
  return store.get('mikra_tier') || 'free';
}

function hasTierAccess(minTier) {
  const order = ['free','gold','diamond','platinum'];
  return order.indexOf(getCurrentTier()) >= order.indexOf(minTier);
}

/* Gate check - returns true if access granted, false if paywall shown */
function gateCheck(feature, minTier) {
  if (hasTierAccess(minTier)) return true;
  showPayWall(feature, minTier);
  return false;
}

function openDiamond(feature, minTier) {
  const targetTier = minTier || 'diamond';
  const w = getMikraWallet();
  let billingYearly = false;
  let selectedTier = targetTier;

  function getPrice(tid, yearly) {
    return yearly ? TIERS[tid].yearly : TIERS[tid].monthly;
  }
  function getSave(tid) {
    return Math.round(100 - (TIERS[tid].yearly / (TIERS[tid].monthly * 12)) * 100);
  }

  function fmtSubs(n) {
    if (n >= 1000) return (n/1000).toFixed(1).replace(/\.0$/,'') + 'K';
    return n;
  }

  function buildModal() {
    const curT = TIERS[selectedTier];
    const price = getPrice(selectedTier, billingYearly);
    const save  = getSave(selectedTier);
    const curPlan = getCurrentTier();

    const subCounts = Object.values(TIERS).map(t =>
      '<div class="sub-count-pill"><span class="sc-dot" style="background:' + t.color + '"></span>' +
      '<span style="color:' + t.color + '">' + t.emoji + ' ' + t.name + '</span>' +
      '<span style="color:#9c9a97;margin-left:2px;">' + fmtSubs(t.subscribers) + '</span></div>'
    ).join('');

    // Plan status bar if already subscribed
    let planBar = '';
    if (curPlan !== 'free') {
      const ct = TIERS[curPlan];
      const renewDate = new Date(); renewDate.setMonth(renewDate.getMonth() + 1);
      planBar = '<div class="plan-status">' +
        '<div><span style="font-size:12px;color:#9c9a97;">Current Plan</span><br>' +
        '<b style="color:' + ct.color + '">' + ct.emoji + ' ' + ct.name + '</b>' +
        '<span style="font-size:12px;color:#9c9a97;"> · Renews ' + renewDate.toLocaleDateString() + '</span></div>' +
        '<button class="plan-cancel-btn" id="btnCancelPlan">Cancel Plan</button>' +
        '</div>';
    }

    const tierCards = ['gold','diamond','platinum'].map(tid => {
      const t = TIERS[tid];
      const isSel = tid === selectedTier;
      const mo = getPrice(tid, false), yr = getPrice(tid, true);
      const sv = getSave(tid);
      const badge = tid === 'diamond' ? '<div class="pc-badge">Most Popular</div>' :
                    tid === 'platinum' ? '<div class="pc-badge pb">Best Value</div>' :
                    tid === 'gold'     ? '<div class="pc-badge gb">Entry Level</div>' : '';
      return '<div class="price-card pc-' + tid + (isSel ? ' pc-sel' : '') + '" data-tier="' + tid + '">' +
        badge +
        '<div class="pc-name" style="color:' + t.color + '">' + t.emoji + ' ' + t.name + '</div>' +
        '<div class="pc-price">$<span class="pc-p">' + (billingYearly ? yr : mo).toFixed(2) + '</span></div>' +
        '<div class="pc-sub">/' + (billingYearly ? 'year' : 'month') + '</div>' +
        (billingYearly ? '<div class="pc-save">Save ' + sv + '%</div>' : '') +
        '</div>';
    }).join('');

    const feats = TIER_FEATURES[selectedTier].map(f => '<div style="padding:4px 0;font-size:12.5px;">'+f+'</div>').join('');

    return '<div class="modal" style="width:520px;text-align:left;">' +
      '<button class="mx" data-close title="Close"></button>' +
      '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">' +
      '<span class="mp-badge">📃 MikraPay Subscriptions</span>' +
      '<span style="font-size:11px;color:#a9b9bb;">🔒 SSL 256-bit Encrypted</span>' +
      '</div>' +

      '<h2 style="margin:0 0 4px;font-size:21px;font-weight:900;">Choose Your Plan</h2>' +
      (feature ? '<p style="color:#a9a8a6;font-size:12.5px;margin:0 0 10px;"><b>' + feature + '</b> requires an upgrade.</p>' : '<p style="color:#a9a8a6;font-size:12.5px;margin:0 0 10px;">Unlock powerful chess tools with MikraPay.</p>') +

      planBar +

      '<div class="sub-count-bar">' + subCounts + '</div>' +

      '<div class="bill-toggle" id="billToggle">' +
      '<div class="bill-opt' + (billingYearly ? '' : ' on') + '" data-bill="monthly">Monthly</div>' +
      '<div class="bill-opt' + (billingYearly ? ' on' : '') + '" data-bill="yearly">Yearly <span class="bill-save-badge">-33%</span></div>' +
      '</div>' +

      '<div class="price-cards" id="tierCards">' + tierCards + '</div>' +

      '<div style="background:#1a1917;border-radius:8px;padding:10px 12px;border:1px solid #33312d;margin-bottom:12px;max-height:120px;overflow:auto;" id="featList">' + feats + '</div>' +

      '<div class="mp-tabs"><div class="mp-tab active" id="tabWallet">MikraPay Balance ($' + w.bal.toFixed(2) + ')</div><div class="mp-tab" id="tabCard">Mikra Virtual Card</div></div>' +

      '<div id="viewPayWallet">' +
      '<div class="wallet-box" style="margin-bottom:10px;">' +
      '<div class="wb-row"><span style="color:#a9a8a6;font-size:12px;">Payment Method</span><span style="color:#34d399;font-size:12px;font-weight:700;">● Active E-Wallet</span></div>' +
      '<div class="wb-row" style="margin-top:4px;"><span>Balance: <b>$' + w.bal.toFixed(2) + ' MKP</b></span><span>Cost: <b style="color:#ff7a6e;" id="priceLbl">$' + price.toFixed(2) + '</b></span></div>' +
      '</div>' +
      '<button class="btn-green" id="btnPayWallet" style="width:100%;padding:13px;font-size:15px;">Pay $' + price.toFixed(2) + ' with MikraPay</button>' +
      '</div>' +

      '<div id="viewPayCard" class="hidden">' +
      '<div class="v-card" style="margin-bottom:10px;">' +
      '<div class="vc-head"><div class="vc-logo"><span>📃 MIKRA</span><small style="font-size:10px;opacity:0.8;">VIRTUAL</small></div><div class="vc-chip"></div></div>' +
      '<div class="vc-num">4242 ••• ••• 9821</div>' +
      '<div class="vc-foot"><div><span>CARDHOLDER</span><b>' + userAccount.username + '</b></div><div><span>EXPIRES</span><b>12/28</b></div><div><span>CVV</span><b>888</b></div></div>' +
      '</div>' +
      '<input class="pay-input" id="inpCardNum" placeholder="Card Number (4242 ••• ••• 9821)" maxlength="19">' +
      '<div style="display:flex;gap:8px;"><input class="pay-input" id="inpCardExp" placeholder="MM/YY" maxlength="5" style="flex:1;"><input class="pay-input" id="inpCardCvc" placeholder="CVC" maxlength="4" style="flex:1;"></div>' +
      '<button class="btn-green" id="btnPayCard" style="width:100%;padding:12px;font-size:14px;">Authorize Virtual Card</button>' +
      '</div>' +

      '<div id="payProcessing" class="hidden" style="text-align:center;padding:24px 0;">' +
      '<div class="dots" style="transform:scale(1.8);margin-bottom:16px;"><i></i><i></i><i></i></div>' +
      '<h3 style="margin:0 0 4px;font-size:17px;">Processing via MikraPay...</h3>' +
      '<p style="color:#a9a8a6;font-size:12px;margin:0;">Verifying on Mikra Gateway · ' + (billingYearly ? 'Annual' : 'Monthly') + ' subscription</p>' +
      '</div>' +

      '<p style="font-size:10.5px;color:#666;margin:10px 0 0;text-align:center;">Cancel anytime · Auto-renews · Powered by MikraPay™</p>' +
      '</div>';
  }

  openModal(buildModal());

  function rebind() {
    const switchTab = toCard => {
      $('#tabWallet').classList.toggle('active', !toCard);
      $('#tabCard').classList.toggle('active', toCard);
      $('#viewPayWallet').classList.toggle('hidden', toCard);
      $('#viewPayCard').classList.toggle('hidden', !toCard);
    };
    if ($('#tabWallet')) $('#tabWallet').onclick = () => switchTab(false);
    if ($('#tabCard'))   $('#tabCard').onclick   = () => switchTab(true);

    if ($('#billToggle')) $('#billToggle').onclick = e => {
      const opt = e.target.closest('.bill-opt');
      if (!opt) return;
      billingYearly = opt.dataset.bill === 'yearly';
      openModal(buildModal());
      rebind();
    };

    if ($('#tierCards')) $('#tierCards').onclick = e => {
      const card = e.target.closest('.price-card');
      if (!card) return;
      selectedTier = card.dataset.tier;
      openModal(buildModal());
      rebind();
    };

    if ($('#btnCancelPlan')) $('#btnCancelPlan').onclick = () => openCancelPlan();

    const executePayment = (methodDesc) => {
      const price = getPrice(selectedTier, billingYearly);
      $('#viewPayWallet').classList.add('hidden');
      $('#viewPayCard').classList.add('hidden');
      const tabs = $('.mp-tabs'); if(tabs) tabs.classList.add('hidden');
      $('#payProcessing').classList.remove('hidden');
      setTimeout(() => {
        const cur = getMikraWallet();
        if (cur.bal >= price) cur.bal -= price;
        const now = new Date();
        const dateStr = now.toLocaleDateString() + ' ' + now.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});
        const billing = billingYearly ? 'Annual' : 'Monthly';
        cur.txs.unshift({
          id: 'TX-' + Math.floor(Math.random() * 900000 + 100000),
          desc: 'Chess.com ' + TIERS[selectedTier].name + ' ' + billing + ' (' + methodDesc + ')',
          amt: -price,
          date: dateStr
        });
        saveMikraWallet(cur.bal, cur.cards, cur.txs);
        unlockTier(selectedTier);
        toast('📃 Payment Approved! ' + TIERS[selectedTier].emoji + ' ' + TIERS[selectedTier].name + ' activated via MikraPay.');
      }, 1400);
    };

    if ($('#btnPayWallet')) $('#btnPayWallet').onclick = () => executePayment('MikraPay E-Wallet');
    if ($('#btnPayCard'))   $('#btnPayCard').onclick   = () => executePayment('Mikra Virtual Card');
  }
  rebind();
}

function openCancelPlan() {
  const curPlan = getCurrentTier();
  if (curPlan === 'free') { toast('You have no active plan to cancel.'); return; }
  const t = TIERS[curPlan];
  openConfirm(
    'Cancel ' + t.emoji + ' ' + t.name + ' Plan?',
    'Your benefits will remain active until the end of your current billing period. You can re-subscribe anytime via MikraPay.',
    'Yes, Cancel Plan',
    () => {
      store.set('mikra_tier', 'free');
      store.set('mikra_diamond', '0');
      diamond = false;
      toast(t.emoji + ' ' + t.name + ' plan cancelled. We\'re sad to see you go!');
      refreshDiamondUI();
    }
  );
}

function unlockTier(tier) {
  const t = TIERS[tier] || TIERS.diamond;
  store.set('mikra_tier', tier);
  if (tier === 'diamond' || tier === 'platinum') {
    diamond = true;
    store.set('mikra_diamond', '1');
  } else if (tier === 'gold') {
    // Gold gets diamond-lite: themes, bots to 2400, unlimited hints
    diamond = true; // treat as diamond for most gates
    store.set('mikra_diamond', '1');
  }
  closeModal();
  confetti();
  sfx('win');
  toast(t.emoji + ' ' + t.name + ' unlocked! Welcome, ' + userAccount.username + '! 🎉');
  refreshDiamondUI();
}

function unlockDiamond() { unlockTier('diamond'); }

function refreshDiamondUI() {
  renderAds();
  buildBotGrid();
  // Init tier from storage
  const storedTier = store.get('mikra_tier');
  if (storedTier && storedTier !== 'free' && TIERS[storedTier]) {
    diamond = true;
    store.set('mikra_diamond', '1');
  }
  renderBars();
  renderPanelState();
  renderOver();
}

/* =====================================================================
   Settings Modal & FEN/PGN Tools
   ===================================================================== */
function openSettings() {
  openModal(
    '<div class="modal">' +
    '<button class="mx" data-close title="Close"></button>' +
    '<h2 style="margin:0 0 16px;font-size:22px;font-weight:800;">Board &amp; Game Settings</h2>' +

    '<div class="setGroup">' +
    '<div class="setLabel">Board Theme</div>' +
    '<div class="setRow" id="setBoardThemes">' +
    '<button class="' + (boardTheme === 'green' ? 'sel' : '') + '" data-th="green">Green</button>' +
    '<button class="' + (boardTheme === 'wood' ? 'sel' : '') + '" data-th="wood">Wood</button>' +
    '<button class="' + (boardTheme === 'blue' ? 'sel' : '') + '" data-th="blue">Blue</button>' +
    '<button class="' + (boardTheme === 'charcoal' ? 'sel' : '') + '" data-th="charcoal">Charcoal</button>' +
    '<button class="' + (boardTheme === 'neon' ? 'sel' : '') + '" data-th="neon">Neon</button>' +
    '</div>' +
    '</div>' +

    '<div class="setGroup">' +
    '<div class="setLabel">Animation Speed</div>' +
    '<div class="setRow" id="setAnimSpeed">' +
    '<button class="' + (animSpeed === 0 ? 'sel' : '') + '" data-spd="0">Instant</button>' +
    '<button class="' + (animSpeed === 120 ? 'sel' : '') + '" data-spd="120">Fast</button>' +
    '<button class="' + (animSpeed === 160 ? 'sel' : '') + '" data-spd="160">Normal</button>' +
    '<button class="' + (animSpeed === 280 ? 'sel' : '') + '" data-spd="280">Slow</button>' +
    '</div>' +
    '</div>' +

    '<div class="setToggle"><span>Legal Move Hints (Dots &amp; Rings)</span><div class="toggleSwitch' + (showDots ? ' on' : '') + '" id="tglDots"></div></div>' +
    '<div class="setToggle"><span>Board Coordinates</span><div class="toggleSwitch' + (showCoords ? ' on' : '') + '" id="tglCoords"></div></div>' +
    '<div class="setToggle"><span>Evaluation Bar</span><div class="toggleSwitch' + (showEvalBar ? ' on' : '') + '" id="tglEval"></div></div>' +
    '<div class="setToggle"><span>Auto-Queen on Promotion</span><div class="toggleSwitch' + (autoQueen ? ' on' : '') + '" id="tglQueen"></div></div>' +
    '<div class="setToggle"><span>Sound Effects</span><div class="toggleSwitch' + (soundOn ? ' on' : '') + '" id="tglSound"></div></div>' +

    '<button class="btn-gray" onclick="closeModal();openAccountCustomize();" style="width:100%;margin-top:12px;">🎨 Customize Profile</button>' +
    '<button class="btn-green" data-close style="width:100%;margin-top:8px;">Done</button>' +
    '</div>'
  );

  $('#setBoardThemes').onclick = e => {
    const b = e.target.closest('button');
    if (!b) return;
    boardTheme = b.dataset.th;
    store.set('board_theme', boardTheme);
    document.body.dataset.theme = boardTheme;
    $$('#setBoardThemes button').forEach(el => el.classList.remove('sel'));
    b.classList.add('sel');
    render();
  };

  $('#setAnimSpeed').onclick = e => {
    const b = e.target.closest('button');
    if (!b) return;
    animSpeed = parseInt(b.dataset.spd, 10);
    store.set('anim_speed', animSpeed);
    $$('#setAnimSpeed button').forEach(el => el.classList.remove('sel'));
    b.classList.add('sel');
  };

  const bindTgl = (id, cur, cb) => {
    $(id).onclick = () => {
      cur = !cur;
      $(id).classList.toggle('on', cur);
      cb(cur);
    };
  };

  bindTgl('#tglDots', showDots, v => { showDots = v; store.set('show_dots', v ? '1' : '0'); render(); });
  bindTgl('#tglCoords', showCoords, v => { showCoords = v; store.set('show_coords', v ? '1' : '0'); render(); });
  bindTgl('#tglEval', showEvalBar, v => { showEvalBar = v; store.set('show_eval', v ? '1' : '0'); updateEval(); });
  bindTgl('#tglQueen', autoQueen, v => { autoQueen = v; store.set('auto_queen', v ? '1' : '0'); });
  bindTgl('#tglSound', soundOn, v => { soundOn = v; store.set('sound', v ? '1' : '0'); renderPanelState(); });
}

function openTools() {
  const curFen = game.fen();
  const pgnText = exportPGN();

  openModal(
    '<div class="modal">' +
    '<button class="mx" data-close title="Close"></button>' +
    '<h2 style="margin:0 0 14px;font-size:22px;font-weight:800;">FEN &amp; PGN Tools</h2>' +

    '<div class="setLabel">Current Board FEN</div>' +
    '<textarea class="fenBox" id="txtFen" readonly>' + curFen + '</textarea>' +
    '<button class="btn-gray" id="btnCopyFen" style="width:100%;margin-bottom:14px;">Copy FEN</button>' +

    '<div class="setLabel">Game PGN</div>' +
    '<textarea class="fenBox" id="txtPgn" readonly>' + pgnText + '</textarea>' +
    '<div style="display:flex;gap:8px;">' +
    '<button class="btn-gray" id="btnCopyPgn" style="flex:1">Copy PGN</button>' +
    '<button class="btn-green" id="btnDownloadPgn" style="flex:1">Download PGN</button>' +
    '</div>' +
    '</div>'
  );

  $('#btnCopyFen').onclick = () => {
    navigator.clipboard.writeText($('#txtFen').value).then(() => toast(' FEN copied to clipboard!'));
  };

  $('#btnCopyPgn').onclick = () => {
    navigator.clipboard.writeText($('#txtPgn').value).then(() => toast(' PGN copied to clipboard!'));
  };

  $('#btnDownloadPgn').onclick = () => {
    const blob = new Blob([pgnText], { type: 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'chess_game_' + curBot.name + '.pgn';
    a.click();
    toast(' PGN file downloaded!');
  };
}

function exportPGN() {
  const d = new Date();
  const dateStr = d.getFullYear() + '.' + (d.getMonth() + 1 < 10 ? '0' : '') + (d.getMonth() + 1) + '.' + (d.getDate() < 10 ? '0' : '') + d.getDate();
  const whiteName = playerColor === 'w' ? USER_NAME : curBot.name;
  const blackName = playerColor === 'w' ? curBot.name : USER_NAME;
  const res = result ? (result.outcome === 'win' ? (playerColor === 'w' ? '1-0' : '0-1') : result.outcome === 'loss' ? (playerColor === 'w' ? '0-1' : '1-0') : '1/2-1/2') : '*';

  let pgn = '[Event "Casual Bot Game"]\n' +
    '[Site "Chess.com Pro"]\n' +
    '[Date "' + dateStr + '"]\n' +
    '[White "' + whiteName + '"]\n' +
    '[Black "' + blackName + '"]\n' +
    '[Result "' + res + '"]\n' +
    '[WhiteElo "' + (playerColor === 'w' ? USER_ELO : curBot.elo) + '"]\n' +
    '[BlackElo "' + (playerColor === 'w' ? curBot.elo : USER_ELO) + '"]\n\n';

  let moveStr = '';
  for (let i = 0; i < plies.length; i++) {
    if (i % 2 === 0) moveStr += (i / 2 + 1) + '. ';
    moveStr += plies[i].san + ' ';
  }
  return pgn + moveStr.trim() + ' ' + res;
}

/* =====================================================================
   Game Flow & Turns
   ===================================================================== */
function startGame() {
  epoch++;
  botReq++;
  game = new Chess();
  plies = [];
  evals = [];
  viewIndex = 0;
  premoves = [];
  selected = null;
  targets = [];
  hintMove = null;
  hintBusy = false;
  customArrows = [];
  customHighlights = {};

  playerColor = colorChoice === 'r' ? (Math.random() < 0.5 ? 'w' : 'b') : colorChoice;
  orientation = playerColor;

  freeHints = 1;
  freeTakes = 1;
  result = null;
  lastSayAt = -9;
  thinking = false;
  overDismissed = false;
  evalCp = 0;
  promoOpen = false;
  $('#promo').classList.remove('show');

  // Clocks
  whiteTime = timeChoice;
  blackTime = timeChoice;

  phase = 'playing';
  store.set('bot', curBot.id);
  store.set('color', colorChoice);

  sfx('start');
  say('start', { force: true });
  requestAnalysis(0);
  renderAll();
  startClock();

  if (playerColor === 'b') botTurn();
}

function toSetup() {
  epoch++;
  botReq++;
  stopClock();
  phase = 'setup';
  game = new Chess();
  plies = [];
  evals = [];
  viewIndex = 0;
  premoves = [];
  selected = null;
  targets = [];
  hintMove = null;
  thinking = false;
  hintBusy = false;
  customArrows = [];
  customHighlights = {};

  playerColor = colorChoice === 'b' ? 'b' : 'w';
  orientation = playerColor;
  evalCp = 0;
  result = null;
  promoOpen = false;
  $('#promo').classList.remove('show');

  say('start', { force: true });
  renderAll();
}

function requestAnalysis(k) {
  const fen = fenAt(k);
  ask(anaW, { type: 'analyze', fen, depth: 4, time: 450 }).then(r => {
    if (r.error || k > plies.length || fenAt(k) !== fen) return;
    evals[k] = r;
    const ch = classifyAll();
    updateEval();
    renderMoves();
    if (ch.some(i => i === viewIndex - 1)) render();
    if (phase === 'over') renderOver();
    if (phase === 'review') renderReviewView();
  });
}

function classifyPly(p, a, b) {
  const sg = p.color === 'w' ? 1 : -1;
  const wb = winPct(sg * a.cp), wa = winPct(sg * b.cp);
  const loss = Math.max(0, wb - wa);
  const acc = Math.max(0, Math.min(100, 103.1668 * Math.exp(-0.04354 * loss) - 3.1669));

  if (p.legalCount === 1) return { cls: 'forced', acc: 100, loss: 0 };
  const isBest = a.best && a.best.from === p.from && a.best.to === p.to && (a.best.promo || '') === (p.promotion || '');

  let cls;
  if (isBest && loss <= 1.5) {
    cls = 'best';
    const gap = a.secondScore != null ? winPct(a.bestScore) - winPct(a.secondScore) : 0;
    const sac = p.piece !== 'p' && sg * b.mat <= sg * a.mat - 250;
    if (sac && wa >= 48 && wb < 85 && loss <= 2) cls = 'brilliant';
    else if (gap >= 14 && wb < 85 && wb > 12) cls = 'great';
  } else if (loss < 7) cls = 'excellent';
  else if (loss < 14) cls = 'inaccuracy';
  else if (loss < 25) cls = 'mistake';
  else cls = 'blunder';

  return { cls, acc, loss };
}

function classifyAll() {
  const changed = [];
  for (let i = 0; i < plies.length; i++) {
    const p = plies[i];
    if (p.cls) continue;
    const a = evals[i], b = evals[i + 1];
    if (!a || !b) continue;
    const c = classifyPly(p, a, b);
    p.cls = c.cls;
    p.acc = c.acc;
    p.loss = c.loss;
    changed.push(i);

    if (phase === 'playing' && i >= plies.length - 2) {
      if (p.who === 'user' && (c.cls === 'blunder' || c.cls === 'mistake')) say('playerBlunder', { important: Math.random() < 0.8 });
      else if (p.who === 'user' && (c.cls === 'brilliant' || c.cls === 'great')) say('playerBrilliant', { important: true });
      else if (p.who === 'bot' && (c.cls === 'blunder' || c.cls === 'mistake')) say('botBlunder', { important: true });
    }
  }
  return changed;
}

function commitMove(obj, who, o = {}) {
  const legalCount = game.moves().length, keyBefore = histKey(plies.length);
  const mv = game.move({ from: obj.from, to: obj.to, promotion: obj.promotion || 'q' });
  if (!mv) return null;

  const ssan = stripSan(mv.san), key = (keyBefore ? keyBefore + ' ' : '') + ssan;
  const isBook = bookName.has(key);

  plies.push({
    san: mv.san,
    ssan,
    from: mv.from,
    to: mv.to,
    color: mv.color,
    piece: mv.piece,
    captured: mv.captured,
    flags: mv.flags,
    promotion: mv.promotion,
    fen: game.fen(),
    cls: isBook ? 'book' : null,
    acc: isBook ? 100 : null,
    loss: 0,
    legalCount,
    who
  });

  viewIndex = plies.length;
  evals.length = plies.length;
  requestAnalysis(plies.length);

  selected = null;
  targets = [];
  hintMove = null;
  customArrows = [];
  customHighlights = {};

  if (game.in_checkmate()) sfx(mv.captured ? 'capture' : 'move');
  else if (game.in_check()) sfx('check');
  else if (mv.flags.indexOf('k') > -1 || mv.flags.indexOf('q') > -1) sfx('castle');
  else if (mv.captured) sfx('capture');
  else sfx('move');

  render({ anim: o.noAnim ? null : { from: mv.from, to: mv.to } });
  renderMoves();
  renderBars();
  updateOpening();
  renderPanelState();

  if (who === 'bot' && mv.captured && Math.random() < 0.55) say('botCapture');
  if (who === 'user' && mv.captured && Math.random() < 0.5) say('lostPiece');
  if (who === 'bot' && game.in_check() && !game.in_checkmate() && Math.random() < 0.6) say('check');

  // Online multiplayer: send move to Supabase after local commit
  if (who === 'user' && window.__onlineMod && window.__myOnlineColor === game.turn()) {
    const newFen = game.fen();
    const nextTurn = game.turn(); // turn AFTER our move
    window.__onlineMod.makeMove(newFen, nextTurn).catch(e => {
      console.error('[Online] Failed to send move:', e);
      toast('Failed to sync move: ' + e.message, true);
    });
  }

  return plies[plies.length - 1];
}

function checkEnd() {
  if (game.in_checkmate()) return finish((game.turn() === 'w' ? 'b' : 'w') === playerColor ? 'win' : 'loss', 'checkmate');
  if (game.in_stalemate()) return finish('draw', 'stalemate');
  if (game.in_threefold_repetition()) return finish('draw', 'threefold repetition');
  if (game.insufficient_material()) return finish('draw', 'insufficient material');
  if (+game.fen().split(' ')[4] >= 100) return finish('draw', 'the 50-move rule');
  return false;
}

function finish(outcome, reason) {
  if (phase === 'over') return true;
  stopClock();
  phase = 'over';
  thinking = false;
  botReq++;
  premoves = [];
  selected = null;
  targets = [];
  hintMove = null;
  hintBusy = false;
  promoOpen = false;
  $('#promo').classList.remove('show');

  // Online multiplayer: notify Supabase of game end
  if (window.__onlineMod) {
    if (outcome === 'draw') {
      window.__onlineMod.endInDraw().catch(e => console.error('[Online] Draw error:', e));
    } else if (reason === 'resignation') {
      window.__onlineMod.resign().catch(e => console.error('[Online] Resign error:', e));
    } else if (outcome === 'win') {
      // Local win (opponent lost) - the winner is determined by whose turn it is
      // Actually, the online module handles winner based on who resigned
    }
  }

  const bn = curBot.name;
  const sub = reason === 'resignation' ? 'You resigned' :
              reason === 'timeout' ? (outcome === 'win' ? bn + ' ran out of time' : 'You ran out of time') :
              reason === 'agreement' ? 'by agreement' :
              outcome === 'draw' ? 'by ' + reason :
              outcome === 'win' ? bn + ' was checkmated' : 'You were checkmated';

  result = { outcome, reason, title: outcome === 'win' ? 'You Won!' : outcome === 'loss' ? 'You Lost' : 'Draw', sub };
  setTimeout(() => sfx(outcome === 'win' ? 'win' : outcome === 'loss' ? 'loss' : 'draw'), 380);
  say(outcome === 'win' ? 'lose' : outcome === 'loss' ? 'win' : 'draw', { force: true });
  renderAll();
  return true;
}

function pickBook() {
  const n = plies.length;
  if (n >= 2 + Math.floor(curBot.elo / 250)) return null;
  if (Math.random() > Math.min(0.95, 0.4 + curBot.elo / 2400)) return null;
  const opts = bookNext.get(histKey(n));
  if (!opts) return null;
  const c = game.moves({ verbose: true }).filter(m => opts.has(stripSan(m.san)));
  return c.length ? rnd(c) : null;
}

async function botTurn() {
  if (phase !== 'playing' || game.game_over() || game.turn() === playerColor) return;
  const my = ++botReq, ep = epoch;
  thinking = true;
  renderBars();
  renderPanelState();

  const t0 = performance.now();
  let mv = pickBook(), booked = !!mv;
  if (!mv) {
    const r = await ask(botW, {
      type: 'bot',
      elo: curBot.elo,
      botId: curBot.id,
      moves: plies.map(p => p.from + p.to + (p.promotion || ''))
    }, 14000);
    if (my !== botReq || ep !== epoch) return;
    if (r && r.from) {
      mv = game.moves({ verbose: true }).find(m => m.from === r.from && m.to === r.to && (m.promotion || '') === (r.promo || ''));
    }
    if (!mv) mv = rnd(game.moves({ verbose: true }));
  }

  const wait = Math.max(0, (booked ? 420 : 500) + Math.random() * 600 - (performance.now() - t0));
  await sleep(wait);
  if (my !== botReq || ep !== epoch || phase !== 'playing') return;

  thinking = false;
  commitMove(mv, 'bot');
  if (checkEnd()) return;

  renderBars();
  renderPanelState();
  await sleep(70);
  runPremoves();
}

async function runPremoves() {
  if (phase !== 'playing' || !premoves.length || game.turn() !== playerColor) return;
  const ep = epoch, pm = premoves[0];
  const ok = game.moves({ verbose: true }).some(m => m.from === pm.from && m.to === pm.to);
  if (!ok) {
    premoves = [];
    render();
    sfx('error');
    return;
  }
  await sleep(100);
  if (ep !== epoch || phase !== 'playing' || premoves[0] !== pm) return;
  premoves.shift();
  commitMove({ from: pm.from, to: pm.to, promotion: pm.promotion || 'q' }, 'user');
  if (checkEnd()) return;
  botTurn();
}

function finishUserMove(obj, o) {
  selected = null;
  targets = [];
  const rec = commitMove(obj, 'user', { noAnim: o && o.drag });
  if (!rec) return;
  if (checkEnd()) return;
  botTurn();
}

function attemptMove(from, to, o) {
  hintMove = null;
  if (game.turn() === playerColor) {
    const c = game.moves({ square: from, verbose: true }).filter(m => m.to === to);
    if (!c.length) { selected = null; targets = []; render(); return; }
    if (c[0].flags.indexOf('p') > -1) {
      if (autoQueen) {
        finishUserMove({ from, to, promotion: 'q' }, o);
      } else {
        openPromo(to, pr => finishUserMove({ from, to, promotion: pr }, o));
      }
      return;
    }
    finishUserMove({ from, to }, o);
  } else {
    if (!targets.some(t => t.to === to)) { selected = null; targets = []; render(); return; }
    premoves.push({ from, to, promotion: 'q' });
    selected = null;
    targets = [];
    sfx('premove');
    render();
    say('premove');
  }
}

function cancelPremoves() {
  const had = premoves.length || selected || hintMove || customArrows.length || Object.keys(customHighlights).length;
  premoves = [];
  selected = null;
  targets = [];
  hintMove = null;
  customArrows = [];
  customHighlights = {};
  if (promoOpen) { promoOpen = false; $('#promo').classList.remove('show'); }
  if (had) { render(); sfx('premove'); }
}

function select(sq) {
  const vg = virtualGame(), seen = new Set();
  selected = sq;
  targets = [];
  vg.moves({ square: sq, verbose: true }).forEach(m => {
    if (seen.has(m.to)) return;
    seen.add(m.to);
    targets.push({ to: m.to, cap: !!m.captured || m.flags.indexOf('e') > -1 });
  });
  render();
}

function openPromo(to, cb) {
  promoOpen = true;
  const el = $('#promo'), xy = sqToXY(to), down = xy.row === 0;
  el.innerHTML = ['q', 'n', 'r', 'b'].map((t, i) =>
    '<div class="pp" data-t="' + t + '" style="left:calc(var(--sq)*' + xy.col + ');top:calc(var(--sq)*' + (down ? xy.row + i : xy.row - i) + ')">' +
    pieceSvg(playerColor, t) +
    '</div>'
  ).join('');
  el.classList.add('show');
  el.onclick = e => {
    const pp = e.target.closest('.pp');
    promoOpen = false;
    el.classList.remove('show');
    if (pp) cb(pp.dataset.t);
    else { selected = null; targets = []; render(); }
  };
}

function goTo(n) {
  if (!plies.length && n === 0) return;
  viewIndex = Math.max(0, Math.min(plies.length, n));
  selected = null;
  targets = [];
  render();
  renderMoves();
  renderBars();
  updateEval();
  updateOpening();
}

/* =====================================================================
   Hint, Takeback, Draw, Resign, Flip
   ===================================================================== */
async function useHint() {
  if (phase !== 'playing' || hintBusy) return;
  if (game.turn() !== playerColor) {
    toast('Wait for your turn to ask for a hint.');
    return;
  }
  if (!diamond) {
    if (freeHints <= 0) { if (!gateCheck('Unlimited Hints', 'diamond')) return; }
    freeHints--;
  }
  if (viewIndex !== plies.length) goTo(plies.length);
  hintBusy = true;
  renderPanelState();
  say('hint', { force: true });
  const ep = epoch, n = plies.length;
  const r = await ask(anaW, { type: 'analyze', fen: game.fen(), depth: 6, time: 1200 });
  hintBusy = false;
  if (ep === epoch && plies.length === n && phase === 'playing' && r.best) {
    hintMove = r.best;
    renderArrows();
  }
  renderPanelState();
}

function doTakeback() {
  const n = takebackPlan();
  if (!n) return;
  if (!diamond) {
    if (freeTakes <= 0) { if (!gateCheck('Unlimited Takebacks', 'diamond')) return; }
    freeTakes--;
  }
  epoch++;
  botReq++;
  thinking = false;
  premoves = [];
  hintMove = null;
  hintBusy = false;
  selected = null;
  targets = [];
  customArrows = [];
  customHighlights = {};

  for (let i = 0; i < n; i++) {
    game.undo();
    plies.pop();
  }
  evals.length = plies.length + 1;
  viewIndex = plies.length;
  say('takeback', { force: true });
  sfx('move');
  renderAll();
  if (game.turn() !== playerColor) botTurn();
}

function offerDraw() {
  if (phase !== 'playing') return;

  // Online multiplayer
  if (window.__onlineMod) {
    window.__onlineMod.offerDraw();
    // For online, we just notify - the actual draw acceptance would be a separate flow
    toast('Draw offer sent to opponent');
    return;
  }

  const cp = evals[plies.length] ? evals[plies.length].cp : 0;
  const be = playerColor === 'w' ? -cp : cp;
  if (plies.length >= 16 && (be <= -60 || (Math.abs(cp) < 50 && plies.length >= 60))) {
    say('drawAccept', { force: true });
    setTimeout(() => finish('draw', 'agreement'), 600);
  } else {
    say('drawDecline', { force: true });
    toast(curBot.name + ' declined your draw offer.');
  }
}

function flipBoard() {
  orientation = orientation === 'w' ? 'b' : 'w';
  selected = null;
  targets = [];
  render();
  renderBars();
  updateEval();
}

/* =====================================================================
   Review & Stats Analysis View
   ===================================================================== */
function reviewStats() {
  const st = { w: { acc: [], cnt: {} }, b: { acc: [], cnt: {} } };
  let pending = 0;
  plies.forEach(p => {
    if (!p.cls) { pending++; return; }
    const s = st[p.color];
    s.cnt[p.cls] = (s.cnt[p.cls] || 0) + 1;
    s.acc.push(p.acc);
  });
  const avg = a => a.length ? (a.reduce((x, y) => x + y, 0) / a.length).toFixed(1) : '85.0';
  return { w: st.w, b: st.b, pending, accW: avg(st.w.acc), accB: avg(st.b.acc) };
}

function breakdownHtml(locked) {
  const rs = reviewStats(), me = playerColor, bo = me === 'w' ? 'b' : 'w';
  const keys = ['brilliant', 'great', 'best', 'book', 'inaccuracy', 'mistake', 'blunder'];
  const rows = keys.map(k =>
    '<tr>' +
    '<td><div class="bl"><i>' + badgeSVG(k) + '</i>' + BADGE[k].n + '</div></td>' +
    '<td>' + (locked ? (k.length % 3 + 1) : (rs[me].cnt[k] || 0)) + '</td>' +
    '<td>' + (locked ? (k.length % 2 + 1) : (rs[bo].cnt[k] || 0)) + '</td>' +
    '</tr>'
  ).join('');

  return '<div class="brk' + (locked ? ' locked' : '') + '">' +
    '<h4><span>Accuracy Breakdown</span>' +
    (!locked && rs.pending ? '<span style="color:#81B64C;text-transform:none">Analyzing (' + rs.pending + ')</span>' : '') +
    '</h4>' +
    '<table>' +
    '<tr class="acc"><td>Accuracy</td><td>' + (locked ? '89.4' : rs[me === 'w' ? 'accW' : 'accB']) + '%</td><td>' + (locked ? '91.8' : rs[me === 'w' ? 'accB' : 'accW']) + '%</td></tr>' +
    rows +
    '</table>' +
    (locked ? '<div class="lockov" id="brkLock"><div class="pill">' + ICON.lock.replace('<svg', '<svg width="14" height="14"') + ' Unlock with Diamond</div><b>See your exact accuracy breakdown</b></div>' : '') +
    '</div>';
}

function renderOver() {
  const box = $('#gameover');
  if (phase !== 'over' || overDismissed || !result) {
    box.classList.remove('show');
    box.innerHTML = '';
    return;
  }
  const r = result;
  box.innerHTML = '<div class="goCard ' + r.outcome + '">' +
    '<button class="goX" id="goX" title="Close"></button>' +
    '<div class="goHead"><div class="goTitle">' + r.title + '</div><div class="goSub">' + r.sub + '</div></div>' +
    '<div class="goPl">' +
    '<div><div class="pav' + (diamond ? ' dia' : '') + '">' + userAvatar() + '</div><small>' + USER_NAME + '</small></div>' +
    '<div class="vs">vs</div>' +
    '<div><div class="pav">' + avatar(curBot) + '</div><small>' + curBot.name + '</small></div>' +
    '</div>' +
    breakdownHtml(!diamond) +
    '<div class="goBtns">' +
    '<button class="btn-green" id="goRematch">Rematch</button>' +
    '<button class="btn-gray" id="goNew">New Bot</button>' +
    '</div>' +
    '</div>';

  box.classList.add('show');
  $('#goX').onclick = () => { overDismissed = true; renderOver(); };
  $('#goRematch').onclick = startGame;
  $('#goNew').onclick = toSetup;
  const lk = $('#brkLock');
  if (lk) lk.onclick = () => gateCheck('Accuracy Breakdown', 'diamond');
}

function openGameReview() {
  overDismissed = true;
  renderOver();
  phase = 'review';
  showView();
  renderReviewView();
}

function renderReviewView() {
  $('#reviewBreakdownContainer').innerHTML = breakdownHtml(!diamond);
  const lk = $('#reviewBreakdownContainer #brkLock');
  if (lk) lk.onclick = () => gateCheck('Accuracy Breakdown', 'diamond');

  // Draw evaluation SVG chart
  renderEvalChart();

  // Coach Feedback
  updateCoachMessage();
}

function renderEvalChart() {
  const svg = $('#evalChart');
  if (!svg) return;
  const W = 300, H = 80, mid = H / 2;
  const count = Math.max(plies.length, 1);
  const step = W / count;

  let pathD = 'M0,' + mid;
  const points = [];

  for (let i = 0; i <= plies.length; i++) {
    const cp = evals[i] ? evals[i].cp : 0;
    const clamped = Math.max(-1000, Math.min(1000, cp));
    const y = mid - (clamped / 1000) * (H * 0.45);
    const x = i * step;
    pathD += ' L' + x + ',' + y;
    points.push({ x, y, i, cp });
  }

  svg.innerHTML = '<defs>' +
    '<linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">' +
    '<stop offset="0%" stop-color="#81B64C" stop-opacity="0.4"/>' +
    '<stop offset="50%" stop-color="#81B64C" stop-opacity="0.05"/>' +
    '<stop offset="50%" stop-color="#CA3431" stop-opacity="0.05"/>' +
    '<stop offset="100%" stop-color="#CA3431" stop-opacity="0.4"/>' +
    '</linearGradient>' +
    '</defs>' +
    '<line x1="0" y1="' + mid + '" x2="' + W + '" y2="' + mid + '" stroke="#403d39" stroke-width="1" stroke-dasharray="3,3"/>' +
    '<path d="' + pathD + '" fill="none" stroke="#81B64C" stroke-width="2" stroke-linecap="round"/>' +
    points.map(pt => '<circle cx="' + pt.x + '" cy="' + pt.y + '" r="' + (pt.i === viewIndex ? '4' : '2') + '" fill="' + (pt.i === viewIndex ? '#fff' : '#81B64C') + '" class="chartDot" data-i="' + pt.i + '"/>').join('');

  svg.onclick = e => {
    const rc = svg.getBoundingClientRect();
    const clickX = ((e.clientX - rc.left) / rc.width) * W;
    const closest = points.reduce((prev, curr) => Math.abs(curr.x - clickX) < Math.abs(prev.x - clickX) ? curr : prev, points[0]);
    if (closest) {
      goTo(closest.i);
      renderReviewView();
    }
  };
}

function updateCoachMessage() {
  const p = viewIndex > 0 ? plies[viewIndex - 1] : null;
  const ev = evals[viewIndex];
  if (!p) {
    $('#coachHeadline').textContent = 'Opening Position';
    $('#coachMessage').textContent = 'The board is balanced. Both sides are developing their pieces.';
    $('#coachShowBest').classList.add('hidden');
    return;
  }

  const cp = ev ? (ev.cp / 100).toFixed(1) : '0.0';
  $('#chartEvalText').textContent = (ev && ev.cp > 0 ? '+' : '') + cp;

  if (p.cls === 'brilliant') {
    $('#coachHeadline').textContent = 'Brilliant Move!';
    $('#coachMessage').textContent = p.who === 'user' ? 'Incredible sacrifice! You found the sharpest tactical continuation!' : curBot.name + ' unleashed a stunning tactical combination.';
  } else if (p.cls === 'best' || p.cls === 'great') {
    $('#coachHeadline').textContent = 'Best Move Found';
    $('#coachMessage').textContent = 'This was the top engine move, maximizing pressure and active play.';
  } else if (p.cls === 'blunder') {
    $('#coachHeadline').textContent = 'Blunder Alert';
    $('#coachMessage').textContent = (p.who === 'user' ? 'This move gave away significant advantage. ' : curBot.name + ' made a serious mistake. ') +
      (ev && ev.best ? 'Better was ' + ev.best.from + ' to ' + ev.best.to + '.' : '');
    $('#coachShowBest').classList.remove('hidden');
    $('#coachShowBest').onclick = () => {
      if (ev && ev.best) {
        hintMove = ev.best;
        renderArrows();
      }
    };
    return;
  } else if (p.cls === 'mistake') {
    $('#coachHeadline').textContent = 'Mistake';
    $('#coachMessage').textContent = 'An inaccurate tactical choice that lets the opponent take the initiative.';
  } else {
    $('#coachHeadline').textContent = 'Solid Play';
    $('#coachMessage').textContent = 'A normal development or prophylactic move keeping the game in balance.';
  }
  $('#coachShowBest').classList.add('hidden');
}

/* =====================================================================
   Input Handling: Click, Drag, Right-click Arrows & Highlights
   ===================================================================== */
let rClickStart = null;

function onDown(e) {
  try { getAudio(); } catch (x) {}

  // Right-click drawing
  if (e.button === 2) {
    const sq = squareFromXY(e.clientX, e.clientY);
    if (sq) rClickStart = { sq, x: e.clientX, y: e.clientY };
    e.preventDefault();
    return;
  }

  if (e.button !== 0) return;

  // Clear right-click drawings on left click
  if (customArrows.length || Object.keys(customHighlights).length) {
    customArrows = [];
    customHighlights = {};
    render();
  }

  if (!canMove()) return;
  const sq = squareFromXY(e.clientX, e.clientY);
  if (!sq) return;

  if (selected && targets.some(t => t.to === sq)) {
    attemptMove(selected, sq, {});
    return;
  }

  const vg = virtualGame(), p = vg.get(sq);
  if (p && p.color === playerColor) {
    const was = selected === sq;
    select(sq);
    drag = { from: sq, x: e.clientX, y: e.clientY, started: false, piece: p, was, ghost: null };
    e.preventDefault();
  } else {
    selected = null;
    targets = [];
    render();
  }
}

function onMove(e) {
  if (!drag) return;
  if (!drag.started) {
    if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 4) return;
    drag.started = true;
    const g = document.createElement('div');
    g.className = 'ghost';
    g.style.width = g.style.height = (sqPx() * 0.94) + 'px';
    g.innerHTML = pieceSvg(drag.piece.color, drag.piece.type);
    document.body.appendChild(g);
    drag.ghost = g;
    render();
  }
  drag.ghost.style.left = e.clientX + 'px';
  drag.ghost.style.top = e.clientY + 'px';
}

function onUp(e) {
  // Handle right click arrow release
  if (e.button === 2) {
    if (rClickStart) {
      const toSq = squareFromXY(e.clientX, e.clientY);
      if (toSq) {
        if (toSq === rClickStart.sq) {
          // Toggle highlight circle
          const colors = ['r', 'g', 'y'];
          const cur = customHighlights[toSq];
          if (!cur) customHighlights[toSq] = 'r';
          else if (cur === 'r') customHighlights[toSq] = 'g';
          else if (cur === 'g') customHighlights[toSq] = 'y';
          else delete customHighlights[toSq];
        } else {
          // Add or remove arrow
          const idx = customArrows.findIndex(a => a.from === rClickStart.sq && a.to === toSq);
          if (idx >= 0) customArrows.splice(idx, 1);
          else customArrows.push({ from: rClickStart.sq, to: toSq, color: '#e58f2a' });
        }
        render();
      }
      rClickStart = null;
    }
    return;
  }

  if (!drag) return;
  const d = drag;
  drag = null;
  if (d.ghost) d.ghost.remove();

  if (d.started) {
    const to = squareFromXY(e.clientX, e.clientY);
    if (to && to !== d.from && targets.some(t => t.to === to)) attemptMove(d.from, to, { drag: true });
    else render();
  } else if (d.was) {
    selected = null;
    targets = [];
    render();
  }
}

/* =====================================================================
   Layout, Sizing & Initialization
   ===================================================================== */
function layout() {
  const H = window.innerHeight, W = window.innerWidth;
  const isMobile = W <= 768;
  const navW = isMobile ? 0 : (W <= 980 ? 68 : 160);
  const panelW = isMobile ? 0 : 420;
  const availH = H - 52 * 2 - (isMobile ? 80 : 32);
  const availW = W - navW - panelW - 48;
  const size = Math.floor(Math.max(34, Math.min(availH, availW)) / 8);
  document.documentElement.style.setProperty('--sq', size + 'px');
}

function init() {
  document.body.dataset.theme = boardTheme;
  layout();
  buildBoard();
  initWorkers();
  buildBotGrid();
  buildColorPick();
  renderAds();

  playerColor = colorChoice === 'b' ? 'b' : 'w';
  orientation = playerColor;

  say('start', { force: true });
  renderAll();

  window.addEventListener('resize', () => {
    layout();
    if (drag && drag.ghost) drag.ghost.style.width = drag.ghost.style.height = (sqPx() * 0.94) + 'px';
  });

  const bw = $('#boardwrap');
  bw.addEventListener('pointerdown', onDown);
  window.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);
  window.addEventListener('pointercancel', () => {
    if (drag) { if (drag.ghost) drag.ghost.remove(); drag = null; render(); }
  });
  bw.addEventListener('contextmenu', e => e.preventDefault());

  // Keyboard navigation & shortcuts
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (modalOpen()) closeModal();
      else cancelPremoves();
      return;
    }
    if (modalOpen() || /INPUT|TEXTAREA/.test(e.target.tagName)) return;

    if (e.key === 'ArrowLeft') { goTo(viewIndex - 1); e.preventDefault(); }
    else if (e.key === 'ArrowRight') { goTo(viewIndex + 1); e.preventDefault(); }
    else if (e.key === 'ArrowUp' || e.key === 'Home') { goTo(0); e.preventDefault(); }
    else if (e.key === 'ArrowDown' || e.key === 'End') { goTo(plies.length); e.preventDefault(); }
    else if (e.key === 'f' || e.key === 'F') { flipBoard(); }
    else if (e.key === 'h' || e.key === 'H') { useHint(); }
    else if (e.key === 't' || e.key === 'T') { doTakeback(); }
  });

  $('#modalRoot').addEventListener('click', e => {
    if (e.target.id === 'modalRoot' || e.target.closest('[data-close]')) closeModal();
  });

  document.addEventListener('click', e => {
    if (e.target.closest('[data-ad]')) gateCheck('Premium Features', 'diamond');
  });

  $('#nav').addEventListener('click', e => {
    const n = e.target.closest('.ni');
    if (n && n.dataset.nav !== 'Play') toast(' ' + n.dataset.nav + ' is a separate tab  this page is dedicated to Play vs Computer!');
  });

  $('#botGrid').addEventListener('click', e => {
    const el = e.target.closest('.bot');
    if (!el) return;
    const b = BOTS.find(x => x.id === el.dataset.id);
    if (isLocked(b)) {
      const tier = b.elo >= 3200 ? 'platinum' : 'diamond';
      if (!gateCheck(b.name + ' (' + b.elo + ' Elo)', tier)) return;
    }
    curBot = b;
    buildBotGrid();
    showView();
    say('start', { force: true });
    renderBars();
  });

  $('#colorPick').addEventListener('click', e => {
    const el = e.target.closest('.cbtn');
    if (!el) return;
    colorChoice = el.dataset.c;
    if (phase === 'setup') {
      playerColor = colorChoice === 'b' ? 'b' : 'w';
      orientation = playerColor;
      render();
      renderBars();
      updateEval();
    }
    buildColorPick();
  });

  $('#timePick').addEventListener('click', e => {
    const el = e.target.closest('.tbtn');
    if (!el) return;
    $$('#timePick .tbtn').forEach(b => b.classList.remove('sel'));
    el.classList.add('sel');
    const val = el.dataset.tc;
    if (val.indexOf('|') > -1) {
      const parts = val.split('|');
      timeChoice = parseInt(parts[0], 10);
      timeIncrement = parseInt(parts[1], 10);
    } else {
      timeChoice = parseInt(val, 10);
      timeIncrement = 0;
    }
    store.set('time_choice', timeChoice);
    updateClockDisplay();
  });

  $('#btnPlay').onclick = startGame;
  $('#btnHint').onclick = useHint;
  $('#btnTake').onclick = doTakeback;
  $('#btnDraw').onclick = offerDraw;
  $('#btnResign').onclick = () => {
    if (phase === 'playing') {
      const msg = window.__onlineMod
        ? 'Resign this online game?'
        : 'Resigning will register as a loss against ' + curBot.name + '.';
      openConfirm('Resign this game?', msg, 'Resign', () => finish('loss', 'resignation'));
    }
  };
  $('#btnFlip').onclick = flipBoard;
  $('#btnSound').onclick = () => {
    soundOn = !soundOn;
    store.set('sound', soundOn ? '1' : '0');
    renderPanelState();
    if (soundOn) { try { getAudio(); } catch (x) {} sfx('move'); }
  };
  $('#btnTools').onclick = openTools;
  $('#btnWallet').onclick = openWalletHub;
  $('#btnSettings').onclick = openSettings;

  $('#pRematch').onclick = startGame;
  $('#pNew').onclick = toSetup;
  $('#pReview').onclick = openGameReview;
  $('#revBack').onclick = () => { phase = 'playing'; showView(); renderAll(); };

  $('#nFirst').onclick = () => goTo(0);
  $('#nPrev').onclick = () => goTo(viewIndex - 1);
  $('#nNext').onclick = () => goTo(viewIndex + 1);
  $('#nLast').onclick = () => goTo(plies.length);

  $('#moves').addEventListener('click', e => {
    const c = e.target.closest('.mc[data-i]');
    if (c) goTo(+c.dataset.i + 1);
  });

  // Mobile Tabs
  $('#mobileTabs').addEventListener('click', e => {
    const tab = e.target.closest('.mTab');
    if (!tab) return;
    $$('.mTab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const kind = tab.dataset.tab;
    if (kind === 'board') {
      $('#center').scrollIntoView({ behavior: 'smooth' });
    } else if (kind === 'moves' || kind === 'bot') {
      $('#panel').scrollIntoView({ behavior: 'smooth' });
    } else if (kind === 'review') {
      openGameReview();
      $('#panel').scrollIntoView({ behavior: 'smooth' });
    }
  });

  if (typeof Chess === 'undefined') {
    toast('Loading chess.js engine failed. Please check network.');
  }

  // Render user profile in nav
  renderUserProfile();
}

// Export init for dynamic import after auth
export { init };

/* =====================================================================
   LEARN PAGE
   ===================================================================== */
const LESSONS = [
  { id: 'l01', name: 'The Basics of Chess',   emoji: '♟️', desc: 'Piece movement, board setup, the goal of chess.', tier: 'free',     cat: 'Beginner',   progress: 100 },
  { id: 'l02', name: 'Basic Checkmates',       emoji: '👑', desc: 'King & Queen, King & Rook, Back-rank mates.', tier: 'free',       cat: 'Beginner',   progress: 60  },
  { id: 'l03', name: 'Opening Principles',     emoji: '📖', desc: 'Control the center, develop pieces, castle early.', tier: 'free', cat: 'Beginner',   progress: 30  },
  { id: 'l04', name: 'Forks & Skewers',        emoji: '⚡', desc: 'Attack two pieces at once to win material.',  tier: 'free',        cat: 'Tactics',    progress: 0   },
  { id: 'l05', name: 'Pins & Discoveries',     emoji: '📌', desc: 'Restrict opponent pieces, unleash hidden attacks.', tier: 'gold',   cat: 'Tactics',    progress: 0   },
  { id: 'l06', name: 'Rook Endgames',          emoji: '🏰', desc: 'King activity, rook behind passed pawns, Lucena.', tier: 'gold',   cat: 'Endgames',   progress: 0   },
  { id: 'l07', name: 'Pawn Structures',        emoji: '🧱', desc: 'Isolated, doubled, passed, and backward pawns.',tier: 'gold',      cat: 'Strategy',   progress: 0   },
  { id: 'l08', name: 'The Sicilian Defense',   emoji: '🛡️', desc: '1.e4 c5 — the most popular opening at all levels.', tier: 'diamond', cat: 'Openings', progress: 0   },
  { id: 'l09', name: 'The Ruy López',          emoji: '🎯', desc: '1.e4 e5 2.Nf3 Nc6 3.Bb5 — Spanish Opening deep dive.', tier: 'diamond', cat: 'Openings', progress: 0 },
  { id: 'l10', name: 'Queen\'s Gambit',        emoji: '♛', desc: '1.d4 d5 2.c4 — positional masterclass from white.', tier: 'diamond', cat: 'Openings',  progress: 0   },
  { id: 'l11', name: 'Prophylaxis & Plans',    emoji: '🧠', desc: 'Think like Magnus — prevent threats before they happen.', tier: 'diamond', cat: 'Strategy', progress: 0 },
  { id: 'l12', name: 'AI Personalized Training', emoji: '🤖', desc: 'Adaptive lessons built from your game history.', tier: 'platinum', cat: 'Elite',   progress: 0   },
  { id: 'l13', name: 'GM Game Analysis',       emoji: '🏆', desc: 'Annotated GM games: Fischer, Kasparov, Carlsen.',tier: 'platinum',   cat: 'Elite',    progress: 0   },
  { id: 'l14', name: 'Opening Repertoire Builder', emoji: '🗺️', desc: 'Build your own opening tree with AI suggestions.', tier: 'platinum', cat: 'Elite', progress: 0 },
];

function renderLearnPage() {
  const curTier = getCurrentTier();
  const tierOrder = ['free','gold','diamond','platinum'];

  const categories = [...new Set(LESSONS.map(l => l.cat))];
  let html2 = '';
  categories.forEach(cat => {
    html2 += '<h3 style="font-size:14px;font-weight:800;color:var(--mut);text-transform:uppercase;letter-spacing:0.08em;margin:0 0 10px;">' + cat + '</h3>';
    html2 += '<div class="lesson-grid" style="margin-bottom:24px;">';
    LESSONS.filter(l => l.cat === cat).forEach(lesson => {
      const hasAccess = tierOrder.indexOf(curTier) >= tierOrder.indexOf(lesson.tier);
      const tierLabel = lesson.tier === 'free' ? 'Free' : lesson.tier.charAt(0).toUpperCase() + lesson.tier.slice(1);
      const tierCls   = { free:'fr', gold:'gd', diamond:'dm', platinum:'pt' }[lesson.tier] || 'fr';
      const prog = lesson.progress;
      const bgGrad = { beginner:'135deg,#1a3a2a,#2a4a2a', tactics:'135deg,#2a1a3a,#3a2a1a', endgames:'135deg,#1a2a3a,#0a1a2a', strategy:'135deg,#2a1a1a,#3a2a0a', openings:'135deg,#1a1a3a,#2a0a2a', elite:'135deg,#2a2a0a,#1a1a0a' }[cat.toLowerCase()] || '135deg,#1f1e1c,#2a2724';

      html2 += '<div class="lesson-card" onclick="openLesson(\'' + lesson.id + '\')">' +
        '<div class="lc-thumb" style="background:linear-gradient(' + bgGrad + ')">' +
        '<span style="filter:drop-shadow(0 2px 6px rgba(0,0,0,0.5))">' + lesson.emoji + '</span>' +
        (!hasAccess ? '<div class="lc-lock">🔒</div>' : '') +
        (prog > 0 && prog < 100 ? '<div style="position:absolute;bottom:0;left:0;right:0;height:3px;background:#1a1917;"><div style="width:' + prog + '%;height:100%;background:var(--green);"></div></div>' : '') +
        (prog === 100 ? '<div style="position:absolute;top:6px;right:6px;background:#34d399;border-radius:50%;width:20px;height:20px;display:flex;align-items:center;justify-content:center;font-size:12px;">✓</div>' : '') +
        '</div>' +
        '<div class="lc-body">' +
        '<div class="lc-name">' + lesson.name + '</div>' +
        '<div class="lc-desc">' + lesson.desc + '</div>' +
        '<span class="lc-tier ' + tierCls + '">' + tierLabel + '</span>' +
        '</div>' +
        '</div>';
    });
    html2 += '</div>';
  });

  const lb = $('#learnBody');
  if (lb) lb.innerHTML = html2;

  // Show streak badge
  const streak = parseInt(store.get('learn_streak') || '0', 10);
  const sb = $('#learnStreakBadge'), sn = $('#learnStreakNum');
  if (sb && sn && streak > 0) { sb.style.display = ''; sn.textContent = streak; }
}

function openLesson(id) {
  const lesson = LESSONS.find(l => l.id === id);
  if (!lesson) return;
  const tierOrder = ['free','gold','diamond','platinum'];
  const hasAccess = tierOrder.indexOf(getCurrentTier()) >= tierOrder.indexOf(lesson.tier);
  if (!hasAccess) {
    openDiamond('📚 ' + lesson.name, lesson.tier === 'gold' ? 'gold' : lesson.tier === 'platinum' ? 'platinum' : 'diamond');
    return;
  }
  // Simulate lesson completion
  lesson.progress = Math.min(100, lesson.progress + 25);
  if (lesson.progress >= 100) {
    // Update streak
    const streak = parseInt(store.get('learn_streak') || '0', 10) + 1;
    store.set('learn_streak', String(streak));
  }
  toast('📚 ' + lesson.name + ' — lesson started! (' + lesson.progress + '% complete)');
  renderLearnPage();
}

/* =====================================================================
   PUZZLE PAGE
   ===================================================================== */
const PUZZLES_DB = [
  { id:'p01', fen:'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4', solution:['f3g5','f6e4'], themes:['Fork','Winning Material'], rating:950,  title:'Knight Fork!' },
  { id:'p02', fen:'r2qkb1r/ppp2ppp/2np1n2/4p1B1/2B1P3/3P1N2/PPP2PPP/R2QK2R b KQkq - 1 7', solution:['f6e4','g5d8'], themes:['Pin','Skewer'], rating:1050, title:'The Bishop Pin' },
  { id:'p03', fen:'rnb1kbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2', solution:['d1h5','e8e7','h5e5'], themes:['Quick Attack','Scholars Mate'], rating:800, title:'Scholar\'s Setup' },
  { id:'p04', fen:'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3', solution:['f1b5','a7a6','b5c6'], themes:['Opening','Tempo'],rating:1100, title:'Ruy Lopez Bite' },
  { id:'p05', fen:'6k1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1', solution:['e1e8'], themes:['Back Rank','Checkmate'],rating:700, title:'Back Rank Mate' },
  { id:'p06', fen:'r2q1rk1/ppp1bppp/2np1n2/4p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 8', solution:['c4f7','f8f7','d1b3'], themes:['Sacrifice','Greek Gift'],rating:1400, title:'Greek Gift Sac' },
  { id:'p07', fen:'4r1k1/pp3ppp/2p5/8/4N3/1P4P1/P4P1P/4R1K1 w - - 0 1', solution:['e4f6','g8h8','f6h7'], themes:['Knight','Mating Net'],rating:1600, title:'Knight Invasion' },
  { id:'p08', fen:'2bq1rk1/r4ppp/p1nppn2/1p6/3PP3/P1NB1N2/1PP2PPP/R1BQR1K1 b - - 0 1', solution:['c6d4','c3d1','d4f3'], themes:['Combination','Double Attack'],rating:1800, title:'Master Combo' },
];

let currentPuzzle = null, puzzleSolved = false, puzzleAttempt = 0;
let puzzleRating = parseInt(store.get('puzzle_rating') || '1200', 10);
let puzzleStreak = parseInt(store.get('puzzle_streak') || '0', 10);
let puzzleSolvedCount = 0;
const FREE_DAILY_PUZZLES = 5;

function renderPuzzlePage() {
  const dailyKey = 'pz_today_' + new Date().toDateString();
  let usedToday = getGateCount(dailyKey, 0);

  const pb = $('#puzzleBody'); if (!pb) return;

  currentPuzzle = PUZZLES_DB[Math.floor(Math.random() * PUZZLES_DB.length)];
  puzzleSolved = false; puzzleAttempt = 0;

  const freeTier = !diamond;
  const limited = freeTier && usedToday >= FREE_DAILY_PUZZLES;

  $('#pzRatingDisplay').textContent = puzzleRating;
  $('#pzStreakNum').textContent = puzzleStreak;

  const themes = currentPuzzle.themes.map(t => '<div class="pz-tag">' + t + '</div>').join('');
  const boardHtml = renderMiniBoard(currentPuzzle.fen);

  pb.innerHTML =
    (limited ? '<div style="background:#2a1a0a;border:1px solid var(--gold-d);border-radius:10px;padding:14px 16px;margin-bottom:16px;display:flex;align-items:center;gap:12px;">' +
      '<span style="font-size:28px;">🧩</span>' +
      '<div><b style="color:var(--gold);">Daily puzzle limit reached</b><br>' +
      '<span style="font-size:12.5px;color:#9c9a97;">Free users get ' + FREE_DAILY_PUZZLES + ' puzzles/day. Upgrade to Diamond for unlimited!</span></div>' +
      '<button class="btn-green" onclick="gateCheck(\'Unlimited Daily Puzzles\', \'diamond\')" style="margin-left:auto;padding:8px 14px;font-size:12px;white-space:nowrap;">Upgrade</button>' +
      '</div>' : '') +

    '<div class="pz-layout">' +
    '<div class="pz-board-wrap"><div class="pz-board-mini">' + boardHtml + '</div>' +
    (limited ? '<div style="position:absolute;inset:0;background:rgba(0,0,0,0.75);display:flex;align-items:center;justify-content:center;border-radius:4px;font-size:40px;">🔒</div>' : '') +
    '</div>' +
    '<div class="pz-info">' +
    '<h3 style="margin:0 0 8px;font-size:18px;font-weight:900;">' + currentPuzzle.title + '</h3>' +
    '<div class="pz-rating-pill">⭐ Puzzle Rating: <b>' + currentPuzzle.rating + '</b></div>' +
    '<div class="pz-theme-tags">' + themes + '</div>' +
    '<div class="pz-result" id="pzResult"></div>' +
    '<div class="pz-btn-row">' +
    (!limited ? '<button class="btn-green pz-hint-btn" id="btnPzSolve" style="font-size:13px;padding:10px 20px;">Show Solution</button>' : '') +
    '<button class="pz-hint-btn" id="btnPzNext">Next Puzzle ›</button>' +
    (freeTier ? '<div style="font-size:11px;color:#9c9a97;width:100%;margin-top:6px;">Puzzles today: ' + usedToday + '/' + FREE_DAILY_PUZZLES + ' <span onclick="gateCheck(\'Unlimited Puzzles\', \'diamond\')" style="color:var(--gold);cursor:pointer;">(Upgrade)</span></div>' : '') +
    '</div>' +
    '</div>' +
    '</div>';

  if (!limited) {
    setGateCount(dailyKey, usedToday + 1);
    if ($('#btnPzSolve')) $('#btnPzSolve').onclick = () => solvePuzzle();
  }
  if ($('#btnPzNext')) $('#btnPzNext').onclick = () => { puzzleSolvedCount = 0; renderPuzzlePage(); };
}

function solvePuzzle() {
  if (!currentPuzzle) return;
  puzzleSolved = true;
  puzzleRating += Math.max(5, Math.round((currentPuzzle.rating - puzzleRating) * 0.1 + 20));
  puzzleStreak++;
  store.set('puzzle_rating', puzzleRating);
  store.set('puzzle_streak', puzzleStreak);
  const r = $('#pzResult'); if (r) { r.style.color = '#34d399'; r.textContent = '✅ Solved! Best: ' + currentPuzzle.solution.join(' → '); }
  $('#pzRatingDisplay').textContent = puzzleRating;
  $('#pzStreakNum').textContent = puzzleStreak;
  if ($('#btnPzSolve')) $('#btnPzSolve').disabled = true;
  sfx('win');
  toast('🧩 Puzzle solved! Rating: ' + puzzleRating);
}

function renderMiniBoard(fen) {
  // Parse FEN and render simplified board
  const pFen = fen.split(' ')[0];
  const rows = pFen.split('/');
  const GLYPH = { 'k':'♚','q':'♛','r':'♜','b':'♝','n':'♞','p':'♟','K':'♔','Q':'♕','R':'♖','B':'♗','N':'♘','P':'♙' };
  let out = '';
  rows.forEach((row, ri) => {
    let ci = 0;
    for (const ch of row) {
      if (ch >= '1' && ch <= '8') { for (let i = 0; i < parseInt(ch,10); i++) { const light = (ri+ci)%2===0; out += '<div class="pz-sq ' + (light?'l':'d') + '"><span class="pz-pc">' + '' + '</span></div>'; ci++; } }
      else { const light = (ri+ci)%2===0; out += '<div class="pz-sq ' + (light?'l':'d') + '"><span class="pz-pc">' + (GLYPH[ch]||'') + '</span></div>'; ci++; }
    }
  });
  return out;
}

/* =====================================================================
   SOCIAL PAGE
   ===================================================================== */
const FRIENDS_DATA = [
  { name:'AlphaKnight99',  elo:1856, tier:'diamond',  online:true,  country:'🇺🇸', av:'♛' },
  { name:'SilentPawn',     elo:1420, tier:'gold',      online:true,  country:'🇯🇵', av:'♞' },
  { name:'CheckMate_Pro',  elo:2104, tier:'platinum',  online:false, country:'🇩🇪', av:'♜' },
  { name:'RookiePlayer',   elo: 980, tier:'free',      online:true,  country:'🇻🇳', av:'♟' },
  { name:'TacticalWizard', elo:1680, tier:'diamond',   online:false, country:'🇧🇷', av:'♝' },
];

const LEADERBOARD_DATA = [
  { name:'MaxEngine',    elo:2800, tier:'platinum', country:'🇷🇺' },
  { name:'CheckMate_Pro',elo:2104, tier:'platinum', country:'🇩🇪' },
  { name:'AlphaKnight99',elo:1856, tier:'diamond',  country:'🇺🇸' },
  { name:'TacticalWizard',elo:1680,tier:'diamond',  country:'🇧🇷' },
  { name:'SilentPawn',   elo:1420, tier:'gold',     country:'🇯🇵' },
  { name:'Neyako_New_VN',elo:userAccount.elo, tier:getCurrentTier(), country:'🇻🇳', isMe:true },
  { name:'RookiePlayer', elo: 980, tier:'free',     country:'🇻🇳' },
];

let socialTab = 'friends';

function renderSocialPage() {
  const tabs = document.querySelectorAll('.social-tab');
  tabs.forEach(t => { t.classList.toggle('on', t.dataset.stab === socialTab); t.onclick = () => { socialTab = t.dataset.stab; renderSocialContent(); }; });
  renderSocialContent();
}

function renderSocialContent() {
  const el = $('#socialTabContent'); if (!el) return;
  document.querySelectorAll('.social-tab').forEach(t => t.classList.toggle('on', t.dataset.stab === socialTab));

  if (socialTab === 'friends') {
    const tierColor = { free:'#9c9a97', gold:'var(--gold)', diamond:'#2ed3cb', platinum:'var(--plat)' };
    el.innerHTML = '<div class="friend-list">' +
      FRIENDS_DATA.map(f =>
        '<div class="friend-row">' +
        '<div class="friend-av" style="background:#33312d;display:flex;align-items:center;justify-content:center;font-size:24px;">' + f.av + '</div>' +
        '<div>' +
        '<div class="friend-name">' + f.country + ' ' + f.name +
          (f.tier !== 'free' ? '<span class="friend-tier" style="color:' + tierColor[f.tier] + '">' + TIERS[f.tier]?.emoji + '</span>' : '') + '</div>' +
        '<div class="friend-elo">' + f.elo + ' Elo</div>' +
        '</div>' +
        (f.online ? '<div class="online-dot" title="Online"></div>' : '<div class="offline-dot" title="Offline"></div>') +
        '<div class="friend-actions">' +
        '<button class="friend-btn" onclick="toast(\'Challenging ' + f.name + '...\')">⚔️ Challenge</button>' +
        '<button class="friend-btn" onclick="toast(\'Message sent to ' + f.name + '!\')">💬 Message</button>' +
        '</div></div>'
      ).join('') +
      '<button class="btn-gray" style="margin-top:10px;width:220px;" onclick="toast(\'Friend search coming soon!\')">+ Add Friend</button>' +
      '</div>';
  } else if (socialTab === 'leaderboard') {
    const sorted = [...LEADERBOARD_DATA].sort((a,b) => b.elo - a.elo);
    const tierColor = { free:'#9c9a97', gold:'var(--gold)', diamond:'#2ed3cb', platinum:'var(--plat)' };
    el.innerHTML = sorted.map((p, i) => {
      const rank = i + 1;
      const rnkCls = rank === 1 ? 'top1' : rank === 2 ? 'top2' : rank === 3 ? 'top3' : '';
      const rnkTxt = rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : '#' + rank;
      return '<div class="lb-row' + (p.isMe ? ' lb-me' : '') + '">' +
        '<div class="lb-rank ' + rnkCls + '">' + rnkTxt + '</div>' +
        '<div class="lb-name">' + p.country + ' ' + p.name + (p.isMe ? ' <small style="color:#1BADA6">(You)</small>' : '') + '</div>' +
        (p.tier !== 'free' && TIERS[p.tier] ? '<span style="color:' + tierColor[p.tier] + ';font-size:12px;">' + TIERS[p.tier].emoji + '</span>' : '') +
        '<div class="lb-elo">' + p.elo + ' Elo</div>' +
        '</div>';
    }).join('');
  } else if (socialTab === 'activity') {
    const acts = [
      { icon:'♟️', text:'<b>AlphaKnight99</b> won a game vs Nelson (1500 Elo)', time:'2 min ago' },
      { icon:'🧩', text:'<b>SilentPawn</b> solved 10 puzzles in a row 🔥', time:'14 min ago' },
      { icon:'💎', text:'<b>TacticalWizard</b> upgraded to <span style="color:#2ed3cb">Diamond</span> via MikraPay', time:'32 min ago' },
      { icon:'🏆', text:'<b>CheckMate_Pro</b> achieved 2100 Elo milestone!', time:'1 hr ago' },
      { icon:'📚', text:'<b>RookiePlayer</b> completed "Basic Checkmates" lesson', time:'2 hr ago' },
      { icon:'⚔️', text:'<b>AlphaKnight99</b> challenged <b>TacticalWizard</b> — Blitz 3min', time:'3 hr ago' },
      { icon:'💠', text:'<b>CheckMate_Pro</b> upgraded to <span style="color:var(--plat)">Platinum</span> via MikraPay', time:'Yesterday' },
    ];
    el.innerHTML = '<div class="activity-feed">' +
      acts.map(a => '<div class="act-row"><div class="act-icon">' + a.icon + '</div><div><div class="act-text">' + a.text + '</div><div class="act-time">' + a.time + '</div></div></div>').join('') +
      '</div>';
  }
}

/* =====================================================================
   ACCOUNT CUSTOMIZATION
   ===================================================================== */
const AVATAR_OPTIONS = ['♟','♞','♝','♜','♛','♚','🤴','👸','🧙','🦅','🐉','🦁'];
const BANNER_COLORS  = ['#2a3a1a','#1a2a3a','#2a1a3a','#3a1a1a','#1a3a2a','#2a2a0a','#0a2a2a','#2a0a2a'];
const TITLES_FREE     = ['Pawn','Knight','Rook'];
const TITLES_GOLD     = ['Bishop','Queen','King'];
const TITLES_DIAMOND  = ['Grand Champion','Chess Mastermind','Tactical Genius'];
const TITLES_PLATINUM = ['Grandmaster','Chess Legend','The Immortal'];

function openAccountCustomize() {
  const curTier = getCurrentTier();
  const curAv   = store.get('user_avatar_pick') || '♟';
  const curBg   = store.get('user_banner_pick') || '#2a3a1a';
  const curTitle= store.get('user_title_pick') || 'Pawn';

  const avHtml = AVATAR_OPTIONS.map(a =>
    '<div class="av-pick' + (curAv === a ? ' sel' : '') + '" data-av="' + a + '">' + a + '</div>'
  ).join('');

  const bnHtml = BANNER_COLORS.map(c =>
    '<div class="bn-pick' + (curBg === c ? ' sel' : '') + '" data-bn="' + c + '" style="background:' + c + ';border:2px solid ' + (curBg===c?'var(--green)':'#33312d') + ';"></div>'
  ).join('');

  const allTitles = [
    ...TITLES_FREE.map(t => ({ t, tier:'free' })),
    ...TITLES_GOLD.map(t => ({ t, tier:'gold' })),
    ...TITLES_DIAMOND.map(t => ({ t, tier:'diamond' })),
    ...TITLES_PLATINUM.map(t => ({ t, tier:'platinum' })),
  ];
  const tierOrder = ['free','gold','diamond','platinum'];
  const titHtml = allTitles.map(({t, tier}) => {
    const hasIt = tierOrder.indexOf(curTier) >= tierOrder.indexOf(tier);
    const tierColor = { free:'#9c9a97', gold:'var(--gold)', diamond:'#2ed3cb', platinum:'var(--plat)' }[tier];
    return '<div class="tt-pick' + (curTitle===t?' sel':'') + (hasIt?'':' locked-tt') + '" data-ttl="' + t + '" data-tier="' + tier + '" style="' + (hasIt?'border-color:'+tierColor+';color:'+tierColor:'') + '">' + t + '</div>';
  }).join('');

  openModal(
    '<div class="modal" style="width:460px;">' +
    '<button class="mx" data-close></button>' +
    '<h2 style="margin:0 0 16px;font-size:20px;font-weight:900;">🎨 Account Customization</h2>' +

    '<div class="acct-section">' +
    '<div class="acct-label">Avatar Piece</div>' +
    '<div class="avatar-grid" id="avGrid">' + avHtml + '</div>' +
    '</div>' +

    '<div class="acct-section">' +
    '<div class="acct-label">Profile Banner Color</div>' +
    '<div class="banner-grid" id="bnGrid">' + bnHtml + '</div>' +
    '</div>' +

    '<div class="acct-section">' +
    '<div class="acct-label">Profile Title <span style="font-size:10px;color:#666;">(tier-locked)</span></div>' +
    '<div class="title-grid" id="ttGrid">' + titHtml + '</div>' +
    '</div>' +

    '<div class="acct-section">' +
    '<div class="acct-label">Username & Elo</div>' +
    '<input class="pay-input" id="inpAcctName" value="' + userAccount.username + '" placeholder="Username" style="margin-bottom:8px;">' +
    '<input class="pay-input" id="inpAcctElo" value="' + userAccount.elo + '" placeholder="Rating" type="number" style="margin-bottom:8px;">' +
    '<input class="pay-input" id="inpAcctBio" value="' + (store.get('user_bio')||'') + '" placeholder="Bio (optional)" style="margin-bottom:0;">' +
    '</div>' +

    '<div style="display:flex;gap:10px;margin-top:16px;">' +
    '<button class="btn-green" id="btnSaveAcct" style="flex:1;">Save Changes</button>' +
    '<button class="btn-gray" data-close style="flex:1;">Cancel</button>' +
    '</div>' +
    '</div>'
  );

  $('#avGrid').onclick = e => {
    const av = e.target.closest('.av-pick'); if(!av) return;
    $$('#avGrid .av-pick').forEach(a => a.classList.remove('sel'));
    av.classList.add('sel');
  };
  $('#bnGrid').onclick = e => {
    const bn = e.target.closest('.bn-pick'); if(!bn) return;
    $$('#bnGrid .bn-pick').forEach(b => b.classList.remove('sel'));
    bn.classList.add('sel');
  };
  $('#ttGrid').onclick = e => {
    const tt = e.target.closest('.tt-pick'); if(!tt) return;
    if (tt.classList.contains('locked-tt')) {
      openDiamond('Profile Title "' + tt.dataset.ttl + '"', tt.dataset.tier);
      return;
    }
    $$('#ttGrid .tt-pick').forEach(t => t.classList.remove('sel'));
    tt.classList.add('sel');
  };

  $('#btnSaveAcct').onclick = () => {
    const selAv  = document.querySelector('#avGrid .av-pick.sel');
    const selBn  = document.querySelector('#bnGrid .bn-pick.sel');
    const selTt  = document.querySelector('#ttGrid .tt-pick.sel');
    const newName = $('#inpAcctName').value.trim() || userAccount.username;
    const newElo  = parseInt($('#inpAcctElo').value, 10) || userAccount.elo;
    const newBio  = $('#inpAcctBio').value.trim();

    if (selAv) store.set('user_avatar_pick', selAv.dataset.av);
    if (selBn) store.set('user_banner_pick', selBn.dataset.bn);
    if (selTt) store.set('user_title_pick', selTt.dataset.ttl);
    if (newBio !== undefined) store.set('user_bio', newBio);

    userAccount.username = newName;
    userAccount.elo = newElo;
    const saved = JSON.parse(store.get('mikra_user_account') || '{}');
    saved.username = newName; saved.elo = newElo;
    store.set('mikra_user_account', JSON.stringify(saved));

    closeModal();
    toast('🎨 Profile saved! ' + (selAv ? selAv.dataset.av + ' ' : '') + newName);
    renderAds();
  };
}



// Nav click handler for full pages (Play, Learn, Puzzles, Social)
document.querySelectorAll('.ni[data-nav]').forEach(el => {
  el.onclick = () => {
    document.querySelectorAll('.ni').forEach(n => n.classList.remove('active'));
    el.classList.add('active');
    const pg = el.dataset.nav;
    if (pg === 'Play') {
      ['#pageLearn','#pagePuzzles','#pageSocial'].forEach(id => { const e=$(id); if(e) e.classList.remove('show'); });
      $('#center').style.display = '';
      return;
    }
    if (pg === 'Learn') {
      ['#pagePuzzles','#pageSocial'].forEach(id => { const e=$(id); if(e) e.classList.remove('show'); });
      $('#center').style.display = 'none';
      const lp = $('#pageLearn'); if(lp) lp.classList.add('show');
      renderLearnPage();
      return;
    }
    if (pg === 'Puzzles') {
      ['#pageLearn','#pageSocial'].forEach(id => { const e=$(id); if(e) e.classList.remove('show'); });
      $('#center').style.display = 'none';
      const pp = $('#pagePuzzles'); if(pp) pp.classList.add('show');
      renderPuzzlePage();
      return;
    }
    if (pg === 'Social') {
      ['#pageLearn','#pagePuzzles'].forEach(id => { const e=$(id); if(e) e.classList.remove('show'); });
      $('#center').style.display = 'none';
      const sp = $('#pageSocial'); if(sp) sp.classList.add('show');
      renderSocialPage();
      return;
    }
    if (pg === 'Online') {
      ['#pageLearn','#pagePuzzles','#pageSocial'].forEach(id => { const e=$(id); if(e) e.classList.remove('show'); });
      $('#center').style.display = 'none';
      const op = $('#pageOnline'); if(op) op.classList.add('show');
      renderOnlinePage();
      return;
    }
  };
});

/* =====================================================================
   ONLINE MULTIPLAYER (via js/online.js dynamic import)
   ===================================================================== */
let onlineModule = null;

async function loadOnlineModule() {
  if (onlineModule) return onlineModule;
  try {
    onlineModule = await import('./online.js');
    console.log('[App] Online module loaded');
  } catch (e) {
    console.error('[App] Failed to load online module:', e);
    throw e;
  }
  return onlineModule;
}

async function renderOnlinePage() {
  const ob = $('#onlineBody');
  if (!ob) return;

  // Check if Diamond+ tier required
  const curTier = getCurrentTier();
  const tierOrder = ['free','gold','diamond','platinum'];
  if (tierOrder.indexOf(curTier) < tierOrder.indexOf('diamond')) {
    ob.innerHTML =
      '<div style="text-align:center;padding:40px 20px;">' +
      '<div style="font-size:48px;margin-bottom:16px;">🌐</div>' +
      '<h2 style="margin:0 0 12px;font-size:22px;font-weight:900;">Online Play</h2>' +
      '<p style="color:#a9a8a6;margin:0 0 24px;">Real-time multiplayer requires <b style="color:var(--diamond)">💎 Diamond</b> tier or higher.</p>' +
      '<button class="btn-green" onclick="openDiamond(\'Online Play\', \'diamond\')" style="padding:14px 28px;font-size:15px;">Upgrade to Diamond</button>' +
      '</div>';
    return;
  }

  ob.innerHTML =
    '<div class="online-lobby">' +
    '<div class="online-section">' +
    '<h3 style="margin:0 0 16px;font-size:16px;font-weight:800;color:var(--mut);text-transform:uppercase;">Create Game</h3>' +
    '<div class="input-row" style="display:flex;gap:8px;margin-bottom:12px;">' +
    '<input type="text" id="onlineRoomCode" class="pay-input" placeholder="Room code (auto-generated)" readonly style="flex:1;background:#1a1917;text-transform:uppercase;letter-spacing:2px;">' +
    '<button class="btn-green" id="btnCreateRoom" style="white-space:nowrap;">Create Room</button>' +
    '</div>' +
    '<div id="roomCreated" style="display:none;padding:12px;background:#1a2a1a;border:1px solid #2d5a2d;border-radius:8px;">' +
    '<div style="font-size:12px;color:#8b8987;margin-bottom:4px;">Share this code with a friend:</div>' +
    '<div style="display:flex;align-items:center;gap:8px;">' +
    '<code id="shareRoomCode" style="flex:1;background:#1a1917;padding:8px 12px;border-radius:6px;font-size:18px;font-weight:800;letter-spacing:4px;text-align:center;"></code>' +
    '<button class="btn-gray" id="btnCopyCode" style="white-space:nowrap;">Copy</button>' +
    '</div>' +
    '<div style="margin-top:8px;font-size:12px;color:#8b8987;">Waiting for opponent to join...</div>' +
    '</div>' +
    '</div>' +

    '<div class="online-section" style="margin-top:24px;padding-top:24px;border-top:1px solid #33312d;">' +
    '<h3 style="margin:0 0 16px;font-size:16px;font-weight:800;color:var(--mut);text-transform:uppercase;">Join Game</h3>' +
    '<div class="input-row" style="display:flex;gap:8px;">' +
    '<input type="text" id="onlineJoinCode" class="pay-input" placeholder="Enter 6-char room code" maxlength="6" style="flex:1;text-transform:uppercase;letter-spacing:2px;">' +
    '<button class="btn-green" id="btnJoinRoom" style="white-space:nowrap;">Join Room</button>' +
    '</div>' +
    '<div id="joinError" style="margin-top:8px;font-size:12px;color:#ff7a6e;display:none;"></div>' +
    '</div>' +

    '<div class="online-section" style="margin-top:24px;padding-top:24px;border-top:1px solid #33312d;">' +
    '<h3 style="margin:0 0 16px;font-size:16px;font-weight:800;color:var(--mut);text-transform:uppercase;">Active Games</h3>' +
    '<div id="activeGamesList" style="min-height:60px;"></div>' +
    '</div>' +
    '</div>';

  // Event handlers
  $('#btnCreateRoom').onclick = handleCreateRoom;
  $('#btnJoinRoom').onclick = handleJoinRoom;
  $('#btnCopyCode').onclick = () => {
    const code = $('#shareRoomCode').textContent;
    navigator.clipboard.writeText(code);
    toast('📋 Room code copied!');
  };

  // Load active games
  loadActiveGames();
}

async function handleCreateRoom() {
  const btn = $('#btnCreateRoom');
  btn.disabled = true;
  btn.textContent = 'Creating...';

  try {
    const mod = await loadOnlineModule();
    const { roomCode, gameId } = await mod.createRoom();

    $('#onlineRoomCode').value = roomCode;
    $('#roomCreated').style.display = 'block';
    $('#shareRoomCode').textContent = roomCode;
    $('#btnCreateRoom').style.display = 'none';
    btn.textContent = 'Create Room';

    // Host (White) starts game immediately
    startOnlineGame(mod, START_FEN, 'w');

    // Set up callbacks
    mod.onOpponentJoin(async () => {
      toast('✅ Opponent joined! Starting game...');
      // Fetch current game state
      try {
        const supabase = window.AuthSupabase;
        const { data: gameData } = await supabase
          .from('games')
          .select('fen, turn')
          .eq('id', mod.getGameId())
          .single();
        if (gameData) {
          setTimeout(() => startOnlineGame(mod, gameData.fen, gameData.turn), 500);
        } else {
          setTimeout(() => startOnlineGame(mod, START_FEN, 'w'), 500);
        }
      } catch (e) {
        setTimeout(() => startOnlineGame(mod, START_FEN, 'w'), 500);
      }
    });

    mod.onMove((fen, turn) => {
      // Opponent moved - handled by game logic
      console.log('[App] Opponent move received');
    });

    mod.onGameOver((winner, fen) => {
      handleOnlineGameOver(winner, fen);
    });

  } catch (e) {
    toast('Failed to create room: ' + e.message, true);
    btn.disabled = false;
    btn.textContent = 'Create Room';
  }
}

async function handleJoinRoom() {
  const code = $('#onlineJoinCode').value.trim().toUpperCase();
  const errEl = $('#joinError');
  const btn = $('#btnJoinRoom');

  if (!code || code.length !== 6) {
    errEl.textContent = 'Enter a valid 6-character room code';
    errEl.style.display = 'block';
    return;
  }

  errEl.style.display = 'none';
  btn.disabled = true;
  btn.textContent = 'Joining...';

  try {
    const mod = await loadOnlineModule();
    const { gameId, fen, turn } = await mod.joinRoom(code);

    toast('✅ Joined room! Starting game...');
    setTimeout(() => startOnlineGame(mod, fen, turn), 500);

  } catch (e) {
    errEl.textContent = e.message;
    errEl.style.display = 'block';
    btn.disabled = false;
    btn.textContent = 'Join Room';
  }
}

function startOnlineGame(mod, initialFen, initialTurn) {
  // Switch to Play view (center board)
  const playNav = document.querySelector('.ni[data-nav="Play"]');
  if (playNav) playNav.click();

  // Set up the board with the online game
  const myColor = mod.getMyColor();
  const roomCode = mod.getRoomCode();

  // Initialize the online game with the received state
  setupOnlineGame(mod, myColor, initialFen || START_FEN, initialTurn || 'w', roomCode);
}

function setupOnlineGame(mod, myColor, initialFen, initialTurn, roomCode) {
  const pTitle = $('#pTitle');
  if (pTitle) pTitle.textContent = `Online: ${roomCode} (${myColor === 'w' ? 'White' : 'Black'})`;

  toast(`🌐 Online game started! You are ${myColor === 'w' ? 'White ♔' : 'Black ♚'}`);

  // Set up online module refs
  window.__onlineMod = mod;
  window.__myOnlineColor = myColor;

  // Initialize local chess.js with the received FEN
  game = new Chess(initialFen);
  plies = [];
  evals = [];
  viewIndex = 0;
  premoves = [];
  selected = null;
  targets = [];
  hintMove = null;
  customArrows = [];
  customHighlights = {};

  // Set player color and orientation
  playerColor = myColor;
  orientation = myColor;

  // Set clocks if it's a timed game
  whiteTime = timeChoice;
  blackTime = timeChoice;

  phase = 'playing';

  // Register callback for incoming opponent moves
  mod.onMove((newFen, newTurn) => {
    if (phase !== 'playing') return;
    try {
      game.load(newFen);
      plies.length = 0;
      // Rebuild plies from FEN history if needed, or just refresh
      viewIndex = 0;
      renderAll();
      updateClockDisplay();
      say('opponentMove', { force: true });
    } catch (e) {
      console.error('[Online] Failed to apply opponent move:', e);
    }
  });

  // Register callback for game over
  mod.onGameOver((winner, fen) => {
    handleOnlineGameOver(winner, fen);
  });

  // If it's opponent's turn initially (we're black and they moved first), render
  if (initialTurn !== myColor) {
    renderAll();
  } else {
    renderAll();
  }
}

function handleOnlineGameOver(winner, fen) {
  let msg = '';
  const myColor = window.__myOnlineColor;
  if (winner === 'draw') msg = '🤝 Game drawn!';
  else if ((winner === 'white' && myColor === 'w') || (winner === 'black' && myColor === 'b')) {
    msg = '🏆 You won!';
  } else {
    msg = '😔 You lost.';
  }
  toast(msg);

  // Clean up
  if (window.__onlineMod) {
    window.__onlineMod.leaveRoom();
    window.__onlineMod = null;
    window.__myOnlineColor = null;
  }

  // Return to lobby after delay
  setTimeout(() => {
    const onlineNav = document.querySelector('.ni[data-nav="Online"]');
    if (onlineNav) onlineNav.click();
  }, 3000);
}

async function loadActiveGames() {
  try {
    const mod = await loadOnlineModule();
    const supabase = window.AuthSupabase;

    const { data, error } = await supabase
      .from('games')
      .select('id, room_code, status, white_id, black_id, created_at')
      .eq('status', 'active')
      .order('created_at', { ascending: false })
      .limit(10);

    if (error) throw error;

    const list = $('#activeGamesList');
    if (!list) return;

    if (!data || !data.length) {
      list.innerHTML = '<div style="color:#8b8987;text-align:center;padding:16px;">No active games</div>';
      return;
    }

    list.innerHTML = data.map(g => {
      const isWhite = g.white_id === window.AuthUser?.id;
      const isBlack = g.black_id === window.AuthUser?.id;
      const isMine = isWhite || isBlack;
      const badge = isMine ? `<span style="color:var(--green);font-size:11px;font-weight:800;">${isWhite ? '♔ You (White)' : '♚ You (Black)'}</span>` : '';

      return `
        <div class="online-game-row" style="display:flex;align-items:center;justify-content:space-between;padding:10px 12px;background:#1a1917;border:1px solid #33312d;border-radius:8px;margin-bottom:8px;">
          <div>
            <div style="font-weight:700;font-size:14px;font-family:monospace;letter-spacing:1px;">${g.room_code}</div>
            <div style="font-size:11px;color:#8b8987;">${new Date(g.created_at).toLocaleTimeString()} ${badge}</div>
          </div>
          <button class="btn-gray" onclick="window.joinGameByCode('${g.room_code}')" style="font-size:12px;padding:6px 12px;">${isMine ? 'Return' : 'Spectate'}</button>
        </div>
      `;
    }).join('');

    // Expose join function globally
    window.joinGameByCode = async (code) => {
      try {
        const mod = await loadOnlineModule();
        const { fen, turn } = await mod.joinRoom(code);
        startOnlineGame(mod, fen, turn);
      } catch (e) {
        toast(e.message, true);
      }
    };

  } catch (e) {
    console.error('[Online] Failed to load active games:', e);
  }
}

// Hook into existing move making to send online moves
// This wraps the original makeMove logic
const originalMakeMove = window.makeMove; // if exists
// Note: The actual move logic is inside init() closure, so we'll need to patch it differently
// For now, expose a global that the inline move handler can call

window.sendOnlineMove = async (fen, turn) => {
  if (window.__onlineMod && window.__myOnlineColor === turn) {
    try {
      await window.__onlineMod.makeMove(fen, turn === 'w' ? 'b' : 'w');
    } catch (e) {
      console.error('[Online] Failed to send move:', e);
      toast('Failed to send move: ' + e.message, true);
    }
  }
};

