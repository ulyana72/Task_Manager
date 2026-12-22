import { useEffect, useState } from 'react';

const API_URL = 'http://localhost:4000';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const loadTasks = async () => {
    const res = await fetch(`${API_URL}/tasks`);
    const data = await res.json();
    setTasks(data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const createTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    await fetch(`${API_URL}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, description }),
    });
    setTitle('');
    setDescription('');
    await loadTasks();
  };

  const changeStatus = async (id, status) => {
    await fetch(`${API_URL}/tasks/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    await loadTasks();
  };

  const deleteTask = async (id) => {
    if (!confirm('Удалить задачу?')) return;
    await fetch(`${API_URL}/tasks/${id}`, { method: 'DELETE' });
    await loadTasks();
  };

  return (
    <div className="container">
      <h1>Менеджер задач</h1>

      <form onSubmit={createTask} className="task-form">
        <input
          placeholder="Название задачи"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          placeholder="Описание"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button type="submit">Создать</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Название</th>
            <th>Описание</th>
            <th>Статус</th>
            <th>Создана</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task.id}>
              <td>{task.id}</td>
              <td>{task.title}</td>
              <td>{task.description}</td>
              <td>
                <select
                  value={task.status}
                  onChange={(e) => changeStatus(task.id, e.target.value)}
                >
                  <option value="new">new</option>
                  <option value="in_progress">in_progress</option>
                  <option value="done">done</option>
                </select>
              </td>
              <td>{new Date(task.created_at).toLocaleString()}</td>
              <td>
                <button className="delete-btn" onClick={() => deleteTask(task.id)}>
                  Удалить
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {tasks.length === 0 && <p>Задач пока нет</p>}
    </div>
  );
}

export default App;