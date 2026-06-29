import React, { useEffect, useState } from 'react'
import Apiaxion from './Apiaxion';

export default function Useeffectt1() {
const[sec,setsec]=useState(0)
useEffect(()=>{
    const timer=setInterval(() => {
        setsec((prev)=> prev + 1);
    }, 1000);
    return()=>clearInterval(timer);
},[]);

  return (
    <div>
        <h2>⏱️ {sec} sec</h2>
        <Apiaxion/>
    </div>
  )
}
