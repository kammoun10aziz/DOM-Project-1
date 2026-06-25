// Ensure DOM is fully parsed before executing script
document.addEventListener("DOMContentLoaded", () => {
  // Select the total price element and all product card wrappers
  const totalDisplay = document.querySelector(".total");
  const productCards = document.querySelectorAll(".card");

  // Function to calculate the sum of all visible items
  function updateGrandTotal() {
    let grandTotal = 0;

    // Query remaining products actively inside the DOM
    const currentCards = document.querySelectorAll(".card");

    currentCards.forEach((card) => {
      // Extract numeric unit price from text (e.g., "100 $" -> 100)
      const unitPriceText = card.querySelector(".unit-price").textContent;
      const unitPrice = parseFloat(unitPriceText.replace("$", "").trim());

      // Extract numeric quantity value
      const quantity = parseInt(card.querySelector(".quantity").textContent);

      grandTotal += unitPrice * quantity;
    });

    // Update total price content with the proper layout syntax
    totalDisplay.textContent = `${grandTotal} $`;
  }

  // Assign independent event handlers to each item card
  productCards.forEach((card) => {
    const plusBtn = card.querySelector(".fa-plus-circle");
    const minusBtn = card.querySelector(".fa-minus-circle");
    const trashBtn = card.querySelector(".fa-trash-alt");
    const heartBtn = card.querySelector(".fa-heart");
    const quantitySpan = card.querySelector(".quantity");

    // 1. Increment Button Handling
    plusBtn.addEventListener("click", () => {
      let qty = parseInt(quantitySpan.textContent);
      quantitySpan.textContent = qty + 1;
      updateGrandTotal();
    });

    // 2. Decrement Button Handling
    minusBtn.addEventListener("click", () => {
      let qty = parseInt(quantitySpan.textContent);
      if (qty > 0) {
        quantitySpan.textContent = qty - 1;
        updateGrandTotal();
      }
    });

    // 3. Remove Item Handling
    trashBtn.addEventListener("click", () => {
      // Targets the outer item layout structure and clears it
      const productWrapper = card.closest(".card-body");
      if (productWrapper) {
        productWrapper.remove();
        updateGrandTotal();
      }
    });

    // 4. Like / Favorite Toggle Handling
    heartBtn.addEventListener("click", () => {
      heartBtn.classList.toggle("liked");
    });
  });

  // Calculate the starting value when the page initially loads
  updateGrandTotal();
});
