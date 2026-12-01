const tabs = document.querySelectorAll(".tab-item");
const galleries = document.querySelectorAll(".karya");

tabs.forEach((tab) => {
  tab.addEventListener("click", (e) => {
    e.preventDefault();

    tabs.forEach((t) => t.classList.remove("active"));
    galleries.forEach((g) => g.classList.remove("active"));

    tab.classList.add("active");

    const targetId = tab.getAttribute("data-target");
    const targetGallery = document.getElementById(targetId);
    if (targetGallery) {
      targetGallery.classList.add("active");
    }
  });
});
