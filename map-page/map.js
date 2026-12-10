const categoryButtons = document.querySelectorAll(".category-bar .chip");
const eventCards = document.querySelectorAll(".event-card");

categoryButtons.forEach((button) => {
  button.addEventListener("click", function () {
    // Menghapus active dari semua kategori
    categoryButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    // Memberikan active ke kategori yang diklik
    this.classList.add("active");

    const selectedCategory = this.dataset.filter;

    // Filter daftar event
    eventCards.forEach((card) => {
      const categories = card.dataset.category.split(" ");

      if (selectedCategory === "all" || categories.includes(selectedCategory)) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});
