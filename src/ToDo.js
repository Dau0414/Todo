

import initialRender from "./initialRender.js";
import listener from "./listener.js";

class Todo{
    init(){
        console.log("Start To Do");
        initialRender();
        listener();
        
    }
}
export default Todo;