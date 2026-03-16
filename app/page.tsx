'use client';

import { useState } from 'react';

export default function DailyChecklist() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Morning Review', completed: false },
    { id: 2, text: 'Review Pull Requests', completed: false },
    { id: 3, text: 'Update Project Board', completed: false },
  ]);

  const toggleTask = (id: number) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  return (
    <main className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-md mx-auto bg-white rounded-xl shadow-md p-6">
        <h1 className="text-2xl font-bold text-slate-900 mb-6">Daily Checklist</h1>
        
        <div className="space-y-3">
          {tasks.map((task) => (
            <div 
              key={task.id}
              onClick={() => toggleTask(task.id)}
              className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-slate-50 transition-colors"
            >
              <input 
                type="checkbox" 
                checked={task.completed}
                readOnly
                className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className={`ml-3 text-slate-700 ${task.completed ? 'line-through opacity-50' : ''}`}>
                {task.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}