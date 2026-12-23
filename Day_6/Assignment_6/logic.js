const inputbox = document.getElementById("inputtext");    
const addBtn = document.getElementById("add-btn");         
const deleteBtn = document.getElementById("delete-btn");  
const listBox = document.getElementById("todo-list");  

let total = 0;
let completed = 0;

function AddTask() {

    let input = document.getElementById("inputbox");
    let task = input.value.trim();
    if (task === "") {
        alert("Please enter a task");
        return;
    }

    let div = document.createElement("div");
    div.className = "list-group-item d-flex justify-content-between align-items-center mb-2 rounded-3";
    let check = document.createElement("input");
    check.type = "checkbox";
    check.className = "form-check-input me-3";
    let label = document.createElement("label");
    label.textContent = task;
    let del = document.createElement("button");
    del.textContent = "Delete";
    del.className = "btn btn-danger btn-sm";
    let left = document.createElement("div");
    left.className = "d-flex align-items-center";
    left.appendChild(check);
    left.appendChild(label);
    div.appendChild(left);
    div.appendChild(del);
    document.getElementById("todo-list").appendChild(div);
    total++;
    check.addEventListener("change", function() {
        if (check.checked) {
            label.style.textDecoration = "line-through";
            completed++;
        } else {
            label.style.textDecoration = "none";
            completed--;
        }
        UpdateCount();
    });

    del.addEventListener("click", function() {
        if (check.checked) {
            completed--;
        }
        div.remove();
        total--;
        UpdateCount();
    });

    input.value = "";
    UpdateCount();
}

function UpdateCount() {
    document.getElementById("total-count").textContent = total;
    document.getElementById("completed-count").textContent = completed;
}

function DelTask() {
    document.getElementById("todo-list").innerHTML = "";
    total = 0;
    completed = 0;
    UpdateCount();
}
