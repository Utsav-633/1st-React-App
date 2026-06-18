import { useState, useEffect } from 'react'; 

export default function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div style={{ 
      border: '2px solid #646cff', 
      padding: '1rem', 
      margin: '20px 0', 
      borderRadius: '8px',
      textAlign: 'center'
    }}>
      <h2>Interactive Counter</h2>
      <p style={{ fontSize: '2rem', fontWeight: 'bold', margin: '10px 0' }}>
        {count}
      </p>
      <button onClick={() => setCount(count + 1)} style={{ margin: '5px' }}>Increment</button>
      <button onClick={() => setCount(count - 1)} style={{ margin: '5px' }}>Decrement</button>
      <button onClick={() => setCount(0)} style={{ margin: '5px' }}>Reset</button>
    </div>
  );
}