import React from "react";
import MyProfile from "../Pages/MyProfile";        
import EmployerProfile from "../Pages/EmployerProfile";

export default function ProfileSelector() {
  const user = JSON.parse(localStorage.getItem("user"));

  if (user?.userType === "employer") {
    return <EmployerProfile />;
  }

  return <MyProfile />;
}
