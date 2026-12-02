const menuButton = document.getElementById("menu-button");
const siteNav = document.getElementById("site-nav");
if (menuButton && siteNav) {
    menuButton.addEventListener("click", function () {
        siteNav.classList.toggle("open");
    });
}
