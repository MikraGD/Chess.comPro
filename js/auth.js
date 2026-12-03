/**
 * Chess.com Pro - Supabase Auth Module
 * Uses Supabase JS SDK via CDN (ESM)
 * Handles: Email/Password, Guest (anonymous), Session persistence
 */

import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

// ============================================================================
// CONFIGURATION - Replace with your Supabase project values
// ============================================================================
const SUPABASE_URL = 'https://YOUR_PROJECT_REF.supabase.co';
const SUPABASE_ANON_KEY = 'YOUR_ANON_KEY';

// Initialize Supabase client
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
    storage: window.localStorage,
    storageKey: 'chess-pro-auth',
  },
});

// ============================================================================
// STATE
// ============================================================================
let currentUser = null;
let authInitialized = false;
let isSignUpMode = false;

// ============================================================================
// DOM ELEMENTS
// ============================================================================
const els = {
  tabs: document.querySelectorAll('.auth-tab'),
  formEmail: document.getElementById('formEmail'),
  formGuest: document.getElementById('formGuest'),
  email: document.getElementById('email'),
  password: document.getElementById('password'),
  guestName: document.getElementById('guestName'),
  btnEmailSubmit: document.getElementById('btnEmailSubmit'),
  btnGuestSubmit: document.getElementById('btnGuestSubmit'),
  btnCreateAccount: document.getElementById('btnCreateAccount'),
  linkForgot: document.getElementById('linkForgot'),
  linkSignup: document.getElementById('linkSignup'),
  linkLogin: document.getElementById('linkLogin'),
  linkLoginContainer: document.getElementById('linkLoginContainer'),
  errEmail: document.getElementById('errEmail'),
  errPass: document.getElementById('errPass'),
  errGuest: document.getElementById('errGuest'),
  toast: document.getElementById('authToast'),
};

// ============================================================================
// UTILITIES
// ============================================================================
function showToast(msg, isError = false) {
  els.toast.textContent = msg;
  els.toast.style.background = isError ? '#2a1a1a' : '#1c1b19';
  els.toast.style.borderColor = isError ? '#ff7a6e44' : '#3b3935';
  els.toast.classList.add('show');
  setTimeout(() => els.toast.classList.remove('show'), 3500);
}

function setLoading(btn, loading) {
  if (loading) {
    btn.dataset.originalText = btn.innerHTML;
    btn.innerHTML = '<span class="spinner"></span>Please wait...';
    btn.disabled = true;
  } else {
    btn.innerHTML = btn.dataset.originalText || btn.textContent;
    btn.disabled = false;
  }
}

function showError(el, msg) {
  el.textContent = msg;
  el.classList.add('show');
}

function clearErrors() {
  [els.errEmail, els.errPass, els.errGuest].forEach(e => {
    e.textContent = '';
    e.classList.remove('show');
  });
}

function switchTab(tabName) {
  clearErrors();
  els.tabs.forEach(t => {
    const active = t.dataset.tab === tabName;
    t.classList.toggle('active', active);
    t.setAttribute('aria-selected', active);
  });
  els.formEmail.hidden = tabName !== 'email';
  els.formGuest.hidden = tabName !== 'guest';
  els.formEmail.classList.toggle('active', tabName === 'email');
  els.formGuest.classList.toggle('active', tabName === 'guest');
}

function setAuthMode(signUp) {
  isSignUpMode = signUp;
  if (signUp) {
    els.btnEmailSubmit.textContent = 'Create Account';
    els.btnCreateAccount.hidden = true;
    els.linkLoginContainer.hidden = false;
    els.linkSignup.hidden = true;
    els.linkForgot.closest('p').hidden = true;
  } else {
    els.btnEmailSubmit.textContent = 'Sign In';
    els.btnCreateAccount.hidden = false;
    els.linkLoginContainer.hidden = true;
    els.linkSignup.hidden = false;
    els.linkForgot.closest('p').hidden = false;
  }
  clearErrors();
}

// ============================================================================
// AUTH OPERATIONS
// ============================================================================

/** Sign in with email + password */
async function signInWithEmail(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data.user;
}

/** Sign up with email + password */
async function signUpWithEmail(email, password) {
  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) throw error;
  return data.user;
}

