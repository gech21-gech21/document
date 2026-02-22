import React, { useContext } from "react";
import { userContext } from "./Context";

function Logout() {
  const { dispatch } = useContext(userContext);

  return (
    <div>
      <button onClick={() => dispatch({ type: "logout" })}>Logout</button>
    </div>
  );
}

export default Logout;