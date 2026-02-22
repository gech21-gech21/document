import { useReducer } from "react";

function Reducer() {
  const [state, dispatcher] = useReducer(reducer, { count: 0, incrementby: 0 });

  function reducer(state, action) {
    switch (action.type) {
      case "Increment":
        return { ...state, count: state.count + state.incrementby };
      case "Decrement":
        return { ...state, count: state.count - state.incrementby };
      case "setIncrement":
        return { ...state, incrementby: action.payload };
      default:
        return state; 
    }
  }

  return (
    <div>
      <div>Count: {state.count}</div>
      <div>Increment By: {state.incrementby}</div>
      <input
        type="number"
        value={state.incrementby}
        onChange={(e) =>
          dispatcher({ type: "setIncrement", payload: Number(e.target.value) })
        }
      />
      <button onClick={() => dispatcher({ type: "Increment" })}>
        Increment
      </button>
      <button onClick={() => dispatcher({ type: "Decrement" })}>
        Decrement
      </button>
    </div>
  );
}

export default Reducer;