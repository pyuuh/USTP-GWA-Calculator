const tableBody = document.querySelector("#gwaTable tbody");
const addRowBtn = document.getElementById("addRow");
const calculateBtn = document.getElementById("calculate");
const gwaDisplay = document.getElementById("gwa");
const message = document.getElementById("deansMessage");

let subjectCount = 1;

// Add new subject row depending how many subs you take
addRowBtn.addEventListener("click", () => {
    subjectCount++;

    const row = document.createElement("tr");

    row.innerHTML = `
        <td>Subject ${subjectCount}</td>
        <td><input type="number" step="0.01" class="grade"></td>
        <td><input type="number" step="0.5" class="units"></td>
        <td class="product">0.00</td>
        <td><button class="remove">✕</button></td>
    `;

    tableBody.appendChild(row);
});

// Remove subject row
tableBody.addEventListener("click", (e) => {
    if (e.target.classList.contains("remove")) {
        e.target.closest("tr").remove();
    }
});

// Calculate GWA
calculateBtn.addEventListener("click", () => {
    const grades = document.querySelectorAll(".grade");
    const units = document.querySelectorAll(".units");
    const products = document.querySelectorAll(".product");

    let totalWeighted = 0;
    let totalUnits = 0;
    let hasLowGrade = false;

    grades.forEach((gradeInput, index) => {
        const grade = parseFloat(gradeInput.value);
        const unit = parseFloat(units[index].value);

        if (!isNaN(grade) && !isNaN(unit)) {
            const product = grade * unit;
            products[index].textContent = product.toFixed(2);

            totalWeighted += product;
            totalUnits += unit;

            if (grade > 2.75) {
                hasLowGrade = true;
            }
        }
    });

    if (totalUnits === 0) {
        gwaDisplay.textContent = "0.00";
        message.textContent = "";
        return;
    }

    const gwa = totalWeighted / totalUnits;
    gwaDisplay.textContent = gwa.toFixed(2);

    if (gwa <= 1.75 && !hasLowGrade) {
        message.textContent = "Congratulations! paldo yan sya!!";
        message.style.color = "green";
    } else {
        message.textContent = "Keep striving for excellence! Aja!";
        message.style.color = "#555";
    }
});