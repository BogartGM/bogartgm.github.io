import { subtractFromTotals } from "../helpers/updateTotals.js";
import { updateTotalsOnQuantityChange } from "../helpers/updateTotals.js";

export function createSelectedProductRow(productData) {
  const trProduct = document.createElement("tr");
  trProduct.className = "small";
  trProduct.dataset.ref = "selected-product-row";
  trProduct.dataset.quantity = productData.quantity || 1;
  trProduct.dataset.productName = productData.productName;
  trProduct.dataset.brandEcon = productData.economicQualityName;
  trProduct.dataset.priceEcon = productData.economicQualityPrice.toFixed(2);
  trProduct.dataset.amountEcon = (productData.quantity * Number(productData.economicQualityPrice)).toFixed(2);
  trProduct.dataset.econCheckboxChecked = productData.econCheckboxChecked ? "true" : "false";
  trProduct.dataset.brandHigh = productData.highQualityName;
  trProduct.dataset.priceHigh = Number(productData.highQualityPrice).toFixed(2);
  trProduct.dataset.amountHigh = (productData.quantity * Number(productData.highQualityPrice)).toFixed(2);
  trProduct.dataset.highCheckboxChecked = productData.highCheckboxChecked ? "true" : "false";
  trProduct.dataset.productFullName = productData.productName;

  const tdDrag = document.createElement("td");
  tdDrag.className = "align-middle p-0";
  const spanDrag = document.createElement("span");
  spanDrag.className = "d-inline-block text-muted cursor-grab fs-5";
  spanDrag.title = "Arrastrar";
  spanDrag.innerHTML = "&#x2630;";
  tdDrag.appendChild(spanDrag);

  const tdRemove = document.createElement("td");
  tdRemove.className = "align-middle p-0";
  const btnRemove = document.createElement("button");
  btnRemove.className = "btn btn-link btn-sm text-danger fs-5";
  btnRemove.title = "Quitar producto";
  btnRemove.type = "button";
  btnRemove.addEventListener("click", function () {
    const amountEcon = Number(trProduct.dataset.amountEcon) || 0;
    const amountHigh = Number(trProduct.dataset.amountHigh) || 0;

    subtractFromTotals(amountEcon, amountHigh);

    const selectedProductQuantity = document.getElementById("selected-product-quantity");
    selectedProductQuantity.innerHTML = Number(selectedProductQuantity.innerHTML) -1;

    trProduct.remove();
  });
  const iconRemove = document.createElement("i");
  iconRemove.className = "bi bi-x-lg";
  btnRemove.appendChild(iconRemove);
  tdRemove.appendChild(btnRemove);

  const tdButtonQty = document.createElement("td");
  tdButtonQty.className = "text-muted";
  const buttonQty = document.createElement("button");
  buttonQty.className = "form-control form-control-sm text-center";
  buttonQty.type = "button";
  buttonQty.textContent = productData.quantity || 1;
  buttonQty.dataset.bsToggle = "modal";
  buttonQty.dataset.bsTarget = "#change-qnty-modal";
  document.getElementById("change-qnty-modal").addEventListener("show.bs.modal", () => {
    const modalInput = document.getElementById("change-qnty-input");
    modalInput.value = Number(buttonQty.textContent);
  });
  const handleHideModal = () => {
    const modalInput = document.getElementById("change-qnty-input");
    const newQuantity = Number(modalInput.value);
    if (newQuantity > 0) {
      const prevEconAmount = Number(trProduct.dataset.amountEcon) || 0;
      const prevHighAmount = Number(trProduct.dataset.amountHigh) || 0;
      const newEconAmount = newQuantity * Number(productData.economicQualityPrice);
      const newHighAmount = newQuantity * Number(productData.highQualityPrice);

      trProduct.dataset.quantity = newQuantity;
      trProduct.dataset.amountEcon = newEconAmount.toFixed(2);
      trProduct.dataset.amountHigh = newHighAmount.toFixed(2);
      buttonQty.textContent = newQuantity;
      tdAmountEcon.textContent = `$${newEconAmount.toFixed(2)}`;
      tdAmountHigh.textContent = `$${newHighAmount.toFixed(2)}`;

      updateTotalsOnQuantityChange(prevEconAmount, newEconAmount, prevHighAmount, newHighAmount);
    }
    document.getElementById("change-qnty-modal").removeEventListener("hide.bs.modal", handleHideModal);
  };

  buttonQty.addEventListener("click", () => {
    const modalInput = document.getElementById("change-qnty-input");
    modalInput.value = Number(buttonQty.textContent);

    document.getElementById("change-qnty-modal").addEventListener("hide.bs.modal", handleHideModal);
  });
  document.getElementById("change-qnty-form").addEventListener("submit", function (event) {
    event.preventDefault();
  });

  tdButtonQty.appendChild(buttonQty);

  const tdProductName = document.createElement("td");
  tdProductName.className = "ps-2 text-start text-truncate custom-max-width custom-break-word fw-semibold";
  tdProductName.title = productData.productName;
  tdProductName.textContent = productData.productName;

  const tdBrandEcon = document.createElement("td");
  tdBrandEcon.className = "text-muted text-truncate text-start ps-2";
  tdBrandEcon.title = productData.economicQualityName;
  tdBrandEcon.textContent = productData.economicQualityName;

  const tdPriceEcon = document.createElement("td");
  tdPriceEcon.className = "text-muted";
  tdPriceEcon.textContent = `$${Number(productData.economicQualityPrice).toFixed(2)}`;

  const tdAmountEcon = document.createElement("td");
  tdAmountEcon.className = "fw-semibold text-dark";
  tdAmountEcon.textContent = `$${(productData.quantity * Number(productData.economicQualityPrice)).toFixed(2)}`;

  const tdBrandHigh = document.createElement("td");
  tdBrandHigh.className = "text-muted text-truncate text-start ps-2";
  tdBrandHigh.title = productData.highQualityName;
  tdBrandHigh.textContent = productData.highQualityName;

  const tdPriceHigh = document.createElement("td");
  tdPriceHigh.className = "text-muted";
  tdPriceHigh.textContent = `$${Number(productData.highQualityPrice).toFixed(2)}`;

  const tdAmountHigh = document.createElement("td");
  tdAmountHigh.className = "fw-semibold text-dark";
  tdAmountHigh.textContent = `$${(productData.quantity * Number(productData.highQualityPrice)).toFixed(2)}`;

  trProduct.append(tdDrag, tdRemove, tdButtonQty, tdProductName, tdBrandEcon, tdPriceEcon, tdAmountEcon, tdBrandHigh, tdPriceHigh, tdAmountHigh);

  return trProduct;
}
