import React from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import TaskList from "./components/TaskList";

function App() {
  return (
    <main className="app">
      <div className="task-container">
        <TaskList />
      </div>
      <ToastContainer position="top-right" autoClose={3000} />
    </main>
  );
}

export default App;


// import React from "react";
// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import TaskList from "./components/TaskList";

// function App() {
//   return (
//     <main className="app">
//       <section className="task-container" aria-labelledby="app-title">
//         <p className="eyebrow">PERSONAL PRODUCTIVITY</p>
//         <h1 id="app-title">Task Manager</h1>
//         <p className="subtitle">Plan your work. Track your progress. Get things done.</p>
//         <TaskList />
//       </section>
//       <ToastContainer position="top-right" autoClose={3000} />
//     </main>
//   );
// }

// export default App;
