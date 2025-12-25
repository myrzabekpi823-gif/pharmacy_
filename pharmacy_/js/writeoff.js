const writeoffForm = document.getElementById("writeoffForm");
const medicineSelect = document.getElementById("medicineSelect");
const quantityInput = document.getElementById("writeoffQuantity");

function populateSelect() {
  const medicines = getMedicines();
  medicineSelect.innerHTML = "";

  if (medicines.length === 0) {
    const opt = document.createElement("option");
    opt.textContent = "Нет лекарств";
    opt.disabled = true;
    opt.selected = true;
    medicineSelect.appendChild(opt);
    return;
  }

  medicines.forEach(med => {
    const opt = document.createElement("option");
    opt.value = med.name;
    opt.textContent = `${med.name} (доступно: ${med.qty})`;
    medicineSelect.appendChild(opt);
  });
}

populateSelect();

writeoffForm.addEventListener("submit", e => {
  e.preventDefault();

  const name = medicineSelect.value;
  const qty = parseInt(quantityInput.value);
  let medicines = getMedicines();

  const med = medicines.find(m => m.name === name);

  if (!med || qty <= 0 || qty > med.qty) {
    alert("❌ Ошибка списания");
    return;
  }

  med.qty -= qty;
  if (med.qty === 0) {
    medicines = medicines.filter(m => m.name !== name);
  }

  saveMedicines(medicines);

  const now = new Date();
  const operations = getOperations();
  operations.push({
    type: "Списание",
    name,
    quantity: qty,
    date: now.toLocaleDateString(),
    time: now.toLocaleTimeString()
  });
  saveOperations(operations);

  alert("✅ Списание выполнено");
  populateSelect();
  writeoffForm.reset();
});
