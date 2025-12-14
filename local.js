/* ================= TAB FUNCTIONALITY ================= */
function openPage(pageName, elmnt, color) {
  let i, tabcontent, tablinks;

  // Hide all tab content
  tabcontent = document.getElementsByClassName("tabcontent");
  for (i = 0; i < tabcontent.length; i++) {
    tabcontent[i].style.display = "none";
    tabcontent[i].style.animation = "none";
  }

  // Reset all tab buttons
  tablinks = document.getElementsByClassName("tablink");
  for (i = 0; i < tablinks.length; i++) {
    tablinks[i].style.backgroundColor = "#e9ecef";
    tablinks[i].style.color = "#000";
  }

  // Show current tab
  document.getElementById(pageName).style.display = "block";
  document.getElementById(pageName).style.animation = "fadeEffect 0.4s";

  // Active tab style
  elmnt.style.backgroundColor = color;
  elmnt.style.color = "#fff";
}

/* ================= DEFAULT TAB OPEN ================= */
document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("defaultOpen").click();
});

/* ================= SMOOTH SCROLL ================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});

/* ================= ANIMATION ================= */
const style = document.createElement("style");
style.innerHTML = `
@keyframes fadeEffect {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
`;
document.head.appendChild(style);

/* ================= MOBILE NAV AUTO CLOSE ================= */
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
const navCollapse = document.querySelector(".navbar-collapse");

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    if (window.innerWidth < 992) {
      new bootstrap.Collapse(navCollapse).hide();
    }
  });
});
