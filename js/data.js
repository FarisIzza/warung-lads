/**
 * Data Storage & Seed Initializer for WARUNG LADS
 * Menggunakan localStorage untuk persistensi data real-time
 */

const STORAGE_KEYS = {
    MENU: 'warung_lads_menu',
    ORDERS: 'warung_lads_orders',
    USERS: 'warung_lads_users',
    CURRENT_USER: 'warung_lads_current_user',
    CART: 'warung_lads_cart',
    COUPONS: 'warung_lads_coupons'
};

const DEFAULT_CATEGORIES = [
    { id: 'all', name: 'Semua Menu', icon: 'fa-utensils' },
    { id: 'bestseller', name: 'Best Seller ⭐', icon: 'fa-fire' },
    { id: 'makanan', name: 'Makanan Berat 🍛', icon: 'fa-bowl-rice' },
    { id: 'camilan', name: 'Camilan & Snack 🍟', icon: 'fa-cookie-bite' },
    { id: 'minuman', name: 'Minuman Segar 🧋', icon: 'fa-glass-water' },
    { id: 'paket', name: 'Paket Hemat 🏷️', icon: 'fa-tags' }
];

const DEFAULT_MENU = [
    {
        id: 'MN001',
        name: 'Nasi Ayam Bakar Madu Lads',
        category: 'makanan',
        price: 22000,
        originalPrice: 26000,
        rating: 4.9,
        reviewsCount: 142,
        image: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=700&q=80',
        badge: 'Best Seller',
        isBestSeller: true,
        isAvailable: true,
        description: 'Potongan ayam empuk dibakar dengan karamelisasi bumbu madu gurih khas Lads. Disajikan dengan nasi hangat, lalapan timun selada, dan sambal terasi matang nampol.',
        spicyLevel: 2,
        prepTime: '12-15 Menit'
    },
    {
        id: 'MN002',
        name: 'Nasi Bebek Sambal Korek Juara',
        category: 'makanan',
        price: 26000,
        originalPrice: 30000,
        rating: 4.9,
        reviewsCount: 98,
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80',
        badge: 'Favorit Pedas',
        isBestSeller: true,
        isAvailable: true,
        description: 'Bebek muda berbumbu rempah ungkep gurih digoreng renyah garing di luar namun lembut di dalam, disiram sambal korek ulek rawit merah panas beraroma bawang.',
        spicyLevel: 4,
        prepTime: '15 Menit'
    },
    {
        id: 'MN003',
        name: 'Nasi Goreng Spesial Lads',
        category: 'makanan',
        price: 18000,
        originalPrice: 20000,
        rating: 4.8,
        reviewsCount: 210,
        image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=700&q=80',
        badge: 'Klasik',
        isBestSeller: true,
        isAvailable: true,
        description: 'Nasi goreng harum khas wajan baja (smokey aroma) dengan isian suwiran ayam, sosis, bakso, telur mata sapi setengah matang, acar timun segar dan kerupuk renyah.',
        spicyLevel: 2,
        prepTime: '10 Menit'
    },
    {
        id: 'MN004',
        name: 'Mie Nyemek Komplit Lads',
        category: 'makanan',
        price: 16000,
        originalPrice: 19000,
        rating: 4.8,
        reviewsCount: 165,
        image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=700&q=80',
        badge: 'Populer',
        isBestSeller: true,
        isAvailable: true,
        description: 'Mie kuning kenyal dimasak kuah nyemek bumbu kental manis gurih, orak-arik telur, irisan bakso sapi, daun sawi hijau, taburan bawang goreng dan cabai rawit utuh.',
        spicyLevel: 3,
        prepTime: '10 Menit'
    },
    {
        id: 'MN005',
        name: 'Nasi Kulit Krispi Sambal Bawang',
        category: 'makanan',
        price: 15000,
        originalPrice: 18000,
        rating: 4.7,
        reviewsCount: 119,
        image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=700&q=80',
        badge: 'Kriuk Mantap',
        isBestSeller: true,
        isAvailable: true,
        description: 'Kulit ayam goreng tepung rempah super garing kriuk, telur ceplok gurih, serundeng kelapa wangi, dan sambal bawang pedas segar.',
        spicyLevel: 3,
        prepTime: '8 Menit'
    },
    {
        id: 'MN006',
        name: 'Indomie Bangladesh Premium',
        category: 'makanan',
        price: 14000,
        originalPrice: 16000,
        rating: 4.9,
        reviewsCount: 184,
        image: 'https://images.unsplash.com/photo-1612927601601-6638404737ce?auto=format&fit=crop&w=700&q=80',
        badge: 'Viral',
        isBestSeller: true,
        isAvailable: true,
        description: 'Indomie racikan kuah kental rempah kari khas Medan/Aceh, telur setengah matang lembut, sawi manis, dan taburan bawang goreng renyah.',
        spicyLevel: 2,
        prepTime: '8 Menit'
    },
    {
        id: 'MN007',
        name: 'Ayam Geprek Keju Mozarella',
        category: 'makanan',
        price: 20000,
        originalPrice: 24000,
        rating: 4.8,
        reviewsCount: 130,
        image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=700&q=80',
        badge: 'Favorit',
        isBestSeller: false,
        isAvailable: true,
        description: 'Fillet ayam crispy digeprek lumat dengan sambal korek rawit merah, diberi topping lelehan keju mozzarella gurih yang dibakar torch.',
        spicyLevel: 4,
        prepTime: '12 Menit'
    },
    {
        id: 'MN008',
        name: 'Nasi Gila Komplit Lads',
        category: 'makanan',
        price: 18000,
        originalPrice: 21000,
        rating: 4.7,
        reviewsCount: 92,
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=700&q=80',
        badge: 'Porsi Kenyang',
        isBestSeller: false,
        isAvailable: true,
        description: 'Tumisan komplit sosis sapi, bakso, ayam suwir, telur orak-arik dengan saus bumbu lada hitam pedas manis disajikan di atas nasi putih pulen hangat.',
        spicyLevel: 2,
        prepTime: '10 Menit'
    },
    {
        id: 'MN009',
        name: 'Tahu Cabe Garam Krispi',
        category: 'camilan',
        price: 12000,
        originalPrice: 15000,
        rating: 4.8,
        reviewsCount: 88,
        image: 'https://images.unsplash.com/photo-1546069901-d729e24694e9?auto=format&fit=crop&w=700&q=80',
        badge: 'Camilan Juara',
        isBestSeller: true,
        isAvailable: true,
        description: 'Tahu sutra lembut dibalut tepung krispi gurih, ditumis dengan rajangan cabai rawit segar, bawang putih cincang goreng renyah dan daun bawang wangi.',
        spicyLevel: 2,
        prepTime: '8 Menit'
    },
    {
        id: 'MN010',
        name: 'Pisang Goreng Keju Karamel',
        category: 'camilan',
        price: 14000,
        originalPrice: 17000,
        rating: 4.9,
        reviewsCount: 104,
        image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=700&q=80',
        badge: 'Manis Gurih',
        isBestSeller: true,
        isAvailable: true,
        description: 'Pisang raja manis goreng tepung crispy keemasan, ditaburi parutan keju cheddar melimpah dan disiram susu kental manis serta saus karamel lezat.',
        spicyLevel: 0,
        prepTime: '10 Menit'
    },
    {
        id: 'MN011',
        name: 'Tempe Mendoan Royall (Isi 4)',
        category: 'camilan',
        price: 12000,
        originalPrice: 14000,
        rating: 4.7,
        reviewsCount: 75,
        image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=700&q=80',
        badge: 'Tradisional',
        isBestSeller: false,
        isAvailable: true,
        description: 'Tempe mendoan lembut khas Banyumas dengan adonan tepung ketumbar dan daun bawang melimpah, disajikan hangat dengan sambal kecap rawit pedas.',
        spicyLevel: 1,
        prepTime: '7 Menit'
    },
    {
        id: 'MN012',
        name: 'Cireng Crispy Bumbu Rujak',
        category: 'camilan',
        price: 12000,
        originalPrice: 15000,
        rating: 4.8,
        reviewsCount: 82,
        image: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=700&q=80',
        badge: 'Kenyal Renyah',
        isBestSeller: false,
        isAvailable: true,
        description: 'Cireng tepung tapioka kenyal gurih di dalam dengan sensasi garing di luar, disajikan dengan cocolan saus rujak gula aren pedas asam segar.',
        spicyLevel: 2,
        prepTime: '8 Menit'
    },
    {
        id: 'MN013',
        name: 'Dimsum Ayam Mentai (Isi 4)',
        category: 'camilan',
        price: 18000,
        originalPrice: 22000,
        rating: 4.9,
        reviewsCount: 115,
        image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=700&q=80',
        badge: 'Creamy',
        isBestSeller: true,
        isAvailable: true,
        description: 'Siomay dimsum daging ayam padat juicy dikukus lembut, diberi topping saus mentai gurih creamy dan dibakar torch wangi dengan taburan nori.',
        spicyLevel: 1,
        prepTime: '10 Menit'
    },
    {
        id: 'MN014',
        name: 'Es Teh Manis Jumbo Lads',
        category: 'minuman',
        price: 5000,
        originalPrice: 6000,
        rating: 4.9,
        reviewsCount: 310,
        image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=700&q=80',
        badge: 'Wajib Coba',
        isBestSeller: true,
        isAvailable: true,
        description: 'Es teh racikan daun teh melati pilihan wangi pekat, manis pas gula tebu murni disajikan dalam gelas jumbo super segar pelepas dahaga.',
        spicyLevel: 0,
        prepTime: '3 Menit'
    },
    {
        id: 'MN015',
        name: 'Es Jeruk Nipis Selasih',
        category: 'minuman',
        price: 8000,
        originalPrice: 10000,
        rating: 4.8,
        reviewsCount: 78,
        image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=700&q=80',
        badge: 'Segar Banget',
        isBestSeller: false,
        isAvailable: true,
        description: 'Perasan jeruk nipis asli dipadukan sirup gula murni, es batu melimpah, dan biji selasih yang kaya serat menyegarkan tenggorokan.',
        spicyLevel: 0,
        prepTime: '4 Menit'
    },
    {
        id: 'MN016',
        name: 'Kopi Susu Gula Aren Lads',
        category: 'minuman',
        price: 15000,
        originalPrice: 18000,
        rating: 4.9,
        reviewsCount: 152,
        image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=700&q=80',
        badge: 'Favorit Kopi',
        isBestSeller: true,
        isAvailable: true,
        description: 'Double espresso biji kopi lokal berpadu susu segar creamy dan manis legit sirup gula aren organik asli.',
        spicyLevel: 0,
        prepTime: '5 Menit'
    },
    {
        id: 'MN017',
        name: 'Es Cincau Milosaurus',
        category: 'minuman',
        price: 12000,
        originalPrice: 15000,
        rating: 4.8,
        reviewsCount: 64,
        image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=700&q=80',
        badge: 'Segar Cokelat',
        isBestSeller: false,
        isAvailable: true,
        description: 'Potongan cincau hitam kenyal lembut disiram susu cokelat Milo kental gurih, es batu dingin, dan taburan bubuk Milo gunting melimpah di atasnya.',
        spicyLevel: 0,
        prepTime: '4 Menit'
    },
    {
        id: 'MN018',
        name: 'Paket Kombo Mahasiswa Kenyang',
        category: 'paket',
        price: 24000,
        originalPrice: 29000,
        rating: 5.0,
        reviewsCount: 220,
        image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=700&q=80',
        badge: 'Super Hemat 🏷️',
        isBestSeller: true,
        isAvailable: true,
        description: 'Nasi Ayam Bakar Madu Lads + Es Teh Manis Jumbo + Kerupuk Udang Renyah. Paling hemat, kenyang maksimal!',
        spicyLevel: 2,
        prepTime: '12 Menit'
    },
    {
        id: 'MN019',
        name: 'Paket Nongkrong Bareng Lads',
        category: 'paket',
        price: 45000,
        originalPrice: 54000,
        rating: 4.9,
        reviewsCount: 89,
        image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=700&q=80',
        badge: 'Paket Berdua',
        isBestSeller: true,
        isAvailable: true,
        description: '1 Porsi Tahu Cabe Garam + 1 Porsi Cireng Krispy Bumbu Rujak + 2 Gelas Kopi Susu Gula Aren Lads. Cocok untuk ngobrol santai!',
        spicyLevel: 2,
        prepTime: '12 Menit'
    }
];

