import React, { useState } from 'react'

function Counter() {
    const [count,Setcount]=useState(0);
    
  return (
    <div>
        <h1>Counter App</h1>
        <h1>{count}</h1>
    <button onClick={()=>{Setcount(count+1)}}>Increase</button>
    <button onClick={()=>{Setcount(0)}}>Reset</button>
    <button onClick={()=>{Setcount(count-1)}}>Decrease</button>
    </div>
    
  )
}

export default Counter