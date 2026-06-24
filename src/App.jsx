import React, {useState, useEffect} from 'react';
import "./App.css";
import TaskForm from "./components/TaskForm.jsx";
import TaskColumn from "./components/TaskColumn.jsx";
import ToDoIcon from "./assets/direct_hit.png";
import DoingIcon from "./assets/glowing_star.png";
import DoneIcon from "./assets/check_mark.png";

const oldTasks = localStorage.getItem("tasks");
console.log(oldTasks);

const App = () => {
  const [tasks, setTasks] =useState(JSON.parse(oldTasks) || []);
  
  useEffect(()=>{
      localStorage.setItem("tasks", JSON.stringify(tasks))
  },[tasks])
  
  const handleDeleteTask = (taskIndex) =>{
    const remTasks= tasks.filter((task, index)=> index !== taskIndex)
    setTasks(remTasks)
  }
  console.log("tasks",tasks);
  return (
    <div className="app_container">
      <TaskForm setTasks={setTasks}/>
      <main className="app_main">
        <TaskColumn 
            title="To Do" 
            icon={ToDoIcon} 
            tasks={tasks} 
            status="todo"
            handleDeleteTask={ handleDeleteTask }
          />
        <TaskColumn 
            title="In Progress" 
            icon={DoingIcon} 
            tasks={tasks} 
            status="doing"
            handleDeleteTask={ handleDeleteTask }
        />
        <TaskColumn 
            title="Done" 
            icon={DoneIcon} 
            tasks={tasks} 
            status="done"
            handleDeleteTask={ handleDeleteTask }
          />
      </main>
    </div>
  )
}

export default App
