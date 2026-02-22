import React, { useReducer, createContext } from "react";
import Checkout from "./Checkout";
import Login from "./Login";
import Logout from "./Logout";

export const userContext = createContext();

function Context() {
  function userReducer(state, action) {
    if (action.type === "login") {
      return {user:action.payload};
    }
    if (action.type === "logout") {
      return {user:"guest"};
    }
    return state; 
  }

  const [state, dispatch] = useReducer(userReducer, {user:null});

  return (
    <div>
      <userContext.Provider value={{ ...state, dispatch }}>
        <Login />
        <Checkout />
        <Logout />
      </userContext.Provider>
    </div>
  );
}

export default Context;