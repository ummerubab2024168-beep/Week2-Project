import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getTasks, addTask, logout } from '../actions';
import TaskList from '@/components/TaskList'; 

export default async function DashboardPage() {
  // 1. Auth Check
  // Next.js ke naye version ke liye 'await' lagana zaruri hai
  const cookieStore = await cookies();
  const userId = cookieStore.get('userId');

  // Agar user login nahi hai, toh foran login page par bhej dein
  if (!userId) {
    redirect('/login');
  }

  // 2. Data Fetching
  const tasks = await getTasks();

  // 3. UI Content
  return (
    <div className="max-w-4xl mx-auto p-10">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        
        {/* Logout Button */}
        <form action={logout}>
          <button type="submit" className="text-red-500 hover:underline text-sm">LOGOUT</button>
        </form>
      </div>
      
      <div className="bg-gray-900 p-6 rounded-xl border border-gray-800 mb-10">
        <p className="text-gray-400 text-xs uppercase tracking-widest">Total Collection</p>
        <h2 className="text-4xl font-light mt-2">{tasks.length}</h2>
      </div>

      <form action={addTask} className="flex gap-4 bg-gray-900/30 p-6 rounded-xl border border-gray-800 mb-10">
        <input name="title" placeholder="Task Title" className="bg-black border border-gray-700 p-3 rounded w-full outline-none" required />
        <input name="description" placeholder="Description" className="bg-black border border-gray-700 p-3 rounded w-full outline-none" />
        <button type="submit" className="bg-white text-black px-8 py-3 rounded font-bold hover:bg-gray-200">ADD</button>
      </form>

      <h2 className="text-sm text-gray-500 uppercase tracking-widest mb-4">Active Tasks</h2>
      <TaskList initialTasks={tasks} />
    </div>
  );
}