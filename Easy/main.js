import {employees} from '../datasets.js';
function getFirstEmployeeFirstName(employ){
    return employ[0].firstName;
}

function getLastEmployeeLastName(employ){
    let index = employees.length - 1;
    return employ[index].lastName;
}

function getEmployeeDepartmentById(employ, number){
    return employ[number - 1].department;
}

function countEmployees(employ){
    return employ.length;
}

function hasInactiveEmployees(employ){
    for(let i = 0; i < employ.length; i++){
        if(employ[i].isActive == false){
            return true
        }
    }
}

function calculateAverageAge(employ){
    let total = 0;
    for (let i = 0; i < employ.length; i++){
        total += employ[i].age
    }
    return total / employ.length;
}

function getHighestPaidEmployee(employ){
    let hightSalary = 0
    let hightSalaryID = 0;
    for(let i = 0; i < employ.length; i++){
        if(hightSalary < employ[i].salary){
            hightSalary = employ[i].salary;
            hightSalaryID = i;
        }
    }
    return employ[hightSalaryID];
}

function countEmployeesInDepartment(employ, job){
    let how_much = 0
    for(let i = 0; i < employ.length; i++){
        if(employ[i].department == job){
            how_much++;
        }
    }
    return how_much;
}

function getUniqueDepartments(employ){
    let arr = [];
    function chackArrValidity(word){
        let how_much = 0
        for(let i = 0; i < arr.length; i++){
            if(arr[i] == word){
                how_much++;
            }
        }
        if(how_much == 0){
            return true;
        } else {
            return false;
        }
    }
    for(let i = 0; i < employ.length; i++){
        if(chackArrValidity(employ[i].department)){
            arr[arr.length] = employ[i].department;
        }
    }
    return  arr;
}

function hasEmployeesWithoutProjects(employ){
    for(let i = 0; i < employ.length; i++){
        if(employ[i].projects.length == 0){
            return true;
        }
    }
}

function countEnglishSpeakingEmployees(employ){
    let how_much = 0;
    for(let i = 0; i < employ.length; i++){
        for(let j = 0; j < employ[i].languages.length; j++){
            if(employ[i].languages[j] == "English"){
                how_much++;
            }
        }
    }
    return how_much;
}

console.log(countEnglishSpeakingEmployees(employees))