export function updateTotals(economicalToAdd, highToAdd) {
  const discountButton = document.getElementById("discount-button");
  const totalCostEconomicalElement = document.getElementById("total-cost-economical");
  const totalCostHighElement = document.getElementById("total-cost-high");
  const discountedTotalEconomicalElement = document.getElementById("discounted-total-economical");
  const discountedTotalHighElement = document.getElementById("discounted-total-high");
  const depositEconomicalElement = document.getElementById("deposit-economical");
  const depositHighElement = document.getElementById("deposit-high");

  let economicalTotal = Number(totalCostEconomicalElement.dataset.totalCostEco) || 0;
  let highTotal = Number(totalCostHighElement.dataset.totalCostHigh) || 0;

  economicalTotal += Number(economicalToAdd) || 0;
  highTotal += Number(highToAdd) || 0;

  totalCostEconomicalElement.dataset.totalCostEco = economicalTotal.toFixed(2);
  totalCostHighElement.dataset.totalCostHigh = highTotal.toFixed(2);

  totalCostEconomicalElement.textContent = `$${economicalTotal.toFixed(2)}`;
  totalCostHighElement.textContent = `$${highTotal.toFixed(2)}`;

  const discount = Number(discountButton.dataset.discount) || 0;
  const discountedEconomical = economicalTotal - economicalTotal * (discount / 100);
  const discountedHigh = highTotal - highTotal * (discount / 100);

  discountedTotalEconomicalElement.dataset.discountedTotalEco = discountedEconomical.toFixed(2);
  discountedTotalHighElement.dataset.discountedTotalHigh = discountedHigh.toFixed(2);
  discountedTotalEconomicalElement.textContent = `$${discountedEconomical.toFixed(2)}`;
  discountedTotalHighElement.textContent = `$${discountedHigh.toFixed(2)}`;

  const depositPercentage = 0.2;
  const depositEco = discountedEconomical * depositPercentage;
  const depositHigh = discountedHigh * depositPercentage;

  depositEconomicalElement.dataset.depositEconomical = depositEco.toFixed(2);
  depositHighElement.dataset.depositHigh = depositHigh.toFixed(2);
  depositEconomicalElement.textContent = `$${depositEco.toFixed(2)}`;
  depositHighElement.textContent = `$${depositHigh.toFixed(2)}`;
}

export function subtractFromTotals(economicalToSubtract, highToSubtract) {
  const discountButton = document.getElementById("discount-button");
  const totalCostEconomicalElement = document.getElementById("total-cost-economical");
  const totalCostHighElement = document.getElementById("total-cost-high");
  const discountedTotalEconomicalElement = document.getElementById("discounted-total-economical");
  const discountedTotalHighElement = document.getElementById("discounted-total-high");
  const depositEconomicalElement = document.getElementById("deposit-economical");
  const depositHighElement = document.getElementById("deposit-high");

  let economicalTotal = Number(totalCostEconomicalElement.dataset.totalCostEco) || 0;
  let highTotal = Number(totalCostHighElement.dataset.totalCostHigh) || 0;

  economicalTotal -= Number(economicalToSubtract) || 0;
  highTotal -= Number(highToSubtract) || 0;

  economicalTotal = Math.max(0, economicalTotal);
  highTotal = Math.max(0, highTotal);

  totalCostEconomicalElement.dataset.totalCostEco = economicalTotal.toFixed(2);
  totalCostHighElement.dataset.totalCostHigh = highTotal.toFixed(2);

  totalCostEconomicalElement.textContent = `$${economicalTotal.toFixed(2)}`;
  totalCostHighElement.textContent = `$${highTotal.toFixed(2)}`;

  const discount = Number(discountButton.dataset.discount) || 0;
  const discountedEconomical = economicalTotal - economicalTotal * (discount / 100);
  const discountedHigh = highTotal - highTotal * (discount / 100);

  discountedTotalEconomicalElement.dataset.discountedTotalEco = discountedEconomical.toFixed(2);
  discountedTotalHighElement.dataset.discountedTotalHigh = discountedHigh.toFixed(2);
  discountedTotalEconomicalElement.textContent = `$${discountedEconomical.toFixed(2)}`;
  discountedTotalHighElement.textContent = `$${discountedHigh.toFixed(2)}`;

  const depositPercentage = 0.2;
  const depositEco = discountedEconomical * depositPercentage;
  const depositHigh = discountedHigh * depositPercentage;

  depositEconomicalElement.dataset.depositEconomical = depositEco.toFixed(2);
  depositHighElement.dataset.depositHigh = depositHigh.toFixed(2);
  depositEconomicalElement.textContent = `$${depositEco.toFixed(2)}`;
  depositHighElement.textContent = `$${depositHigh.toFixed(2)}`;
}

export function updateTotalsOnQuantityChange(prevEconAmount, newEconAmount, prevHighAmount, newHighAmount) {
  subtractFromTotals(prevEconAmount, prevHighAmount);
  updateTotals(newEconAmount, newHighAmount);
}

export function resetTotals() {
  const totalCostEconomicalElement = document.getElementById("total-cost-economical");
  const totalCostHighElement = document.getElementById("total-cost-high");
  const discountedTotalEconomicalElement = document.getElementById("discounted-total-economical");
  const discountedTotalHighElement = document.getElementById("discounted-total-high");
  const depositEconomicalElement = document.getElementById("deposit-economical");
  const depositHighElement = document.getElementById("deposit-high");

  if (totalCostEconomicalElement) {
    totalCostEconomicalElement.dataset.totalCostEco = "0.00";
    totalCostEconomicalElement.textContent = "$0.00";
  }
  if (totalCostHighElement) {
    totalCostHighElement.dataset.totalCostHigh = "0.00";
    totalCostHighElement.textContent = "$0.00";
  }
  if (discountedTotalEconomicalElement) {
    discountedTotalEconomicalElement.dataset.discountedTotalEco = "0.00";
    discountedTotalEconomicalElement.textContent = "$0.00";
  }
  if (discountedTotalHighElement) {
    discountedTotalHighElement.dataset.discountedTotalHigh = "0.00";
    discountedTotalHighElement.textContent = "$0.00";
  }
  if (depositEconomicalElement) {
    depositEconomicalElement.dataset.depositEconomical = "0.00";
    depositEconomicalElement.textContent = "$0.00";
  }
  if (depositHighElement) {
    depositHighElement.dataset.depositHigh = "0.00";
    depositHighElement.textContent = "$0.00";
  }
}
