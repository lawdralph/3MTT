
import { useState } from 'react';


function App() {
  const [tasks, setTasks] = useState(['']);
  const [input, setInput] = useState('');

  const addTask = () =>{
    if (input.trim() ==='') return;
    setTasks([...tasks, input]);
    setInput('');
  };
  return (
  <>
    <div className='h-screen bg-indigo-400 flex flex-col items-center justify-center '>
      <div className=' p-2'>
        <h2 className='text-3xl text-amber-200'>Today's Tasks</h2>
      </div>
      <div className='m-4'>
        <input className='border-2 p-2 rounded-xl mr-2 w-2xs' value ={input} onChange={(e)=> setInput(e.target.value)} placeholder='Enter new task...' />
        <button className='bg-amber-400 rounded-xl p-2.5 text-white text-xl' onClick={addTask}>Add Task</button>
      </div>
      <ol >
        
        {tasks.map((task, index)=>(task? 
          <li className='bg-stone-100 mb-4 p-4 w-100' key ={index}>{task}</li> : null
        ))}
      </ol>
    </div>
    
 

  </>
  );
}

export default App
