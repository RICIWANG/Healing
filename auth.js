/**
 * auth.js - Frontend Authentication Module
 */

// API Base URL - change this for production
const API_BASE = window.location.hostname === 'localhost'
    ? 'http://localhost:3000/api'
    : '/api';

// Auth state
let currentUser = null;
let authToken = null;

// Initialize auth from localStorage
export function initAuth() {
    const token = localStorage.getItem('heal_auth_token');
    const user = localStorage.getItem('heal_user');

    if (token && user) {
        authToken = token;
        currentUser = JSON.parse(user);
    }

    updateAuthUI();
}

// Verify token with server
export async function verifyToken() {
    try {
        const response = await fetch(`${API_BASE}/auth/verify`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${authToken}`
            }
        });

        if (response.ok) {
            const data = await response.json();
            currentUser = data.user;
            localStorage.setItem('heal_user', JSON.stringify(data.user));
            updateAuthUI();
            return true;
        } else {
            // Token invalid, clear storage
            logout();
            return false;
        }
    } catch (err) {
        console.error('Token verification failed:', err);
        return false;
    }
}

// Register
export async function register(email, password) {
    try {
        const response = await fetch(`${API_BASE}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (response.ok) {
            showToast('✅ 注册成功！请登录');
            closeAuthModal();
            showAuthModal('login');
            return true;
        } else {
            showToast(`❌ ${data.error || '注册失败'}`);
            return false;
        }
    } catch (err) {
        console.error('Registration error:', err);
        showToast('❌ 网络错误，请重试');
        return false;
    }
}

// Login
export async function login(email, password) {
    try {
        const response = await fetch(`${API_BASE}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (response.ok) {
            authToken = data.token;
            currentUser = data.user;

            localStorage.setItem('heal_auth_token', authToken);
            localStorage.setItem('heal_user', JSON.stringify(currentUser));

            updateAuthUI();
            closeAuthModal();
            showToast('✅ 登录成功');
            return true;
        } else {
            showToast(`❌ ${data.error || '登录失败'}`);
            return false;
        }
    } catch (err) {
        console.error('Login error:', err);
        showToast('❌ 网络错误，请重试');
        return false;
    }
}

// Logout
export function logout() {
    authToken = null;
    currentUser = null;

    localStorage.removeItem('heal_auth_token');
    localStorage.removeItem('heal_user');

    updateAuthUI();
    showToast('👋 已退出登录');
}

// Check if user is authenticated
export function isAuthenticated() {
    return !!currentUser && !!authToken;
}

// Update UI based on auth state
export function updateAuthUI() {
    const isLoggedIn = isAuthenticated();

    // Update login button text
    const loginBtn = document.getElementById('login-btn');
    if (loginBtn) {
        loginBtn.textContent = isLoggedIn ? '退出登录' : '登录 / 注册';
        loginBtn.onclick = isLoggedIn ? () => {
            logout();
            closeAuthModal();
        } : () => showAuthModal('login');
    }

    // AI buttons are always visible, no need to hide
    const aiButtons = document.querySelectorAll('.ai-btn');
    aiButtons.forEach(btn => {
        btn.style.display = 'inline-block';
        btn.disabled = false;
    });

    // Save button is always visible, no need to hide
    const saveBtn = document.querySelector('button[onclick="saveContext()"]');
    if (saveBtn) {
        saveBtn.style.display = 'flex';
    }

    // Update user info display if logged in
    const userInfo = document.getElementById('user-info');
    if (userInfo) {
        if (isLoggedIn) {
            userInfo.innerHTML = `<span style="font-size: 0.85rem; color: #999;">欢迎, ${currentUser.email}</span>`;
        } else {
            userInfo.innerHTML = '';
        }
    }
}

// Show toast message (reuse existing function if available)
function showToast(message) {
    const toast = document.getElementById('toast');
    if (toast) {
        toast.innerText = message;
        toast.style.display = 'block';
        setTimeout(() => { toast.style.display = 'none'; }, 3000);
    }
}

// Show auth modal
export function showAuthModal(mode) {
    const modal = document.getElementById('auth-modal');
    if (!modal) return;

    // Switch between login/register forms
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');

    if (mode === 'register') {
        loginForm.style.display = 'none';
        registerForm.style.display = 'block';
    } else {
        loginForm.style.display = 'block';
        registerForm.style.display = 'none';
    }

    modal.style.display = 'flex';
}

// Close auth modal
export function closeAuthModal() {
    const modal = document.getElementById('auth-modal');
    if (modal) {
        modal.style.display = 'none';
    }
}