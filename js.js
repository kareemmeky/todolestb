

// let inputContent = document.querySelector(".inputContent");
// let input = document.querySelector(".input");
// let contener = document.querySelector(".contener");
// let clieck = document.querySelector(".clieck");

// // استرجاع المحتوى المخزن عند تحميل الصفحة
// if (localStorage.getItem("content")) {
//     contener.innerHTML += `
//         <li class="temblet">
//             <div class="upIcon">          
//                 <i class="fa-solid fa-toggle-off greenIcon" style="color: #ffffffff; cursor: pointer;" ></i>
//                 <button class="done">done</button>
//             </div>
//             <h6 class="text texts" contenteditable="true">${localStorage.getItem("content")}</h6>
//         </li>
//     `;
// }

// function colgen() {
//     function sevData(){
//         localStorage.setItem("content",input.value)
//     }

//     clieck.onclick = () => {
//         if (input.value !==""){
//             sevData()
//             contener.innerHTML += `
//                 <li class="temblet">
//                     <div class="upIcon">          
//                         <i class="fa-solid fa-toggle-off greenIcon" style="color: #ffffffff; cursor: pointer;" ></i>
//                         <button class="done">done</button>
//                     </div>
//                     <h6 class="text texts" contenteditable="true">${localStorage.getItem("content")}</h6>
//                 </li>
//             `;
//             input.value=""
//         }
//         else{
//             alert("يغبي اكتب مهمه الاول");
//         }
//     }
// }

// colgen();


// contener.addEventListener('click', function(e) {
//     if (e.target.classList.contains('done')) {
//         let li = e.target.closest("li"); 
//         li.remove();
//     }
// });


// contener.addEventListener('click', function(e) {
//     if (e.target.classList.contains('greenIcon')) {
//         let li = e.target.closest("li"); 
//         li.style.backgroundColor="#123"
//         e.target.classList.replace("fa-toggle-off", "fa-toggle-on");
//     }
// });



// !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

let input = document.querySelector(".input");
let contener = document.querySelector(".contener");
let clieck = document.querySelector(".clieck");

// دالة تجيب البيانات من localStorage
function getTasks() {
    return JSON.parse(localStorage.getItem("tasks")) || [];
}

// دالة تحفظ البيانات في localStorage
function saveTasks(tasks) {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// دالة تعرض العناصر
function renderTasks() {
    contener.innerHTML = "";
    let tasks = getTasks();
    tasks.forEach((task, index) => {
        contener.innerHTML += `
            <li class="temblet" data-index="${index}">
                <div class="upIcon">          
                    <i class="fa-solid fa-toggle-off greenIcon" style="color:#fff; cursor: pointer;"></i>
                    <button class="done">done</button>
                </div>
                <h6 class="text texts" contenteditable="true">${task}</h6>
            </li>
        `;
    });
}

// اول تحميل للصفحة
renderTasks();

// إضافة مهمة
clieck.onclick = () => {
    if (input.value !== "") {
        let tasks = getTasks();
        tasks.push(input.value);
        saveTasks(tasks);
        renderTasks();
        input.value = "";
    }   else{
            alert("يغبي اكتب مهمه الاول");
        }
};

// حذف مهمة
contener.addEventListener("click", function(e) {
    if (e.target.classList.contains("done")) {
        let li = e.target.closest("li");
        let index = li.dataset.index;
        let tasks = getTasks();
        tasks.splice(index, 1);
        saveTasks(tasks);
        renderTasks();
    }
});

// تبديل الايقونة + تغيير لون الخلفية
contener.addEventListener("click", function(e) {
    if (e.target.classList.contains("greenIcon")) {
        let li = e.target.closest("li"); 
        li.style.backgroundColor = "#123";
        e.target.classList.replace("fa-toggle-off", "fa-toggle-on");
    }
});