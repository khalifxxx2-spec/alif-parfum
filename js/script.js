/**
 * Energy Parfum Man - Interactive Script
 * Mengelola interaksi navigasi dan efek scroll
 */

// 1. Seleksi Elemen
const navbarNav = document.querySelector('.navbar-nav');
const hamburger = document.querySelector('#hamburger-menu');
const navbar = document.querySelector('.navbar');

// 2. Toggle Class Active untuk Hamburger Menu
// Ketika hamburger menu diklik, munculkan sidebar
hamburger.onclick = (e) => {
  navbarNav.classList.toggle('active');
  e.preventDefault(); // Mencegah link meloncat ke atas saat diklik
};

// 3. Menutup Sidebar Secara Otomatis
// Klik di luar sidebar atau di luar hamburger untuk menghilangkan menu (UX Friendly)
document.addEventListener('click', function (e) {
  if (!hamburger.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove('active');
  }
});

// 4. Efek Navbar Berubah Warna (Scrolling Effect)
// Memberikan kesan dinamis saat user melakukan scroll
window.onscroll = () => {
  if (window.scrollY > 100) {
    // Saat di-scroll ke bawah lebih dari 100px
    navbar.style.backgroundColor = 'rgba(1, 1, 1, 0.95)';
    navbar.style.borderBottom = '1px solid var(--primary)';
    navbar.style.transition = '0.5s';
  } else {
    // Saat kembali ke posisi paling atas
    navbar.style.backgroundColor = 'rgba(1, 1, 1, 0.8)';
    navbar.style.borderBottom = '1px solid #513c28';
  }
};

// 5. Smooth Scroll untuk Link Navigasi
// Memastikan menu tertutup saat salah satu link navigasi diklik (khusus tampilan Mobile)
document.querySelectorAll('.navbar-nav a').forEach((link) => {
  link.onclick = () => {
    navbarNav.classList.remove('active');
  };
});

// 6. Integrasi Feather Icons (Sudah ada di HTML, dipastikan ulang di sini)
if (typeof feather !== 'undefined') {
  feather.replace();
}
// Ambil semua tombol belanja
const addToCartButtons = document.querySelectorAll('.item-cart-button');
const cartIcon = document.querySelector('#shopping-cart');

// Logika saat tombol diklik
addToCartButtons.forEach((btn) => {
  btn.onclick = (e) => {
    e.preventDefault();
    
    // Ambil nama produk dari elemen h3 terdekat
    const productTitle = btn.parentElement.querySelector('.menu-card-title').innerText;
    
    // Efek sederhana: Beritahu user produk berhasil ditambah
    alert(`Berhasil menambahkan ${productTitle} ke keranjang!`);
    
    // Opsional: Animasi sedikit pada ikon keranjang di navbar
    cartIcon.style.color = 'var(--primary)';
    setTimeout(() => {
        cartIcon.style.color = '#fff';
    }, 500);
  };
});
const shoppingCart = document.querySelector('.shopping-cart');
const cartBtn = document.querySelector('#shopping-cart');

// Toggle Keranjang saat ikon diklik
cartBtn.onclick = (e) => {
  shoppingCart.classList.toggle('active');
  e.preventDefault();
};

// Menutup keranjang jika klik di area mana saja selain keranjang & ikonnya
document.addEventListener('click', function (e) {
  if (!cartBtn.contains(e.target) && !shoppingCart.contains(e.target)) {
    shoppingCart.classList.remove('active');
  }
});

// Logika Tambah Item (Simulasi interaktif)
const cartButtons = document.querySelectorAll('.item-cart-button');
cartButtons.forEach((btn) => {
  btn.onclick = (e) => {
    e.preventDefault();
    // Buka keranjang otomatis saat item ditambah
    shoppingCart.classList.add('active');
    
    // Opsional: Anda bisa menambahkan logika array push di sini untuk 
    // menambah data produk secara nyata ke dalam list keranjang.
  };
});
