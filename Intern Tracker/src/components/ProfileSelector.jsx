import React from "react";
import MyProfile from "./MyProfile";            // Student profile
import EmployerProfile from "./EmployerProfile"; // Employer profile

export default function ProfileSelector() {
  const user = JSON.parse(localStorage.getItem("user"));

  if (user?.userType === "employer") {
    return <EmployerProfile />;
  }

  return <MyProfile />;
}
