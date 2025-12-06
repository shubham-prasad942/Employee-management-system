import { useState } from "react";

const CreateTask = () => {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [assign, setAssign] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const formHandle = (e) => {
    e.preventDefault();
    const newTask = {
      taskTitle: title,
      taskDate: date,
      taskCategory: category,
      taskDescription: description,
      active: false,
      newTask: true,
      failed: false,
      completed: false,
    };

    const data = JSON.parse(localStorage.getItem("employee") || "[]");
    let updated = data.map((elem) => {
      if (assign === elem.firstName) {
        return {
          ...elem,
          tasks: [...(elem.tasks || []), newTask],
        };
      }
      return elem;
    });
    console.log(updated);

    localStorage.setItem("employee", JSON.stringify(updated));
    setTitle("");
    setDate("");
    setAssign("");
    setCategory("");
    setDescription("");
  };
  const titleHandle = (val) => {
    setTitle(val);
  };
  const dateHandle = (val) => {
    setDate(val);
  };
  const assignHandle = (val) => {
    setAssign(val);
  };
  const categoryHandle = (val) => {
    setCategory(val);
  };
  const descriptionHandle = (val) => {
    setDescription(val);
  };
  return (
    <div className="bg-[#2a2a2a] w-full px-5 py-3 rounded-lg">
      <form
        className="flex gap-10"
        onSubmit={(e) => {
          formHandle(e);
        }}
      >
        <div className="w-1/2 flex flex-col gap-2">
          <div>
            <h3 className="mb-1 font-medium">Task Title</h3>
            <input
              value={title}
              onChange={(e) => {
                titleHandle(e.target.value);
              }}
              type="text"
              placeholder="Make a UI design"
              className="w-full p-1 rounded text-white outline-0 border-[0.1rem] border-emerald-600 placeholder:text-gray-300"
            />
          </div>

          <div>
            <h3 className="mb-1 font-medium">Date</h3>
            <input
              value={date}
              onChange={(e) => {
                dateHandle(e.target.value);
              }}
              type="date"
              className="w-full p-1 rounded text-white outline-0 border-[0.1rem] border-emerald-600 placeholder:text-gray-300 "
            />
          </div>

          <div>
            <h3 className="mb-1 font-medium">Assign to</h3>
            <input
              onChange={(e) => {
                assignHandle(e.target.value);
              }}
              value={assign}
              type="text"
              placeholder="employee name"
              className="w-full p-1 rounded text-white outline-0 border-[0.1rem] border-emerald-600 placeholder:text-gray-300 "
            />
          </div>

          <div>
            <h3 className="mb-1 font-medium">Category</h3>
            <input
              onChange={(e) => {
                categoryHandle(e.target.value);
              }}
              value={category}
              type="text"
              placeholder="design, dev, etc"
              className="w-full p-1 text-white outline-0 rounded border-[0.1rem] border-emerald-600 placeholder:text-gray-300 "
            />
          </div>
        </div>

        <div className="w-1/2 flex flex-col gap-4">
          <div>
            <h3 className="mb-1 font-medium">Description</h3>
            <textarea
              onChange={(e) => {
                descriptionHandle(e.target.value);
              }}
              value={description}
              className="w-full p-2 h-40 rounded border-[0.1rem] border-emerald-600 placeholder:text-gray-300 text-white"
            ></textarea>
          </div>

          <button className="w-full py-2 cursor-pointer text-white font-medium bg-green-600 rounded">
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTask;
