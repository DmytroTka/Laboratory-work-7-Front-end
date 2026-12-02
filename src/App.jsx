import { useState } from 'react'
import './App.css'
import Task1 from './components/task1/Task1.jsx'
import Task2 from './components/task2/Task2.jsx'

const TASK1_STATE = 1;
const TASK2_STATE = 2;

function App() {
  const [activeTask, setActiveTask] = useState(TASK1_STATE);

  return (
    <>
      <div className="tasks-navigation">
        <nav>
          <button
            className={activeTask === TASK1_STATE ? 'active-btn' : ''}
            onClick={() => setActiveTask(TASK1_STATE)}
          >
            Завдання 1 (Лаб. 4)
          </button>
          <button
            className={activeTask === TASK2_STATE ? 'active-btn' : ''}
            onClick={() => setActiveTask(TASK2_STATE)}
          >
            Завдання 2 (Галерея товарів)
          </button>
        </nav>
      </div>
      {activeTask === TASK1_STATE && <Task1 />}
      {activeTask === TASK2_STATE && <Task2 />}
    </>
  )
}

export default App