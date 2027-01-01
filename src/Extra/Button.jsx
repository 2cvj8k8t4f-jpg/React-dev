import React from "react";
import { useState } from "react";

function Button() {
  const [count, SetCount] = useState();
  function handleIncrease() {
    SetCount((prevState) => {
      return prevState + 1;
    });

    console.log(count);
  }
  return (
    <div>
      <h1>Counter Application</h1>
      <h1>{count}</h1>
      <button onClick={handleIncrease}>Increase</button>
    </div>
  );
}

export default Button;
