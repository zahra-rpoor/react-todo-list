import "./App.css"
import {useState} from 'react'

function App() {
  const [task, setTask] = useState("")
  // adding tasks
  const [tasks, setTasks] = useState([])




  // add tasks function
  function addTask(){
    if (task.trim() === "") return

    const newTask = {
      id: crypto.randomUUID(),
      text: task.trim(), 
      completed: false

    }
    setTasks([...tasks, newTask])
    setTask("")

  }

  // completing a task function
  function toggleTask(id){
    const updatedTasks = tasks.map((task) => {
      if (task.id === id){
        return { ...task, completed: !task.completed}
      }

      return task
    })

    setTasks(updatedTasks)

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
        {/* displaying the tasks  */}
  {tasks.map((task) => (
    <div key={task.id}
    onClick={()=> toggleTask(task.id)}
    style={{
  textDecoration: task.completed ? "line-through" : "none"
}}
    >
      {task.text}
    </div>
  ))}


</div>



      
    </div>
    </>
  )
   
}

export default App
