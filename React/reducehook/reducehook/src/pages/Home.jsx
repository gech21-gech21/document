import React, { useState } from "react";
import { Link,useNavigate } from "react-router-dom";
function Home() {
       const [username, setusername]=useState("")
       const navigate=useNavigate();
       function handleclick(){
navigate("/dashbord/profile", {state:{username}})
       }
  return (
    <div>
      this is home page
      <input type="text"value={username} onChange={(e)=>setusername(e.target.value)}  />
      <button  onClick={handleclick}>  goto first page</button>
    </div>
  );
}

export default Home;
