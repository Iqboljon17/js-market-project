
// =====================================================
// 1. FETCH PRODUCTS
// =====================================================

const url =
'https://kolzsticks.github.io/Free-Ecommerce-Products-Api/main/products.json';

const promise = fetch(url);


promise.then(function(response) {

return response.json();

}).then(function(data) {

const products = data;

const productsContainer =
document.getElementById("productsContainer");


console.log("Products:", products);
console.log("Container:", productsContainer);


// =================================================
// 2. DISPLAY PRODUCTS
// =================================================

for (let i = 0; i < products.length; i++) {

const product = products[i];


const productCard =
document.createElement("div");

productCard.classList.add("product-card");


productCard.innerHTML = `

<img
src="${product.image}"
alt="${product.name}"
class="product-image"
>

<div class="product-info">

<h3 class="product-name">
${product.name}
</h3>

<p class="rating">
⭐⭐⭐⭐⭐
</p>

<p class="price">
$${product.priceCents / 100}
</p>

<button
class="add-button"
data-id="${product.id}">
Add to Cart
</button>

</div>

`;


productsContainer.appendChild(productCard);


// =================================================
// 3. ADD TO CART BUTTON
// =================================================

const button =
productCard.querySelector(".add-button");


button.addEventListener("click", function() {
const productId =
button.getAttribute("data-id");


console.log(
"Clicked product:",
productId
);


// Get existing cart
let cart =
JSON.parse(
localStorage.getItem("cart")
) || [];


// Check if product already exists
const existingProduct =
cart.find(function(item) {

return item.id === productId;

});


// If product already exists
if (existingProduct) {

existingProduct.quantity++;

}

// If product is new
else {

product.quantity = 1;

cart.push(product);

}


// Save cart
localStorage.setItem(
"cart",
JSON.stringify(cart)
);


console.log("Updated cart:", cart);


// If cart is currently open,
// update it immediately
if (cartOpen) {

displayCart();

}

});

}

}).catch(function(error) {

console.log("ERROR:", error);

});

// =====================================================
// 4. SHOP BUTTON
// =====================================================
let productCard = document.getElementById("productsContainer")
const btn =
document.getElementById("shop-button");


btn.addEventListener("click", function() {

console.log("Shop button clicked");
productCard.classList.toggle("shop-button-visible")

});


// =====================================================
// 5. CART VARIABLES
// =====================================================

const cartButton =
document.getElementById("cart-button");


let cartOpen = false;


// =====================================================
// 6. CART BUTTON
// =====================================================

cartButton.addEventListener("click", function() {

// Check if cart panel already exists
let cartPanel =
document.querySelector(".cart-panel");


// If it doesn't exist, create it
if (!cartPanel) {

createCartPanel();

cartPanel =
document.querySelector(".cart-panel");

}


// -----------------------------------------------
// CLOSE CART
// -----------------------------------------------

if (cartOpen) {

cartPanel.classList.remove("show");

cartOpen = false;


// Remove after animation finishes
setTimeout(function() {

if (cartPanel) {

cartPanel.remove();

}

}, 350);

}

// -----------------------------------------------
// OPEN CART
// -----------------------------------------------

else {

displayCart();

cartPanel.classList.add("show");

cartOpen = true;

}

});


// =====================================================
// 7. CREATE CART PANEL
// =====================================================

function createCartPanel() {

const cartPanel =
document.createElement("div");


cartPanel.classList.add("cart-panel");


cartPanel.innerHTML = `

<div class="cart-title">

<h2>
Shopping Cart
</h2>

<button class="close-cart">
×
</button>

</div>


<div id="cartItems"></div>


<button
id="delete-item"
class="delete-item">
🗑 Clear Cart
</button>


<div class="cart-total">

<span>
Total
</span>

<span id="cartTotal">
$0.00
</span>

</div>

`;


// Add cart panel to the page
document.body.appendChild(cartPanel);


// =================================================
// 8. CLEAR ENTIRE CART
// =================================================

const clearCartButton =
cartPanel.querySelector("#delete-item");


clearCartButton.addEventListener(
"click",
function() {

// Delete cart from localStorage
localStorage.removeItem("cart");


// Update cart display
displayCart();

}
);


// =================================================
// 9. CLOSE BUTTON
// =================================================

const closeButton =
cartPanel.querySelector(".close-cart");


closeButton.addEventListener(
"click",
function() {

cartPanel.classList.remove("show");

cartOpen = false;


setTimeout(function() {

cartPanel.remove();

}, 350);

}
);

}


// =====================================================
// 10. DISPLAY CART
// =====================================================

function displayCart() {

const cart =
JSON.parse(
localStorage.getItem("cart")
) || [];


const cartItems =
document.getElementById("cartItems");


// Clear old cart display
cartItems.innerHTML = "";


// =================================================
// EMPTY CART
// =================================================

if (cart.length === 0) {

cartItems.innerHTML = `

<div class="empty-cart">

<h3>
Your cart is empty
</h3>

<p>
Add some products to your cart.
</p>

</div>

`;


document.getElementById(
"cartTotal"
).textContent = "$0.00";


return;

}


// =================================================
// CALCULATE TOTAL
// =================================================

let total = 0;


// =================================================
// DISPLAY EACH PRODUCT
// =================================================

for (let i = 0; i < cart.length; i++) {

const product = cart[i];


const item =
document.createElement("div");


item.classList.add("cart-item");


item.innerHTML = `

<img
src="${product.image}"
alt="${product.name}"
>


<div class="cart-item-info">

<h3>
${product.name}
</h3>


<p class="cart-price">

$${(
product.priceCents / 100
).toFixed(2)}

</p>


<p class="cart-quantity">

Quantity:
${product.quantity}

</p>


<button
class="delete-product"
data-id="${product.id}">

🗑 Remove

</button>

</div>

`;


cartItems.appendChild(item);


// =================================================
// REMOVE INDIVIDUAL PRODUCT
// =================================================

const deleteButton =
item.querySelector(
".delete-product"
);


deleteButton.addEventListener(
"click",
function() {

const productId =
deleteButton.getAttribute(
"data-id"
);


// Get current cart
let cart =
JSON.parse(
localStorage.getItem(
"cart"
)
) || [];


// Remove selected product
cart = cart.filter(function(item) {
return item.id !== productId;
});


// Save updated cart
localStorage.setItem(
"cart",
JSON.stringify(cart)
);


// Refresh cart
displayCart();

}
);


// Calculate total
total += product.priceCents * product.quantity;

}


// =================================================
// DISPLAY TOTAL
// =================================================

document.getElementById(
"cartTotal"
).textContent =
"$" +
(total / 100).toFixed(2);

}
