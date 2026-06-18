import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import TaskCard from './components/TaskCard';

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('mySavedTasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [newTaskTitle, setNewTaskTitle] = useState("");

  useEffect(() => {
    localStorage.setItem('mySavedTasks', JSON.stringify(tasks));
  }, [tasks]);
  useEffect(() => {
    alert("Welcome to the React Task Tracker!");
  }, []);

  const addTask = (e) => {
    e.preventDefault(); 
    if (newTaskTitle.trim() === "") return;
    const newTask = {
      id: Date.now(), 
      title: newTaskTitle,
      status: "Pending"
    };

    setTasks([...tasks, newTask]); 
    setNewTaskTitle(""); 
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(task => {
      if (task.id === id) {
        return { ...task, status: task.status === "Done" ? "Pending" : "Done" };
      }
      return task;
    }));
  };

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.status === "Done").length;

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: '600px', margin: '0 auto' }}>
      <Header />

      <main style={{ padding: '20px' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', padding: '15px', backgroundColor: '#e9ecef', borderRadius: '5px' }}>
          <span style={{ fontSize: '1.2rem' }}>Total Tasks: <strong>{totalTasks}</strong></span>
          <span style={{ fontSize: '1.2rem', color: 'green' }}>Completed: <strong>{completedTasks}</strong></span>
        </div>

        <form onSubmit={addTask} style={{ display: 'flex', marginBottom: '20px' }}>
          <input
            type="text"
            placeholder="What needs to be done?"
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            style={{ flex: 1, padding: '10px', fontSize: '16px' }}
          />
          <button type="submit" style={{ padding: '10px 20px', fontSize: '16px', backgroundColor: '#007bff', color: 'white', border: 'none', cursor: 'pointer' }}>
            Add Task
          </button>
        </form>

        <h2>Your Tasks</h2>
        {tasks.length === 0 ? <p>Your list is empty! Add a task above.</p> : null}

        {tasks.map((task) => (
          <TaskCard 
            key={task.id} 
            task={task} 
            toggleComplete={toggleComplete} 
            deleteTask={deleteTask} 
          />
        ))}
      </main>

      <Footer />
    </div>
  );
}