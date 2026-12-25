document.addEventListener("DOMContentLoaded", () => {
  const search = document.getElementById("productSearch");
  if (search) {
    const cards = [...document.querySelectorAll(".product-card")];
    const count = document.getElementById("resultCount");
    search.addEventListener("input", () => {
      const q = search.value.trim().toLowerCase();
      let visible = 0;
      cards.forEach(card => {
        const match = (card.dataset.search + " " + card.innerText).toLowerCase().includes(q);
        card.hidden = !match;
        if (match) visible++;
      });
      count.textContent = `${visible} categor${visible === 1 ? "y" : "ies"}`;
    });
  }

  const params = new URLSearchParams(location.search);
  const requestedProduct = params.get("product");
  const productSelect = document.getElementById("productSelect");
  if (requestedProduct && productSelect) {
    const option = [...productSelect.options].find(o => o.text.toLowerCase() === requestedProduct.toLowerCase());
    if (option) productSelect.value = option.value;
  }

  const form = document.getElementById("enquiry");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      const saved = JSON.parse(localStorage.getItem("demoEnquiries") || "[]");
      saved.unshift({ ...data, createdAt: new Date().toISOString(), status: "New" });
      localStorage.setItem("demoEnquiries", JSON.stringify(saved));
      document.getElementById("formMessage").textContent =
        "Thank you. Your demo enquiry has been recorded in this browser session only; it has not been sent to Salasar Enterprises.";
      form.reset();
    });
  }
});
