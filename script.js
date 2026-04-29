let students = JSON.parse(localStorage.getItem("students")) || [];

function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
}

function addStudent() {
    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;
    let marks = document.getElementById("marks").value;

    if (!name || !roll || !marks) {
        alert("Please fill all fields");
        return;
    }

    students.push({ name, roll, marks });
    saveData();
    display();

    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";
    document.getElementById("marks").value = "";
}

function display() {
    let table = document.getElementById("table");
    table.innerHTML = "";

    students.forEach((s, index) => {
        table.innerHTML += `
        <tr>
            <td>${s.roll}</td>
            <td>${s.name}</td>
            <td>${s.marks}</td>
            <td>
                <button class="edit-btn" onclick="editStudent(${index})">Edit</button>
                <button class="delete-btn" onclick="deleteStudent(${index})">Delete</button>
            </td>
        </tr>
        `;
    });
}

function deleteStudent(index) {
    students.splice(index, 1);
    saveData();
    display();
}

function editStudent(index) {
    let s = students[index];

    let newName = prompt("Enter new name", s.name);
    let newRoll = prompt("Enter new roll", s.roll);
    let newMarks = prompt("Enter new marks", s.marks);

    if (newName && newRoll && newMarks) {
        students[index] = {
            name: newName,
            roll: newRoll,
            marks: newMarks
        };

        saveData();
        display();
    }
}

display();