import React, { useState } from 'react'
import Todo from './Todo';

export default function Usestatehook() {
    const[data,setdata]=useState("")
    const[password,setpassword]=useState(false)
    const[count,setcount]=useState(0);
    const[reduce,setreduce]=useState(0);
   
  return (
    <div>
        <h2>present:{count}</h2>
        <h2>absent:{reduce}</h2>
        <h2>Total:{count-reduce}</h2>
        <button onClick={()=>setcount(count+1)}>
            increase
        </button>
        <button onClick={()=>setreduce(reduce+1)}>
            decrease
        </button>
        <div>
        <input type="name" placeholder="Enter Name" onChange={(e)=>setdata(e.target.value)} />
        <input type={password?"text":"password"} placeholder="Enter Password"/>
        <button onClick={()=>setpassword(!password)}>
            {password?"hide":"show"}
        </button>
        <h2>My name is :{data}</h2>
        </div>
        <Todo/>
    </div>
  )
}
