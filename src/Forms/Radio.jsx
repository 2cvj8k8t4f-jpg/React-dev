import React from "react";
import { useState } from "react";

function Radio() {
  const [Gender, SetGender] = useState("Male");
  return (
    <div>
      <h1>Radio Buttons</h1>
      <label htmlFor="Male">Male</label>
      <input
        type="radio"
        name="Gender"
        checked={Gender === "Male"}
        onChange={() => {
          SetGender("Male");
        }}
      />
      <br />
      <label htmlFor="Female">Female</label>
      <input
        type="radio"
        name="Gender"
        checked={Gender === "Female"}
        onChange={() => {
          SetGender("Female");
        }}
      />
    </div>
  );
}

export default Radio;
