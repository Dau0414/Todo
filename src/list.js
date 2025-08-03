import Swal from "sweetalert2";
import { v4 as uuidv4 } from "uuid";

export const updateTaskTotal=()=>{
    const lists=document.querySelectorAll(".list");
    taskTotal.innerText=lists.length;

};
export const tasks=["apple","orange","mango"];
//update done task total
export const updateDoneTaskTotal=()=>{
    const lists=document.querySelectorAll(".list input:checked");
    doneTaskTotal.innerText=lists.length;

};
//create new list
export const creatNewList=(currentTask)=>{
    const list=listTemplate.content.cloneNode(true);
    list.querySelector(".list").id="list"+uuidv4();
    list.querySelector(".list-task").innerText=currentTask;

                return list;
}

export const deleteList=(listId)=>{
    console.log("U del");

    const currentList=document.querySelector(`#${listId}`);
    // if(window.confirm("Are you sure to delete?")){
    //     currentList.style.setProperty('--animate-duration', '0.8s');
    //                     currentList.classList.add("animate__animated","animate__zoomOut","dura");
    //                     currentList.addEventListener("animationend",()=>{
    //                         currentList.remove();
    //                     updateDoneTaskTotal();
    //                     updateTaskTotal();
    //                     },{ once: true });
    //                 }

    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
      }).then((result)=>{
        if(result.isConfirmed){
            currentList.style.setProperty('--animate-duration', '0.8s');
                        currentList.classList.add("animate__animated","animate__zoomOut","dura");
                        currentList.addEventListener("animationend",()=>{
                            currentList.remove();
                        updateDoneTaskTotal();
                        updateTaskTotal();
                        },{ once: true });
        }
    })
};

export const editList=(listId)=>{
    const currentList=document.querySelector(`#${listId}`);
    const listEditBtn=currentList.querySelector(".list-edit-btn");
        const listDoneCheck=currentList.querySelector(".list-done-check");
        const listTask=currentList.querySelector(".list-task");
        

    listEditBtn.setAttribute("disabled",true);
    listDoneCheck.setAttribute("disabled",true);
    
    const currentTask=listTask.innerText;
    const newTaskInput=document.createElement("input");
    newTaskInput.className="border border-stone-950 px-2";
    newTaskInput.value=currentTask;
    listTask.after(newTaskInput);
    newTaskInput.focus();
    listTask.classList.add("hidden");

    let isEditing = false;


    const finishEdite=()=>{
        if (isEditing) return; // prevent multiple calls
    isEditing = true;
        listEditBtn.removeAttribute("disabled");
        listDoneCheck.removeAttribute("disabled");


        listTask.innerText=newTaskInput.value;
        listTask.classList.remove("hidden");
        if(newTaskInput.parentNode){
            newTaskInput.remove();
        }
    }
    newTaskInput.addEventListener("blur",finishEdite);

    newTaskInput.addEventListener("keyup",(event)=>{
       if(event.key==="Enter"){
         finishEdite();
       }
    });
};

export const  doneList=(listId)=>{
    console.log("U done");
    const currentList=document.querySelector(`#${listId}`);

            const listDoneCheck=currentList.querySelector(".list-done-check");
            const listTask=currentList.querySelector(".list-task");
            const listEditBtn=currentList.querySelector(".list-edit-btn");
            
                updateDoneTaskTotal();
               listTask.classList.toggle("line-through");
            currentList.classList.toggle("duration-200")
            currentList.classList.toggle("opacity-20")
            currentList.classList.toggle("scale-90")
    
                if(listDoneCheck.checked){
                    listEditBtn.setAttribute("disabled",true);
    
                }else{
                    listEditBtn.removeAttribute("disabled")
                }
                updateDoneTaskTotal();

   
};

//add list
export const addList=()=>{
    
    listGroup.append(creatNewList(taskInput.value));
    taskInput.value=null;
    updateTaskTotal();
    
};
