import React, { useState } from 'react'

function ArrayState() {
  const[colors,Setcolors]=useState(["Red","Green","Blue"]);
  return (
    <div>
        
        <ul>{colors.map((color) => (<li>{color}</li>))}</ul>
        
        <button onClick={()=>{Setcolors([...colors,"Pink"])}}>Add Colour</button>



    </div>
  )
}

export default ArrayState