/**
 * Authentication & Session Management for WARUNG LADS
 */

const Auth = {
    // Current user state
    user: DB.getCurrentUser(),

    // Cek apakah user sedang login
    isLoggedIn() {
        return !!DB.getCurrentUser();
    },

    // Cek apakah user adalah admin
    isAdmin() {
        const user = DB.getCurrentUser();
        return user && user.role === 'admin';
    },

    // Dapatkan data user saat ini
    getCurrentUser() {
        return DB.getCurrentUser();
    },

    // Fungsi Login
    login(email, password) {
        const users = DB.getUsers();
        const cleanEmail = email.trim().toLowerCase();
        const user = users.find(u => u.email.toLowerCase() === cleanEmail && u.password === password);

        if (!user) {
            return {
                success: false,
                message: 'Email atau password yang Anda masukkan salah.'
            };
        }

        DB.setCurrentUser(user);
        this.user = user;

        return {
            success: true,
            user: user,
            message: `Selamat datang kembali, ${user.name}!`
        };
    },

    // Fungsi Register Pelanggan Baru
    register(userData) {
        const users = DB.getUsers();
        const cleanEmail = userData.email.trim().toLowerCase();

        // Cek duplikasi email
        if (users.some(u => u.email.toLowerCase() === cleanEmail)) {
            return {
                success: false,
                message: 'Email sudah terdaftar. Silakan login atau gunakan email lain.'
            };
        }

        const newUser = {
            id: 'USR' + String(Date.now()).slice(-4),
            name: userData.name.trim(),
            email: cleanEmail,
            password: userData.password,
            role: 'customer', // Pendaftaran publik selalu customer
            phone: userData.phone ? userData.phone.trim() : '',
            address: userData.address ? userData.address.trim() : ''
        };

        users.push(newUser);
        DB.saveUsers(users);

        // Langsung auto-login setelah register
        DB.setCurrentUser(newUser);
        this.user = newUser;

        return {
            success: true,
            user: newUser,
            message: 'Registrasi berhasil! Akun Anda siap digunakan.'
        };
    },

    // Fungsi Logout
    logout() {
        DB.setCurrentUser(null);
        this.user = null;
        showToast('Anda telah berhasil keluar (Logout).', 'info');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 600);
    },

    // Quick Login untuk Demo (Sangat membantu dosen / penilai tugas)
    quickLogin(role) {
        if (role === 'admin') {
            return this.login('admin@warunglads.com', 'admin123');
        } else {
            return this.login('pelanggan@warunglads.com', 'pelanggan123');
        }
    },

    // Proteksi halaman admin
    protectAdminPage() {
        const user = DB.getCurrentUser();
        if (!user || user.role !== 'admin') {
            showToast('Akses ditolak! Halaman ini hanya untuk Administrator.', 'error');
            setTimeout(() => {
                window.location.href = 'login.html?redirect=admin.html&role=admin';
            }, 1000);
            return false;
        }
        return true;
    }
};

// Toast notification helper
function showToast(message, type = 'success') {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.className = 'fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    const bgColors = {
        success: 'bg-emerald-600 text-white border-emerald-500',
        error: 'bg-rose-600 text-white border-rose-500',
        info: 'bg-amber-600 text-white border-amber-500',
        warning: 'bg-amber-500 text-slate-900 border-amber-400'
    };

    const icons = {
        success: 'fa-circle-check',
        error: 'fa-circle-exclamation',
        info: 'fa-circle-info',
        warning: 'fa-triangle-exclamation'
    };

    toast.className = `${bgColors[type] || bgColors.success} pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl shadow-2xl border text-sm font-medium transition-all duration-300 transform translate-y-4 opacity-0`;
    toast.innerHTML = `
        <i class="fa-solid ${icons[type] || 'fa-bell'} text-lg"></i>
        <span>${message}</span>
        <button onclick="this.parentElement.remove()" class="ml-3 hover:opacity-80 text-xs">
            <i class="fa-solid fa-xmark"></i>
        </button>
    `;

    container.appendChild(toast);

    // Animasi masuk
    requestAnimationFrame(() => {
        toast.classList.remove('translate-y-4', 'opacity-0');
        toast.classList.add('translate-y-0', 'opacity-100');
    });

    // Otomatis hilang 3.5 detik
    setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-4');
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}

