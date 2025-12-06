import CreateTask from "../Others/CreateTask";
import Header from "../Others/Header";
import Task from "../Others/Task";

const AdminDashboard = ({data}) => {
  return (
    <div className="bg-[#1c1c1c] min-h-screen w-full text-white">
      <Header />
      <div className="px-10 mt-6 flex flex-col gap-8">
        <CreateTask />
        <Task />
      </div>
    </div>
  );
};

export default AdminDashboard;
