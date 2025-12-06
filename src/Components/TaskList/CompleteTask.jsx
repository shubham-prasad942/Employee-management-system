import React from "react";

const CompleteTask = ({ data }) => {
  return (
    <div className="flex-shrink-0 w-[220px] bg-blue-500 rounded-xl p-4 shadow-lg flex flex-col justify-between">
      <div className="flex justify-between items-center mb-3">
        <span className="bg-red-600 text-white text-sm font-medium px-2 py-0.5 rounded">
          {data.category}
        </span>
        <span className="text-white text-sm">{data.taskDate}</span>
      </div>
      <h2 className="text-white text-lg font-semibold text-center mb-2">
        {data.taskTitle}
      </h2>
      <p className="text-white text-sm font-mono text-center mb-4">
        {data.taskDescription}
      </p>
      <button className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold text-sm py-1 w-full rounded-lg shadow-md transition-transform duration-200 active:scale-95">
        Complete Task
      </button>
    </div>
  );
};

export default CompleteTask;
