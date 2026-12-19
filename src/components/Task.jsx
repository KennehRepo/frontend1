// import React from "react";
import { FaCheckDouble, FaEdit, FaRegTrashAlt } from "react-icons/fa";

const Task = ({task, index, deleteTask, getSingleTask, setToComplete}) => {
  return (
      <div className={task.completed ? "task completed": "task"}>
       <p>
        <b>{index + 1}.</b>
        {task.name}
       </p>
       <div className="task-icons">
        <FaCheckDouble color="green" onClick={() => setToComplete(task)} />
        <FaEdit color="purple" onClick={()=> getSingleTask(task)}/>
        <FaRegTrashAlt color="red" onClick={() => deleteTask(task._id) } />
       </div>
      </div>
  )
}

export default Task





// import { FaCheck, FaEdit, FaRegTrashAlt } from "react-icons/fa";

// const Task = ({ task, onDelete, onEdit, onToggle }) => (
//   <article className={`task${task.completed ? " completed" : ""}`}>
//     <button
//       className="complete-button"
//       type="button"
//       onClick={() => onToggle(task)}
//       aria-label={task.completed ? `Mark ${task.name} incomplete` : `Complete ${task.name}`}
//       title={task.completed ? "Mark incomplete" : "Mark complete"}
//     >
//       <FaCheck />
//     </button>
//     <p className="task-name">{task.name}</p>
//     <div className="task-actions">
//       <button type="button" onClick={() => onEdit(task)} aria-label={`Edit ${task.name}`} title="Edit">
//         <FaEdit />
//       </button>
//       <button type="button" onClick={() => onDelete(task._id)} aria-label={`Delete ${task.name}`} title="Delete">
//         <FaRegTrashAlt />
//       </button>
//     </div>
//   </article>
// );

// export default Task;
