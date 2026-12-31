function TodoItem(props) {
 
        return (
  <div
   onClick={() => props.onToggle(props.task.id)}
    style={{
      textDecoration: props.task.completed ? "line-through" : "none"
    }}
  >
    {props.task.text}

    <button
    onClick={(event) => {
        event.stopPropagation()
        props.onDelete(props.task.id)

    }}
    >
        Delete
        </button>


  </div>
)
}
     
  


export default TodoItem