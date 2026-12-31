import "./App.css"
import TodoItem from "./components/TodoItem"
import {useState, useEffect } from 'react'

function App() {
  


  // adding useStates
  const [task, setTask] = useState("")

const [tasks, setTasks] = useState(() => {
  const savedTasks = localStorage.getItem("tasks")

  return savedTasks ? JSON.parse(savedTasks) : []
})
useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks))
}, [tasks])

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
  <button
    className={filter === "all" ? "active" : ""}
    onClick={() => setFilter("all")}
  >
    All
  </button>

  <button
    className={filter === "completed" ? "active" : ""}
    onClick={() => setFilter("completed")}
  >
    Completed
  </button>

  <button
    className={filter === "pending" ? "active" : ""}
    onClick={() => setFilter("pending")}
  >
    Pending
  </button>
</div>

<div className="todo-list">
  {filteredTasks.length === 0 ? (
    <p>No more task to do!
   
 
  Go and take a rest. You've done an amazing job!

    </p>
  ) : (
    filteredTasks.map((task) => (
      // props
      <TodoItem
        key={task.id}
        task={task}
        onToggle = {toggleTask}
        onDelete={deleteTask}
      />
    ))
  )}
</div>
      




      
    </div>
    </>
  )
   
}

export default App
