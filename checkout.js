// GET SAVED SHOPPING BAG
let cart = JSON.parse(localStorage.getItem("zeeyarhCart")) || [];

const checkoutItems = document.getElementById("checkoutItems");
const checkoutTotal = document.getElementById("checkoutTotal");


// DISPLAY ORDER ITEMS
function displayCheckout() {

    let total = 0;

    if (cart.length === 0) {
        checkoutItems.innerHTML = "<p>Your shopping bag is empty.</p>";
        checkoutTotal.textContent = "Total: ₦0";
        return;
    }

    checkoutItems.innerHTML = "";

    cart.forEach((item) => {

        total += Number(item.price) || 0;

        const product = document.createElement("div");
        product.className = "checkout-item";

        product.innerHTML = `
            <span>${item.name}</span>
            <span>₦${Number(item.price).toLocaleString()}</span>
        `;

        checkoutItems.appendChild(product);
    });

    checkoutTotal.textContent = "Total: ₦" + total.toLocaleString();
}

displayCheckout();


// DELIVERY OPTION
const deliveryOption = document.getElementById("deliveryOption");
const addressBox = document.getElementById("addressBox");
const customerAddress = document.getElementById("customerAddress");

deliveryOption.addEventListener("change", function() {

    if (deliveryOption.value === "Delivery") {
        addressBox.style.display = "block";
        customerAddress.required = true;
    } else {
        addressBox.style.display = "none";
        customerAddress.required = false;
    }

});


// PLACE ORDER ON WHATSAPP
document.getElementById("checkoutForm").addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Your shopping bag is empty!");
        return;
    }

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const option = deliveryOption.value;
    const address = customerAddress.value.trim();

    let total = 0;
    let orderDetails = "";

    cart.forEach((item) => {

        total += Number(item.price) || 0;

        orderDetails +=
            "\n- " + item.name +
            " - ₦" + Number(item.price).toLocaleString();

    });

    const message =
        "Hello Zeeyarh Atelier! I would like to place an order." +
        "\n\nCustomer Name: " + name +
        "\nPhone Number: " + phone +
        "\nOrder: " + orderDetails +
        "\n\nTotal: ₦" + total.toLocaleString() +
        "\nDelivery Option: " + option +
        (option === "Delivery" ? "\nAddress: " + address : "");

    const whatsappNumber = "2347043089951";

    const whatsappURL =
        "https://wa.me/" + whatsappNumber +
        "?text=" + encodeURIComponent(message);
localStorage.setItem("zeeyarhLastOrder", JSON.stringify({
    name: name,
    phone: phone,
    items: cart,
    total: total,
    delivery: option,
    address: address
}));

   window.open(whatsappURL, "_blank");
window.location.href = "confirmation.html";
});