import React, { createContext, useEffect, useState } from "react";
import { getLocalStorage, setLocalStorage } from "../Utils/LocalStorage";
export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [userData, setUserData] = useState({
    employees: [],
    admin: [],
  });

  useEffect(() => {
  if (!localStorage.getItem("employee") || !localStorage.getItem("admin")) {
    setLocalStorage();
  }

  const { employees, admin } = getLocalStorage();
  setUserData({ employees: employees || [], admin: admin || [] });
}, []);


  return (
    <AuthContext.Provider value={userData}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;
