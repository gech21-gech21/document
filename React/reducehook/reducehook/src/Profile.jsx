import React from "react";
import { useLocation } from "react-router-dom";
function Profile() {
  const location = useLocation();
  const { username } = location.state || {};
  return (
    <div>
      <h1>this is the profile page {username}</h1>
    </div>
  );
}

export default Profile;
