import React, { useContext, useEffect, useState } from "react";
import Login from "./Components/Admin/Login";
import EmployeeDashboard from "./Components/Dashboard/EmployeeDashboard";
import AdminDashboard from "./Components/Dashboard/AdminDashboard";
import { AuthContext } from "./Context/AuthProvider";

const App = () => {
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const authData = useContext(AuthContext);

  // Load logged in user safely
  useEffect(() => {
    const stored = localStorage.getItem("loggedInUser");

    if (stored) {
      try {
        const parsed = JSON.parse(stored);

        if (parsed?.role) {
          setUser(parsed.role);
          setUserData(parsed.data);
        }
      } catch (err) {
        console.log("Corrupted JSON removed");
        localStorage.removeItem("loggedInUser");
      }
    }
  }, []);

  // Login
  const handleLogin = (email, password) => {
    if (email === "admin@me.com" && password === "123") {
      const admin = authData.admin[0];
      const data = { role: "admin", data: admin };
      localStorage.setItem("loggedInUser", JSON.stringify(data));

      setUser("admin");
      setUserData(admin);
      return;
    }

    const emp = authData.employees?.find(
      (e) => e.email === email && e.password === password
    );

    if (emp) {
      const data = { role: "employee", data: emp };
      localStorage.setItem("loggedInUser", JSON.stringify(data));

      setUser("employee");
      setUserData(emp);
      return;
    }

    alert("Invalid credentials");
  };

  return (
    <div className="h-screen w-full">
      {!user ? (
        <Login handleLogin={handleLogin} />
      ) : user === "admin" ? (
        <AdminDashboard data={userData} />
      ) : (
        <EmployeeDashboard data={userData} />
      )}
    </div>
  );
};

export default App;
