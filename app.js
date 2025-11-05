function add() {
  // Access inputs without querySelector
  const inputs = document.getElementById("first");
  const inputs2 = document.getElementById("second");

  const company = inputs.value;
  const car = inputs2.value;

  if (company === "" || car === "") {
    alert("Please enter both fields");
    return;
  }
  const table = document.getElementById("table")


  const newRow = document.createElement("tr");
  const companyTd = document.createElement("td");
  const carTd = document.createElement("td");

  const companyText = document.createTextNode(company);
  const carText = document.createTextNode(car);

  companyTd.appendChild(companyText);
  carTd.appendChild(carText);

  newRow.appendChild(companyTd);
  newRow.appendChild(carTd);

  table.appendChild(newRow);


  inputs.value = "";
  inputs2.value = "";
}

function searchTable() {
  const search = document.getElementById("search").value.toLowerCase();
  const table = document.getElementById("table");
  const rows = table.getElementsByTagName("tr");

  for (let i = 1; i < rows.length; i++) {
    const companyCell = rows[i].getElementsByTagName("td")[0];
    const carCell = rows[i].getElementsByTagName("td")[1];

    if (companyCell && carCell) {
      const companyText = companyCell.textContent.toLowerCase();
      const carText = carCell.textContent.toLowerCase();

      if (companyText.includes(search) || carText.includes(search)) {
        rows[i].style.display = "";
      } else {
        rows[i].style.display = "none";
      }
    }
  }
}