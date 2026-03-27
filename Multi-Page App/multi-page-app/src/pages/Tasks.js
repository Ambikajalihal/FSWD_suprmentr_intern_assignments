import React, { useState, useEffect } from "react";

function Tasks(){

const [task,setTask]=useState("");
const [tasks,setTasks]=useState([]);

useEffect(()=>{
const saved = JSON.parse(localStorage.getItem("tasks"));
if(saved) setTasks(saved);
},[]);

useEffect(()=>{
localStorage.setItem("tasks", JSON.stringify(tasks));
},[tasks]);

const addTask=()=>{
if(task==="") return;
setTasks([...tasks,task]);
setTask("");
};

const deleteTask=(index)=>{
setTasks(tasks.filter((_,i)=>i!==index));
};

return(
<div className="card">

<h2>📋 Task Manager</h2>

<input
value={task}
onChange={(e)=>setTask(e.target.value)}
placeholder="Enter task"
/>

<button onClick={addTask}>Add</button>

<ul>
{tasks.map((t,i)=>(
<li key={i}>
{t}
<button onClick={()=>deleteTask(i)}>❌</button>
</li>
))}
</ul>

</div>
);
}

export default Tasks;