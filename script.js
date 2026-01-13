const getSumBtn = document.createElement("button");
getSumBtn.append("Get Total Price");
document.body.appendChild(getSumBtn);

const getSum = () => {
//Add your code here
	 const priceCells = document.querySelectorAll(".price");

  let total = 0;
  priceCells.forEach(cell => {
    total += parseInt(cell.textContent, 10);
  });

  let existingTotalRow = document.querySelector(".total-row");
  if (existingTotalRow) {
    existingTotalRow.remove();
  }

  const newRow = document.createElement("tr");
  newRow.classList.add("total-row");

  const totalCell = document.createElement("td");
  totalCell.setAttribute("colspan", "2");
  totalCell.style.fontWeight = "bold";
  totalCell.textContent = `Total Price: Rs ${total}`;

  newRow.appendChild(totalCell);

  const table = document.querySelector("table");
  table.appendChild(newRow);
};

getSumBtn.addEventListener("click", getSum);

