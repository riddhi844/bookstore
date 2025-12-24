// document.addEventListener("DOMContentLoaded", () => {
//   const cartList = document.querySelector(".cart-list");
//   const totalPriceElement = document.getElementById("total-price");

//   // Retrieve the cart from localStorage
//   const cart = JSON.parse(localStorage.getItem("cart")) || [];

//   if (cart.length === 0) {
//     cartList.innerHTML = "<p>Your cart is empty!</p>";
//     return;
//   }

//   let totalPrice = 0;

//   cart.forEach(book => {
//     const cartItem = document.createElement("div");
//     cartItem.classList.add("cart-item");

//     cartItem.innerHTML = `
//       <h2>${book.title}</h2>
//       <p>Author: ${book.author}</p>
//       <p>Price: Rs. ${book.price}</p>
//     `;

//     cartList.appendChild(cartItem);

//     totalPrice += parseInt(book.price, 10);
//   });

//   totalPriceElement.textContent = `Rs. ${totalPrice}`;
// });
