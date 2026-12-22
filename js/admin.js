/**
 * WARUNG LADS - Admin Dashboard Logic
 */

let adminActiveTab = 'orders'; // 'orders', 'menu', 'reports', 'settings'
let orderStatusFilter = 'all';
let menuSearchFilter = '';
let editingMenuId = null;

document.addEventListener('DOMContentLoaded', () => {
    // Validasi otentikasi admin
    if (!Auth.protectAdminPage()) return;

    initAdminDashboard();
});

function initAdminDashboard() {
    renderAdminProfile();
    updateDashboardStats();
    renderOrdersTable();
    renderMenuManagementTable();
    renderSalesReport();

    // Listeners for updates
    window.addEventListener('orders_updated', () => {
        updateDashboardStats();
        renderOrdersTable();
        renderSalesReport();
    });

    window.addEventListener('menu_updated', () => {
        updateDashboardStats();
        renderMenuManagementTable();
    });
}

// 1. Profil Admin Header
function renderAdminProfile() {
    const user = Auth.getCurrentUser();
    if (!user) return;

    const nameEl = document.getElementById('admin-profile-name');
    const emailEl = document.getElementById('admin-profile-email');
    if (nameEl) nameEl.innerText = user.name;
    if (emailEl) emailEl.innerText = user.email;
}

// 2. Statistik Ringkasan (KPIs)
function updateDashboardStats() {
    const orders = DB.getOrders();
    const menu = DB.getMenu();
    const users = DB.getUsers();

    // Hitung total pendapatan dari pesanan yang tidak dibatalkan
    const validOrders = orders.filter(o => o.status !== 'dibatalkan');
    const totalRevenue = validOrders.reduce((acc, o) => acc + (o.total || 0), 0);

    // Pesanan aktif (menunggu, diproses, siap)
    const activeOrders = orders.filter(o => ['menunggu', 'diproses', 'siap'].includes(o.status));

    // Update elemen UI
    const elRevenue = document.getElementById('stat-total-revenue');
    const elOrders = document.getElementById('stat-total-orders');
    const elActive = document.getElementById('stat-active-orders');
    const elMenu = document.getElementById('stat-total-menu');
    const elCustomers = document.getElementById('stat-total-customers');

    if (elRevenue) elRevenue.innerText = formatRupiah(totalRevenue);
    if (elOrders) elOrders.innerText = orders.length;
    if (elActive) elActive.innerText = activeOrders.length;
    if (elMenu) elMenu.innerText = menu.length;
    if (elCustomers) elCustomers.innerText = users.filter(u => u.role === 'customer').length;
}

// 3. Tab Switching di Dashboard
function switchAdminTab(tabName) {
    adminActiveTab = tabName;

    // Toggle menu navigasi
    const navButtons = document.querySelectorAll('.admin-nav-btn');
    navButtons.forEach(btn => {
        const isMatch = btn.getAttribute('data-tab') === tabName;
        if (isMatch) {
            btn.classList.add('bg-amber-600', 'text-white', 'shadow-md');
            btn.classList.remove('text-slate-600', 'hover:bg-slate-100');
        } else {
            btn.classList.remove('bg-amber-600', 'text-white', 'shadow-md');
            btn.classList.add('text-slate-600', 'hover:bg-slate-100');
        }
    });

    // Toggle panel konten
    document.getElementById('panel-orders')?.classList.toggle('hidden', tabName !== 'orders');
    document.getElementById('panel-menu')?.classList.toggle('hidden', tabName !== 'menu');
    document.getElementById('panel-reports')?.classList.toggle('hidden', tabName !== 'reports');

    if (tabName === 'orders') renderOrdersTable();
    if (tabName === 'menu') renderMenuManagementTable();
    if (tabName === 'reports') renderSalesReport();
}

// 4. Manajemen Pesanan (Order Management)
function setOrderStatusFilter(status) {
    orderStatusFilter = status;
    const filterButtons = document.querySelectorAll('.order-filter-btn');
    filterButtons.forEach(btn => {
        const isMatch = btn.getAttribute('data-status') === status;
        if (isMatch) {
            btn.classList.add('bg-amber-500', 'text-white', 'border-amber-500');
            btn.classList.remove('bg-white', 'text-slate-600', 'border-slate-200');
        } else {
            btn.classList.remove('bg-amber-500', 'text-white', 'border-amber-500');
            btn.classList.add('bg-white', 'text-slate-600', 'border-slate-200');
        }
    });
    renderOrdersTable();
}

