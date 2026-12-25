// BACK TO TOP
const backToTop = document.getElementById("backToTop");

if (backToTop) {
    backToTop.addEventListener("click", function() {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


// SHOPPING CART
let cart = JSON.parse(localStorage.getItem("zeeyarhCart")) || [];

const cartButtons = document.querySelectorAll(".add-to-cart");

cartButtons.forEach((button) => {
    button.addEventListener("click", function() {

        const product = button.closest(".product-card");
        const name = product.querySelector("h3").textContent;
        const priceText = product.querySelector("p").textContent;
        const price = Number(priceText.replace(/[^0-9.]/g, ""));

        cart.push({
            name: name,
            price: price
        });

        updateCart();
    });
});


// SAVE CART
function saveCart() {
    localStorage.setItem("zeeyarhCart", JSON.stringify(cart));
}


// UPDATE SHOPPING CART
function updateCart() {

    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.getElementById("cart-total");

    let total = 0;

    cart.forEach((item) => {
        total += Number(item.price) || 0;
    });

    if (cartCount) {
        cartCount.textContent = cart.length;
    }

    if (cartTotal) {
        cartTotal.textContent = total.toLocaleString();
    }

    saveCart();

    if (!cartItems) return;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your bag is currently empty.</p>";
        return;
    }

    cartItems.innerHTML = "";

    cart.forEach((item, index) => {

        const product = document.createElement("div");
        product.className = "cart-item";

        const productName = document.createElement("span");
        productName.textContent = item.name + " - ₦" +
            Number(item.price).toLocaleString();

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.className = "remove-item";

        removeButton.addEventListener("click", function() {
            cart.splice(index, 1);
            updateCart();
        });

        product.appendChild(productName);
        product.appendChild(removeButton);

        cartItems.appendChild(product);
    });
}

// LOAD CART WHEN PAGE OPENS
updateCart();
// MOBILE NAVIGATION MENU
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function() {
        mainNav.classList.toggle("active");

        if (mainNav.classList.contains("active")) {
            menuToggle.textContent = "✕";
        } else {
            menuToggle.textContent = "☰";
        }
    });

    mainNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", function() {
            mainNav.classList.remove("active");
            menuToggle.textContent = "☰";
        });
    });
}
// NEWSLETTER FORM
// NEWSLETTER FORM
const newsletterForm = document.getElementById("newsletterForm");
const newsletterMessage = document.getElementById("newsletterMessage");

if (newsletterForm) {
    newsletterForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const submitButton = newsletterForm.querySelector("button");

        submitButton.disabled = true;
        submitButton.textContent = "SUBSCRIBING...";

        try {
            const response = await fetch(
                "https://formsubmit.co/ajax/fauzeeyahyusuf107@gmail.com",
                {
                    method: "POST",
                    body: new FormData(newsletterForm),
                    headers: {
                        "Accept": "application/json"
                    }
                }
            );

            const result = await response.json();

            if (response.ok && result.success) {
                newsletterMessage.textContent =
                    "Thank you for subscribing to Zeeyarh Atelier!";
                newsletterForm.reset();
            } else {
                newsletterMessage.textContent =
                    "Could not submit your email. Please try again.";
            }

        } catch (error) {
            newsletterMessage.textContent =
                "Something went wrong. Please check your internet connection.";
        }

        submitButton.disabled = false;
        submitButton.textContent = "SUBSCRIBE";
    });
}