document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const loginEmail = document.getElementById("loginEmail").value;
  const loginMobile = document.getElementById("loginMobile").value;

  // Get registered shop data
  const savedData = localStorage.getItem("localDukanShop");

  if (!savedData) {
    alert("No shop registered yet. Please register first.");
    return;
  }

  const shopData = JSON.parse(savedData);

  // Validate login
  if (
    loginEmail === shopData.email &&
    loginMobile === shopData.mobile
  ) {
    alert("Login Successful! (Demo)");

    // Save login session
    localStorage.setItem("isLoggedIn", "true");

    // Redirect to dashboard (future)
    window.location.href = "index.html";
  } else {
    alert("Invalid Email or Mobile Number!");
  }
});
