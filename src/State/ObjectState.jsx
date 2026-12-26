import React, { useState } from 'react'

function ObjectState() {
const [Student,SetStudent] =useState({
  Name: "Amritdeep",
  Age: 21,
  Class: "B Tech"
});

  return (
    <div>
        <h1>Object State</h1>
        <h1>{Student.Name}</h1>
        <h1>{Student.Age}</h1>
        <h1>{Student.Class}</h1>

        <button onClick={()=>{SetStudent({...Student,Age:Student.Age+1}) }}>Update Age</button>

    </div>
  )
}

export default ObjectState