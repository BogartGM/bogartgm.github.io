import { updateTotals } from "../helpers/updateTotals.js";

export function handleDiscountChangeListener() {
  const discountForm = document.getElementById("discount-form");
  const discountInput = document.getElementById("discount-input");
  const discountButton = document.getElementById("discount-button");
  const discountModal = document.getElementById("discount-modal");

  if (!discountForm || !discountInput || !discountButton || !discountModal) return;

  discountModal.addEventListener("show.bs.modal", () => {
    const currentDiscount = Number(discountButton.dataset.discount) || 0;
    discountInput.value = currentDiscount;
  });

  discountForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const newDiscount = Number(discountInput.value) || 0;

    discountButton.dataset.discount = newDiscount;
    discountButton.textContent = `${newDiscount}%`;

    updateTotals(0, 0);
  });
}