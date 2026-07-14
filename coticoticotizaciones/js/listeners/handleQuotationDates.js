export function handleQuotationDatesListener() {
  const startInput = document.getElementById("quotation-starting-date");
  const endInput = document.getElementById("quotation-end-date");
  const todayBtn = document.getElementById("today-button");

  if (!startInput || !endInput) return;

  function addDays(date, days) {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    result.setHours(result.getHours() - (result.getTimezoneOffset() / 60) - 6);
    return result.toISOString().slice(0, 10);
  }

  startInput.addEventListener("change", () => {
    if (startInput.value) {
      endInput.value = addDays(startInput.value, 20);
    }
  });

  if (todayBtn) {
    todayBtn.addEventListener("click", () => {
      const now = new Date();
      now.setUTCHours(now.getUTCHours() - 6, 0, 0, 0);
      const todayStr = now.toISOString().slice(0, 10);
      startInput.value = todayStr;
      endInput.value = addDays(todayStr, 20);
      startInput.dispatchEvent(new Event("change"));
    });
  }
}