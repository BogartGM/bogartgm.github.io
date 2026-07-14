export function handleDownloadQuotationExcel() {
  const btnDownloadExcel = document.querySelector("#download-excel-btn");
  if (!btnDownloadExcel) return;

  btnDownloadExcel.addEventListener("click", function (e) {
    const form = document.getElementById('personal-data-form');
    if (form) {
      const requiredInputs = form.querySelectorAll('input[required]');
      let allFilled = true;
      requiredInputs.forEach(input => {
        if (!input.value.trim()) {
          allFilled = false;
        }
      });
      if (!allFilled) {
        const collapseEl = document.getElementById('collapse-personal-data');
        if (!collapseEl.classList.contains('show')) {
          new bootstrap.Collapse(collapseEl, { show: true });
          document.querySelector('[data-bs-target="#collapse-personal-data"]').classList.remove('collapsed');
        }
        const clientNameInput = document.getElementById('client-name');
        if (clientNameInput) {
          setTimeout(() => clientNameInput.focus(), 350);
        }
        e.preventDefault();
        return false;
      }
    }

    const rows = document.querySelectorAll('tr[data-ref="selected-product-row"]');
    if (rows.length === 0) {
      alert("No hay productos seleccionados para descargar.");
      return;
    }

    const headers = [
      "Cantidad",
      "Nombre Producto",
      "Calidad Económica",
      "Precio Económica",
      "Importe Económica",
      "Económica Seleccionada",
      "Calidad Alta",
      "Precio Alta",
      "Importe Alta",
      "Alta Seleccionada"
    ];

    const data = [headers];
    rows.forEach(row => {
      const ds = row.dataset;
      data.push([
        ds.quantity || "",
        ds.productName || "",
        ds.brandEcon || "",
        ds.priceEcon || "",
        ds.amountEcon || "",
        ds.econCheckboxChecked || "",
        ds.brandHigh || "",
        ds.priceHigh || "",
        ds.amountHigh || "",
        ds.highCheckboxChecked || ""
      ]);
    });

    const worksheet = XLSX.utils.aoa_to_sheet(data);
    worksheet['!cols'] = headers.map((h, i) => ({
      wch: Math.max(
        h.length,
        ...data.slice(1).map(row => String(row[i] || "").length)
      ) + 2
    }));

    const nombre = document.getElementById('client-name')?.value.trim() || "";
    const escuela = document.getElementById('school-name')?.value.trim() || "";
    const fechaInicio = document.getElementById('quotation-starting-date')?.value.trim() || "";
    const fechaFin = document.getElementById('quotation-end-date')?.value.trim() || "";
    const notas = document.getElementById('notes-field')?.value.trim() || "";

    const datos = [
      ["Campo", "Valor"],
      ["Nombre del cliente", nombre],
      ["Nombre de la escuela", escuela],
      ["Fecha de inicio", fechaInicio],
      ["Fecha de fin", fechaFin],
      ["Notas", notas]
    ];
    const datosSheet = XLSX.utils.aoa_to_sheet(datos);

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Cotización");
    XLSX.utils.book_append_sheet(workbook, datosSheet, "Datos");

    let nombreArchivo = "";
    if (escuela) {
      nombreArchivo = `${nombre} - ${escuela}.xlsx`;
    } else {
      nombreArchivo = `${nombre}.xlsx`;
    }

    XLSX.writeFile(workbook, nombreArchivo);
  });
}