const DEFAULT_USERS = [
    {
        id: 'USR001',
        name: 'Admin Warung Lads (Pengelola)',
        email: 'admin@warunglads.com',
        password: 'admin123',
        role: 'admin',
        phone: '081234567890',
        address: 'Warung Lads Pusat, Jl. Kuliner Nusantara No. 88, Jakarta Selatan'
    },
    {
        id: 'USR002',
        name: 'Budi Pratama (Pelanggan Setia)',
        email: 'pelanggan@warunglads.com',
        password: 'pelanggan123',
        role: 'customer',
        phone: '085712345678',
        address: 'Jl. Kenanga Melati No. 12, RT 03/RW 05, Kebayoran Baru, Jakarta Selatan'
    }
];

const DEFAULT_COUPONS = [
    {
        code: 'LADSHEMAT',
        discountPercent: 15,
        maxDiscount: 15000,
        minPurchase: 30000,
        desc: 'Diskon 15% (Min. Belanja Rp 30.000)'
    },
    {
        code: 'MAHASISWA5K',
        discountFixed: 5000,
        minPurchase: 20000,
        desc: 'Potongan Langsung Rp 5.000 (Min. Belanja Rp 20.000)'
    },
    {
        code: 'WARUNGSERU',
        discountPercent: 20,
        maxDiscount: 20000,
        minPurchase: 40000,
        desc: 'Diskon 20% Meriah (Min. Belanja Rp 40.000)'
    }
];

