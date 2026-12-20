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

// PRODUCT SEARCH AND CATEGORY FILTERS

document.addEventListener("DOMContentLoaded", function () {

    const searchInput = document.getElementById("productSearch");
    const clearSearchButton = document.getElementById("clearSearch");
    const productCards = document.querySelectorAll(".product-card");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const noProductsMessage = document.getElementById("noProductsMessage");

    let selectedCategory = "all";

    function filterProducts() {

        const searchText = searchInput.value.toLowerCase().trim();

        let visibleProducts = 0;

        productCards.forEach(function (card) {

            const productName = card.querySelector("h3").textContent.toLowerCase();
            const productCategory = card.dataset.category;

            const matchesSearch = productName.includes(searchText);

            const matchesCategory =
                selectedCategory === "all" ||
                productCategory === selectedCategory;

            if (matchesSearch && matchesCategory) {
                card.style.display = "";
                visibleProducts++;
            } else {
                card.style.display = "none";
            }

        });

        noProductsMessage.hidden = visibleProducts > 0;
    }

    // Listen for product searches
    searchInput.addEventListener("input", filterProducts);
    // Clear search and restore all products
clearSearchButton.addEventListener("click", function () {

    searchInput.value = "";

    selectedCategory = "all";

    filterButtons.forEach(function (button) {
        button.classList.remove("active");
    });

    document.querySelector('[data-filter="all"]').classList.add("active");

    filterProducts();

});

    // Listen for category button clicks
    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            selectedCategory = button.dataset.filter;

            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            filterProducts();

        });

    });

});
