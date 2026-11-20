const newsletterForm = document.querySelector("#form-newsletter");

// Script hanya berjalan jika halaman memiliki form newsletter (defensive programming)
if (newsletterForm) {
  const emailInput = document.querySelector("#newsletter-email");
  const errorEl = document.querySelector("#newsletter-error");
  const feedbackEl = document.querySelector("#newsletter-feedback");

  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();

    // Reset pesan sebelumnya
    errorEl.textContent = "";
    feedbackEl.textContent = "";
    feedbackEl.classList.remove("success");

    // 1. Validasi jika email kosong
    if (!emailInput.value.trim()) {
      errorEl.textContent = "Email wajib diisi untuk berlangganan.";
      emailInput.focus();
      return;
    }

    // 2. Validasi format email (harus ada @ dan domain)
    if (!emailInput.checkValidity()) {
      errorEl.textContent = "Format email tidak valid (contoh: nama@email.com).";
      emailInput.focus();
      return;
    }

    // 3. Jika berhasil, tampilkan pesan sukses
    feedbackEl.textContent = `Terima kasih! Email ${emailInput.value} berhasil didaftarkan untuk newsletter.`;
    feedbackEl.classList.add("success");
    newsletterForm.reset();
  });
}