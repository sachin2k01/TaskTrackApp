import React,{useState} from 'react'
import "./TaskForm.css";
import Tag from "./Tag.jsx";

const TaskForm = ({setTasks}) => {

  // const [task , setTask]=useState("");
  // const [status, setStatus] = useState("todo");
  // const handleChangeEvent = (e) =>{
  //     setTask(e.target.value);    
  // }

  // const handleStatusChange = (e) =>{
  //   setStatus(e.target.value);
  // }

  const [taskData, setTaskData] = useState({
    task :"",
    status : "todo",
    tags : []
  });

  const handleChangeEvent = (e) =>{
    const {name , value} = e.target;

    setTaskData( prev => {

      return {
        ...prev,[name]:value
      }

    });
  };

  const handleSubmit = (e)=> {
    e.preventDefault();
    setTasks(prev=>{
      return[...prev, taskData]
    });
    setTaskData({
    task :"",
    status : "todo",
    tags : []
  })
  };
  
  const selectTag = (tagName)=> {

    if(taskData.tags.some(items=> items === tagName)){
      const filterTags = taskData.tags.filter(item => item != tagName);
      setTaskData(prev=>{
        return {
          ...prev,tags:filterTags
        };
      });
    }
    else{
      setTaskData(prev=>{
        return{
          ...prev,tags : [...prev.tags, tagName]
        };
      });
    };
};

const checkTag = (tagName) => {
    return taskData.tags.some(items => items === tagName);
}


return (
         <header className="app_header">
            <form onSubmit={handleSubmit} className="task_form">
              <input className="task_input" value={taskData.task} name='task' type="text" placeholder="Enter a new task..." onChange={ handleChangeEvent } />
              <div className="task_form_bottom_line">
                <div> 
                    <Tag tagName="HTML" selectTag={selectTag} selected={checkTag("HTML")}/>
                    <Tag tagName="CSS" selectTag={selectTag} selected={checkTag("CSS")}/>
                    <Tag tagName="JavaScript" selectTag={selectTag} selected={checkTag("JavaScript")}/>
                    <Tag tagName="React" selectTag={selectTag} selected={checkTag("React")}/>
                </div>
               
               <div>
                <select className="task_status" value={taskData.status} name='status' onChange={handleChangeEvent}>
                    <option value="todo">ToDo</option>
                    <option value="doing">Doing</option>
                    <option value="done">Done</option>
                </select>
                <button type="submit" className="task_submit">+ Add Task</button>
               </div>

              </div>
            </form>
         </header>

  )
}

export default TaskForm
