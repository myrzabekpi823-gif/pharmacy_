const meds = getMedicines();

document.getElementById("totalMeds").textContent = meds.length;

let totalQty = 0;
meds.forEach(m => totalQty += Number(m.qty) || 0);
document.getElementById("totalAdd").textContent = totalQty;

const writeoffs = getOperations().filter(o => o.type === "Списание");
let totalWriteoff = 0;
writeoffs.forEach(w => totalWriteoff += Number(w.quantity) || 0);
document.getElementById("totalWriteoff").textContent = totalWriteoff;
