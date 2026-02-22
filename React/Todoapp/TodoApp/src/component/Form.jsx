import { useState } from "react";
import style from "../css/form.module.css";
function Form({ addTodo }) {
  const [todo, setTodo] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    addTodo(todo); 
    setTodo(""); 
  }

  return (
    <div   >
      <form   className={style.form} onSubmit={handleSubmit}>
        <div className={style.contaner}>
           <input  className={style.inputmodule}
       
          type="text"
          onChange={(e) => setTodo(e.target.value)}
          value={todo}
          placeholder="Add a new task"
        />
        <button  type="submit" className={style.modulebutton}>
          Add
        </button>
        </div>
       
      </form>
    </div>
  );
}

export default Form;