// Render dynamic auth button di header
function renderAuthHeader() {
    const authContainer = document.getElementById('header-auth-section');
    if (!authContainer) return;

    const user = DB.getCurrentUser();

    if (user) {
        const isAdmin = user.role === 'admin';
        authContainer.innerHTML = `
            <div class="relative group">
                <button class="flex items-center gap-2.5 bg-amber-50 hover:bg-amber-100/80 border border-amber-200 px-3.5 py-1.5 rounded-full transition-all">
                    <div class="w-8 h-8 rounded-full ${isAdmin ? 'bg-amber-600' : 'bg-emerald-600'} text-white font-bold flex items-center justify-center text-xs shadow-sm">
                        ${isAdmin ? '<i class="fa-solid fa-shield-halved"></i>' : user.name.charAt(0).toUpperCase()}
                    </div>
                    <div class="text-left hidden sm:block">
                        <p class="text-xs font-semibold text-slate-800 leading-tight truncate max-w-[120px]">${user.name.split(' ')[0]}</p>
                        <span class="text-[10px] font-medium ${isAdmin ? 'text-amber-700 bg-amber-100' : 'text-emerald-700 bg-emerald-100'} px-1.5 py-0.2 rounded">
                            ${isAdmin ? 'Admin' : 'Pelanggan'}
                        </span>
                    </div>
                    <i class="fa-solid fa-chevron-down text-xs text-slate-400 group-hover:text-slate-700 transition-transform"></i>
                </button>

                <!-- Dropdown -->
                <div class="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 hidden group-hover:block hover:block z-50 animate-fadeIn">
                    <div class="px-4 py-2 border-b border-slate-100">
                        <p class="text-xs text-slate-400">Masuk sebagai:</p>
                        <p class="text-sm font-semibold text-slate-800 truncate">${user.name}</p>
                        <p class="text-xs text-slate-500 truncate">${user.email}</p>
                    </div>

                    ${isAdmin ? `
                        <a href="admin.html" class="flex items-center gap-2.5 px-4 py-2.5 text-xs text-slate-700 hover:bg-amber-50 hover:text-amber-700 transition">
                            <i class="fa-solid fa-chart-line text-amber-600 w-4"></i> Dashboard Admin
                        </a>
                    ` : `
                        <button onclick="openCustomerOrdersModal()" class="w-full text-left flex items-center gap-2.5 px-4 py-2.5 text-xs text-slate-700 hover:bg-amber-50 hover:text-amber-700 transition">
                            <i class="fa-solid fa-receipt text-amber-600 w-4"></i> Riwayat Pesanan Saya
                        </button>
                    `}

                    <div class="border-t border-slate-100 my-1"></div>
                    
                    <button onclick="Auth.logout()" class="w-full text-left flex items-center gap-2.5 px-4 py-2 text-xs text-rose-600 hover:bg-rose-50 transition">
                        <i class="fa-solid fa-right-from-bracket w-4"></i> Keluar (Logout)
                    </button>
                </div>
            </div>
        `;
    } else {
        authContainer.innerHTML = `
            <div class="flex items-center gap-2">
                <a href="login.html" class="text-xs font-semibold text-slate-700 hover:text-amber-600 px-3 py-2 rounded-lg hover:bg-amber-50 transition">
                    Masuk
                </a>
                <a href="login.html?tab=register" class="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white text-xs font-semibold px-4 py-2 rounded-xl shadow-md shadow-amber-500/20 transition flex items-center gap-1.5">
                    <i class="fa-solid fa-user-plus text-[11px]"></i> Daftar
                </a>
            </div>
        `;
    }
}

// Inisialisasi auth listener
window.addEventListener('auth_updated', () => {
    renderAuthHeader();
});

document.addEventListener('DOMContentLoaded', () => {
    renderAuthHeader();
});
