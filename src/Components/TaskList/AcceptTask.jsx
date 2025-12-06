import React from "react";

const AcceptTask = ({ data }) => {
  return (
    <div className="flex-shrink-0 w-[220px] bg-green-500 rounded-xl p-4 shadow-lg flex flex-col justify-between">
      <div className="flex justify-between items-center mb-3">
        <span className="bg-red-600 text-white text-sm font-medium px-2 py-0.5 rounded">
          {data.category}
        </span>
        <span className="text-white text-sm">{data.taskDate}</span>
      </div>
      <h2 className="text-white text-lg font-semibold text-center mb-2">
        {data.taskTitle || data.tasTitle}
      </h2>
      <p className="text-white text-sm font-mono text-center mb-4">
        {data.taskDescription}
      </p>
      <div className="flex flex-col gap-1">
        <button className="bg-green-600 hover:bg-green-700 text-white font-semibold text-sm py-1 w-full rounded-lg shadow-md transition-transform duration-200 active:scale-95">
          Mark as Completed
        </button>
        <button className="bg-red-600 hover:bg-red-700 text-white font-semibold text-sm py-1 w-full rounded-lg shadow-md transition-transform duration-200 active:scale-95">
          Mark as Failed
        </button>
      </div>
    </div>
  );
};

export default AcceptTask;
