import useState from 'react';

function Todo() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState('');

  function handleCreateTodo() {
    if (task.trim() === '') {
      return;
    }
    const newTodo = { id: Date.now(), text: task, completed: false };
    setTodos([...todos, newTodo]);
    setTask('');
  }
  
  function handleDeleteTodo(id) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }
  
  function handleCompleteTodo(id) {
    setTodos(
        todos.map((todo) =>
            todo.id ===id
        ? {...todo, completed: !todo.completed}
        : todo
        )
    );
  }

  return (
    <>
      <h1>Santora App</h1>
      <input
      type="text"
      placeolder="Enter a task"
      vlaue={task}
      onChange={(e) => setTask(e.target.value)}
      />
      <button onclick={handleCreateTodo}>Add Task</button>
      {todos.map((todo) => (
        <div key={todo.id}>
          <p>{todo.text} - {todo.completed ? "Completed" : "Pending"}</p>
          <button onClick={() => handleCompleteTodo(todo.id)}>
            {todo.completed ? "Mark as Pending" : "Mark as Completed"}
          </button>
          <button onClick={() => handleDeleteTodo(todo.id)}>Delete</button>
        </div>
      ))}
    </>
  );
}
export default Todo;
