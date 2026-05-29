import './App.css'
import { useState } from 'react';


function App() {
  const [items, setItems] = useState(['']);
  const [input, setInput] = useState('');

  const addItem = () =>{
    if (input.trim() ==='') return;
    setItems([...items, input]);
    setInput('');
  };
  return (
  <>
    <div>
      <h2>Today's Tasks</h2>
    </div>
    <div>
      <input value ={input} onChange={(e)=> setInput(e.target.value)} placeholder='Enter new task...' />
      <button onClick={addItem}>Add Task</button>
    </div>
    <ol>
      {items.map((item, index)=>(
        <li key ={index}>{item}</li>
      ))}
    </ol>
 

  </>
  );
}

export default App
