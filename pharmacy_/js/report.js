document.addEventListener("DOMContentLoaded", () => {
  const reportBody = document.getElementById("reportBody");

  let operations = getOperations();

  function renderReport(data) {
    reportBody.innerHTML = "";

    if (data.length === 0) {
      reportBody.innerHTML = `
        <tr>
          <td colspan="6">Операций нет</td>
        </tr>
      `;
      return;
    }

    data.forEach(op => {
      const row = document.createElement("tr");

      row.innerHTML = `
        <td>${op.type}</td>
        <td>${op.name}</td>
        <td>${op.quantity}</td>
        <td>${op.date}</td>
        <td>${op.time}</td>
        <td>
          <button class="delete-btn" data-id="${op.id}">
            🗑️ Удалить
          </button>
        </td>
      `;

      reportBody.appendChild(row);
    });
  }

  // УДАЛЕНИЕ ОПЕРАЦИИ
  reportBody.addEventListener("click", (e) => {
    const btn = e.target.closest(".delete-btn");
    if (!btn) return;

    const id = Number(btn.dataset.id);

    operations = operations.filter(op => op.id !== id);
    saveOperations(operations);

    renderReport(operations);
  });

  renderReport(operations);
});
