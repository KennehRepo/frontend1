import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import api from "../services/api";
import Task from "./Task";
import TaskForm from "./TaskForm";
import loadingImg from "../assets/loader.gif";

const errorMessage = (error) => error.response?.data?.message || error.response?.data?.msg || error.message || "Request failed.";

const TaskList = () => {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [taskID, setTaskID] = useState("");
  const [formData, setFormData] = useState({ name: "", completed: false });
  const { name } = formData;

  const handleInputChange = (event) => {
    const { name: field, value } = event.target;
    setFormData((current) => ({ ...current, [field]: value }));
  };

  const getTasks = async () => {
    setIsLoading(true);
    try {
      const { data } = await api.get("/tasks");
      setTasks(Array.isArray(data) ? data : []);
    } catch (error) {
      toast.error(errorMessage(error));
      console.error("Get tasks failed:", error);
    } finally { setIsLoading(false); }
  };

  useEffect(() => { getTasks(); }, []);

  const createTask = async (event) => {
    event.preventDefault();
    if (!name.trim()) return toast.error("Please enter a task.");
    try {
      await api.post("/tasks", { ...formData, name: name.trim() });
      toast.success("Task added successfully.");
      setFormData({ name: "", completed: false });
      await getTasks();
    } catch (error) { toast.error(errorMessage(error)); console.error(error); }
  };

  const deleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      toast.success("Task deleted successfully.");
      await getTasks();
    } catch (error) { toast.error(errorMessage(error)); console.error(error); }
  };

  const getSingleTask = (task) => {
    setFormData({ name: task.name, completed: task.completed });
    setTaskID(task._id);
    setIsEditing(true);
  };

  const updateTask = async (event) => {
    event.preventDefault();
    if (!name.trim()) return toast.error("Task name cannot be empty.");
    try {
      await api.put(`/tasks/${taskID}`, { ...formData, name: name.trim() });
      toast.success("Task updated successfully.");
      setFormData({ name: "", completed: false });
      setIsEditing(false);
      setTaskID("");
      await getTasks();
    } catch (error) { toast.error(errorMessage(error)); console.error(error); }
  };

  const setToComplete = async (task) => {
    try {
      await api.patch(`/tasks/${task._id}`, { completed: !task.completed });
      await getTasks();
    } catch (error) { toast.error(errorMessage(error)); console.error(error); }
  };

  return (
    <div>
      <h2>Task Manager</h2>
      <TaskForm name={name} handleInputChange={handleInputChange} createTask={createTask} isEditing={isEditing} updateTask={updateTask} />
      {tasks.length > 0 && <div className="--flex-between --pb">
        <p><b>Total Tasks:</b> {tasks.length}</p>
        <p><b>Completed Tasks:</b> {tasks.filter((task) => task.completed).length}</p>
      </div>}
      <hr />
      {isLoading ? <div className="--flex-center"><img src={loadingImg} alt="Loading tasks" /></div>
        : tasks.length === 0 ? <p className="--py">No tasks added. Please add a task.</p>
          : tasks.map((task, index) => <Task key={task._id} task={task} index={index} deleteTask={deleteTask} getSingleTask={getSingleTask} setToComplete={setToComplete} />)}
    </div>
  );
};

export default TaskList;



// import { useCallback, useEffect, useMemo, useState } from "react";
// import { toast } from "react-toastify";
// import api from "../services/api";
// import Task from "./Task";
// import TaskForm from "./TaskForm";
// import loadingImg from "../assets/loader.gif";

// const TaskList = () => {
//   const [tasks, setTasks] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [isSaving, setIsSaving] = useState(false);
//   const [editingTask, setEditingTask] = useState(null);
//   const [name, setName] = useState("");

//   const completedCount = useMemo(
//     () => tasks.filter((task) => task.completed).length,
//     [tasks]
//   );

//   const getTasks = useCallback(async () => {
//     setIsLoading(true);
//     try {
//       const { data } = await api.get("/tasks");
//       setTasks(data.data || []);
//     } catch (error) {
//       toast.error(error.userMessage || "Unable to load tasks.");
//       console.error("Load tasks error:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     getTasks();
//   }, [getTasks]);

//   const resetForm = () => {
//     setName("");
//     setEditingTask(null);
//   };

//   const saveTask = async (event) => {
//     event.preventDefault();
//     const trimmedName = name.trim();
//     if (!trimmedName) {
//       toast.error("Please enter a task.");
//       return;
//     }

//     setIsSaving(true);
//     try {
//       if (editingTask) {
//         await api.put(`/tasks/${editingTask._id}`, { name: trimmedName });
//         toast.success("Task updated.");
//       } else {
//         await api.post("/tasks", { name: trimmedName });
//         toast.success("Task added.");
//       }
//       resetForm();
//       await getTasks();
//     } catch (error) {
//       toast.error(error.userMessage || "Unable to save task.");
//       console.error("Save task error:", error);
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   const deleteTask = async (id) => {
//     try {
//       await api.delete(`/tasks/${id}`);
//       toast.success("Task deleted.");
//       await getTasks();
//     } catch (error) {
//       toast.error(error.userMessage || "Unable to delete task.");
//       console.error("Delete task error:", error);
//     }
//   };

//   const toggleComplete = async (task) => {
//     try {
//       await api.patch(`/tasks/${task._id}`, { completed: !task.completed });
//       await getTasks();
//     } catch (error) {
//       toast.error(error.userMessage || "Unable to update task status.");
//       console.error("Update task status error:", error);
//     }
//   };

//   const editTask = (task) => {
//     setEditingTask(task);
//     setName(task.name);
//   };

//   return (
//     <div className="task-list">
//       <TaskForm
//         name={name}
//         setName={setName}
//         onSubmit={saveTask}
//         isEditing={Boolean(editingTask)}
//         isSaving={isSaving}
//         onCancel={resetForm}
//       />

//       <div className="stats" aria-live="polite">
//         <div><span>Total tasks</span><strong>{tasks.length}</strong></div>
//         <div><span>Completed</span><strong>{completedCount}</strong></div>
//         <div><span>Remaining</span><strong>{tasks.length - completedCount}</strong></div>
//       </div>

//       <div className="list-heading">
//         <h2>Your tasks</h2>
//         <span>{tasks.length} {tasks.length === 1 ? "item" : "items"}</span>
//       </div>

//       {isLoading ? (
//         <div className="loading-state">
//           <img src={loadingImg} alt="" />
//           <p>Loading your tasks…</p>
//         </div>
//       ) : tasks.length === 0 ? (
//         <div className="empty-state">
//           <span className="empty-icon" aria-hidden="true">✓</span>
//           <h3>No tasks yet</h3>
//           <p>Add your first task above to get started.</p>
//         </div>
//       ) : (
//         <ul className="tasks">
//           {tasks.map((task) => (
//             <li key={task._id}>
//               <Task
//                 task={task}
//                 onDelete={deleteTask}
//                 onEdit={editTask}
//                 onToggle={toggleComplete}
//               />
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// };

// export default TaskList;
