'use client';
import { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { deleteTask } from '../app/actions';
import CanvasComponent from './CanvasComponent';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL, 
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export default function TaskList({ initialTasks }) {
  const [tasks, setTasks] = useState(initialTasks);
  const [search, setSearch] = useState(''); 

  useEffect(() => {
    const channel = supabase
      .channel('realtime_tasks')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'Task' }, (payload) => {
        if (payload.eventType === 'INSERT') {
          setTasks((prev) => [payload.new, ...prev]);
        } else if (payload.eventType === 'DELETE') {
          setTasks((prev) => prev.filter((t) => t.id !== payload.old.id));
        } else if (payload.eventType === 'UPDATE') {
          // Realtime Update handle karein
          setTasks((prev) => prev.map((t) => t.id === payload.new.id ? payload.new : t));
        }
      })
      .subscribe();

    return () => supabase.removeChannel(channel);
  }, []);

  const filteredTasks = tasks.filter(task => 
    task.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-4">
      <input 
        type="text" 
        placeholder="Search tasks..." 
        className="w-full bg-gray-900 border border-gray-700 p-3 rounded-lg text-white outline-none focus:border-white transition-all"
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="flex items-center gap-2">
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
        </span>
        <span className="text-xs text-green-500 font-bold uppercase tracking-widest">Live Updates Enabled</span>
      </div>

      {filteredTasks.length === 0 ? (
        <div className="text-gray-500 italic border border-dashed border-gray-800 p-10 text-center rounded-xl">
          {search ? "No tasks match your search." : "No tasks found."}
        </div>
      ) : (
        filteredTasks.map((task) => (
          <div key={task.id} className="bg-gray-900/40 border border-gray-800 p-5 rounded-lg transition-all hover:border-gray-500">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-medium text-lg">{task.title}</h3>
                <p className="text-gray-500 text-sm">{task.description}</p>
              </div>
              <form action={deleteTask}>
                <input type="hidden" name="id" value={task.id} />
                <button type="submit" className="text-red-500 text-xs hover:text-red-400">REMOVE</button>
              </form>
            </div>
            
            {/* Yahan sketch pass ho raha hai */}
            <CanvasComponent 
              taskId={task.id} 
              initialSketch={task.sketch} 
            />
          </div>
        ))
      )}
    </div>
  );
}