document.addEventListener("DOMContentLoaded", function () {

    const menuIcon = document.getElementById("menuIcon");

    const navLinks = document.getElementById("navLinks");

    const dropdowns = document.querySelectorAll(".dropdown");


    if (!menuIcon || !navLinks) {
        console.error("Menu icon or navigation bar was not found.");
        return;
    }


    menuIcon.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuIcon.setAttribute("aria-expanded", isOpen);

        const icon = menuIcon.querySelector("i");

        if (icon) {
            icon.classList.toggle("fa-bars", !isOpen);
            icon.classList.toggle("fa-xmark", isOpen);
        }

    });


    dropdowns.forEach(function (dropdown) {

        const button = dropdown.querySelector(".dropbtn");

        button.addEventListener("click", function () {

            // Close other dropdowns first
            dropdowns.forEach(function (otherDropdown) {

                if (otherDropdown !== dropdown) {
                    otherDropdown.classList.remove("open");
                }

            });

            dropdown.classList.toggle("open");

        });

    });


    document.addEventListener("click", function (event) {

        if (!event.target.closest(".dropdown")) {

            dropdowns.forEach(function (dropdown) {
                dropdown.classList.remove("open");
            });

        }

    });

    console.log("Website navigation JavaScript loaded successfully!");

});
// PRODUCT SEARCH FUNCTION

document.addEventListener("DOMContentLoaded", function () {

    const searchInput = document.getElementById("productSearch");
    const productCards = document.querySelectorAll(".product-card");

    searchInput.addEventListener("input", function () {

        const searchText = searchInput.value.toLowerCase().trim();

        productCards.forEach(function (card) {

            const productName = card.querySelector("h3").textContent.toLowerCase();

            if (productName.includes(searchText)) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }

        });

    });

});