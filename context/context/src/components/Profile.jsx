import React, { useContext } from "react";
import UserContext from "../context/UserContext";

function Profile() {
  const { user } = useContext(UserContext);

  if (!user) return <h2 className="my-4">Please Login</h2>;
  
  return <div className="my-4">Welcome {user.username}</div>;
}

export default Profile;
