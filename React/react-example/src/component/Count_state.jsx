import React, { useState } from "react";

function Count_State() {
  const [count, setCount] = useState(0);
  function handleclick() {
    setCount(count + increasby);
  }
  const [increasby, setincreaseby] = useState(1);

  function increass() {
    setincreaseby(increasby + 1);
  }
  function decreass() {
    setincreaseby(increasby - 1);
  }
  function deacres() {
    setCount(count - increasby);
  }
  return (
    <div>
      <h1>Count value is: {count}</h1>
      <button onClick={handleclick}>increment</button>
      <button onClick={deacres}>deacrment</button>

      <h1>increse the value by :{increasby} </h1>
      <button onClick={increass}>incrementby</button>
      <button onClick={decreass}>deacrmentby</button>
    </div>
  );
}

export default Count_State;
