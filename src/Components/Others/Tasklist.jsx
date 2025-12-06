import React from "react";
import AcceptTask from "../TaskList/AcceptTask";
import NewTask from "../TaskList/NewTask";
import CompleteTask from "../TaskList/CompleteTask";
import FailedTask from "../TaskList/FailedTask";
// localStorage.clear();
const Tasklist = ({ data }) => {
  return (
    <div
      id="tasks"
      className="flex w-full h-[250px] px-10 py-5 flex-nowrap overflow-x-auto gap-3 mt-5 "
    >
      {(data?.tasks ?? []).map((elem, idx) => {
        if (elem.newTask) {
          return <NewTask key={idx} data={elem} />;
        } else if (elem.active) {
          return <AcceptTask key={idx} data={elem}/>;
        } else if (elem.completed) {
          return <CompleteTask key={idx} data={elem}/>;
        } else if (elem.failed) {
          return <FailedTask key={idx} data={elem}/>;
        }
      })}
    </div>
  );
};

export default Tasklist;
