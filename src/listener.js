import { addTaskBtnHandler, deleteAllHandler, doneAllHandler, listGroupHandler, taskInputHandler } from "./handlers.js";
import { addBtn, deleteAll, doneAll, listGroup, taskInput } from "./selector.js";

//listener
const listener=()=>{
    addBtn.addEventListener("click",addTaskBtnHandler);
    listGroup.addEventListener("click",listGroupHandler);
    taskInput.addEventListener("keyup",taskInputHandler);
    deleteAll.addEventListener("click",deleteAllHandler);
    doneAll.addEventListener("click",doneAllHandler)
};
export default listener;
