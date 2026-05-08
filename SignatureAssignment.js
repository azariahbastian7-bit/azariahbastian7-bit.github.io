let cart = [];
let total = 0;

function addToCart(item, price) {
    let topping = document.getElementById("topping")?.value;
    let size = document.getElementById("size")?.value;

    let finalPrice = price;

    if (item === "Iced Coffee" && size === "Large") {
        finalPrice += 1;
    }

    let cartItem = {
        name: item,
        topping: item === "Rum Cake" ? topping : "",
        size: item === "Iced Coffee" ? size : "",
        price: finalPrice
    };

    cart.push(cartItem);
    updateCart();
}

function updateCart() {
    let cartDiv = document.getElementById("cartItems");
    cartDiv.innerHTML = "";

    total = 0;

    cart.forEach(item => {
        total += item.price;

        let div = document.createElement("div");
        div.classList.add("cart-item");

        div.innerHTML = `
            ${item.name} - $${item.price} 
            ${item.topping ? "| " + item.topping : ""}
            ${item.size ? "| " + item.size : ""}
        `;

        cartDiv.appendChild(div);
    });

    document.getElementById("total").innerText = total;

    // Estimated prep time (5 minutes per item)
    document.getElementById("prepTime").innerText = cart.length * 5;
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    document.getElementById("loading").style.display = "block";

    setTimeout(() => {
        alert("Order placed successfully!");
        cart = [];
        updateCart();
        document.getElementById("loading").style.display = "none";
    }, 3000);
}