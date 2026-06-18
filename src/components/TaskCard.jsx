export default function TaskCard({ task, toggleComplete, deleteTask }) {
  
  const isDone = task.status === "Done";
  
  return (
    <div style={{ 
      border: '1px solid #ccc', 
      padding: '1rem', 
      margin: '10px 0', 
      borderRadius: '5px',
      backgroundColor: isDone ? '#d4edda' : '#fff',
      textDecoration: isDone ? 'line-through' : 'none',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <div>
        <h3 style={{ margin: '0 0 5px 0' }}>{task.title}</h3>
        <p style={{ margin: 0 }}>Status: <strong>{task.status}</strong></p>
      </div>
      
      <div>
        <button 
          onClick={() => toggleComplete(task.id)} 
          style={{ marginRight: '10px', padding: '5px 10px', cursor: 'pointer' }}
        >
          {isDone ? "Undo" : "Complete"}
        </button>
        <button 
          onClick={() => deleteTask(task.id)} 
          style={{ backgroundColor: '#ff4d4f', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}