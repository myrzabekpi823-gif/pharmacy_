document.getElementById("addForm").addEventListener("submit", function (e) {
    e.preventDefault();
  
    const name = document.getElementById("name").value.trim();
    const qty = parseInt(document.getElementById("qty").value);
    const supplier = document.getElementById("supplier").value.trim();
  
    if (!name || qty <= 0 || !supplier) {
      alert("❌ Заполните все поля корректно");
      return;
    }
  
    const now = new Date();

    const medicine = {
      id: Date.now(),                
      name,
      qty,
      supplier,
      date: now.toLocaleDateString(),
      time: now.toLocaleTimeString()
    };
  
    addMedicine(medicine);
  
    const operations = getOperations();
    operations.push({
      id: Date.now(),               
      type: "Приход",
      name,
      quantity: qty,
      date: now.toLocaleDateString(),
      time: now.toLocaleTimeString()
    });
    saveOperations(operations);
  
    alert("✅ Лекарство добавлено");
    this.reset();
  });
  