// hookjs/displaymessage.js
import { useState } from "react";

function useDisplayMessage() {
  const [message, setMessage] = useState("this is the message");

  return [message];
}

export default useDisplayMessage;
