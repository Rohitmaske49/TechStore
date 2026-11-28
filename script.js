
// GET CART COUNT FROM LOCAL STORAGE
let cartCount = Number(localStorage.getItem("cartCount")) || 0;

// UPDATE CART COUNT
function updateCart() {
    const cartElements = document.querySelectorAll("#cart-count");

    cartElements.forEach(function(element) {
        element.textContent = cartCount;
    });
}

// ADD PRODUCT TO CART
function addToCart(productName) {
    cartCount++;

    localStorage.setItem("cartCount", cartCount);

    updateCart();

    alert(productName + " added to your cart!");
}

// SEARCH PRODUCTS
function searchProducts() {
    const input = document.getElementById("searchInput");

    if (!input) return;

    const searchValue = input.value.toLowerCase();

    const products = document.querySelectorAll(
        "#product-list .product-card"
    );

    let visibleProducts = 0;

    products.forEach(function(product) {
        const productName = product.querySelector("h3")
            .textContent.toLowerCase();

        if (productName.includes(searchValue)) {
            product.style.display = "block";
            visibleProducts++;
        } else {
            product.style.display = "none";
        }
    });

    const noResults = document.getElementById("no-results");

    if (noResults) {
        noResults.hidden = visibleProducts !== 0;
    }
}

// CONTACT FORM
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const message = document.getElementById("form-message");

        if (name === "") {
            message.textContent = "Please enter your name.";
            return;
        }

        message.textContent =
            "Thank you, " + name + "! Your message has been received in this demo.";

        contactForm.reset();
    });
}

// INITIALIZE CART COUNT
updateCart();
