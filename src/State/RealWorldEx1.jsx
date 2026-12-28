import React from 'react'
import { useState} from 'react'
import { useFormState } from 'react-dom'
import RWEx1 from './RWEx1';

function RealWorldEx1({users,increaseAge}) {
  return (
    <div>
    {/* {users.map((user)=>(
        
        <p> FirstName:{user.firstName}</p>
        
    ))} */}
    {users.map((user)=>( <RWEx1 {...user} key={user.id} increaseAge={increaseAge}/>))}
    </div>
  );
}

export default RealWorldEx1