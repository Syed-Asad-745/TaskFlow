import TaskForm from "./TaskForm";
import TaskList from "./TaskList";

export default function Dashboard() {
  return (
    <main className="flex flex-col w-full p-6 gap-6">
      <div>
        <h1 className="text-3xl">Dashboard</h1>
        <p>Welcome to your personal Task management page!</p>
      </div>

      <div className="flex gap-6 ">
        <div className="bg-gray-50 border border-gray-300 rounded-xl h-50 w-full shadow-[0px_0px_4px_lightgray] flex justify-center items-center">text</div>
        <div className="bg-gray-50 border border-gray-300 rounded-xl h-50 w-full shadow-[0px_0px_4px_lightgray] flex justify-center items-center">text</div>
      </div>

      <TaskForm />
      <TaskList />
    </main>
  );
}
