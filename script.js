function AddEmployee()
{
    const employee=
    {
        id:EmployeeId.value,
        name:EmployeeName.value,
        address:EmployeeAddress.value,
        designation:EmployeeDesignation.value,
        experience:EmployeeExperience.value,
        salary:EmployeeSalary.value
    }
   if(employee.id==""||employee.name==""||employee.address==""||employee.designation==""||employee.experience=="")
     {
        alert("please fill the form")
     }
   else
    {
    if(employee.id in localStorage)
    {
        alert("Employee already existing")
    }
    else{
        localStorage.setItem(employee.id,JSON.stringify(employee))
        alert("employee added successfully...")
    }
    }
}
function SearchEmployee()
{
    debugger;
    let searchkey =emp.value
    console.log(searchkey);
    if(searchkey in localStorage)
    {
    let empdetails=JSON.parse(localStorage.getItem(searchkey))
    console.log(empdetails)
    const rsult = document.getElementById("rsult");
    rsult.innerHTML=`<div class="w-full p-4 bg-gray-100">
    <div> Employee Details</div>
    <ul class="w-48 text-sm font-medium text-gray-900 bg-white border border-gray-200 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white">
    <li class="w-full px-4 py-2 border-b border-gray-200 rounded-t-lg dark:border-gray-600">${empdetails.id}</li>
    <li class="w-full px-4 py-2 border-b border-gray-200 dark:border-gray-600">${empdetails.name}</li>
    <li class="w-full px-4 py-2 border-b border-gray-200 dark:border-gray-600">${empdetails.experience}</li>
    </ul>
    </div>`
    }
    else{
        alert("Not Found")
    }

}

