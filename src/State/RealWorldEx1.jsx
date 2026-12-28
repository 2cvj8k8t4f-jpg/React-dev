import React from "react";
import { useState } from "react";
import { useFormState } from "react-dom";
import RWEx1 from "./RWEx1";

function RealWorldEx1({ users, increaseAge, Delete }) {
  return (
    <div>
      {users.map((user) => (
        <RWEx1
          {...user}
          key={user.id}
          increaseAge={increaseAge}
          Delete={Delete}
        />
      ))}

      {/* {users.map((user)=>(
        
        <p> FirstName:{user.firstName}</p>
        
    ))} */}
    </div>
  );
}

export default RealWorldEx1;
