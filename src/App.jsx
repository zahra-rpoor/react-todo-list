import "./App.css"
import {useState} from 'react'

function App() {
  // adding useStates
  const [task, setTask] = useState("")

  const [tasks, setTasks] = useState([])

  const [filter, setFilter] = useState("all")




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

  // Delet task

  function deleteTask(id){
    const updatedTasks = tasks.filter((task) => task.id !== id)
    setTasks(updatedTasks)

  }


  // ========
  // Filtering tasks
  // =========
const filteredTasks = tasks.filter((task) => {
  if (filter === "completed"){
    return task.completed === true
  }
  if (filter === "pending"){
    return task.completed === false
  }
  return true
})
 

  return (
    <>
   
    <div className="todo-container" >
       <h1>My ToDO List For Today</h1>
       <div className="todo-input">
        <input type="text" 
              placeholder="Enter a new task..."
              value = {task}
              onChange = {(event) => setTask(event.target.value)}/>

        <button onClick={addTask}> Add task</button>
       </div>
    
    {/* adding 3 buttons all, completed, pending*/}
    <div className="filters">
  <button onClick={() => setFilter("all")}>All</button>

  <button onClick={() => setFilter("completed")}>
    Completed
  </button>

  <button onClick={() => setFilter("pending")}>
    Pending
  </button>
</div>


       <div className="todo-list">

   {/* displaying the tasks  */}
   {filteredTasks.length === 0 ? (
  <p>No tasks found.</p>
) : (
       filteredTasks.map((task) => (
      <div key={task.id}
      onClick={()=> toggleTask(task.id)}
      style={{
     textDecoration: task.completed ? "line-through" : "none"
}}>
    
      {task.text}

      {/* delte task button */}

      <button
       onClick={(event) => {
       event.stopPropagation()
       deleteTask(task.id)
        }}>
       Delete
      </button>
    </div>
  ))
)}


</div>



      
    </div>
    </>
  )
   
}

export default App
