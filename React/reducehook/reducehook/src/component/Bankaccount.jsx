import React, { useReducer, useState } from "react";

function Bankaccount() {
  function Reducer(state, action) {
    if (action.type === "Diposit") {
      return { ...state, balance: state.balance + action.payload };
    }

    if (action.type === "withdraw") {
      return { ...state, balance: state.balance - action.payload };
    }
    return state;
  }

  const [state, dispatcher] = useReducer(Reducer, { balance: 0 });
  const [amount, setAmount] = useState(0);

  return (
    <div>
      {state.balance}
      <input
        type="text"
        onChange={(e) => setAmount(Number(e.target.value))}
        value={amount}
      />
      <button onClick={() => dispatcher({ type: "Diposit", payload: amount })}>
        Diposit
      </button>
      <button onClick={() => dispatcher({ type: "withdraw", payload: amount })}>
        withdraw
      </button>
    </div>
  );
}

export default Bankaccount;
