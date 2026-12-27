export default function StatCards({ tasks, setTaskFilter }) {
  let activeTasks = 0;
  let completedTasks = 0;
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].completed) {
      completedTasks++;
    } else {
      activeTasks++;
    }
  }
  return (
    <div className="flex gap-6">
      <div
        onClick={() => setTaskFilter("all")}
        className="h-50 w-full flex justify-evenly items-center cursor-pointer bg-sky-200 rounded-xl shadow-[0px_0px_4px_lightgray] hover:-translate-y-2 hover:bg-sky-300 hover:shadow-[0px_4px_8px_gray] transition"
      >
        <div>
          <p>All Tasks</p>
          <p className="text-6xl text-center">{tasks.length}</p>
        </div>
        <img
          src="../../public/alltasks.png"
          alt="All Tasks Image"
          className="h-12 w-12"
        />
      </div>
      <div
        onClick={() => setTaskFilter("active")}
        className="h-50 w-full flex justify-evenly items-center cursor-pointer bg-red-200 rounded-xl shadow-[0px_0px_4px_lightgray] hover:-translate-y-2 hover:bg-red-300 hover:shadow-[0px_4px_8px_gray] transition"
      >
        <div>
          <p>Active Tasks</p>
          <p className="text-6xl text-center">{activeTasks}</p>
        </div>
        <img
          src="../../public/clock.png"
          alt="All Tasks Image"
          className="h-12 w-12"
        />
      </div>
      <div
        onClick={() => setTaskFilter("completed")}
        className="h-50 w-full flex justify-evenly items-center cursor-pointer bg-lime-200 rounded-xl shadow-[0px_0px_4px_lightgray] hover:-translate-y-2 hover:bg-lime-300 hover:shadow-[0px_4px_8px_gray] transition"
      >
        <div>
          <p>Completed Tasks</p>
          <p className="text-6xl text-center">{completedTasks}</p>
        </div>
        <img
          src="../../public/check-mark.png"
          alt="All Tasks Image"
          className="h-12 w-12"
        />
      </div>
    </div>
  );
}
