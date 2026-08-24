import React, { useState, useEffect } from 'react';

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tnc_tasks');
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editInput, setEditInput] = useState('');

  useEffect(() => {
    localStorage.setItem('tnc_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    const newTask = {
      id: Date.now(),
      text: input.trim(),
      completed: false,
    };
    setTasks([newTask, ...tasks]);
    setInput('');
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const startEdit = (task) => {
    setEditingId(task.id);
    setEditInput(task.text);
  };

  const saveEdit = (id) => {
    if (!editInput.trim()) return;
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, text: editInput.trim() } : task
      )
    );
    setEditingId(null);
    setEditInput('');
  };

  return (
    <div className="min-h-screen bg-black text-neutral-200 flex items-center justify-center p-4 selection:bg-neutral-800 selection:text-white font-sans antialiased">
      <div className="w-full max-w-xl bg-neutral-950 border border-neutral-800/80 rounded-none p-6 sm:p-8 shadow-2xl backdrop-blur-sm">
        
        {/* Başlık Bölümü */}
        <header className="mb-8 border-b border-neutral-800 pb-5">
          <h1 className="text-2xl font-light tracking-widest uppercase text-neutral-100">
            Task & Project <span className="text-neutral-500 font-thin">Log</span>
          </h1>
          <p className="text-xs tracking-wider text-neutral-500 mt-1 uppercase">
            LocalStorage Supported Minimalist Management
          </p>
        </header>

        {/* Görev Ekleme Formu */}
        <form onSubmit={addTask} className="flex gap-2 mb-8">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Bir görev veya not tanımlayın..."
            className="flex-1 bg-neutral-900 border border-neutral-800 text-neutral-100 px-4 py-2.5 text-sm tracking-wide focus:outline-none focus:border-neutral-500 transition-colors placeholder:text-neutral-600 rounded-none"
          />
          <button
            type="submit"
            className="bg-neutral-100 hover:bg-white text-black font-medium px-5 py-2.5 text-xs uppercase tracking-widest transition-all duration-200 active:scale-95 rounded-none"
          >
            Ekle
          </button>
        </form>

        {/* Görev Listesi */}
        <div className="space-y-2.5">
          {tasks.length === 0 ? (
            <div className="py-12 text-center text-xs tracking-widest uppercase text-neutral-600 border border-dashed border-neutral-900">
              Kayıtlı görev bulunmuyor.
            </div>
          ) : (
            tasks.map((task) => (
              <div
                key={task.id}
                className="group flex items-center justify-between p-3.5 bg-neutral-900/60 border border-neutral-800 hover:border-neutral-700 transition-all duration-150"
              >
                {editingId === task.id ? (
                  <div className="flex items-center gap-2 w-full">
                    <input
                      type="text"
                      value={editInput}
                      onChange={(e) => setEditInput(e.target.value)}
                      className="flex-1 bg-black border border-neutral-700 text-neutral-100 px-3 py-1 text-sm focus:outline-none focus:border-neutral-400 rounded-none"
                    />
                    <button
                      onClick={() => saveEdit(task.id)}
                      className="text-xs uppercase tracking-wider bg-neutral-200 hover:bg-white text-black px-3 py-1 transition-colors"
                    >
                      Kaydet
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      className="text-xs uppercase tracking-wider text-neutral-400 hover:text-white px-2 py-1 transition-colors"
                    >
                      İptal
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-3.5 flex-1 overflow-hidden pr-2">
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => toggleTask(task.id)}
                        className="w-4 h-4 accent-neutral-200 bg-neutral-900 border-neutral-700 rounded-none cursor-pointer"
                      />
                      <span
                        onClick={() => toggleTask(task.id)}
                        className={`text-sm tracking-wide select-none cursor-pointer truncate transition-colors ${
                          task.completed
                            ? 'line-through text-neutral-600'
                            : 'text-neutral-300 group-hover:text-white'
                        }`}
                      >
                        {task.text}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <button
                        onClick={() => startEdit(task)}
                        className="text-xs uppercase tracking-wider text-neutral-400 hover:text-white transition-colors"
                      >
                        Düzenle
                      </button>
                      <button
                        onClick={() => deleteTask(task.id)}
                        className="text-xs uppercase tracking-wider text-neutral-500 hover:text-red-400 transition-colors"
                      >
                        Sil
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))
          )}
        </div>

        {/* Alt Bilgi / İstatistik */}
        <footer className="mt-8 pt-4 border-t border-neutral-900 flex justify-between text-xs tracking-widest uppercase text-neutral-500">
          <span>Toplam: {tasks.length}</span>
          <span>Tamamlanan: {tasks.filter((t) => t.completed).length}</span>
        </footer>

      </div>
    </div>
  );
}

export default App;