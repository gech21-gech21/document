import { useState } from "react";

function Form() {
  const [name, setName] = useState("");

  function onChange(event) {
    setName(event.target.value);
    console.log( );
  }

  return (
    <div>
      <form>
        <input onChange={onChange} type="text" value={name} />
      </form>
    </div>
  );
}

export default Form;