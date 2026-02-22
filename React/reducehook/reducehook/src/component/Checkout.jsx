import React, { useContext } from 'react';
import { userContext } from './context'; // Adjust if necessary

function Checkout() {
  const {user} = useContext(userContext);

  return (
    <div>
      <h1>Checkout: {user}</h1>
    </div>
  );
}

export default Checkout;