import { createProductCardElement } from "../components/createProductCard.js";

function getNewProductFormData() {
  const form = document.getElementById("new-product-form");
  if (!form) {
    console.warn(`Advertencia: El elemento con ID 'new-product-form' no existe`);
    return null;
  }

  const productName = form.querySelector("#product-name").value.trim();
  const economicQualityName = form.querySelector("#eco-name").value.trim();
  const economicQualityPrice = form.querySelector("#eco-price").value.trim();
  const highQualityName = form.querySelector("#high-name").value.trim();
  const highQualityPrice = form.querySelector("#high-price").value.trim();

  if (!productName || !economicQualityName || !economicQualityPrice || !highQualityName || !highQualityPrice) {
    return null;
  }

  form.reset();

  return {
    productName,
    economicQualityName,
    economicQualityPrice: Number(economicQualityPrice),
    highQualityName,
    highQualityPrice: Number(highQualityPrice),
  };
}

function addProductCardToDOM(productData) {
  const productNode = createProductCardElement(productData);
  const container = document.getElementById("available-products");

  if (container && productNode) {
    productNode.classList.add("grow-animate");
    setTimeout(() => {
      productNode.classList.remove("grow-animate");
    }, 200);

    container.appendChild(productNode);

    productNode.scrollIntoView({ block: "center", behavior: "instant" });

    const key = "availableProducts";
    const products = JSON.parse(localStorage.getItem(key)) || [];
    products.push(productData);
    localStorage.setItem(key, JSON.stringify(products));
  }

  const modalElement = document.getElementById("new-product-modal");
  const modalInstance = bootstrap.Modal.getInstance(modalElement) || new bootstrap.Modal(modalElement);
  modalInstance.hide();
}

function showModalError(message) {
  removeModalError();
  const modal = document.getElementById("new-product-modal");
  if (!modal) return;
  const modalHeader = modal.querySelector(".modal-header");
  if (!modalHeader) return;

  const errorDiv = document.createElement("div");
  errorDiv.id = "modal-error-msg";
  errorDiv.className = "alert alert-danger py-1 px-2 mb-2 shake";
  errorDiv.style.fontSize = "0.95em";
  errorDiv.textContent = message;

  modalHeader.parentNode.insertBefore(errorDiv, modalHeader);
}

function removeModalError() {
  const errorDiv = document.getElementById("modal-error-msg");
  if (errorDiv) {
    errorDiv.remove();
  }
}

function handleCreateProductBtnListener() {
  const createProductBtn = document.getElementById("create-product-btn");
  if (!createProductBtn) {
    console.warn(`Advertencia: El elemento con ID 'create-product-btn' no existe`);
    return;
  }

  createProductBtn.addEventListener("click", (event) => {
    event.preventDefault();
    const productData = getNewProductFormData();

    if (!productData) {
      showModalError("Introduce todos los valores para el producto.");
      return;
    }

    removeModalError();
    addProductCardToDOM(productData);
  });
}

const newProductModal = document.getElementById("new-product-modal");
if (newProductModal) {
  newProductModal.addEventListener("hidden.bs.modal", () => {
    removeModalError();
  });
}

export { handleCreateProductBtnListener };
