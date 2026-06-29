import React from 'react'
import { useRef } from 'react';
import song from '../assets/song.mp3';

export default function Audioref() {
    const audioRef = useRef(0);
     
  return (
    <div style={{ display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        marginTop: "50px",padding: "10px",
        border: "1px solid black",
        width: "400px",background: "lightgray"  }}>
            <h2>Useref</h2>
        
        <audio ref={audioRef} controls   src={song}/>     
        <div  style={{
          display: "flex",
          flexDirection: "row",
          gap: "10px",
          marginTop: "15px",
          padding: "10px",
        }}>
        <button onClick={() => audioRef.current.play()}>▶</button>
        <button onClick={() => audioRef.current.pause()}>⏸</button>
        <button onClick={() => audioRef.current.currentTime = 0}>⏹ </button>
       
        <button onClick={() => audioRef.current.currentTime += 10}>⏩</button>
        <button onClick={() => audioRef.current.currentTime -= 10}>⏪</button>
        </div>
    </div>
  )
}
