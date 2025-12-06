import React, { useContext } from "react";
import { AuthContext } from "../../Context/AuthProvider";

const Task = () => {
  const authData = useContext(AuthContext);
  return (
    <div className="w-full flex flex-col  gap-3 h-49 mb-5 mt-2">
      <div className="bg-red-400 mb-1 py-2 px-2 flex justify-between rounded">
        <h2 className="text-lg font-medium w-1/5">Employee Name</h2>
        <h3 className="text-lg font-medium w-1/5">New Task</h3>
        <h5 className="text-lg font-medium w-1/5">Active Task</h5>
        <h5 className="text-lg font-medium w-1/5">Completed</h5>
        <h5 className="text-lg font-medium w-1/5">Failed</h5>
      </div>
      <div id="scroll" className="flex flex-col gap-1.5 overflow-y-auto h-full ">
        {authData.employees.map((elem, idx) => {
          return (
            <div
              key={idx}
              className="bg-red-400 rounded text-white flex justify-between items-center px-6 py-1.5 font-medium"
            >
              <h2 className="text-lg font-medium  w-1/5">{elem.firstName}</h2>
              <h3 className="text-lg font-medium w-1/5 text-blue-400">
                {elem.taskCounts.newTask}
              </h3>
              <h5 className="text-lg font-medium w-1/5 text-yellow-400">
                {elem.taskCounts.active}
              </h5>
              <h5 className="text-lg font-medium w-1/5 text-white">
                {elem.taskCounts.completed}
              </h5>
              <h5 className="text-lg font-medium w-1/5 text-red-600">
                {elem.taskCounts.failed}
              </h5>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Task;
