import Example from "./component/Example.jsx";
import Count_state from "./component/Count_state.jsx";
import Form from"./component/Form.jsx"
function App() {
  return (
    <>
      <h1 className="hi">hi</h1>
      <Example name="getahun" meassage="hi !" status="goodmorning  " />
      <Count_state />
      <Form/>
    </>
  );
}

export default App;
