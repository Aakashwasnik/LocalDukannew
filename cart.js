let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartTable = document.getElementById("cartTable");
const grandTotalEl = document.getElementById("grandTotal");

function loadCart() {
  cartTable.innerHTML = "";
  let grandTotal = 0;

  cart.forEach((item, index) => {
    const total = item.price * item.qty;
    grandTotal += total;

    cartTable.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${item.name}</td>
        <td>₹${item.price}</td>
        <td>
          <button onclick="updateQty(${index}, -1)">-</button>
          ${item.qty}
          <button onclick="updateQty(${index}, 1)">+</button>
        </td>
        <td>₹${total}</td>
        <td>
          <button class="btn btn-danger btn-sm" onclick="removeItem(${index})">
            Remove
          </button>
        </td>
      </tr>
    `;
  });

  grandTotalEl.innerText = grandTotal;

  // 🔥 SAVE EXACT TOTAL FOR PAYMENT PAGE
  localStorage.setItem("cartTotal", grandTotal);

  // 🔥 SAVE UPDATED CART ITEMS ALSO
  localStorage.setItem("cart", JSON.stringify(cart));
}

loadCart();

// Update quantity
function updateQty(index, change) {
  cart[index].qty += change;

  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }

  loadCart();
}

// Remove item
function removeItem(index) {
  cart.splice(index, 1);
  loadCart();
}

// 🔥 PLACE ORDER → PAYMENT PAGE
const op = () => {
  if (cart.length === 0) {
    alert("Cart is empty!");
    return;
  }

  // Save final cart again (safety)
  localStorage.setItem("cart", JSON.stringify(cart));
  localStorage.setItem("cartTotal", grandTotalEl.innerText);

  // Redirect to payment page
  window.location.href = "payment.html";
};
