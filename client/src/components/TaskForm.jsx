export default function TaskForm() {
  return (
    <form className="flex gap-6 w-full border border-gray-300 rounded-xl px-6 py-4 shadow-[0px_0px_4px_lightblue]">
      <input
        type="text"
        placeholder=".....Enter task here....."
        className="w-full outline-none text-center text-xl"
      />
      <button
        type="submit"
        className="text-blue-700 bg-blue-200 px-4 py-1 rounded-lg ml-auto cursor-pointer hover:bg-blue-500 hover:text-white transition"
      >
        Add
      </button>
    </form>
  );
}
