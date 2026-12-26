import React from 'react'
import RealWorldEx1 from './State/RealWorldEx1';
import { useState } from 'react';




function App() {
  const[user,setUser] = useState([
    {id:1,firstName:'Amrit',lastName:'Singh',Age:18},
    {id:2,firstName:'Aman',lastName:'Singh',Age:48},
    {id:3,firstName:'Koki',lastName:'Singh',Age:28}

  ]);
  
  return (
    <div>
   <h1>State Ex1</h1>
   <RealWorldEx1 users={user}/>
    </div>
  )
}

export default App