// Situs ini masih statis (belum ada backend), jadi setelah form valid dikirim
// pengguna langsung diarahkan ke halaman yang tertulis di atribut data-next.
document.querySelectorAll("form[data-next]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    window.location.href = form.dataset.next;
  });
});
