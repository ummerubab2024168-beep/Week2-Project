// src/app/tasks/page.js
import { getTasks, deleteTask } from '../actions';

export default async function TasksPage() {
  const tasks = await getTasks();

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-6">MY TASKS COLLECTION</h1>
      <div className="flex flex-col gap-4">
        {tasks.map(task => (
          <div key={task.id} className="border border-gray-800 p-6 rounded-lg flex justify-between">
            <div>
              <h3 className="text-lg font-medium">{task.title}</h3>
              <p className="text-gray-500">{task.description}</p>
            </div>
            <form action={deleteTask}>
              <input type="hidden" name="id" value={task.id} />
              <button type="submit" className="text-red-500">REMOVE</button>
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}