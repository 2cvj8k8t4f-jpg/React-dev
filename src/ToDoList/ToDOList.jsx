import React from "react";
import { useState } from "react";

function ToDoList() {
  const [items, Setitems] = useState([
    { id: 1, Name: "Amrit", Task: "Learn React" },
    { id: 2, Name: "Aman", Task: "Teach React" },
  ]);
  function handelDelete(id) {
    Setitems((prevState) => prevState.filter((item) => item.id !== id));
  }
  return (
    <div>
      <h1>To Do List</h1>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.Name}-{item.Task}
            <button onClick={() => handelDelete(item.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ToDoList;
