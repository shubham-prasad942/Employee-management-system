import React from "react";

const FailedTask = ({data}) => {
  return (
    <div className="h-full w-[210px] p-4 flex-shrink-0 rounded-xl bg-yellow-300 ">
      <div className="w-full h-8 flex items-center text-white justify-between">
        <h3 className="bg-red-500 px-2 rounded py-0.5 tex-sm"> {data.category}</h3>
        <h3 className="text-sm">{data.taskDate}</h3>
      </div>
      <h1 className="text-[1.1rem] text-white font-semibold text-center ">
       {data.taskTitle}
      </h1>
      <p className="text-sm text-white font-mono ">
        {data.taskDescription}
      </p>
      <div className="flex justify-between mt-4">
        <button className="bg-yellow-500 py-0.5 px-2 rounded text-sm text-white">
          Failed Task
        </button>
      </div>
    </div>
  );
};

export default FailedTask;
