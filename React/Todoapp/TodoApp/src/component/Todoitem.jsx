import style from "../css/todolist.module.css";

export default function Todoitem({ item, todoss, setTodos }) {
  function handleDelete() {
    console.log("The button is deleted ", item);
    setTodos(todoss.filter((todo) => todo !== item));
  }

  return (
    <div>
      <div className={style.listitem}>
        {item}
        <span className={style.deletecontaner}>
          <button onClick={handleDelete} className={style.container}>
            x
          </button>
        </span>
      </div>
    </div>
  );
}