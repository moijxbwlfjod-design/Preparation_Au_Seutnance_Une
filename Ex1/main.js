import { employees } from "../datasets.js";

function afficherEmployes(){
    let body = document.getElementById("employees-tbody");
    for (let i = 0; i < employees.length; i++){
        let tr = document.createElement("tr");
        tr.setAttribute("id", `staff_${i+1}`);
        Object.entries(employees[i]).forEach(([key, value]) => {
            let td = document.createElement("td");
            td.setAttribute("id", `staff_${i+1}_${key}`);
            td.textContent = value;
            tr.appendChild(td);
        })
        body.appendChild(tr)
    }
    const btn = document.getElementById("btn");
    let hadClicked = false;
    btn.addEventListener("click", ()=>{
        const trs = body.getElementsByTagName("tr");
        if(hadClicked == false){
            Array.from(trs).forEach(item =>{
            item.style.display = "none";
            hadClicked = true;
        })
        } else{
            Array.from(trs).forEach(item =>{
            item.style.display = "";
            hadClicked = false;
        })
        }
    })
}

afficherEmployes()