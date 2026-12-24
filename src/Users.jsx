import React from 'react'
import showUser from './showUser'
function Users({student}) {
  return (
    <>
    {student.map((user)=>{
   return <showUser user={user}/>
    })}
   
    </>
  )
}

export default Users