export default function Sidebar() {
  return (
    <aside className="h-full flex flex-col items-center p-6 fixed bg-gray-50 w-60 border-r border-gray-300">
      <h1 className="w-full text-2xl">TaskFlow</h1>
      <hr className="w-full border border-gray-300 my-4" />
      <nav className="w-full flex flex-col items-center gap-1">
        <button className="hover:bg-green-500 hover:text-white text-left px-2 py-1 w-full rounded-md transition cursor-pointer">All Tasks</button>
        <button className="hover:bg-green-500 hover:text-white text-left px-2 py-1 w-full rounded-md transition cursor-pointer">Active</button>
        <button className="hover:bg-green-500 hover:text-white text-left px-2 py-1 w-full rounded-md transition cursor-pointer">Completed</button>
      </nav>
      <button className="w-full mt-auto px-4 py-2 bg-blue-500 rounded-md text-xs text-white cursor-pointer hover:bg-blue-400 transition">Logout</button>
    </aside>
  );
}
