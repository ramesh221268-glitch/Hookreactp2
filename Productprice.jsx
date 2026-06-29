import React, { useMemo, useState } from 'react'

export default function () {
    const[card,setcard]=useState(
        [
            { id: 1, name: "Laptop", price: 100,quantity:1 },
            { id: 2, name: "Mobile", price: 200,quantity:1 },
            { id: 3, name: "Tablet", price: 300,quantity:1 },
            { id: 4, name: "Headphones", price: 400,quantity:1 },
        ]
    );
    
    const total=useMemo(()=>{
        console.log("Calculating total price...");
        return card.reduce((acc, item) => acc + item.price * item.quantity, 0);
    },[card]);

    const addqty=(id)=>{
        const updatedCard=card.map((item)=>{
            if(item.id===id){
                return {...item, quantity: item.quantity + 1}
            }
            return item
        })
        setcard(updatedCard)
    }

    const removeqty=(id)=>{
        const updatedCard=card.map((item)=>{
            if(item.id===id){
                return {...item, quantity: Math.max(0, item.quantity - 1)}
            }
            return item
        })
        setcard(updatedCard)
    }

  return (
    <div>
      {card.map((item) => (
            <div key={item.id}>
                <h3>{item.name}</h3>

                <p>Price: {item.price}</p>

                <p>Quantity: {item.quantity}</p>

                <button onClick={() => addqty(item.id)}>+</button>

                <button onClick={() => removeqty(item.id)}>-</button>
            </div>
            ))}
       
        <h2 style={{display:"1px solid black", background:"green", padding:"20px"}}>Total Price: {total}</h2>

    </div>
  )
}
