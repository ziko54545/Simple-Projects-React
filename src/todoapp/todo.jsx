import { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import "./TodoList.css";

export default function TodoList() {
  const [notifications, setNotifications] = useState([]);
  const [todos, setTodos] = useState([
    { id: 1, text: "Study" },
    { id: 2, text: "Go to School" },
    { id: 3, text: "Take a Shower" },
    { id: 4, text: "Workout" },
  ]);
  const [newTodo, setNewTodo] = useState("");
  const [checkedTodos, setCheckedTodos] = useState({});

  const showNotification = (message, type = "error") => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 3000);
  };

  const addTodo = () => {
    if (newTodo.trim() === "") {
      showNotification("! Todo cannot be empty !", "error");
    } else {
      setTodos([...todos, { id: Date.now(), text: newTodo }]);
      setNewTodo("");
      showNotification("Todo added!", "success");
    }
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
    showNotification("Todo deleted!", "info");
  };

  const toggleCheckbox = (id) => {
    setCheckedTodos(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <div className="todo-wrapper">
     
      <div style={{ position: "fixed", top: "20px", right: "20px", zIndex: 50 }}>
        {notifications.map(notif => (
          <div
            key={notif.id}
            className={`alert alert-${
              notif.type === "error" ? "danger" :
              notif.type === "success" ? "success" :
              "info"
            } alert-dismissible fade show`}
            style={{ minWidth: "300px", marginBottom: "10px" }}
          >
            {notif.message}
          </div>
        ))}
      </div>

      <div className="overlay"></div>

      <div className="todo-container text-center">
        <h1 className="title mb-4">
          REACT TODO LIST <i className="bi bi-check2-square text-success"></i>
        </h1>

        <div className="input-group mb-4 shadow">
          <input
            type="text"
            className="form-control p-3"
            placeholder="Add a new todo..."
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
          />
          <button onClick={addTodo} className="btn btn-primary fw-bold px-4">
            Add
          </button>
        </div>

        <ul className="list-group w-100">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="list-group-item d-flex justify-content-between align-items-center mb-3 shadow-sm border-0 rounded-3 todo-item"
            >
              <div className="d-flex align-items-center gap-2">
                <input 
                  type="checkbox" 
                  className="form-check-input" 
                  checked={checkedTodos[todo.id] || false}
                  onChange={() => toggleCheckbox(todo.id)}
                />
                <span style={{ textDecoration: checkedTodos[todo.id] ? "line-through" : "none" }}>
                  {todo.text}
                </span>
              </div>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="btn btn-danger fw-bold rounded-pill px-4"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
