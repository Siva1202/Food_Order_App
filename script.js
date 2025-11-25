let cart = [];

const addButtons = document.querySelectorAll(".add-btn");
const cartPanel = document.getElementById("cart-panel");
const openCart = document.getElementById("open-cart");
const closeCart = document.getElementById("close-cart");

const cartItemsContainer = document.getElementById("cart-items");
const totalPriceElement = document.getElementById("total-price");
const cartCount = document.getElementById("cart-count");

openCart.addEventListener("click", () => {
  cartPanel.classList.add("active");
});

closeCart.addEventListener("click", () => {
  cartPanel.classList.remove("active");
});

// Adding items to cart
addButtons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const card = e.target.parentElement;

    const name = card.querySelector("h3").textContent;
    const price = parseInt(card.querySelector("p").textContent.replace("₹", ""));
    const img = card.querySelector("img").src;

    const existing = cart.find((item) => item.name === name);

    if (existing) {
      existing.qty++;
    } else {
      cart.push({ name, price, qty: 1, img });
    }

    updateCart();
  });
});

// Update cart
function updateCart() {
  cartItemsContainer.innerHTML = "";

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `<p>Your cart is empty.</p>`;
    totalPriceElement.textContent = 0;
    cartCount.textContent = 0;
    return;
  }

  cart.forEach((item, index) => {
    const row = document.createElement("div");
    row.classList.add("cart-row");

    row.innerHTML = `
      <p>${item.name}</p>
      <p>₹${item.price}</p>
      <div class="qty-box">
        <button class="qty-btn" onclick="changeQty(${index}, -1)">-</button>
        <span>${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${index}, 1)">+</button>
      </div>
      <button class="remove-btn" onclick="removeItem(${index})">✖</button>
    `;

    cartItemsContainer.appendChild(row);
  });

  updateTotal();
}

// Change quantity
function changeQty(i, num) {
  cart[i].qty += num;

  if (cart[i].qty <= 0) cart.splice(i, 1);

  updateCart();
}

// Remove item
function removeItem(i) {
  cart.splice(i, 1);
  updateCart();
}

// Total price
function updateTotal() {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  totalPriceElement.textContent = total;
  cartCount.textContent = cart.length;
}

// Order
document.getElementById("order-btn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  alert("🎉 Order placed successfully!");
  cart = [];
  updateCart();
});