/** Send password reset email */
async function resetPassword(email) {
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/pages/auth/reset.html`,
  });
  if (error) throw error;
}

/** Sign in anonymously (Guest mode) */
async function signInAnonymously(displayName) {
  const { data, error } = await supabase.auth.signInAnonymously();
  if (error) throw error;

  // Update profile with display name
  if (displayName && data.user) {
    await supabase.auth.updateUser({ data: { display_name: displayName } });
  }
  return data.user;
}

/** Get current session */
async function getSession() {
  const { data: { session } } = await supabase.auth.getSession();
  return session;
}

/** Get current user */
async function getUser() {
  const { data: { user } } = await supabase.auth.getUser();
  return user;
}

/** Sign out */
async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
  currentUser = null;
  return true;
}

// ============================================================================
// HANDLERS
// ============================================================================

async function handleEmailSubmit(e) {
  e.preventDefault();
  clearErrors();

  const email = els.email.value.trim();
  const password = els.password.value;

  if (!email || !password) {
    if (!email) showError(els.errEmail, 'Email is required');
    if (!password) showError(els.errPass, 'Password is required');
    return;
  }

  setLoading(els.btnEmailSubmit, true);

  try {
    if (isSignUpMode) {
      await signUpWithEmail(email, password);
      showToast('Account created! Check email to confirm.');
    } else {
      await signInWithEmail(email, password);
      showToast('Welcome back! Redirecting...');
      setTimeout(() => navigateToApp(), 800);
    }
  } catch (err) {
    showToast(err.message, true);
  } finally {
    setLoading(els.btnEmailSubmit, false);
  }
}

function handleCreateAccountClick() {
  setAuthMode(true);
}

function handleBackToLoginClick(e) {
  e.preventDefault();
  setAuthMode(false);
}

async function handleForgotClick(e) {
  e.preventDefault();
  const email = els.email.value.trim() || prompt('Enter your email:');
  if (!email) return;

  try {
    await resetPassword(email);
    showToast('Password reset email sent!');
  } catch (err) {
    showToast(err.message, true);
  }
}

async function handleGuestSubmit(e) {
  e.preventDefault();
  clearErrors();

  const name = els.guestName.value.trim() || `Guest_${Math.random().toString(36).slice(2, 6)}`;

  if (name.length < 2) {
    showError(els.errGuest, 'Name must be at least 2 characters');
    return;
  }

  setLoading(els.btnGuestSubmit, true);

  try {
    await signInAnonymously(name);
    showToast(`Welcome, ${name}! Redirecting...`);
    setTimeout(() => navigateToApp(), 800);
  } catch (err) {
    showToast(err.message, true);
  } finally {
    setLoading(els.btnGuestSubmit, false);
  }
}

function navigateToApp() {
  // Redirect to main app with auth preserved via localStorage
  window.location.href = '../../index.html';
}

// ============================================================================
// INITIALIZATION
// ============================================================================

async function initAuth() {
  if (authInitialized) return;

  // Check existing session
  const session = await getSession();
  if (session?.user) {
    currentUser = session.user;
    // Already logged in -> redirect to app
    navigateToApp();
    return;
  }

  // Tab switching
  els.tabs.forEach(tab => {
    tab.addEventListener('click', () => switchTab(tab.dataset.tab));
  });

  // Form submissions
  els.formEmail.addEventListener('submit', handleEmailSubmit);
  els.formGuest.addEventListener('submit', handleGuestSubmit);

  // Auth mode buttons
  els.btnCreateAccount.addEventListener('click', handleCreateAccountClick);
  els.linkLogin.addEventListener('click', handleBackToLoginClick);

  // Links
  els.linkForgot.addEventListener('click', handleForgotClick);
  // linkSignup now toggles mode (kept for backward compat)
  els.linkSignup.addEventListener('click', (e) => {
    e.preventDefault();
    setAuthMode(true);
  });

  // Enter key in guest name
  els.guestName.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleGuestSubmit(e);
  });

  authInitialized = true;
  console.log('[Auth] Initialized');
}

// ============================================================================
// EXPORTS (for other modules)
// ============================================================================
export const Auth = {
  supabase,
  getUser,
  getSession,
  signOut,
  signInAnonymously,
  signInWithEmail,
  signUpWithEmail,
  resetPassword,
  onAuthStateChange: (callback) => supabase.auth.onAuthStateChange(callback),
};

// Auto-init when DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAuth);
} else {
  initAuth();
}