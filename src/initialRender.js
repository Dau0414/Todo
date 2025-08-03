
import { addList, tasks } from "./list.js"
import { taskInput } from "./selector.js";

  const initialRender=()=>{
    tasks.forEach((task)=>{
      taskInput.value=task;
      addList();
    });
};
export default initialRender;