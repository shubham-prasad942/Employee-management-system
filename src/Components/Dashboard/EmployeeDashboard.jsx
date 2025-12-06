import React, { useContext } from "react";
import Header from "../Others/Header";
import TaslistNumber from "../Others/TaslistNumber";
import Tasklist from "../Others/Tasklist";

const EmployeeDashboard = ({ data }) => {
  return (
    <div className="bg-[#1c1c1c] min-h-screen px-4 ">
      <Header data={data} />
      <TaslistNumber data={data} />
      <Tasklist data={data} />
    </div>
  );
};

export default EmployeeDashboard;
