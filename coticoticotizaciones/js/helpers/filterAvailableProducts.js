export function filterAvailableProducts(searchTerm, containerId, productRef) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const cards = Array.from(container.querySelectorAll(`[data-ref="${productRef}"]`));
  if (!searchTerm.trim()) {
    cards.forEach((card) => (card.style.display = ""));
    return;
  }

  const items = cards.map((card) => ({
    el: card,
    fullName: card.dataset.productFullName || "",
  }));

  const fuse = new Fuse(items, {
    keys: ["fullName"],
    threshold: 0.3,
    ignoreLocation: true,
    useExtendedSearch: true,
  });

  const results = fuse.search(searchTerm);

  cards.forEach((card) => (card.style.display = "none"));
  results.forEach((result) => {
    result.item.el.style.display = "";
  });
}