const DEFAULT_ORDERS = [
    {
        id: 'ORD-LADS-1001',
        createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
        customer: {
            name: 'Budi Pratama',
            email: 'pelanggan@warunglads.com',
            phone: '085712345678',
            address: 'Jl. Kenanga Melati No. 12, Kebayoran Baru',
            orderType: 'delivery', // 'dinein', 'takeaway', 'delivery'
            tableNumber: ''
        },
        items: [
            { id: 'MN001', name: 'Nasi Ayam Bakar Madu Lads', price: 22000, qty: 2, notes: 'Sambal dipisah ya mas' },
            { id: 'MN014', name: 'Es Teh Manis Jumbo Lads', price: 5000, qty: 2, notes: 'Manis sedang' }
        ],
        subtotal: 54000,
        discount: 8100,
        couponCode: 'LADSHEMAT',
        deliveryFee: 5000,
        total: 50900,
        paymentMethod: 'qris',
        paymentStatus: 'Lunas',
        status: 'selesai', // 'menunggu', 'diproses', 'siap', 'selesai', 'dibatalkan'
        timeline: [
            { status: 'menunggu', time: '11:00', text: 'Pesanan dibuat oleh pelanggan' },
            { status: 'diproses', time: '11:02', text: 'Pesanan dikonfirmasi & sedang dimasak dapur' },
            { status: 'siap', time: '11:20', text: 'Makanan selesai dikemas & diantar driver' },
            { status: 'selesai', time: '11:45', text: 'Pesanan telah diterima pelanggan' }
        ]
    },
    {
        id: 'ORD-LADS-1002',
        createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
        customer: {
            name: 'Siti Rahmawati',
            email: 'siti@gmail.com',
            phone: '081399887766',
            address: 'Meja No. 04',
            orderType: 'dinein',
            tableNumber: '04'
        },
        items: [
            { id: 'MN004', name: 'Mie Nyemek Komplit Lads', price: 16000, qty: 1, notes: 'Pedas level 3' },
            { id: 'MN009', name: 'Tahu Cabe Garam Krispi', price: 12000, qty: 1, notes: '' },
            { id: 'MN016', name: 'Kopi Susu Gula Aren Lads', price: 15000, qty: 1, notes: 'Less sugar' }
        ],
        subtotal: 43000,
        discount: 5000,
        couponCode: 'MAHASISWA5K',
        deliveryFee: 0,
        total: 38000,
        paymentMethod: 'cash',
        paymentStatus: 'Lunas',
        status: 'siap',
        timeline: [
            { status: 'menunggu', time: '12:30', text: 'Pesanan masuk dari meja 04' },
            { status: 'diproses', time: '12:32', text: 'Dimasak di dapur' },
            { status: 'siap', time: '12:45', text: 'Pesanan siap disajikan ke meja 04' }
        ]
    },
    {
        id: 'ORD-LADS-1003',
        createdAt: new Date(Date.now() - 1800000).toISOString(),
        customer: {
            name: 'Dimas Anggara',
            email: 'dimas@yahoo.com',
            phone: '087811223344',
            address: 'Takeaway - Ambil Sendiri',
            orderType: 'takeaway',
            tableNumber: ''
        },
        items: [
            { id: 'MN002', name: 'Nasi Bebek Sambal Korek Juara', price: 26000, qty: 1, notes: 'Bebek garing' },
            { id: 'MN015', name: 'Es Jeruk Nipis Selasih', price: 8000, qty: 1, notes: '' }
        ],
        subtotal: 34000,
        discount: 0,
        couponCode: '',
        deliveryFee: 0,
        total: 34000,
        paymentMethod: 'transfer',
        paymentStatus: 'Lunas',
        status: 'diproses',
        timeline: [
            { status: 'menunggu', time: '13:10', text: 'Pesanan dibuat' },
            { status: 'diproses', time: '13:12', text: 'Sedang disiapkan di dapur' }
        ]
    },
    {
        id: 'ORD-LADS-1004',
        createdAt: new Date().toISOString(),
        customer: {
            name: 'Budi Pratama',
            email: 'pelanggan@warunglads.com',
            phone: '085712345678',
            address: 'Jl. Kenanga Melati No. 12',
            orderType: 'delivery',
            tableNumber: ''
        },
        items: [
            { id: 'MN018', name: 'Paket Kombo Mahasiswa Kenyang', price: 24000, qty: 1, notes: '' },
            { id: 'MN010', name: 'Pisang Goreng Keju Karamel', price: 14000, qty: 1, notes: 'Kejunya banyakin' }
        ],
        subtotal: 38000,
        discount: 0,
        couponCode: '',
        deliveryFee: 5000,
        total: 43000,
        paymentMethod: 'qris',
        paymentStatus: 'Menunggu Verifikasi',
        status: 'menunggu',
        timeline: [
            { status: 'menunggu', time: 'Baru saja', text: 'Pesanan baru masuk & menunggu konfirmasi Admin' }
        ]
    }
];

