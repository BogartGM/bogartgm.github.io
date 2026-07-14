import { createProductCardElement } from "../components/createProductCard.js";

function addProductCardToDOMAndStorage(productData) {
  const container = document.getElementById("available-products");
  const productNode = createProductCardElement(productData);
  if (container && productNode) {
    container.appendChild(productNode);
  }
  const key = "availableProducts";
  const products = JSON.parse(localStorage.getItem(key)) || [];
  products.push(productData);
  localStorage.setItem(key, JSON.stringify(products));
}

export function handleCreateProductFromExcel() {
  const uploadBtn = document.getElementById("upload-file-btn");
  if (!uploadBtn) return;

  let fileInput = document.getElementById("hidden-excel-input");
  if (!fileInput) {
    fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = ".xlsx,.xls,.csv";
    fileInput.style.display = "none";
    fileInput.id = "hidden-excel-input";
    document.body.appendChild(fileInput);
  }

  uploadBtn.addEventListener("click", () => {
    fileInput.value = "";
    fileInput.click();
  });

  fileInput.addEventListener("change", (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (e) {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: "array" });
      const firstSheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[firstSheetName];
      const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });


      const container = document.getElementById("available-products");
      if (container) {
        container.innerHTML = "";
      }
      localStorage.removeItem("availableProducts");

      jsonData.forEach((row, index) => {
        if (index === 0) return;
        const productData = {
          productName: row[0] || "",
          economicQualityName: row[1] || "",
          economicQualityPrice: Number(row[2]) || 0,
          highQualityName: row[3] || "",
          highQualityPrice: Number(row[4]) || 0,
        };
        addProductCardToDOMAndStorage(productData);
      });
    };
    reader.readAsArrayBuffer(file);
  });
}
