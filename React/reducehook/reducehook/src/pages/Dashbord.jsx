import React from "react";
import { Outlet } from "react-router-dom";
import { Link } from "react-router-dom";

function Dashbord() {
  return (
    <div>
       <ul>
              <li><Link to="setting">setting</Link></li>
              <li ><Link to ="profile">profile</Link></li>
       </ul>
      this is Dashbord
      <Outlet />
    </div>
  );
}

export default Dashbord;