// Inisialisasi Database LocalStorage jika belum ada
function initDatabase() {
    if (!localStorage.getItem(STORAGE_KEYS.MENU)) {
        localStorage.setItem(STORAGE_KEYS.MENU, JSON.stringify(DEFAULT_MENU));
    }
    if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(DEFAULT_USERS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.ORDERS)) {
        localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(DEFAULT_ORDERS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.COUPONS)) {
        localStorage.setItem(STORAGE_KEYS.COUPONS, JSON.stringify(DEFAULT_COUPONS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.CART)) {
        localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify([]));
    }
}

// Helper getter & setter
const DB = {
    getMenu: () => JSON.parse(localStorage.getItem(STORAGE_KEYS.MENU) || '[]'),
    saveMenu: (menu) => {
        localStorage.setItem(STORAGE_KEYS.MENU, JSON.stringify(menu));
        window.dispatchEvent(new Event('menu_updated'));
    },
    getOrders: () => JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS) || '[]'),
    saveOrders: (orders) => {
        localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
        window.dispatchEvent(new Event('orders_updated'));
    },
    getUsers: () => JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]'),
    saveUsers: (users) => localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users)),
    getCart: () => JSON.parse(localStorage.getItem(STORAGE_KEYS.CART) || '[]'),
    saveCart: (cart) => {
        localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
        window.dispatchEvent(new Event('cart_updated'));
    },
    getCurrentUser: () => JSON.parse(localStorage.getItem(STORAGE_KEYS.CURRENT_USER) || 'null'),
    setCurrentUser: (user) => {
        if (user) {
            localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
        } else {
            localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
        }
        window.dispatchEvent(new Event('auth_updated'));
    },
    getCoupons: () => JSON.parse(localStorage.getItem(STORAGE_KEYS.COUPONS) || '[]'),
    resetToDefault: () => {
        localStorage.setItem(STORAGE_KEYS.MENU, JSON.stringify(DEFAULT_MENU));
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(DEFAULT_USERS));
        localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(DEFAULT_ORDERS));
        localStorage.setItem(STORAGE_KEYS.COUPONS, JSON.stringify(DEFAULT_COUPONS));
        localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify([]));
        location.reload();
    }
};

