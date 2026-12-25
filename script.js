
let employees = JSON.parse(localStorage.getItem("employees")) || [];

const form = document.getElementById("employeeForm");
const editForm = document.getElementById("editEmployeeForm");

let editingEmployeeId = null;


// Save Employees in Local Storage
function saveEmployees() {
    localStorage.setItem("employees", JSON.stringify(employees));
}


// Add Employee
form.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let id = document.getElementById("employeeId").value;
    let email = document.getElementById("email").value;
    let department = document.getElementById("department").value;

let designation = document.getElementById("designation").value;
let joiningDate = document.getElementById("joiningDate").value;
let status = document.getElementById("status").value;

    let employee = {
    name: name,
    id: id,
    email: email,
    department: department,
    designation: designation,
    joiningDate: joiningDate,
    status: status
};

    if (employees.some(emp => emp.id === id)) {
        alert("Employee ID already exists!");
        return;
    }

    employees.push(employee);

    saveEmployees();

    displayEmployees();

    form.reset();

});


// Display Employees
function updateDashboard() {

    document.getElementById("totalEmployees").innerText = employees.length;

    let activeCount = employees.filter(function(emp) {
    return emp.status === "Active";
}).length;

document.getElementById("activeEmployees").innerText = activeCount;

    let departments = [...new Set(
        employees.map(emp => emp.department).filter(Boolean)
    )];

    document.getElementById("totalDepartments").innerText = departments.length;

}
function displayEmployees(employeeData = employees) {

    let list = document.getElementById("employeeList");

    list.innerHTML = "";
    updateDashboard();

    employeeData.forEach(function(emp) {

        list.innerHTML += `
            <tr>
                <td>${emp.id}</td>
                <td>${emp.name}</td>
                <td>${emp.email}</td>
                <td>${emp.department || "N/A"}</td>
<td>${emp.designation || "N/A"}</td>
<td>${emp.joiningDate || "N/A"}</td>
<td>
    <span class="status-badge ${emp.status === 'Active' ? 'active' : 'inactive'}">
        ${emp.status || "N/A"}
    </span>
</td>
                <td>
                    <button onclick="deleteEmployee('${emp.id}')">
                        Delete
                    </button>

                    <button onclick="editEmployee('${emp.id}')">
                        Edit
                    </button>
                </td>
            </tr>
        `;

    });

}


// Delete Employee
function deleteEmployee(id) {

    employees = employees.filter(function(emp) {
        return emp.id !== id;
    });

    saveEmployees();

    displayEmployees();

}


// Edit Employee
function editEmployee(id) {

    let employee = employees.find(function(emp) {
        return emp.id === id;
    });

    if (!employee) return;

    editingEmployeeId = id;

    document.getElementById("editName").value = employee.name;

    document.getElementById("editEmployeeId").value = employee.id;

    document.getElementById("editEmail").value = employee.email;

    document.getElementById("editDepartment").value = employee.department || "";

    document.getElementById("editDesignation").value = employee.designation || "";

    document.getElementById("editJoiningDate").value = employee.joiningDate || "";

    document.getElementById("editStatus").value = employee.status || "";

    editForm.style.display = "grid";

}


// Update Employee
editForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("editName").value;
    let id = document.getElementById("editEmployeeId").value;
    let email = document.getElementById("editEmail").value;
    let department = document.getElementById("editDepartment").value;
let designation = document.getElementById("editDesignation").value;
let joiningDate = document.getElementById("editJoiningDate").value;
let status = document.getElementById("editStatus").value;

    let duplicate = employees.some(function(emp) {
        return emp.id === id && emp.id !== editingEmployeeId;
    });

    if (duplicate) {
        alert("Employee ID already exists!");
        return;
    }

    let employee = employees.find(function(emp) {
        return emp.id === editingEmployeeId;
    });

    if (!employee) return;

    employee.name = name;
employee.id = id;
employee.email = email;
employee.department = department;
employee.designation = designation;
employee.joiningDate = joiningDate;
employee.status = status;
    saveEmployees();

    editForm.reset();

    editForm.style.display = "none";

    editingEmployeeId = null;

    displayEmployees();

});


// Cancel Edit
function cancelEdit() {

    editForm.reset();

    editForm.style.display = "none";

    editingEmployeeId = null;

}


// Search Employee
const searchInput = document.getElementById("searchEmployee");

searchInput.addEventListener("input", function() {

    let searchValue = searchInput.value.toLowerCase();

    let filteredEmployees = employees.filter(function(emp) {

        return emp.name.toLowerCase().includes(searchValue) ||
               emp.id.toLowerCase().includes(searchValue);

    });

    displayEmployees(filteredEmployees);

});


// Show Saved Employees on Page Load
displayEmployees();
// Sidebar Active Menu

const menuItems = document.querySelectorAll(".sidebar li");

menuItems.forEach(function(item) {

    item.addEventListener("click", function() {

        menuItems.forEach(function(menu) {
            menu.classList.remove("active-menu");
        });

        item.classList.add("active-menu");

    });

});
