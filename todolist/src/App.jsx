import { useState } from 'react';
import './App.css';

export default function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Finalize project proposal", completed: false },
    { id: 2, text: "Call client about feedback", completed: false },
    { id: 3, text: "Buy groceries for dinner", completed: false }
  ]);

  const [taskText, setTaskText] = useState("");

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!taskText.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: taskText, completed: false }]);
    setTaskText("");
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };


  const activeTasks = tasks.filter(t => !t.completed);
  const completedTasks = tasks.filter(t => t.completed);

  return (
    <div className="app-container">
      <header className="app-header">
        <span className="logo-icon">☑</span> 
        <span className="logo-text">Task Master</span>
      </header>

      <main className="todo-card">
        <h1 className="todo-title">Todo List Manager</h1>

        <form onSubmit={handleAddTask} className="task-form">
          <input 
            type="text" 
            placeholder="Enter new task description..." 
            value={taskText}
            onChange={(e) => setTaskText(e.target.value)}
            className="task-input"
          />
          <button type="submit" className="add-btn">+ Add Task</button>
        </form>

       
        <section className="tasks-section">
          <h2 className="section-title">Active Tasks ({activeTasks.length})</h2>
          <div className="tasks-list">
            {activeTasks.map(task => (
              <div key={task.id} className="task-item">
                <div className="task-left">
                  <input type="checkbox" onChange={() => toggleTask(task.id)} checked={task.completed} />
                  <span className="task-text">{task.text}</span>
                </div>
                <button onClick={() => handleDeleteTask(task.id)} className="delete-btn">🗑 Delete</button>
              </div>
            ))}
          </div>
        </section>

        <section className="tasks-section" style={{marginTop: '40px', opacity: 0.7}}>
          <h2 className="section-title">Completed Tasks ({completedTasks.length})</h2>
          <div className="tasks-list">
            {completedTasks.map(task => (
              <div key={task.id} className="task-item" style={{textDecoration: 'line-through'}}>
                <div className="task-left">
                  <input type="checkbox" onChange={() => toggleTask(task.id)} checked={task.completed} />
                  <span className="task-text">{task.text}</span>
                </div>
                <button onClick={() => handleDeleteTask(task.id)} className="delete-btn">🗑 Delete</button>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}