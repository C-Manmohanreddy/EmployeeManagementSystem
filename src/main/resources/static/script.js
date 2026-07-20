const URL = "/employee";

document.getElementById("employeeForm").addEventListener("submit", saveEmployee);

function saveEmployee(e){

e.preventDefault();

let employee={

name:document.getElementById("name").value,

email:document.getElementById("email").value,

department:document.getElementById("department").value,

designation:document.getElementById("designation").value,

salary:parseFloat(document.getElementById("salary").value),

phone:document.getElementById("phone").value

};

fetch(URL,{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(employee)

})

.then(response=>{

if(!response.ok){

throw new Error("Failed");

}

return response.json();

})

.then(data=>{

alert("Employee Saved Successfully");

document.getElementById("employeeForm").reset();

loadEmployees();

})

.catch(error=>{

console.log(error);

alert("Error Saving Employee");

});

}

function loadEmployees(){

fetch(URL)

.then(response=>response.json())

.then(data=>{

let rows="";

data.forEach(emp=>{

rows+=`

<tr>

<td>${emp.id}</td>

<td>${emp.name}</td>

<td>${emp.email}</td>

<td>${emp.department}</td>

<td>${emp.designation}</td>

<td>${emp.salary}</td>

<td>${emp.phone}</td>

</tr>

`;

});

document.getElementById("tableBody").innerHTML=rows;

});

}

loadEmployees();