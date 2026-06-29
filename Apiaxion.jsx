import axios from 'axios';
import React, { useEffect, useState } from 'react'

export default function Apiaxion() {
  const [user, setUser] = useState([]);
  const [find, setFind] = useState("");
  useEffect(() => {
  axios.get("https://jsonplaceholder.typicode.com/users")
  .then((res) => {setUser(res.data)})
  .catch((err) => {console.log(err)})}, []);


  return (
    <div>
      <input type="text" placeholder='Search' onChange={(e) => {setFind(e.target.value)}} />
      
        {user.filter((item) => 
          item.name.toLowerCase().includes(find.toLowerCase())
        )
        .map((item) => (<ul>
            <li key={item.id}>{item.name}</li>
            </ul>
          ))};       
        
     
    </div>
  )
}
