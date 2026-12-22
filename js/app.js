/**
 * WARUNG LADS - Customer Application Logic
 */

let currentCategory = 'all';
let searchQuery = '';
let sortBy = 'popular';
let activeCoupon = null;

// DOM Elements & Initialization
document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    renderCategoryPills();
    renderMenuGrid();
    updateCartUI();

    // Event listener untuk menu & cart update
    window.addEventListener('menu_updated', () => renderMenuGrid());
    window.addEventListener('cart_updated', () => updateCartUI());
    window.addEventListener('storage', (e) => {
        if (e.key === STORAGE_KEYS.MENU) renderMenuGrid();
        if (e.key === STORAGE_KEYS.CART) updateCartUI();
    });
}

// 1. Render Kategori Pills
function renderCategoryPills() {
    const container = document.getElementById('category-pills');
    if (!container) return;

    container.innerHTML = DEFAULT_CATEGORIES.map(cat => {
        const isActive = currentCategory === cat.id;
        return `
            <button onclick="setCategory('${cat.id}')"
                class="px-4 py-2.5 rounded-full text-xs md:text-sm font-semibold whitespace-nowrap transition-all duration-200 flex items-center gap-2 ${
                    isActive 
                    ? 'bg-amber-600 text-white shadow-md shadow-amber-600/30 ring-2 ring-amber-600/20 scale-[1.02]' 
                    : 'bg-white text-slate-700 hover:bg-amber-50 hover:text-amber-600 border border-slate-200'
                }">
                <i class="fa-solid ${cat.icon} ${isActive ? 'text-white' : 'text-amber-500'}"></i>
                <span>${cat.name}</span>
            </button>
        `;
    }).join('');
}

function setCategory(catId) {
    currentCategory = catId;
    renderCategoryPills();
    renderMenuGrid();
}

function handleSearch(query) {
    searchQuery = query.toLowerCase().trim();
    renderMenuGrid();
}

function handleSort(sort) {
    sortBy = sort;
    renderMenuGrid();
}

