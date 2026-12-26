export default function TaskList({ tasks }) {
  return (
    <div className="flex flex-col justify-center items-center w-full border border-gray-300 shadow-[0px_0px_4px_lightgray] rounded-xl p-6">
      <h2 className="text-xl underline mb-6">Your TaskList</h2>

      {tasks.map((task) => (
        <div
          key={task.id}
          className="flex gap-4 justify-start items-center w-full mt-6"
        >
          <input
            type="checkbox"
            className="min-h-6 min-w-6 outline-none cursor-pointer"
          />
          <p>{task.title}</p>
          <button className="bg-red-100 text-red-500 px-4 py-1 ml-auto rounded-lg cursor-pointer hover:bg-red-500 hover:text-white transition">Delete</button>
        </div>
      ))}
    </div>
  );
}
