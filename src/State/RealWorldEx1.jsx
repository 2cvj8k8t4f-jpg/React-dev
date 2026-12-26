import React from 'react'
import { useState} from 'react'
import { useFormState } from 'react-dom'
import RWEx1 from './RWEx1';

function RealWorldEx1({users}) {
  return (
    <div>
    {/* {users.map((user)=>(
        
        <p> FirstName:{user.firstName}</p>
        
    ))} */}
    {users.map((user)=>( <RWEx1 {...user}/>))}
    </div>
  );
}

export default RealWorldEx1