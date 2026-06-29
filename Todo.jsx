import React, { useState } from 'react'

export default function Todo() {
    const[task,settask]=useState("");
    const[todo,settodo]=useState([]);
    const addtodo=()=>{
        if(task.trim()==="")
            return;

            settodo([...todo,task]);
            settask("");
        };
    
  return (
    <div>
        <h2>TO-DO List </h2>
        <input type="text" placeholder="enter text" value={task}
        onChange={(e)=>settask(e.target.value)}/>

        <button onClick={addtodo}> add</button>
        <ul>
            {todo.map((item ,index)=>(<li key={index}>{item}</li>))}
        </ul>
    </div>
  );
}