function renderOrdersTable() {
    const tbody = document.getElementById('orders-table-body');
    const emptyState = document.getElementById('orders-empty-state');
    if (!tbody) return;

    let orders = DB.getOrders();

    if (orderStatusFilter !== 'all') {
        orders = orders.filter(o => o.status === orderStatusFilter);
    }

    if (orders.length === 0) {
        tbody.innerHTML = '';
        if (emptyState) emptyState.classList.remove('hidden');
        return;
    }

    if (emptyState) emptyState.classList.add('hidden');

    const statusBadgeStyles = {
        menunggu: { bg: 'bg-amber-100 text-amber-800 border-amber-300', text: 'Menunggu', icon: 'fa-clock' },
        diproses: { bg: 'bg-blue-100 text-blue-800 border-blue-300', text: 'Dimasak', icon: 'fa-fire-burner' },
        siap: { bg: 'bg-indigo-100 text-indigo-800 border-indigo-300', text: 'Siap/Antar', icon: 'fa-bell-concierge' },
        selesai: { bg: 'bg-emerald-100 text-emerald-800 border-emerald-300', text: 'Selesai', icon: 'fa-circle-check' },
        dibatalkan: { bg: 'bg-rose-100 text-rose-800 border-rose-300', text: 'Dibatalkan', icon: 'fa-circle-xmark' }
    };

    tbody.innerHTML = orders.map(order => {
        const badge = statusBadgeStyles[order.status] || statusBadgeStyles.menunggu;
        const totalItemsCount = order.items.reduce((acc, i) => acc + i.qty, 0);

        return `
            <tr class="hover:bg-slate-50 transition border-b border-slate-100">
                <td class="px-4 py-3.5 whitespace-nowrap">
                    <span class="font-extrabold text-slate-800 text-xs">${order.id}</span>
                    <span class="block text-[11px] text-slate-400">${new Date(order.createdAt).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} WIB</span>
                </td>
                <td class="px-4 py-3.5">
                    <p class="font-bold text-slate-800 text-xs">${order.customer.name}</p>
                    <p class="text-[11px] text-slate-500">${order.customer.phone}</p>
                    <span class="inline-block mt-0.5 text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-medium">
                        ${order.customer.orderType === 'dinein' ? `Dine-in (Meja ${order.customer.tableNumber || '-'})` : (order.customer.orderType === 'delivery' ? 'Pesan Antar' : 'Bungkus')}
                    </span>
                </td>
                <td class="px-4 py-3.5 text-xs text-slate-700">
                    <span class="font-semibold">${totalItemsCount} Porsi:</span>
                    <p class="text-slate-500 truncate max-w-[200px] text-[11px]">
                        ${order.items.map(i => `${i.name} (${i.qty})`).join(', ')}
                    </p>
                </td>
                <td class="px-4 py-3.5 whitespace-nowrap">
                    <span class="font-bold text-amber-600 text-xs">${formatRupiah(order.total)}</span>
                    <span class="block text-[10px] text-slate-400 capitalize">${order.paymentMethod} (${order.paymentStatus})</span>
                </td>
                <td class="px-4 py-3.5 whitespace-nowrap">
                    <span class="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full border ${badge.bg}">
                        <i class="fa-solid ${badge.icon} text-[10px]"></i> ${badge.text}
                    </span>
                </td>
                <td class="px-4 py-3.5 whitespace-nowrap text-right space-x-1.5">
                    <!-- Quick status changer -->
                    <select onchange="updateOrderStatus('${order.id}', this.value)" class="text-xs bg-white border border-slate-300 rounded-lg px-2 py-1 focus:ring-1 focus:ring-amber-500 font-medium">
                        <option value="menunggu" ${order.status === 'menunggu' ? 'selected' : ''}>Menunggu</option>
                        <option value="diproses" ${order.status === 'diproses' ? 'selected' : ''}>Dimasak</option>
                        <option value="siap" ${order.status === 'siap' ? 'selected' : ''}>Siap/Antar</option>
                        <option value="selesai" ${order.status === 'selesai' ? 'selected' : ''}>Selesai</option>
                        <option value="dibatalkan" ${order.status === 'dibatalkan' ? 'selected' : ''}>Batalkan</option>
                    </select>

                    <button onclick="viewOrderDetail('${order.id}')" class="p-1.5 text-slate-500 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition" title="Lihat Detail">
                        <i class="fa-solid fa-eye text-xs"></i>
                    </button>
                    <button onclick='printReceipt(${JSON.stringify(order)})' class="p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition" title="Cetak Struk">
                        <i class="fa-solid fa-print text-xs"></i>
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

function updateOrderStatus(orderId, newStatus) {
    const orders = DB.getOrders();
    const order = orders.find(o => o.id === orderId);
    if (!order) return;

    order.status = newStatus;
    if (newStatus === 'selesai') {
        order.paymentStatus = 'Lunas';
    }

    if (!order.timeline) order.timeline = [];
    order.timeline.push({
        status: newStatus,
        time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
        text: `Status diubah menjadi: ${newStatus} oleh Admin`
    });

    DB.saveOrders(orders);
    showToast(`Status pesanan ${orderId} berhasil diubah ke ${newStatus.toUpperCase()}`, 'success');
}

// 5. Modal Detail Pesanan Admin
function viewOrderDetail(orderId) {
    const orders = DB.getOrders();
    const order = orders.find(o => o.id === orderId);
    if (!order) return;

    const modal = document.getElementById('admin-order-modal');
    if (!modal) return;

    document.getElementById('admin-modal-order-id').innerText = order.id;
    document.getElementById('admin-modal-date').innerText = new Date(order.createdAt).toLocaleString('id-ID');
    document.getElementById('admin-modal-customer').innerText = `${order.customer.name} (${order.customer.phone})`;
    document.getElementById('admin-modal-type').innerText = order.customer.orderType.toUpperCase() + (order.customer.tableNumber ? ` - Meja ${order.customer.tableNumber}` : '');
    document.getElementById('admin-modal-address').innerText = order.customer.address || '-';
    document.getElementById('admin-modal-payment').innerText = `${order.paymentMethod.toUpperCase()} - ${order.paymentStatus}`;
    document.getElementById('admin-modal-total').innerText = formatRupiah(order.total);

    // WA Button
    const cleanPhone = order.customer.phone.replace(/[^0-9]/g, '');
    const waPhone = cleanPhone.startsWith('0') ? '62' + cleanPhone.slice(1) : cleanPhone;
    const waBtn = document.getElementById('admin-modal-wa-btn');
    if (waBtn) {
        waBtn.href = `https://wa.me/${waPhone}?text=Halo%20Kak%20${encodeURIComponent(order.customer.name)},%20kami%20dari%20Warung%20Lads%20mengonfirmasi%20pesanan%20${order.id}.`;
    }

    // Items list
    const itemsContainer = document.getElementById('admin-modal-items-list');
    if (itemsContainer) {
        itemsContainer.innerHTML = order.items.map(it => `
            <div class="flex justify-between items-center py-2 border-b border-slate-100 text-xs">
                <div>
                    <span class="font-bold text-slate-800">${it.name}</span>
                    <span class="text-amber-600 font-bold ml-1.5">x${it.qty}</span>
                    ${it.notes ? `<p class="text-slate-400 italic text-[11px]">${it.notes}</p>` : ''}
                </div>
                <span class="font-semibold text-slate-700">${formatRupiah(it.price * it.qty)}</span>
            </div>
        `).join('');
    }

    modal.classList.remove('hidden');
}

function closeAdminOrderModal() {
    document.getElementById('admin-order-modal')?.classList.add('hidden');
}

// 6. Manajemen Menu (CRUD)
function renderMenuManagementTable() {
    const tbody = document.getElementById('menu-management-tbody');
    if (!tbody) return;

    let menu = DB.getMenu();

    if (menuSearchFilter) {
        menu = menu.filter(m => m.name.toLowerCase().includes(menuSearchFilter.toLowerCase()));
    }

    tbody.innerHTML = menu.map(item => `
        <tr class="hover:bg-slate-50 transition border-b border-slate-100 ${!item.isAvailable ? 'opacity-60 bg-slate-50/50' : ''}">
            <td class="px-4 py-3">
                <div class="flex items-center gap-3">
                    <img src="${item.image}" alt="${item.name}" class="w-12 h-12 rounded-xl object-cover border border-slate-200">
                    <div>
                        <h4 class="font-bold text-slate-800 text-xs md:text-sm">${item.name}</h4>
                        <span class="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded uppercase font-medium">
                            ${item.category}
                        </span>
                        ${item.badge ? `<span class="text-[10px] bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded font-bold ml-1">${item.badge}</span>` : ''}
                    </div>
                </div>
            </td>
            <td class="px-4 py-3 whitespace-nowrap">
                <span class="font-extrabold text-amber-600 text-xs">${formatRupiah(item.price)}</span>
                ${item.originalPrice ? `<span class="block text-[10px] text-slate-400 line-through">${formatRupiah(item.originalPrice)}</span>` : ''}
            </td>
            <td class="px-4 py-3 whitespace-nowrap">
                <button onclick="toggleMenuStock('${item.id}')" class="text-xs font-semibold px-2.5 py-1 rounded-full border transition ${item.isAvailable ? 'bg-emerald-100 text-emerald-700 border-emerald-300' : 'bg-rose-100 text-rose-700 border-rose-300'}">
                    ${item.isAvailable ? 'Tersedia' : 'Habis'}
                </button>
            </td>
            <td class="px-4 py-3 whitespace-nowrap">
                <span class="text-xs text-amber-500 font-bold"><i class="fa-solid fa-star"></i> ${item.rating || '4.8'}</span>
            </td>
            <td class="px-4 py-3 whitespace-nowrap text-right space-x-2">
                <button onclick="openMenuFormModal('${item.id}')" class="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition" title="Edit Menu">
                    <i class="fa-solid fa-pen-to-square text-xs"></i>
                </button>
                <button onclick="deleteMenuItem('${item.id}')" class="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition" title="Hapus Menu">
                    <i class="fa-solid fa-trash text-xs"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

function handleMenuSearch(val) {
    menuSearchFilter = val.trim();
    renderMenuManagementTable();
}

function toggleMenuStock(itemId) {
    const menu = DB.getMenu();
    const item = menu.find(m => m.id === itemId);
    if (!item) return;

    item.isAvailable = !item.isAvailable;
    DB.saveMenu(menu);
    showToast(`Status "${item.name}" diubah menjadi: ${item.isAvailable ? 'Tersedia' : 'Habis'}`, 'info');
}

// Modal Form Tambah / Edit Menu
function openMenuFormModal(itemId = null) {
    editingMenuId = itemId;
    const modal = document.getElementById('menu-form-modal');
    if (!modal) return;

    const modalTitle = document.getElementById('menu-form-title');
    const form = document.getElementById('menu-form');
    form.reset();

    if (itemId) {
        modalTitle.innerText = 'Edit Menu Makanan';
        const item = DB.getMenu().find(m => m.id === itemId);
        if (item) {
            document.getElementById('form-menu-name').value = item.name;
            document.getElementById('form-menu-category').value = item.category;
            document.getElementById('form-menu-price').value = item.price;
            document.getElementById('form-menu-orig-price').value = item.originalPrice || '';
            document.getElementById('form-menu-badge').value = item.badge || '';
            document.getElementById('form-menu-image').value = item.image || '';
            document.getElementById('form-menu-spicy').value = item.spicyLevel || 0;
            document.getElementById('form-menu-preptime').value = item.prepTime || '10 Menit';
            document.getElementById('form-menu-desc').value = item.description || '';
            document.getElementById('form-menu-bestseller').checked = !!item.isBestSeller;
        }
    } else {
        modalTitle.innerText = 'Tambah Menu Baru';
        document.getElementById('form-menu-image').value = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80';
    }

    modal.classList.remove('hidden');
}

function closeMenuFormModal() {
    document.getElementById('menu-form-modal')?.classList.add('hidden');
    editingMenuId = null;
}

function saveMenuForm(e) {
    e.preventDefault();
    const name = document.getElementById('form-menu-name').value.trim();
    const category = document.getElementById('form-menu-category').value;
    const price = Number(document.getElementById('form-menu-price').value);
    const origPrice = Number(document.getElementById('form-menu-orig-price').value) || (price + 4000);
    const badge = document.getElementById('form-menu-badge').value.trim();
    const image = document.getElementById('form-menu-image').value.trim() || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80';
    const spicy = Number(document.getElementById('form-menu-spicy').value) || 0;
    const prepTime = document.getElementById('form-menu-preptime').value.trim() || '10 Menit';
    const desc = document.getElementById('form-menu-desc').value.trim();
    const isBestSeller = document.getElementById('form-menu-bestseller').checked;

    if (!name || !price) {
        showToast('Nama dan harga menu wajib diisi!', 'warning');
        return;
    }

    const menu = DB.getMenu();

    if (editingMenuId) {
        // Edit existing
        const idx = menu.findIndex(m => m.id === editingMenuId);
        if (idx > -1) {
            menu[idx] = {
                ...menu[idx],
                name,
                category,
                price,
                originalPrice: origPrice,
                badge,
                image,
                spicyLevel: spicy,
                prepTime,
                description: desc,
                isBestSeller
            };
            showToast(`Menu "${name}" berhasil diperbarui!`, 'success');
        }
    } else {
        // Create new
        const newId = 'MN' + String(Date.now()).slice(-3);
        menu.unshift({
            id: newId,
            name,
            category,
            price,
            originalPrice: origPrice,
            rating: 5.0,
            reviewsCount: 1,
            image,
            badge: badge || 'Menu Baru',
            isBestSeller,
            isAvailable: true,
            description: desc,
            spicyLevel: spicy,
            prepTime
        });
        showToast(`Menu baru "${name}" berhasil ditambahkan!`, 'success');
    }

    DB.saveMenu(menu);
    closeMenuFormModal();
}

function deleteMenuItem(itemId) {
    if (!confirm('Apakah Anda yakin ingin menghapus menu ini dari daftar?')) return;

    let menu = DB.getMenu();
    menu = menu.filter(m => m.id !== itemId);
    DB.saveMenu(menu);
    showToast('Menu berhasil dihapus.', 'info');
}

// 7. Laporan Penjualan (Sales Report)
function renderSalesReport() {
    const container = document.getElementById('sales-report-container');
    if (!container) return;

    const orders = DB.getOrders();
    const validOrders = orders.filter(o => o.status !== 'dibatalkan');

    // Grouping by item
    const itemSales = {};
    validOrders.forEach(o => {
        o.items.forEach(it => {
            if (!itemSales[it.name]) {
                itemSales[it.name] = { qty: 0, revenue: 0 };
            }
            itemSales[it.name].qty += it.qty;
            itemSales[it.name].revenue += (it.price * it.qty);
        });
    });

    const sortedItems = Object.entries(itemSales).sort((a, b) => b[1].qty - a[1].qty);

    container.innerHTML = `
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <div class="flex items-center justify-between mb-4">
                <h3 class="font-bold text-slate-800 text-sm">Produk Terlaris Berdasarkan Kuantitas</h3>
                <button onclick="window.print()" class="text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded-xl transition flex items-center gap-1.5">
                    <i class="fa-solid fa-print"></i> Cetak Laporan
                </button>
            </div>

            <div class="overflow-x-auto">
                <table class="w-full text-left text-xs">
                    <thead>
                        <tr class="border-b border-slate-200 text-slate-400 font-semibold uppercase text-[10px]">
                            <th class="py-2.5">Menu</th>
                            <th class="py-2.5 text-center">Terjual</th>
                            <th class="py-2.5 text-right">Total Pendapatan</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100">
                        ${sortedItems.map(([name, data]) => `
                            <tr>
                                <td class="py-2.5 font-bold text-slate-800">${name}</td>
                                <td class="py-2.5 text-center font-semibold text-amber-600">${data.qty} porsi</td>
                                <td class="py-2.5 text-right font-extrabold text-slate-800">${formatRupiah(data.revenue)}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}
