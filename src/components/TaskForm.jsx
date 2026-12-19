const TaskForm = ({ 
  createTask, 
  name, 
  handleInputChange, 
  isEditing,
  updateTask,
}) => {

  return <form className="task-form" onSubmit=
  {isEditing ? updateTask: createTask}>
    < input type="text" 
    placeholder="Add Task"
    name="name" 
    value={name} 
    onChange={handleInputChange}/>

    <button type="submit">{isEditing ? "Edit": "Add"}</button>
  </form>;
}

export default TaskForm







// const TaskForm = ({ 
//   name, 
//   setName, 
//   onSubmit, 
//   isEditing, 
//   isSaving, 
//   onCancel }) => (
//   <form className="task-form" onSubmit={onSubmit}>
//     {/* <label className="sr-only" htmlFor="task-name">
//       Task name
//     </label> */}
//     <input
//       id="task-name"
//       type="text"
//       name="name"
//       placeholder="What needs to be done?"
//       value={name}
//       onChange={(event) => setName(event.target.value)}
//       maxLength={200}
//       required
//     />
//     <button type="submit" disabled={isSaving}>
//       {isSaving ? "Saving…" : isEditing ? "Update task" : "Add task"}
//     </button>
//     {isEditing && (
//       <button className="button-secondary" type="button" onClick={onCancel}>
//         Cancel
//       </button>
//     )}
//   </form>
// );

// export default TaskForm;
