// Login protection
if (localStorage.getItem("isLoggedIn") !== "true") {
  alert("Please login first!");
  window.location.href = "login.html";
}

// Load shop data
const shopData = JSON.parse(localStorage.getItem("localDukanShop"));

if (shopData) {
  document.getElementById("shopName").innerText = shopData.shopName;
  document.getElementById("ownerName").innerText = shopData.ownerName;
  document.getElementById("email").innerText = shopData.email;
  document.getElementById("mobile").innerText = shopData.mobile;
  document.getElementById("address").innerText = shopData.address;
}

// Logout
function logout() {
  localStorage.removeItem("isLoggedIn");
  alert("Logged out successfully!");
  window.location.href = "index.html";
}