// 2. Render Menu Grid
function renderMenuGrid() {
    const grid = document.getElementById('menu-grid');
    const emptyState = document.getElementById('menu-empty-state');
    if (!grid) return;

    let items = DB.getMenu();

    // Filter Kategori
    if (currentCategory === 'bestseller') {
        items = items.filter(item => item.isBestSeller);
    } else if (currentCategory !== 'all') {
        items = items.filter(item => item.category === currentCategory);
    }

    // Filter Pencarian
    if (searchQuery) {
        items = items.filter(item => 
            item.name.toLowerCase().includes(searchQuery) ||
            item.description.toLowerCase().includes(searchQuery) ||
            (item.badge && item.badge.toLowerCase().includes(searchQuery))
        );
    }

    // Sorting
    items.sort((a, b) => {
        if (sortBy === 'popular') return (b.reviewsCount || 0) - (a.reviewsCount || 0);
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
        return 0;
    });

    if (items.length === 0) {
        grid.innerHTML = '';
        if (emptyState) emptyState.classList.remove('hidden');
        return;
    }

    if (emptyState) emptyState.classList.add('hidden');

    grid.innerHTML = items.map(item => {
        const chiliIcons = '🌶️'.repeat(item.spicyLevel || 0);
        return `
            <div class="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group relative ${!item.isAvailable ? 'opacity-60 grayscale-[40%]' : ''}">
                
                <!-- Gambar Menu -->
                <div class="relative w-full h-48 overflow-hidden bg-slate-100 cursor-pointer" onclick="openDetailModal('${item.id}')">
                    <img src="${item.image}" alt="${item.name}" 
                         class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                         onerror="this.src='https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80'">
                    
                    ${item.badge ? `
                        <span class="absolute top-3 left-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
                            <i class="fa-solid fa-star text-[10px]"></i> ${item.badge}
                        </span>
                    ` : ''}

                    ${!item.isAvailable ? `
                        <div class="absolute inset-0 bg-slate-950/60 backdrop-blur-[2px] flex items-center justify-center">
                            <span class="bg-rose-600 text-white font-bold text-xs px-3 py-1.5 rounded-lg shadow-lg uppercase tracking-wider">
                                Stok Habis
                            </span>
                        </div>
                    ` : ''}

                    <div class="absolute bottom-2 right-2 bg-slate-900/75 backdrop-blur-sm text-white text-[11px] font-medium px-2 py-0.5 rounded-md flex items-center gap-1">
                        <i class="fa-regular fa-clock text-[10px] text-amber-400"></i> ${item.prepTime || '10 Menit'}
                    </div>
                </div>

                <!-- Konten Menu -->
                <div class="p-4 flex-1 flex flex-col justify-between">
                    <div>
                        <div class="flex items-center justify-between gap-1 mb-1.5">
                            <div class="flex items-center gap-1 text-amber-500 text-xs font-semibold">
                                <i class="fa-solid fa-star"></i>
                                <span>${item.rating || '4.8'}</span>
                                <span class="text-slate-400 font-normal">(${item.reviewsCount || '50+'})</span>
                            </div>
                            ${chiliIcons ? `<span class="text-xs" title="Tingkat Kepedasan: ${item.spicyLevel}">${chiliIcons}</span>` : ''}
                        </div>

                        <h3 class="font-bold text-slate-800 text-base leading-snug group-hover:text-amber-600 transition cursor-pointer" onclick="openDetailModal('${item.id}')">
                            ${item.name}
                        </h3>

                        <p class="text-slate-500 text-xs mt-1.5 line-clamp-2 leading-relaxed">
                            ${item.description}
                        </p>
                    </div>

                    <!-- Harga & Aksi -->
                    <div class="pt-4 mt-3 border-t border-slate-100 flex items-center justify-between">
                        <div>
                            ${item.originalPrice ? `
                                <span class="text-[11px] text-slate-400 line-through block leading-tight">
                                    ${formatRupiah(item.originalPrice)}
                                </span>
                            ` : ''}
                            <span class="text-base font-extrabold text-amber-600">
                                ${formatRupiah(item.price)}
                            </span>
                        </div>

                        <button onclick="addToCart('${item.id}')" 
                            ${!item.isAvailable ? 'disabled' : ''}
                            class="${item.isAvailable 
                                ? 'bg-amber-500 hover:bg-amber-600 active:scale-95 text-white shadow-md shadow-amber-500/20' 
                                : 'bg-slate-200 text-slate-400 cursor-not-allowed'} 
                                flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all">
                            <i class="fa-solid fa-plus text-[11px]"></i>
                            <span>Pesan</span>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// 3. Modal Detail Makanan
let selectedModalItem = null;

function openDetailModal(itemId) {
    const item = DB.getMenu().find(m => m.id === itemId);
    if (!item) return;

    selectedModalItem = item;
    const modal = document.getElementById('food-detail-modal');
    if (!modal) return;

    document.getElementById('modal-food-img').src = item.image;
    document.getElementById('modal-food-badge').innerText = item.badge || 'Spesial Lads';
    document.getElementById('modal-food-name').innerText = item.name;
    document.getElementById('modal-food-rating').innerText = `${item.rating || '4.9'} (${item.reviewsCount || 100}+ ulasan)`;
    document.getElementById('modal-food-desc').innerText = item.description;
    document.getElementById('modal-food-price').innerText = formatRupiah(item.price);
    document.getElementById('modal-food-preptime').innerText = item.prepTime || '10-15 Menit';
    document.getElementById('modal-food-notes').value = '';
    
    // Level Pedas selector
    const spicyContainer = document.getElementById('modal-spicy-levels');
    if (spicyContainer) {
        spicyContainer.innerHTML = [0, 1, 2, 3, 4, 5].map(lvl => `
            <label class="cursor-pointer">
                <input type="radio" name="modal_spicy" value="${lvl}" ${lvl === (item.spicyLevel || 1) ? 'checked' : ''} class="peer sr-only">
                <div class="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 peer-checked:bg-amber-500 peer-checked:text-white peer-checked:border-amber-500 text-center transition">
                    ${lvl === 0 ? 'Tidak Pedas' : 'Level ' + lvl + ' ' + '🌶️'.repeat(Math.min(lvl, 3))}
                </div>
            </label>
        `).join('');
    }

    modal.classList.remove('hidden');
}

function closeDetailModal() {
    const modal = document.getElementById('food-detail-modal');
    if (modal) modal.classList.add('hidden');
    selectedModalItem = null;
}

function addFromDetailModal() {
    if (!selectedModalItem) return;
    const notesInput = document.getElementById('modal-food-notes');
    const selectedSpicy = document.querySelector('input[name="modal_spicy"]:checked');
    
    let notes = notesInput ? notesInput.value.trim() : '';
    if (selectedSpicy && Number(selectedSpicy.value) > 0) {
        notes = (notes ? notes + ' | ' : '') + `Pedas Level ${selectedSpicy.value}`;
    }

    addToCart(selectedModalItem.id, 1, notes);
    closeDetailModal();
}

// 4. Manajemen Keranjang Belanja (Cart)
function addToCart(itemId, qty = 1, notes = '') {
    const menu = DB.getMenu();
    const item = menu.find(m => m.id === itemId);

    if (!item) {
        showToast('Menu tidak ditemukan', 'error');
        return;
    }

    if (!item.isAvailable) {
        showToast('Maaf, menu ini sedang habis.', 'error');
        return;
    }

    const cart = DB.getCart();
    const existingIndex = cart.findIndex(c => c.id === itemId && (c.notes || '') === notes);

    if (existingIndex > -1) {
        cart[existingIndex].qty += qty;
    } else {
        cart.push({
            id: item.id,
            name: item.name,
            price: item.price,
            image: item.image,
            qty: qty,
            notes: notes
        });
    }

    DB.saveCart(cart);
    showToast(`"${item.name}" berhasil dimasukkan ke keranjang!`, 'success');
}

function updateCartQty(index, change) {
    const cart = DB.getCart();
    if (!cart[index]) return;

    cart[index].qty += change;
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
        showToast('Item dihapus dari keranjang', 'info');
    }

    DB.saveCart(cart);
}

function removeCartItem(index) {
    const cart = DB.getCart();
    cart.splice(index, 1);
    DB.saveCart(cart);
    showToast('Item berhasil dihapus', 'info');
}

function clearCart() {
    DB.saveCart([]);
    activeCoupon = null;
    showToast('Keranjang telah dikosongkan', 'info');
}

function updateCartUI() {
    const cart = DB.getCart();
    const countBadge = document.getElementById('cart-count-badge');
    const floatingBadge = document.getElementById('cart-floating-count');
    const totalCount = cart.reduce((acc, cur) => acc + cur.qty, 0);

    if (countBadge) {
        countBadge.innerText = totalCount;
        countBadge.classList.toggle('hidden', totalCount === 0);
    }
    if (floatingBadge) {
        floatingBadge.innerText = totalCount;
    }

    renderCartDrawerItems();
    calculateCartTotals();
}

function renderCartDrawerItems() {
    const container = document.getElementById('cart-items-container');
    const emptyState = document.getElementById('cart-empty-state');
    const footer = document.getElementById('cart-drawer-footer');
    if (!container) return;

    const cart = DB.getCart();

    if (cart.length === 0) {
        container.innerHTML = '';
        if (emptyState) emptyState.classList.remove('hidden');
        if (footer) footer.classList.add('hidden');
        return;
    }

    if (emptyState) emptyState.classList.add('hidden');
    if (footer) footer.classList.remove('hidden');

    container.innerHTML = cart.map((item, idx) => `
        <div class="flex items-center gap-3 p-3 bg-slate-50 hover:bg-amber-50/50 rounded-2xl border border-slate-100 transition">
            <img src="${item.image}" alt="${item.name}" class="w-16 h-16 rounded-xl object-cover border border-slate-200">
            
            <div class="flex-1 min-w-0">
                <h4 class="font-bold text-slate-800 text-xs md:text-sm truncate">${item.name}</h4>
                <p class="text-amber-600 font-extrabold text-xs mt-0.5">${formatRupiah(item.price)}</p>
                ${item.notes ? `<p class="text-[11px] text-slate-500 italic truncate mt-0.5"><i class="fa-regular fa-comment-dots text-[10px]"></i> ${item.notes}</p>` : ''}
            </div>

            <div class="flex items-center gap-1.5 bg-white border border-slate-200 rounded-xl px-2 py-1 shadow-sm">
                <button onclick="updateCartQty(${idx}, -1)" class="w-5 h-5 flex items-center justify-center text-slate-500 hover:text-rose-600 active:scale-90 font-bold text-xs">
                    <i class="fa-solid fa-minus text-[10px]"></i>
                </button>
                <span class="w-6 text-center font-bold text-xs text-slate-800">${item.qty}</span>
                <button onclick="updateCartQty(${idx}, 1)" class="w-5 h-5 flex items-center justify-center text-slate-500 hover:text-amber-600 active:scale-90 font-bold text-xs">
                    <i class="fa-solid fa-plus text-[10px]"></i>
                </button>
            </div>

            <button onclick="removeCartItem(${idx})" class="text-slate-300 hover:text-rose-500 p-1.5 transition" title="Hapus">
                <i class="fa-solid fa-trash-can text-xs"></i>
            </button>
        </div>
    `).join('');
}

function calculateCartTotals() {
    const cart = DB.getCart();
    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
    
    // Order type delivery fee
    const orderTypeSelect = document.getElementById('order-type-select');
    const orderType = orderTypeSelect ? orderTypeSelect.value : 'dinein';
    const deliveryFee = orderType === 'delivery' ? 5000 : 0;

    // Diskon kupon
    let discount = 0;
    if (activeCoupon) {
        if (activeCoupon.discountPercent) {
            discount = Math.round((subtotal * activeCoupon.discountPercent) / 100);
            if (activeCoupon.maxDiscount && discount > activeCoupon.maxDiscount) {
                discount = activeCoupon.maxDiscount;
            }
        } else if (activeCoupon.discountFixed) {
            discount = activeCoupon.discountFixed;
        }
        if (discount > subtotal) discount = subtotal;
    }

    const total = Math.max(0, subtotal - discount + deliveryFee);

    // Update Label UI
    const subtotalEl = document.getElementById('cart-subtotal');
    const discountEl = document.getElementById('cart-discount');
    const deliveryEl = document.getElementById('cart-delivery-fee');
    const totalEl = document.getElementById('cart-total');

    if (subtotalEl) subtotalEl.innerText = formatRupiah(subtotal);
    if (discountEl) discountEl.innerText = '-' + formatRupiah(discount);
    if (deliveryEl) deliveryEl.innerText = formatRupiah(deliveryFee);
    if (totalEl) totalEl.innerText = formatRupiah(total);

    return { subtotal, discount, deliveryFee, total, orderType };
}

// 5. Drawer Keranjang Open/Close
function toggleCartDrawer(open = null) {
    const drawer = document.getElementById('cart-drawer');
    const backdrop = document.getElementById('cart-backdrop');
    if (!drawer || !backdrop) return;

    const isOpen = !drawer.classList.contains('translate-x-full');
    const shouldOpen = open !== null ? open : !isOpen;

    if (shouldOpen) {
        drawer.classList.remove('translate-x-full');
        backdrop.classList.remove('opacity-0', 'pointer-events-none');
        backdrop.classList.add('opacity-100');
    } else {
        drawer.classList.add('translate-x-full');
        backdrop.classList.add('opacity-0', 'pointer-events-none');
        backdrop.classList.remove('opacity-100');
    }
}

// 6. Kupon Diskon Promo
function applyCouponCode() {
    const input = document.getElementById('coupon-input');
    if (!input) return;

    const code = input.value.trim().toUpperCase();
    if (!code) {
        showToast('Masukkan kode promo terlebih dahulu.', 'warning');
        return;
    }

    const coupons = DB.getCoupons();
    const coupon = coupons.find(c => c.code === code);
    const cart = DB.getCart();
    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);

    if (!coupon) {
        showToast('Kode voucher tidak valid.', 'error');
        return;
    }

    if (subtotal < coupon.minPurchase) {
        showToast(`Minimal belanja ${formatRupiah(coupon.minPurchase)} untuk menggunakan kode ini.`, 'warning');
        return;
    }

    activeCoupon = coupon;
    calculateCartTotals();

    const badge = document.getElementById('active-coupon-badge');
    if (badge) {
        badge.innerHTML = `
            <div class="flex items-center justify-between bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs px-3 py-1.5 rounded-xl mt-2">
                <span class="flex items-center gap-1.5">
                    <i class="fa-solid fa-tag text-emerald-600"></i>
                    <b>${coupon.code}</b> (${coupon.desc})
                </span>
                <button onclick="removeCoupon()" class="text-rose-600 hover:text-rose-800 font-bold ml-2">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </div>
        `;
        badge.classList.remove('hidden');
    }

    showToast(`Voucher ${coupon.code} berhasil diterapkan!`, 'success');
}

function removeCoupon() {
    activeCoupon = null;
    const badge = document.getElementById('active-coupon-badge');
    const input = document.getElementById('coupon-input');
    if (badge) badge.classList.add('hidden');
    if (input) input.value = '';
    calculateCartTotals();
    showToast('Voucher promo telah dihapus', 'info');
}

// 7. Modal Checkout
function openCheckoutModal() {
    const cart = DB.getCart();
    if (cart.length === 0) {
        showToast('Keranjang Anda masih kosong!', 'warning');
        return;
    }

    toggleCartDrawer(false);

    const modal = document.getElementById('checkout-modal');
    if (!modal) return;

    // Prefill data jika sudah login
    const user = DB.getCurrentUser();
    if (user) {
        const nameField = document.getElementById('checkout-name');
        const phoneField = document.getElementById('checkout-phone');
        const addressField = document.getElementById('checkout-address');

        if (nameField && !nameField.value) nameField.value = user.name || '';
        if (phoneField && !phoneField.value) phoneField.value = user.phone || '';
        if (addressField && !addressField.value) addressField.value = user.address || '';
    }

    updateCheckoutSummary();
    modal.classList.remove('hidden');
}

function closeCheckoutModal() {
    const modal = document.getElementById('checkout-modal');
    if (modal) modal.classList.add('hidden');
}

function onOrderTypeChanged() {
    const type = document.getElementById('checkout-order-type').value;
    const addressBox = document.getElementById('checkout-address-group');
    const tableBox = document.getElementById('checkout-table-group');

    if (type === 'delivery') {
        if (addressBox) addressBox.classList.remove('hidden');
        if (tableBox) tableBox.classList.add('hidden');
    } else if (type === 'dinein') {
        if (addressBox) addressBox.classList.add('hidden');
        if (tableBox) tableBox.classList.remove('hidden');
    } else {
        if (addressBox) addressBox.classList.add('hidden');
        if (tableBox) tableBox.classList.add('hidden');
    }

    updateCheckoutSummary();
}

function updateCheckoutSummary() {
    const { subtotal, discount, deliveryFee, total } = calculateCartTotals();
    const type = document.getElementById('checkout-order-type') ? document.getElementById('checkout-order-type').value : 'dinein';
    const actualDelivery = type === 'delivery' ? 5000 : 0;
    const finalTotal = Math.max(0, subtotal - discount + actualDelivery);

    const elSub = document.getElementById('checkout-subtotal');
    const elDisc = document.getElementById('checkout-discount');
    const elOngkir = document.getElementById('checkout-delivery');
    const elTotal = document.getElementById('checkout-total-bill');

    if (elSub) elSub.innerText = formatRupiah(subtotal);
    if (elDisc) elDisc.innerText = '-' + formatRupiah(discount);
    if (elOngkir) elOngkir.innerText = formatRupiah(actualDelivery);
    if (elTotal) elTotal.innerText = formatRupiah(finalTotal);
}

// 8. Proses Pemesanan (Place Order)
function submitOrder(e) {
    if (e) e.preventDefault();

    const name = document.getElementById('checkout-name').value.trim();
    const phone = document.getElementById('checkout-phone').value.trim();
    const orderType = document.getElementById('checkout-order-type').value;
    const tableNum = document.getElementById('checkout-table').value.trim();
    const address = document.getElementById('checkout-address').value.trim();
    const paymentMethod = document.querySelector('input[name="payment_method"]:checked')?.value || 'qris';

    if (!name || !phone) {
        showToast('Nama dan No. WhatsApp wajib diisi!', 'warning');
        return;
    }

    if (orderType === 'dinein' && !tableNum) {
        showToast('Mohon masukkan Nomor Meja untuk Dine-in.', 'warning');
        return;
    }

    if (orderType === 'delivery' && !address) {
        showToast('Mohon masukkan Alamat Pengantaran.', 'warning');
        return;
    }

    const cart = DB.getCart();
    if (cart.length === 0) {
        showToast('Keranjang Anda kosong!', 'error');
        return;
    }

    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
    const deliveryFee = orderType === 'delivery' ? 5000 : 0;
    let discount = 0;
    if (activeCoupon) {
        if (activeCoupon.discountPercent) {
            discount = Math.round((subtotal * activeCoupon.discountPercent) / 100);
            if (activeCoupon.maxDiscount && discount > activeCoupon.maxDiscount) discount = activeCoupon.maxDiscount;
        } else if (activeCoupon.discountFixed) {
            discount = activeCoupon.discountFixed;
        }
    }
    const total = Math.max(0, subtotal - discount + deliveryFee);

    const currentUser = DB.getCurrentUser();
    const newOrderId = 'ORD-LADS-' + Math.floor(1000 + Math.random() * 9000);

    const newOrder = {
        id: newOrderId,
        createdAt: new Date().toISOString(),
        customer: {
            name: name,
            email: currentUser ? currentUser.email : `${name.toLowerCase().replace(/\s+/g, '')}@guest.com`,
            phone: phone,
            orderType: orderType,
            tableNumber: tableNum,
            address: orderType === 'delivery' ? address : (orderType === 'dinein' ? `Meja ${tableNum}` : 'Takeaway / Ambil Sendiri')
        },
        items: [...cart],
        subtotal: subtotal,
        discount: discount,
        couponCode: activeCoupon ? activeCoupon.code : '',
        deliveryFee: deliveryFee,
        total: total,
        paymentMethod: paymentMethod,
        paymentStatus: paymentMethod === 'cash' ? 'Bayar di Kasir' : 'Lunas (Otomatis)',
        status: 'menunggu',
        timeline: [
            {
                status: 'menunggu',
                time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
                text: 'Pesanan dibuat & menunggu konfirmasi kasir'
            }
        ]
    };

    // Simpan ke database
    const orders = DB.getOrders();
    orders.unshift(newOrder);
    DB.saveOrders(orders);

    // Kosongkan keranjang
    DB.saveCart([]);
    activeCoupon = null;

    closeCheckoutModal();
    openSuccessModal(newOrder);
}

// 9. Modal Sukses & Struk / Invoice Digital
let lastCreatedOrder = null;

function openSuccessModal(order) {
    lastCreatedOrder = order;
    const modal = document.getElementById('order-success-modal');
    if (!modal) return;

    document.getElementById('success-order-id').innerText = order.id;
    document.getElementById('success-total-price').innerText = formatRupiah(order.total);
    document.getElementById('success-customer-name').innerText = order.customer.name;
    document.getElementById('success-payment-method').innerText = order.paymentMethod.toUpperCase();

    // QRIS Display jika memilih QRIS
    const qrisSection = document.getElementById('success-qris-display');
    if (qrisSection) {
        if (order.paymentMethod === 'qris') {
            qrisSection.classList.remove('hidden');
        } else {
            qrisSection.classList.add('hidden');
        }
    }

    modal.classList.remove('hidden');
}

function closeSuccessModal() {
    const modal = document.getElementById('order-success-modal');
    if (modal) modal.classList.add('hidden');
}

// Cetak Struk Pembelian
function printOrderReceipt(order = null) {
    const targetOrder = order || lastCreatedOrder;
    if (!targetOrder) {
        showToast('Data pesanan tidak ditemukan', 'warning');
        return;
    }
    printReceipt(targetOrder);
}

// 10. Modal Riwayat Pesanan Pelanggan (Customer Orders)
function openCustomerOrdersModal() {
    const modal = document.getElementById('customer-orders-modal');
    if (!modal) return;

    const user = DB.getCurrentUser();
    if (!user) {
        showToast('Silakan login terlebih dahulu untuk melihat pesanan Anda.', 'warning');
        setTimeout(() => window.location.href = 'login.html', 800);
        return;
    }

    renderCustomerOrdersList(user);
    modal.classList.remove('hidden');
}

function closeCustomerOrdersModal() {
    const modal = document.getElementById('customer-orders-modal');
    if (modal) modal.classList.add('hidden');
}

function renderCustomerOrdersList(user) {
    const container = document.getElementById('customer-orders-list');
    if (!container) return;

    const allOrders = DB.getOrders();
    // Filter berdasarkan email atau nama user
    const myOrders = allOrders.filter(o => 
        (o.customer.email && o.customer.email.toLowerCase() === user.email.toLowerCase()) ||
        (o.customer.name && o.customer.name.toLowerCase() === user.name.toLowerCase())
    );

    if (myOrders.length === 0) {
        container.innerHTML = `
            <div class="text-center py-10">
                <i class="fa-solid fa-receipt text-slate-300 text-5xl mb-3"></i>
                <h4 class="font-bold text-slate-700">Belum Ada Pesanan</h4>
                <p class="text-xs text-slate-500 mt-1">Anda belum pernah melakukan pemesanan di Warung Lads.</p>
                <button onclick="closeCustomerOrdersModal()" class="mt-4 bg-amber-600 text-white text-xs font-semibold px-4 py-2 rounded-xl">
                    Pesan Makanan Sekarang
                </button>
            </div>
        `;
        return;
    }

    const statusBadges = {
        menunggu: { bg: 'bg-amber-100 text-amber-800 border-amber-200', label: 'Menunggu Konfirmasi' },
        diproses: { bg: 'bg-blue-100 text-blue-800 border-blue-200', label: 'Sedang Dimasak' },
        siap: { bg: 'bg-indigo-100 text-indigo-800 border-indigo-200', label: 'Siap Disajikan / Diantar' },
        selesai: { bg: 'bg-emerald-100 text-emerald-800 border-emerald-200', label: 'Selesai' },
        dibatalkan: { bg: 'bg-rose-100 text-rose-800 border-rose-200', label: 'Dibatalkan' }
    };

    container.innerHTML = myOrders.map(order => {
        const badge = statusBadges[order.status] || statusBadges.menunggu;
        return `
            <div class="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm hover:shadow-md transition">
                <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                    <div>
                        <span class="font-extrabold text-slate-800 text-sm">${order.id}</span>
                        <span class="text-xs text-slate-400 block">${new Date(order.createdAt).toLocaleString('id-ID')}</span>
                    </div>
                    <span class="text-xs font-bold px-3 py-1 rounded-full border ${badge.bg}">
                        ${badge.label}
                    </span>
                </div>

                <!-- Items -->
                <div class="py-3 space-y-1.5 text-xs">
                    ${order.items.map(it => `
                        <div class="flex justify-between text-slate-700">
                            <span>${it.name} <b class="text-amber-600">x${it.qty}</b></span>
                            <span class="font-semibold">${formatRupiah(it.price * it.qty)}</span>
                        </div>
                    `).join('')}
                </div>

                <!-- Footer Summary -->
                <div class="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <div>
                        <span class="text-[11px] text-slate-400 block">Total Pembayaran</span>
                        <span class="text-sm font-extrabold text-amber-600">${formatRupiah(order.total)}</span>
                    </div>
                    <button onclick='printReceipt(${JSON.stringify(order)})' class="bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold px-3 py-1.5 rounded-xl transition flex items-center gap-1.5">
                        <i class="fa-solid fa-print"></i> Cetak Struk
                    </button>
                </div>
            </div>
        `;
    }).join('');
}
