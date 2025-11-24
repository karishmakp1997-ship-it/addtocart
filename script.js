const products = [
    { id: 1, name: "Earphone Ultra Bass", brand: "Earphone", price: 499, img: "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6568/6568949_sd.jpg" },
    { id: 2, name: "Earphone Pro Max", brand: "Earphone", price: 899, img: "https://tse1.mm.bing.net/th/id/OIP.8bzkPRNcBBIMZLpomSxEYQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" },

    { id: 3, name: "Coffee Maker Mini", brand: "Coffee Maker", price: 1999, img: "https://tse4.mm.bing.net/th/id/OIP._MUHRppLzHIpY44b6UEv3QHaHa?rs=1&pid=ImgDetMain&o=7&rm=3", desc: "Quick brew portable design." },
    { id: 4, name: "Coffee Maker Pro", brand: "Coffee Maker", price: 2999, img: "https://tse1.explicit.bing.net/th/id/OIP.GQAEcnJTW6_SiEdTtIHxcwHaHa?w=1500&h=1500&rs=1&pid=ImgDetMain&o=7&rm=3", desc: "Premium automatic brewing." },

    { id: 5, name: "kitchen toy", brand: "Pen", price: 40, img: "https://i5.walmartimages.com/asr/3ab9741e-cc9c-44de-ab18-5a33695db6c4.d876860f3fc9d5e66b96c156ea742bec.jpeg", desc: "Smooth ink writing pen." },
    { id: 6, name: "Signature Pen Blue", brand: "Pen", price: 60, img: "https://m.media-amazon.com/images/I/61VGBy-bM4L._AC_SL1500_.jpg" },

    { id: 7, name: "Motivation Book", brand: "Book", price: 150, img: "https://tse2.mm.bing.net/th/id/OIP.urJlI37QuSgBmQuOymTvDAHaJQ?rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 8, name: "Motivation Book", brand: "Book", price: 150, img: "https://www.livingnorth.com/images/media/articles/things-to-do/staying-in/fantasy%20books/370633.jpg?q=92&fm=pjpq&w=1200" },

    { id: 9, name: "Yellow Top", brand: "Watch", price: 1299, img: "https://tse1.mm.bing.net/th/id/OIP.qGEwK1jg298aorp58jillwHaJ4?w=1500&h=2000&rs=1&pid=ImgDetMain&o=7&rm=3", desc: "Activity tracking watch." },
    { id: 10, name: "Pink Saree", brand: "Watch", price: 2499, img: "data:image/webp;base64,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", desc: "Premium fitness smartwatch." },

    { id: 11, name: "Baggy Jean", brand: "Shoes", price: 1699, img: "https://wwd.com/wp-content/uploads/2023/06/amazon-baggy-jeans.jpg?w=1000", desc: "Comfortable running shoes." },
    { id: 12, name: "vaccum Cleaner", brand: "Shoes", price: 1299, img: "https://th.bing.com/th/id/R.796f16de92fb510b1a3605d9e1b34954?rik=8YCbKh00g2nF%2bA&riu=http%3a%2f%2fadiyprojects.com%2fwp-content%2fuploads%2f2019%2f02%2fCanister-Vacuum-Cleaners.jpg&ehk=EVd4WBLlmtAMUAx8qbvFKmVkxBs0%2b4gowvRy8wgRT30%3d&risl=&pid=ImgRaw&r=0", desc: "Everyday comfort casual shoes." },

    { id: 13, name: "Head Phone", brand: "Bag", price: 799, img: "https://cdn.pixabay.com/photo/2020/04/19/16/33/headphones-5064411_1280.jpg", desc: "Waterproof multi-pocket bag." },
    { id: 14, name: "Women Jacket Black", brand: "Bag", price: 999, img: "https://i.pinimg.com/550x/5c/4b/5e/5c4b5e334ddddf8a231c9b77b3e988a6.jpg", desc: "Shockproof laptop bag." },
];

const productList = document.getElementById("productList");

function displayProducts(list) {
    if (!productList) return;
    productList.innerHTML = "";

    list.forEach(p => {
        productList.innerHTML += `
        <div class="product-card">
            <img src="${p.img}">
            <h3>${p.name}</h3>
            <p>${p.desc}</p>
            <p><b>Brand:</b> ${p.brand}</p>
            <p><b>₹${p.price}</b></p>
            <button onclick="addToCart(${p.id})">Add to Cart</button>
        </div>`;
    });
}

if (productList) displayProducts(products);

const searchBox = document.getElementById("searchBox");
const suggestions = document.getElementById("suggestions");

if (searchBox) {
    searchBox.addEventListener("input", () => {
        let value = searchBox.value.toLowerCase();
        let matched = products.filter(p =>
            p.name.toLowerCase().includes(value) || p.brand.toLowerCase().includes(value)
        );

        suggestions.innerHTML = "";
        if (!value || matched.length === 0) {
            suggestions.style.display = "none";
            return;
        }

        matched.forEach(m => {
            let div = document.createElement("div");
            div.innerText = m.name;
            div.onclick = () => {
                searchBox.value = m.name;
                displayProducts([m]);
                suggestions.style.display = "none";
            };
            suggestions.appendChild(div);
        });

        suggestions.style.display = "block";
    });
}

const brandFilter = document.getElementById("brandFilter");
const priceFilter = document.getElementById("priceFilter");

if (brandFilter) {
    const brands = [...new Set(products.map(p => p.brand))];
    brands.forEach(b => {
        let opt = document.createElement("option");
        opt.value = b;
        opt.innerText = b;
        brandFilter.appendChild(opt);
    });

    brandFilter.addEventListener("change", () => {
        let filtered = brandFilter.value ? products.filter(p => p.brand === brandFilter.value) : products;
        displayProducts(filtered);
    });
}

if (priceFilter) {
    priceFilter.addEventListener("change", () => {
        let sorted = [...products];
        if (priceFilter.value === "low-high") sorted.sort((a, b) => a.price - b.price);
        if (priceFilter.value === "high-low") sorted.sort((a, b) => b.price - a.price);
        displayProducts(sorted);
    });
}

function addToCart(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let existing = cart.find(i => i.id === id);

    if (existing) {
        existing.qty += 1;
    } else {
        let product = products.find(p => p.id === id);
        cart.push({ ...product, qty: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    window.location = "cart.html";
}

const cartItems = document.getElementById("cartItems");
const cartSummary = document.getElementById("cartSummary");

if (cartItems) {
    renderCart();
}

function renderCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cartItems.innerHTML = "";

    cart.forEach((item, index) => {
        cartItems.innerHTML += `
        <div class="cart-item">
            <img src="${item.img}" class="cart-img">
            <div class="cart-info">
                <h3>${item.name}</h3>
                <p>${item.brand}</p>
                <p>₹${item.price}</p>

                <div class="qty-box">
                    <button onclick="changeQty(${index}, -1)">–</button>
                    <span>${item.qty}</span>
                    <button onclick="changeQty(${index}, 1)">+</button>
                </div>

                <button class="remove-btn" onclick="removeItem(${index})">Remove</button>
            </div>
        </div>`;
    });

    updateSummary();
}

function changeQty(index, num) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart[index].qty += num;

    if (cart[index].qty <= 0) cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
}

function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
}

function updateSummary() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let items = cart.reduce((sum, i) => sum + i.qty, 0);
    let subtotal = cart.reduce((sum, i) => sum + (i.price * i.qty), 0);
    let discount = subtotal * 0.10;
    let delivery = cart.length > 0 ? 50 : 0;
    let final = subtotal - discount + delivery;

    cartSummary.innerHTML = `
        <p>No. of items: <b>${items}</b></p>
        <p>Subtotal: ₹${subtotal}</p>
        <p>Discount (10%): -₹${discount}</p>
        <p>Delivery: ₹${delivery}</p>
        <h3>Total: ₹${final}</h3>
    `;
}
