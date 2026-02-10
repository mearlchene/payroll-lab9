const form = document.getElementById("payrollForm");

const empName = document.getElementById("empName");
const hours = document.getElementById("hours");
const rate = document.getElementById("rate");
const tax = document.getElementById("tax");
const otherDed = document.getElementById("otherDed");

const tbody = document.getElementById("payrollTbody");

const add = document.querySelector("#submitBtn");
const clear = document.querySelector("#resetBtn");

const sumEmployees = document.getElementById("sumEmployees");
const sumGross = document.getElementById("sumGross");
const sumDed = document.getElementById("sumDed");
const sumNet = document.getElementById("sumNet");

const clearAllBtn = document.querySelector("#clearAllBtn");

let employeeCount = 0;
let totalGross = 0;
let totalDed = 0;
let totalNet = 0;

let row = null;

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const h = +hours.value;
  const r = +rate.value;
  const t = +tax.value;
  const o = +otherDed.value;

  const gross = h * r;
  const taxDeduction = gross * (t / 100);
  const deductions = taxDeduction + o;
  const net = gross - deductions;

  employeeCount++;
  totalGross += gross;
  totalDed += deductions;
  totalNet += net;

  if (row) {

    row.children[0].textContent = index + 1; 
    row.children[1].textContent = empName.value;
    row.children[2].textContent = h;
    row.children[3].textContent = r;
    row.children[4].textContent = "₱" + gross.toFixed(2);
    row.children[5].textContent = "₱" + taxDeduction.toFixed(2);
    row.children[6].textContent = "₱" + o.toFixed(2);
    row.children[7].textContent = "₱" + net.toFixed(2);

    row.dataset.gross = gross;
    row.dataset.ded = deductions;
    row.dataset.net = net;

  } else {

    const tr = document.createElement("tr");

    tr.dataset.gross = gross;
    tr.dataset.ded = deductions;
    tr.dataset.net = net;

    tr.innerHTML = `
      <td></td>
      <td>${empName.value}</td>
      <td>${h}</td>
      <td>${r}</td>
      <td>₱${gross.toFixed(2)}</td>
      <td>₱${taxDeduction.toFixed(2)}</td>
      <td>₱${o.toFixed(2)}</td>
      <td>₱${net.toFixed(2)}</td>
      <td>
        <button type="button" class="secondary deleteBtn">Delete</button>
        <button type="button" class="third editBtn">Edit</button>

      </td>
    `;

    tbody.appendChild(tr);
  }

  sumEmployees.textContent = employeeCount;
  sumGross.textContent = "₱" + totalGross.toFixed(2);
  sumDed.textContent = "₱" + totalDed.toFixed(2);
  sumNet.textContent = "₱" + totalNet.toFixed(2);

  form.reset();
});

tbody.addEventListener("click", function (e) {

  const clickedRow = e.target.closest("tr");

  if (e.target.classList.contains("deleteBtn")) {

    totalGross -= +clickedRow.dataset.gross;
    totalDed   -= +clickedRow.dataset.ded;
    totalNet   -= +clickedRow.dataset.net;
    employeeCount--;

    clickedRow.remove();
    sumEmployees.textContent = employeeCount;
    sumGross.textContent = "₱" + totalGross.toFixed(2);
    sumDed.textContent = "₱" + totalDed.toFixed(2);
    sumNet.textContent = "₱" + totalNet.toFixed(2);

    renumber();
  }
});
tbody.addEventListener("click", function (e) {
    if (e.target.classList.contains("editBtn")){

  const clickrow = e.target.closest("tr");
    totalGross -= +clickrow.dataset.gross;
    totalDed   -= +clickrow.dataset.ded;
    totalNet   -= +clickrow.dataset.net;
    employeeCount--;

    empName.value = clickrow.children[1].textContent;
    hours.value = clickrow.children[2].textContent;
    rate.value = clickrow.children[3].textContent;
    otherDed.value = clickrow.children[6].textContent;

    sumEmployees.textContent = employeeCount;
    sumGross.textContent = "₱" + totalGross.toFixed(2);
    sumDed.textContent = "₱" + totalDed.toFixed(2);
    sumNet.textContent = "₱" + totalNet.toFixed(2);

    clickrow.remove();
    renumber();
    }
});

clear.addEventListener("click", function () {
  form.reset();
});

clearAllBtn.addEventListener("click", function () {

  tbody.innerHTML = "";

  employeeCount = 0;
  totalGross = 0;
  totalDed = 0;
  totalNet = 0;

  sumEmployees.textContent = "0";
  sumGross.textContent = "₱0.00";
  sumDed.textContent = "₱0.00";
  sumNet.textContent = "₱0.00";
});
