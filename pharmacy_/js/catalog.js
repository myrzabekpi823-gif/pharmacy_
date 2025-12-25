document.addEventListener("DOMContentLoaded", () => {
  const tableBody = document.getElementById("tableBody");
  const searchInput = document.getElementById("search");

  let medicines = getMedicines();

  function renderTable(data) {
    tableBody.innerHTML = "";

    if (data.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="5">Склад пуст</td>
        </tr>
      `;
      return;
    }

    data.forEach(med => {
      const row = document.createElement("tr");

      row.innerHTML = `
        <td>${med.name}</td>
        <td>${med.qty}</td>
        <td>${med.supplier}</td>
        <td>${med.date}</td>
        <td>
          <button class="delete-btn" data-id="${med.id}">
            🗑️ Удалить
          </button>
        </td>
      `;

      tableBody.appendChild(row);
    });
  }

  // УДАЛЕНИЕ 
  tableBody.addEventListener("click", (e) => {
    const btn = e.target.closest(".delete-btn");
    if (!btn) return;

    const id = Number(btn.dataset.id);

    medicines = medicines.filter(m => m.id !== id);
    saveMedicines(medicines);

    renderTable(medicines);
  });

  renderTable(medicines);

  searchInput.addEventListener("input", () => {
    const q = searchInput.value.toLowerCase();
    const filtered = medicines.filter(m =>
      m.name.toLowerCase().includes(q)
    );
    renderTable(filtered);
  });
});
