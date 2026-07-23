// src/app/dashboard/layout.js
export default function DashboardLayout({ children }) {
  return (
    <div className="flex h-screen bg-black text-white">
      {/* Sidebar */}
      <aside className="w-64 border-r border-gray-800 p-8 flex flex-col justify-between">
        <div className="flex flex-col gap-10">
          <h1 className="text-xl font-bold tracking-widest">MY ATELIER</h1>
          <nav className="flex flex-col gap-5 text-gray-400">
            {/* Dashboard Link */}
            <a href="/dashboard" className="hover:text-white transition">Dashboard</a>
            
            {/* My Tasks Link - Updated to point to /tasks */}
            <a href="/tasks" className="hover:text-white transition">My Tasks</a>
          </nav>
        </div>
        <button className="text-red-500/50 hover:text-red-500 text-sm">Logout</button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}