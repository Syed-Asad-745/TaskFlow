export default function TaskList() {
  return (
    <div className="flex flex-col justify-center items-center w-full border border-gray-300 shadow-[0px_0px_4px_lightgray] rounded-xl p-6">
      <h2 className="text-xl underline mb-6">Your TaskList</h2>
      <div className="flex gap-4 justify-start items-center w-full">
        <input
          type="checkbox"
          className="h-10 w-10 outline-none"
          // checked
        />
        <p>
          Task title can go here and it is upto 250 characters as we set in our db table constraint if I remember it right Task title can go here and it is upto 250 characters as we set in our db table constraints if I remember it right
        </p>
        <button className="bg-red-100 text-red-500 px-4 py-1 ml-auto rounded-lg cursor-pointer hover:bg-red-500 hover:text-white transition">Delete</button>
      </div>
    </div>
  );
}
