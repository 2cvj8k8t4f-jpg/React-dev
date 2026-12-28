import React from 'react'
import RealWorldEx1 from './State/RealWorldEx1';
import { useState } from 'react';




function App() {
  const[user,setUser] = useState([
    {id:1,firstName:'Amrit',lastName:'Singh',Age:18},
    {id:2,firstName:'Aman',lastName:'Singh',Age:48},
    {id:3,firstName:'Koki',lastName:'Singh',Age:28}
  ]);

function IncreaseAge(id){
    //     const newState =[];
    //     for(let detail of user){
    //       if(detail.id === id){
    //         newState.push({...detail,age:detail.Age});
    //       }else{
    //         newState.push(detail);
    //       }
    //     }
    // setUser(newState);

  setUser((previousState)=>{
    return previousState.map((detail)=>{
      if(detail.id === id){
        return {...detail,Age:detail.Age+1};
      }else{
        return detail;
      }
    })
  })


    }

function Delete(id){
 setUser((previousState)=>{
  return previousState.filter((detail)=>{
       return (detail.id !== id)       
  })
 })   

}
  return (
    <div>
   <h1 style={{textAlign:'center'}}>State Ex1</h1>
   <RealWorldEx1 users={user} increaseAge={IncreaseAge} Delete={Delete}/>
    </div>
  )
}

export default App