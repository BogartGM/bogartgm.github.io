import { createProductCardElement } from "../components/createProductCard.js";

function addProductCardToDOM(productData) {
  const productNode = createProductCardElement(productData);
  const container = document.getElementById("available-products");
  if (container && productNode) {
    container.appendChild(productNode);
  }
}

export function loadAvailableProductsFromStorage() {
  const key = "availableProducts";
  const products = JSON.parse(localStorage.getItem(key)) || [];
  products.forEach(productData => {
    addProductCardToDOM(productData);
  });
}