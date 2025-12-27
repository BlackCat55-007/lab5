"use client";

import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

import styles from "./page.module.css";

const initial = [
  {
    id: uuidv4(),
    name: "Задача 1",
    isComplete: false,
  },
  {
    id: uuidv4(),
    name: "Задача 2",
    isComplete: false,
  },
  {
    id: uuidv4(),
    name: "Задача 3",
    isComplete: false,
  },
];

export default function Home() {
  const [tasks, setTasks] = useState(initial);
  const [value, setValue] = useState("");

  const addTask = () => {
    if (value.trim().length === 0) return;

    setTasks((prev) => [
      ...prev,
      { id: uuidv4(), name: value, isComplete: false },
    ]);
    setValue("");
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, isComplete: !task.isComplete }
          : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  return (
    <div className={styles.page}>
      <h1>Список задач</h1>

      <div>
        <input
          type="text"
          value={value}
          placeholder="Введите задачу"
          onChange={(e) => setValue(e.target.value)}
        />
        <button onClick={addTask}>Добавить</button>
      </div>

      {tasks.map((task) => (
        <div key={task.id} className={styles.task}>
          <p className={task.isComplete ? styles.complete : ""}>
            {task.name}
          </p>

          <div>
            <button onClick={() => toggleTask(task.id)}>
              Выполнить
            </button>
            <button onClick={() => deleteTask(task.id)}>
              Удалить
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
