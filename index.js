const menubar = document.getElementById("menu");
const mobileMenu = document.getElementById("mobilemenu");

if (!menubar || !mobileMenu) {
  console.warn("Menu or mobile menu element not found", { menubar, mobileMenu });
} else {
  menubar.addEventListener("click", function() {
    // toggle tailwind transition classes
    if (mobileMenu.classList.contains("max-h-0")) {
      mobileMenu.classList.remove("max-h-0", "opacity-0");
      mobileMenu.classList.add("max-h-96", "opacity-100");
    } else {
      mobileMenu.classList.remove("max-h-96", "opacity-100");
      mobileMenu.classList.add("max-h-0", "opacity-0");
    }
  });
}