const cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartTotal = Number(localStorage.getItem("cartTotal")) || 0;
const delivery = 40;

// Show total
document.getElementById("itemsTotal").innerText = cartTotal;
document.getElementById("grandTotal").innerText = cartTotal + delivery;

// (Optional) show items list
const itemsBox = document.getElementById("paymentItems");
if (itemsBox) {
  cart.forEach(item => {
    itemsBox.innerHTML += `
      <p>${item.name} × ${item.qty} = ₹${item.price * item.qty}</p>
    `;
  });
}
