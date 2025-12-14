const products = JSON.parse(localStorage.getItem("products")) || [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const productList = document.getElementById("productList");

function loadProducts() {
  if (products.length === 0) {
    productList.innerHTML = "<p class='text-center'>No products available</p>";
    return;
  }

  products.forEach((product, index) => {
    productList.innerHTML += `
      <div class="col-md-4">
        <div class="product-card">
          <h5>${product.name}</h5>
          <p><strong>₹${product.price}</strong></p>
          <button class="btn btn-primary btn-sm" onclick="addToCart(${index})">
            Add to Cart
          </button>
        </div>
      </div>
    `;
  });
}

loadProducts();

function addToCart(index) {
  const item = products[index];
  const cartItem = cart.find(p => p.name === item.name);

  if (cartItem) {
    cartItem.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Product added to cart");
}