// Format Rupiah
function formatRupiah(number) {
    return 'Rp ' + Number(number || 0).toLocaleString('id-ID');
}

// Fungsi Cetak Struk Pembelian (Bisa dipakai di Pelanggan & Admin)
function printReceipt(order) {
    if (!order && typeof lastCreatedOrder !== 'undefined') {
        order = lastCreatedOrder;
    }
    if (!order) return;

    const receiptContent = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Struk Pembelian - ${order.id}</title>
            <style>
                body { font-family: 'Courier New', monospace; font-size: 13px; color: #111; max-width: 320px; margin: 0 auto; padding: 20px 10px; }
                .center { text-align: center; }
                .right { text-align: right; }
                .divider { border-top: 1px dashed #666; margin: 8px 0; }
                .bold { font-weight: bold; }
                .item-row { display: flex; justify-content: space-between; margin-bottom: 4px; }
                .item-name { flex: 1; }
                .item-price { width: 90px; text-align: right; }
                .tag { font-size: 11px; color: #555; }
            </style>
        </head>
        <body>
            <div class="center">
                <h2 style="margin: 0; font-size: 18px;">WARUNG LADS</h2>
                <p style="margin: 3px 0; font-size: 11px;">Cita Rasa Juara, Harga Mahasiswa</p>
                <p style="margin: 3px 0; font-size: 10px;">Jl. Kuliner Nusantara No. 88, Jakarta Selatan</p>
                <p style="margin: 3px 0; font-size: 10px;">WhatsApp: 0812-3456-7890</p>
            </div>

            <div class="divider"></div>
            <div>
                <div>No. Nota : ${order.id}</div>
                <div>Tanggal  : ${new Date(order.createdAt).toLocaleString('id-ID')}</div>
                <div>Kasir    : Sistem Otomatis</div>
                <div>Pelanggan: ${order.customer ? order.customer.name : '-'}</div>
                <div>Tipe     : ${order.customer ? order.customer.orderType.toUpperCase() : '-'} ${order.customer && order.customer.tableNumber ? '(Meja ' + order.customer.tableNumber + ')' : ''}</div>
            </div>
            <div class="divider"></div>

            <div>
                ${(order.items || []).map(item => `
                    <div class="item-row">
                        <div class="item-name">${item.name} x${item.qty}</div>
                        <div class="item-price">${formatRupiah(item.price * item.qty)}</div>
                    </div>
                    ${item.notes ? `<div class="tag">(${item.notes})</div>` : ''}
                `).join('')}
            </div>

            <div class="divider"></div>
            <div class="item-row">
                <div>Subtotal:</div>
                <div class="right">${formatRupiah(order.subtotal)}</div>
            </div>
            ${order.discount ? `
                <div class="item-row">
                    <div>Diskon (${order.couponCode || 'Promo'}):</div>
                    <div class="right">-${formatRupiah(order.discount)}</div>
                </div>
            ` : ''}
            ${order.deliveryFee ? `
                <div class="item-row">
                    <div>Ongkos Kirim:</div>
                    <div class="right">${formatRupiah(order.deliveryFee)}</div>
                </div>
            ` : ''}

            <div class="divider"></div>
            <div class="item-row bold" style="font-size: 15px;">
                <div>TOTAL:</div>
                <div class="right">${formatRupiah(order.total)}</div>
            </div>
            <div class="divider"></div>

            <div class="item-row">
                <div>Metode Bayar:</div>
                <div class="right">${(order.paymentMethod || 'TUNAI').toUpperCase()} (${order.paymentStatus || 'Lunas'})</div>
            </div>

            <div class="center" style="margin-top: 20px;">
                <p style="font-size: 11px; margin: 4px 0;">Terima kasih atas kunjungannya!</p>
                <p style="font-size: 10px; margin: 2px 0;">Instagram: @warunglads</p>
                <p style="font-size: 10px; margin: 2px 0;">Simpan struk ini sebagai bukti pembayaran sah.</p>
            </div>

            <script>
                window.onload = function() {
                    window.print();
                };
            </script>
        </body>
        </html>
    `;

    const printWindow = window.open('', '_blank', 'width=400,height=600');
    if (printWindow) {
        printWindow.document.open();
        printWindow.document.write(receiptContent);
        printWindow.document.close();
    }
}

// Inisialisasi awal saat skrip dimuat
initDatabase();
