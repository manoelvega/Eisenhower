import { useState } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Reunión con inversores', urgent: true, important: true },
    { id: 2, text: 'Planificación estratégica', urgent: false, important: true },
    { id: 3, text: 'Responder emails', urgent: true, important: false },
    { id: 4, text: 'Redes sociales', urgent: false, important: false },
  ])

  const [newTask, setNewTask] = useState('')
  const [urgent, setUrgent] = useState(false)
  const [important, setImportant] = useState(false)

  const addTask = () => {
    if (newTask.trim()) {
      setTasks([...tasks, {
        id: Date.now(),
        text: newTask,
        urgent,
        important
      }])
      setNewTask('')
      setUrgent(false)
      setImportant(false)
    }
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const getQuadrantTasks = (isUrgent, isImportant) => {
    return tasks.filter(task => task.urgent === isUrgent && task.important === isImportant)
  }

  const getQuadrantTitle = (isUrgent, isImportant) => {
    if (isUrgent && isImportant) return 'HACER AHORA'
    if (!isUrgent && isImportant) return 'PLANIFICAR'
    if (isUrgent && !isImportant) return 'DELEGAR'
    return 'ELIMINAR'
  }

  const getQuadrantColor = (isUrgent, isImportant) => {
    if (isUrgent && isImportant) return '#ff6b6b'
    if (!isUrgent && isImportant) return '#4ecdc4'
    if (isUrgent && !isImportant) return '#ffe66d'
    return '#95a5a6'
  }

  const totalTasks = tasks.length
  const quadrant1Count = getQuadrantTasks(true, true).length
  const percentage = totalTasks > 0 ? ((quadrant1Count / totalTasks) * 100).toFixed(1) : 0

  return (
    <div className="app">
      <header className="header">
        <h1>📊 Matriz de Eisenhower</h1>
        <p className="subtitle">Organiza tus tareas por urgencia e importancia</p>
        
        {totalTasks > 0 && (
          <div className="stats">
            <div className="stat-item">
              <span className="stat-label">Tareas en "Hacer Ahora":</span>
              <span className="stat-value">{quadrant1Count} / {totalTasks}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Porcentaje:</span>
              <span className={`stat-percentage ${percentage > 70 ? 'warning' : ''}`}>
                {percentage}%
              </span>
            </div>
            {percentage > 70 && (
              <p className="stat-tip">💡 Tip: La mayoría de fundadores dedican el 70% de su tiempo al primer cuadrante. ¡Considera delegar más!</p>
            )}
          </div>
        )}
      </header>

      <div className="add-task-form">
        <input
          type="text"
          placeholder="Nueva tarea..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTask()}
        />
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={urgent}
            onChange={(e) => setUrgent(e.target.checked)}
          />
          Urgente
        </label>
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={important}
            onChange={(e) => setImportant(e.target.checked)}
          />
          Importante
        </label>
        <button onClick={addTask} className="add-btn">Agregar</button>
      </div>

      <div className="matrix">
        <div className="quadrant" style={{ borderColor: getQuadrantColor(true, true) }}>
          <div className="quadrant-header" style={{ backgroundColor: getQuadrantColor(true, true) }}>
            <h2>{getQuadrantTitle(true, true)}</h2>
            <span>Urgente + Importante</span>
          </div>
          <ul className="task-list">
            {getQuadrantTasks(true, true).map(task => (
              <li key={task.id} className="task-item">
                <span>{task.text}</span>
                <button onClick={() => deleteTask(task.id)} className="delete-btn">×</button>
              </li>
            ))}
          </ul>
        </div>

        <div className="quadrant" style={{ borderColor: getQuadrantColor(false, true) }}>
          <div className="quadrant-header" style={{ backgroundColor: getQuadrantColor(false, true) }}>
            <h2>{getQuadrantTitle(false, true)}</h2>
            <span>No Urgente + Importante</span>
          </div>
          <ul className="task-list">
            {getQuadrantTasks(false, true).map(task => (
              <li key={task.id} className="task-item">
                <span>{task.text}</span>
                <button onClick={() => deleteTask(task.id)} className="delete-btn">×</button>
              </li>
            ))}
          </ul>
        </div>

        <div className="quadrant" style={{ borderColor: getQuadrantColor(true, false) }}>
          <div className="quadrant-header" style={{ backgroundColor: getQuadrantColor(true, false) }}>
            <h2>{getQuadrantTitle(true, false)}</h2>
            <span>Urgente + No Importante</span>
          </div>
          <ul className="task-list">
            {getQuadrantTasks(true, false).map(task => (
              <li key={task.id} className="task-item">
                <span>{task.text}</span>
                <button onClick={() => deleteTask(task.id)} className="delete-btn">×</button>
              </li>
            ))}
          </ul>
        </div>

        <div className="quadrant" style={{ borderColor: getQuadrantColor(false, false) }}>
          <div className="quadrant-header" style={{ backgroundColor: getQuadrantColor(false, false) }}>
            <h2>{getQuadrantTitle(false, false)}</h2>
            <span>No Urgente + No Importante</span>
          </div>
          <ul className="task-list">
            {getQuadrantTasks(false, false).map(task => (
              <li key={task.id} className="task-item">
                <span>{task.text}</span>
                <button onClick={() => deleteTask(task.id)} className="delete-btn">×</button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default App
