const wishlistIcons = document.querySelectorAll(".wishlist-icon");

wishlistIcons.forEach(function (icon) {
    icon.addEventListener("click", function () {
        icon.classList.toggle("active");
    });
});