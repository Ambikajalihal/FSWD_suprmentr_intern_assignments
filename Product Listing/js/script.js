let allProducts = [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* LOAD PRODUCTS */
function loadProducts() {
  fetch("data/products.json")
    .then(res => res.json())
    .then(data => {
      allProducts = data;
      displayProducts(data);
      updateCart();
    });
}

/* DISPLAY PRODUCTS */
function displayProducts(products) {
  let output = "";

  products.forEach((p, index) => {
    let stars = "⭐".repeat(p.rating);

    output += `
      <div class="card">
        <img src="${p.image}" onclick="showDetails(${index})">
        <h3>${p.name}</h3>
        <div class="rating">${stars}</div>
        <p>₹${p.price}</p>
        <button onclick="addToCart(${index})">Add</button>
      </div>
    `;
  });

  document.getElementById("products").innerHTML = output;
}

/* ADD TO CART */
function addToCart(index) {
  cart.push(allProducts[index]);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCart();
}

/* UPDATE CART UI */
function updateCart() {
  document.getElementById("count").innerText = cart.length;

  let output = "";

  cart.forEach((item, i) => {
    output += `
      <div class="card">
        <h3>${item.name}</h3>
        <p>₹${item.price}</p>
        <button onclick="removeItem(${i})">Remove</button>
      </div>
    `;
  });

  document.getElementById("cartItems").innerHTML = output;
}

/* REMOVE ITEM */
function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCart();
}

/* FILTER */
function filterProducts() {
  let value = document.getElementById("filter").value;

  let filtered = allProducts.filter(p =>
    value === "all" || p.category === value
  );

  displayProducts(filtered);
}

/* SEARCH */
function searchProducts() {
  let text = document.getElementById("search").value.toLowerCase();

  let filtered = allProducts.filter(p =>
    p.name.toLowerCase().includes(text)
  );

  displayProducts(filtered);
}

function showDetails(index) {
  let p = allProducts[index];

  let content = `
    <h2>${p.name}</h2>
    <img src="${p.image}" width="100%">
    <p>Price: ₹${p.price}</p>
    <p>Rating: ${"⭐".repeat(p.rating)}</p>
    <button onclick="closeModal()">Close</button>
  `;

  document.getElementById("modalContent").innerHTML = content;
  document.getElementById("modal").style.display = "flex";
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}

/* DARK MODE */
function toggleDark() {
  document.body.classList.toggle("dark");
}

/* INIT */
loadProducts();