// document.querySelectorAll(".add-to-cart").forEach(button => {
//   button.addEventListener("click", () => {
//     // Get book details from the card
//     const bookCard = button.closest(".book-card");
//     const book = {
//       id: bookCard.dataset.id,
//       title: bookCard.dataset.title,
//       author: bookCard.dataset.author,
//       price: bookCard.dataset.price
//     };

//     // Retrieve the cart from localStorage or initialize an empty array
//     let cart = JSON.parse(localStorage.getItem("cart")) || [];

//     // Check if the book is already in the cart
//     const existingBook = cart.find(item => item.id === book.id);
//     if (!existingBook) {
//       cart.push(book);
//       localStorage.setItem("cart", JSON.stringify(cart)); // Save the updated cart
//       alert(`${book.title} has been added to the cart!`);
//     } else {
//       alert(`${book.title} is already in the cart.`);
//     }
//   });
// });

  document.querySelectorAll('.buy-btn').forEach(button => {
    button.addEventListener('click', function (e) {
      e.preventDefault(); // Prevent default link behavior
      const bookElement = this.closest('.books-preview'); // Get the closest parent element
      const book = {
        title: bookElement.querySelector('.book-desc p:first-child').textContent.trim(),
        author: bookElement.querySelector('.book-desc p:nth-child(2)').textContent.trim(),
        price: bookElement.dataset.price,
        rating: bookElement.dataset.rating,
        category: bookElement.dataset.category,
        image: bookElement.querySelector('.book-img img').src,
      };

      // Retrieve the existing cart from localStorage or initialize a new one
      const cart = JSON.parse(localStorage.getItem('cart')) || [];

      // Add the selected book to the cart
      cart.push(book);

      // Save the updated cart back to localStorage
      localStorage.setItem('cart', JSON.stringify(cart));

      alert(`${book.title} has been added to your cart!`);
    });
  });


  document.querySelectorAll('.wish-btn').forEach(button => {
    button.addEventListener('click', function (e) {
      e.preventDefault(); // Prevent default button behavior
      const bookElement = this.closest('.books-preview'); // Get the closest parent element
      const book = {
        title: bookElement.querySelector('.book-desc p:first-child').textContent.trim(),
        author: bookElement.querySelector('.book-desc p:nth-child(2)').textContent.trim(),
        price: bookElement.dataset.price,
        rating: bookElement.dataset.rating,
        category: bookElement.dataset.category,
        image: bookElement.querySelector('.book-img img').src,
      };

      // Retrieve the existing wishlist from localStorage or initialize a new one
      const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

      // Check if the book is already in the wishlist
      const alreadyInWishlist = wishlist.some(item => item.title === book.title);

      if (!alreadyInWishlist) {
        // Add the selected book to the wishlist
        wishlist.push(book);

        // Save the updated wishlist back to localStorage
        localStorage.setItem('wishlist', JSON.stringify(wishlist));

        alert(`${book.title} has been added to your wishlist!`);
      } else {
        alert(`${book.title} is already in your wishlist.`);
      }
    });
  });
