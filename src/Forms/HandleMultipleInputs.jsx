import React from "react";
import { useState } from "react";

function HandleMultipleInputs() {
  //   const [firstname, Setfirstame] = useState("");
  //   const [lastname, Setlastname] = useState("");
  //   const [username, Setusername] = useState("");
  //   const [email, Setemail] = useState("");
  //   const [password, Setpassword] = useState("");
  //   const [confirmpassword, Setconfirmpassword] = useState("");

  const [formdata, Setformdata] = useState({
    firstname: "",
    lastname: "",
    username: "",
    email: "",
    password: "",
    confirmpassword: "",
  });

  function handlesubmit(e) {
    e.preventDefault();
    console.log(formdata.firstname);
    console.log(formdata.lastname);
  }
  function handleChange(e) {
    Setformdata((previousState) => {
      return { ...previousState, [e.target.id]: e.target.value };
    });
  }

  return (
    <div>
      <h1>Data</h1>
      <form onSubmit={handlesubmit} style={{ padding: "1rem" }}>
        <div>
          <label htmlFor="firstname">FirstName:</label> <br />
          <input
            type="text"
            name="firstname"
            id="firstname"
            value={formdata.firstname}
            onChange={handleChange}
          />
        </div>

        <div>
          <label htmlFor="lastname">LastName</label> <br />
          <input
            type="text"
            name="lastname"
            id="lastname"
            value={formdata.lastname}
            onChange={handleChange}
          />
        </div>
        <div>
          <label htmlFor="username">UserName</label> <br />
          <input
            type="text"
            name="username"
            id="username"
            value={formdata.username}
            onChange={handleChange}
          />
        </div>
        <div>
          <label htmlFor="email">Email:</label> <br />
          <input
            type="email"
            name="email"
            id="email"
            value={formdata.email}
            onChange={handleChange}
          />
        </div>
        <div>
          <label htmlFor="password">Password:</label> <br />
          <input
            type="password"
            name="password"
            id="password"
            value={formdata.password}
            onChange={handleChange}
          />
        </div>
        <div>
          <label htmlFor="confirmpassword">ConfirmPassword</label> <br />
          <input
            type="password"
            name="confirmpassword"
            id="confirmpassword"
            value={formdata.confirmpassword}
            onChange={handleChange}
          />
        </div>
        <input type="submit" value="Sign Up" />
      </form>
    </div>
  );
}

export default HandleMultipleInputs;
