// ===============================
// DATA PRODUK
// ===============================
const products = [
    { id: 1, name: "Jus Alpukat", price: 15000, img: "1.jpeg" },
    { id: 2, name: "Jus Strawberry", price: 18000, img: "2.png" },
    { id: 3, name: "Jus Buah Naga", price: 10000, img: "3.jpeg" },
    { id: 4, name: "Jus Melon", price: 13000, img: "4.jpg" },
    { id: 5, name: "Jus Mangga", price: 17000, img: "5.jpeg" },
    { id: 6, name: "Jus Jeruk", price: 25000, img: "6.jpg" },
];

const productList = document.getElementById("products");
const cartCount = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartSection = document.getElementById("cart-section");
const paymentSection = document.getElementById("payment-section");
const paymentSuccess = document.getElementById("payment-success");

let cart = [];

// ===============================
// TAMPILKAN PRODUK
// ===============================
products.forEach(p => {
    const div = document.createElement("div");
    div.classList.add("product");
    div.innerHTML = `
        <img src="${p.img}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>Rp ${p.price.toLocaleString()}</p>
        <button onclick="addToCart(${p.id})">Tambah ke Keranjang</button>
    `;
    productList.appendChild(div);
});

// ===============================
// KERANJANG
// ===============================
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const item = cart.find(i => i.id === id);

    if (item) {
        item.qty++;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    updateCart();
    cartSection.classList.remove("hidden");
}

function updateCart() {
    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        total += item.price * item.qty;
        const li = document.createElement("li");
        li.innerHTML = `
            <div class="cart-item">
                <span>${item.name}</span>
                <div class="quantity-control">
                    <button class="decrease" onclick="changeQty(${item.id}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button class="increase" onclick="changeQty(${item.id}, 1)">+</button>
                </div>
                <span>Rp ${(item.price * item.qty).toLocaleString()}</span>
            </div>
        `;
        cartItems.appendChild(li);
    });

    cartCount.textContent = cart.reduce((sum, i) => sum + i.qty, 0);
    cartTotal.textContent = total.toLocaleString();
}

function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== id);
    }

    updateCart();
    if (cart.length === 0) {
        cartSection.classList.add("hidden");
    }
}

// ===============================
// CHECKOUT
// ===============================
document.getElementById("checkout-btn").addEventListener("click", () => {
    paymentSection.classList.remove("hidden");
    cartSection.classList.add("hidden");
});

// ===============================
// PEMBAYARAN DENGAN KLIK METODE
// ===============================
const paymentBtns = document.querySelectorAll(".payment-option");
const paymentDetails = document.querySelectorAll(".payment-detail");
const confirmBtn = document.getElementById("confirm-payment");

paymentBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-target");
        const targetDetail = document.getElementById(targetId);

        // Tutup semua dulu
        paymentDetails.forEach(d => d.classList.add("hidden"));
        paymentBtns.forEach(b => b.classList.remove("active"));
        paymentSuccess.classList.add("hidden");

        // Tampilkan yang diklik
        btn.classList.add("active");
        targetDetail.classList.remove("hidden");
        confirmBtn.classList.remove("hidden");
    });
});

// ===============================
// KONFIRMASI PEMBAYARAN
// ===============================
confirmBtn.addEventListener("click", () => {
    confirmBtn.disabled = true;
    paymentSuccess.textContent = "⏳ Memproses pembayaran...";
    paymentSuccess.classList.remove("hidden");

    setTimeout(() => {
        paymentSuccess.textContent = "✅ Pembayaran Berhasil! Terima kasih telah berbelanja di website kami";
        confirmBtn.disabled = false;

        // Reset keranjang
        cart = [];
        updateCart();

        // Kembali ke produk setelah 2 detik
        setTimeout(() => {
            paymentSection.classList.add("hidden");
            window.scrollTo({ top: 0, behavior: "smooth" });
        }, 2000);
    }, 2000);
});
