

  function addEmployee() {
  const employee = {
    id: empId.value.trim(),
    name: empName.value.trim(),
    address: empAddress.value.trim(),
    designation: empDesignation.value.trim(),
    experience: empExperience.value.trim(),
    salary: empSalary.value.trim()
  };

  if (!employee.id || !employee.name || !employee.address || !employee.designation || !employee.experience || !employee.salary) {
    alert('Please fill all fields');
    return;
  }

  if (localStorage.getItem(employee.id)) {
    alert("Employee already exists!");
  } else {
    localStorage.setItem(employee.id, JSON.stringify(employee));
    alert("Employee added successfully!");
    clearInputs();
  }
}

function clearInputs() {
  empId.value = "";
  empName.value = "";
  empAddress.value = "";
  empDesignation.value = "";
  empExperience.value = "";
  empSalary.value = "";
}

function searchEmployee() {
  let searchkey = searchId.value.trim();

  if (!searchkey) {
    alert("Please enter an Employee ID to search");
    return;
  }

  if (localStorage.getItem(searchkey)) {
    let empDetails = JSON.parse(localStorage.getItem(searchkey));

    result.innerHTML = `
      <div class="card shadow border-0 mt-3" style="border-radius:12px;">
        <div class="card-body">
          <h4 class="card-title text-primary"><i class="fa-solid fa-user"></i> ${empDetails.name}</h4>
          <p class="card-text"><strong>ID:</strong> ${empDetails.id}</p>
          <p class="card-text"><strong>Address:</strong> ${empDetails.address}</p>
          <p class="card-text"><strong>Designation:</strong> ${empDetails.designation}</p>
          <p class="card-text"><strong>Experience:</strong> ${empDetails.experience} years</p>
          <p class="card-text"><strong>Salary:</strong> ₹${empDetails.salary}</p>
        </div>
      </div>
    `;
  } else {
    result.innerHTML = `<div class="alert alert-danger mt-3">Employee not found!</div>`;
  }
}
