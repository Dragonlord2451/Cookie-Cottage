// MOBILE NAVIGATION TOGGLE
const hamburger = document.getElementById("hamburger");
const mobileNav = document.getElementById("mobileNav");

hamburger.addEventListener("click", () => {
  mobileNav.classList.toggle("hidden");
});

// SIMPLE CART LOGIC
let cart = [];
let total = 0;

const cartDiv = document.getElementById("cart");
const totalDiv = document.getElementById("total");

document.querySelectorAll(".add").forEach(button => {
  button.addEventListener("click", () => {
    const item = button.parentElement;
    const name = item.dataset.name;
    const price = parseFloat(item.dataset.price);

    // Add to cart
    cart.push({ name, price });
    total += price;

    // Update cart display
    cartDiv.innerHTML = cart
      .map(c => `<div>${c.name} - $${c.price.toFixed(2)}</div>`)
      .join("");

    // Update total
    totalDiv.innerText = `Total: $${total.toFixed(2)}`;
  });
});
