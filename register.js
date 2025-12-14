document.getElementById("registerForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const shopData = {
    shopName: document.getElementById("shopName").value,
    ownerName: document.getElementById("ownerName").value,
    mobile: document.getElementById("mobile").value,
    email: document.getElementById("email").value,
    address: document.getElementById("address").value
  };

  // Save to Local Storage (Demo Purpose)
  localStorage.setItem("localDukanShop", JSON.stringify(shopData));

  alert("Shop Registered Successfully! (Demo)");

  // Redirect to home page
  window.location.href = "index.html";
});
