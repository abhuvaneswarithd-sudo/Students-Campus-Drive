function updateCount()
{
    var rows = document.querySelectorAll("#tableBody tr");
    document.getElementById("count").textContent = rows.length;
}

function addStudent()
{
    var name = document.getElementById("name").value;
    var company = document.getElementById("company").value;

    if(name === "" || company === "")
    {
        alert("Enter student name and company");
        return;
    }

    var table = document.getElementById("tableBody");

    var row = document.createElement("tr");

    var col1 = document.createElement("td");
    var col2 = document.createElement("td");

    col1.textContent = name;
    col2.textContent = company;

    row.appendChild(col1);
    row.appendChild(col2);

    table.appendChild(row);

    updateCount();

    document.getElementById("name").value="";
    document.getElementById("company").value="";
}

function loadData()
{
    fetch("students.json")
    .then(response => response.json())
    .then(data => {

        var table = document.getElementById("tableBody");

        data.forEach(student => {

            var row = document.createElement("tr");

            var col1 = document.createElement("td");
            var col2 = document.createElement("td");

            col1.textContent = student.name;
            col2.textContent = student.company;

            row.appendChild(col1);
            row.appendChild(col2);

            table.appendChild(row);

        });

        updateCount();

    });
}

function searchTable() {
    let filter = document.getElementById("searchBox").value.toLowerCase();
    let table = document.getElementById("studentTable");
    let rows = table.getElementsByTagName("tr");

    for (let i = 1; i < rows.length; i++) {   
        let name = rows[i].getElementsByTagName("td")[0].innerText.toLowerCase();
        let company = rows[i].getElementsByTagName("td")[1].innerText.toLowerCase();

        if (name.includes(filter) || company.includes(filter)) {
            rows[i].style.display = "";
        } else {
            rows[i].style.display = "none";
        }
    }
}

function downloadPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();


    doc.setFontSize(16);
    doc.text("Students Campus Drive List", 14, 15);

    doc.autoTable({
        html: "#studentTable",   
        startY: 25,
        theme: "grid",           
        headStyles: {
            fillColor: [0, 102, 204]  
        }
    });

    doc.save("students.pdf");
}