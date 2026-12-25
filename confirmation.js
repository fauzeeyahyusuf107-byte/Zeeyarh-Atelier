// GET THE LAST ORDER
const order = JSON.parse(localStorage.getItem("zeeyarhLastOrder"));

const orderName = document.getElementById("orderName");
const orderPhone = document.getElementById("orderPhone");
const orderDelivery = document.getElementById("orderDelivery");
const orderAddress = document.getElementById("orderAddress");
const confirmedItems = document.getElementById("confirmedItems");
const confirmedTotal = document.getElementById("confirmedTotal");

if (order) {
    orderName.textContent = order.name;
    orderPhone.textContent = order.phone;
    orderDelivery.textContent = order.delivery;

    if (order.delivery === "Delivery") {
        orderAddress.textContent = "Address: " + order.address;
    }

    confirmedItems.innerHTML = "";

    order.items.forEach((item) => {
        const product = document.createElement("p");

        product.textContent =
            item.name + " - ₦" +
            Number(item.price).toLocaleString();

        confirmedItems.appendChild(product);
    });

    confirmedTotal.textContent =
        "Total: ₦" + Number(order.total).toLocaleString();

} else {
    confirmedItems.textContent = "No order details found.";
}