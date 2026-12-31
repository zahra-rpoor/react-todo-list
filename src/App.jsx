import "./App.css"
import {useState} from 'react'

function App() {
  const [task, setTask] = useState("")
  // adding task
  const [tasks, setTasks] = useState([])

  // add tasks function
  function addTask(){
    if (task.trim() === "") return

    setTasks([...tasks, task])
    setTask("")
  }


 

  return (
    <>
   
    <div className="todo-container" >
       <h1>My ToDO List</h1>
       <div className="todo-input">
        <input type="text" 
              placeholder="Enter a new task..."
              value = {task}
              onChange = {(event) => setTask(event.target.value)}/>

        <button onClick={addTask}> Add task</button>
       </div>

       <div className="todo-list">
  {tasks.map((task, index) => (
    <div key={index}>
      {task}
    </div>
  ))}
</div>



      
    </div>
    </>
  )
   
}

export default App
