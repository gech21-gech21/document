import Todoapp from "./component/Todoapp";
import styles from "./css/app.module.css";
import Todoitem from "./component/Todoitem";
import Header from "./component/Header";

function App() {
  return (
    <div className={styles.app}>
      <Header />
      <Todoapp />
      <Todoitem />
    </div>
  );
}

export default App;
