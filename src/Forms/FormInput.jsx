import React from "react";
import { useState } from "react";
function FormInput() {
  const [Username, SetUsername] = useState("");
  const [Password, SetPassword] = useState("");
  function handlesubmit(e) {
    e.preventDefault();
    console.log(Username);
    console.log(Password);
  }

  return (
    <div>
      <h1>Form Tutorial</h1>
      <form onSubmit={handlesubmit}>
        <label htmlFor="Username">User Name</label>
        <input
          type="text"
          id="Username"
          value={Username}
          onChange={(e) => {
            SetUsername(e.target.value);
          }}
        />{" "}
        <br />
        <label htmlFor="Password">Password</label>
        <input
          type="password"
          id="Password"
          value={Password}
          onChange={(e) => {
            SetPassword(e.target.value);
          }}
        />
        <br />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default FormInput;
