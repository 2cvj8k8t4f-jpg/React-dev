import React from 'react'
import { useState } from 'react'

function UsingCallBack() {
console.log('Component Render');
const [counter,Setcounter]=useState(0);

function handleIncrease(){
    Setcounter((previousSatate)=>{
       return previousSatate + 1;
 } );
}
function handleReset(){
    Setcounter(0);
}

function handleDecrease(){
    Setcounter((previousSatate)=>{
      return previousSatate - 1;
    });
}
  return (
    <div>
        <h1>{counter}</h1>
        <button onClick={handleIncrease}>Increase</button>
        <button onClick={handleReset}>Reset</button>
        <button onClick={handleDecrease}>Decrease</button>
      

    </div>
  )
}

export default UsingCallBack