const MED_KEY = "pharmacy_medicines";
const OPERATIONS_KEY = "pharmacy_operations";

// ===== ЛЕКАРСТВА =====
function getMedicines() {
  return JSON.parse(localStorage.getItem(MED_KEY)) || [];
}

function saveMedicines(data) {
  localStorage.setItem(MED_KEY, JSON.stringify(data));
}

function addMedicine(medicine) {
  const data = getMedicines();
  data.push(medicine);
  saveMedicines(data);
}

// ===== ОПЕРАЦИИ =====
function getOperations() {
  return JSON.parse(localStorage.getItem(OPERATIONS_KEY)) || [];
}

function saveOperations(data) {
  localStorage.setItem(OPERATIONS_KEY, JSON.stringify(data));
}
