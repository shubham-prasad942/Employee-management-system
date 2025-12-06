import React from "react";

const TaslistNumber = ({ data }) => {
  console.log(data.taskCounts.newTask);
  return (
    <div className="px-10  gap-4 mt-3 w-full flex items-centr shrink-0">
      <div className="w-[45%] rounded-lg flex text-white flex-col gap-1 items-start p-3 bg-blue-400">
        <h2 className="text-3xl font-semibold">{data.taskCounts.newTask}</h2>
        <h3 className="text-xl font-medium">New Task</h3>
      </div>
      <div className="w-[45%] rounded-lg flex text-white flex-col gap-1 items-start p-3 bg-green-400">
        <h2 className="text-3xl font-semibold">{data.taskCounts.completed}</h2>
        <h3 className="text-xl font-medium">Completed Task</h3>
      </div>
      <div className="w-[45%] rounded-lg flex text-white flex-col gap-1 items-start p-3 bg-yellow-400">
        <h2 className="text-3xl font-semibold">{data.taskCounts.active}</h2>
        <h3 className="text-xl font-medium">Accepted Task</h3>
      </div>
      <div className="w-[45%] rounded-lg flex text-white flex-col gap-1 items-start p-3 bg-red-400">
        <h2 className="text-3xl font-semibold">{data.taskCounts.failed}</h2>
        <h3 className="text-xl font-medium">Failed Task</h3>
      </div>
    </div>
  );
};

export default TaslistNumber;
