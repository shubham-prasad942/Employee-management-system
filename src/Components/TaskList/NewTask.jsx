import React from "react";

const NewTask = ({ data }) => {
  console.log(data)
  return (
    <div className="flex-shrink-0 w-[220px] bg-red-500 rounded-xl p-4 shadow-lg flex flex-col justify-between">
      <div className="flex justify-between items-center mb-3">
        <span className="bg-red-600 text-white text-sm font-medium px-2 py-0.5 rounded">
           {data.category || data.taskCategory}
        </span>
        <span className="text-white text-sm">{data.date || data.taskDate}</span>
      </div>
      <h2 className="text-white text-lg font-semibold text-center mb-2">
        {data.title || data.taskTitle}
      </h2>
      <p className="text-white text-sm font-mono text-center mb-4">
        {data.description || data.taskDescription}
      </p>
      <button className="bg-green-500 hover:bg-green-600 text-white font-semibold text-sm py-1 w-full rounded-lg shadow-md transition-transform duration-200 active:scale-95">
        Accept Task
      </button>
    </div>
  );
};

export default NewTask;
