// Login protection
if (localStorage.getItem("isLoggedIn") !== "true") {
  alert("Please login first!");
  window.location.href = "login.html";
}

let products = JSON.parse(localStorage.getItem("products")) || [];

// Load products on page load
function loadProducts() {
  const table = document.getElementById("productTable");
  table.innerHTML = "";

  products.forEach((product, index) => {
    table.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${product.name}</td>
        <td>₹${product.price}</td>
        <td>
          <button class="btn btn-danger btn-sm" onclick="deleteProduct(${index})">
            Delete
          </button>
        </td>
      </tr>
    `;
  });
}

loadProducts();

// Add product
document.getElementById("productForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const product = {
    name: document.getElementById("productName").value,
    price: document.getElementById("productPrice").value,
    image: document.getElementById("productImage").value
  };

  products.push(product);
  localStorage.setItem("products", JSON.stringify(products));

  this.reset();
  loadProducts();
});

// Delete product
function deleteProduct(index) {
  if (confirm("Are you sure to delete this product?")) {
    products.splice(index, 1);
    localStorage.setItem("products", JSON.stringify(products));
    loadProducts();
  }
}

// Logout
function logout() {
  localStorage.removeItem("isLoggedIn");
  window.location.href = "index.html";
}
