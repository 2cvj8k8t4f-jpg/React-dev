import React from "react";

function RWEx1({ firstName, lasttName, Age, id, increaseAge, Delete }) {
  return (
    <div style={{ textAlign: "center" }}>
      <p>FirstName: {firstName}</p>
      <p>LastName:{lasttName}</p>
      <p>Age:{Age}</p>
      <p>Id:{id}</p>
      <button
        onClick={() => {
          increaseAge(id);
        }}
      >
        Increase Age
      </button>
      <button
        onClick={() => {
          Delete(id);
        }}
      >
        Delete
      </button>
    </div>
  );
}

export default RWEx1;
