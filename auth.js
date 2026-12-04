// Frontend Auth Helper
class Auth {
    static getApiBase() {
        return window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
            ? 'http://localhost:3001/api'
            : 'https://demonlist-ha-tinh.onrender.com/api';
    }

    static isLoggedIn() {
        return localStorage.getItem('auth_token') !== null;
    }

    static getUser() {
        if (!this.isLoggedIn()) return null;
        return {
            id: localStorage.getItem('user_id'),
            username: localStorage.getItem('username'),
            email: localStorage.getItem('email'),
            picture: localStorage.getItem('picture')
        };
    }

    static getToken() {
        return localStorage.getItem('auth_token');
    }

    static logout() {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user_id');
        localStorage.removeItem('username');
        localStorage.removeItem('email');
        localStorage.removeItem('picture');
        window.location.href = '/login.html';
    }

    static updateUserDisplay() {
        const user = this.getUser();
        const userDisplayEl = document.getElementById('user-display');
        const adminLink = document.getElementById('admin-link');

        if (userDisplayEl) {
            if (user) {
                userDisplayEl.innerHTML = `
                    <div class="user-info">
                        <span class="username">${user.username}</span>
                        <button class="logout-btn" onclick="Auth.logout()">Đăng xuất</button>
                    </div>
                `;
                // Show admin link for logged-in users (you can add role-based filtering later)
                if (adminLink) {
                    adminLink.style.display = 'inline-block';
                }
            } else {
                userDisplayEl.innerHTML = `
                    <a href="/login.html" class="login-link">Đăng Nhập</a>
                `;
                if (adminLink) {
                    adminLink.style.display = 'none';
                }
            }
        }
    }
}

// Auto-update on page load
document.addEventListener('DOMContentLoaded', () => {
    Auth.updateUserDisplay();
});
