import { useState } from "react";
import Todoitem from "./Todoitem";
import Form from "./Form.jsx";

export default function Todoapp() {
  const [todoss, setTodos] = useState([]);

  const addTodo = (newTodo) => {
    if (newTodo.trim()) {
      setTodos((prevTodos) => [...prevTodos, newTodo]);
    }
  };

  return (
    <div>
      <Form addTodo={addTodo} />
      {todoss.map((item, index) => (
        <Todoitem key={index} item={item} todoss={todoss} setTodos={setTodos} />
      ))}
    </div>
  );
}
