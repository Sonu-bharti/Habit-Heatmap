import { useState, useEffect } from "react";
import HabitCard from "./components/HabitCard";
import AddHabitModal from "./components/AddHabitModal";
import SummaryBar from "./components/SummaryBar";
import { generateSampleLogs, todayKey } from "./utils/dateUtils";
import "./styles/index.css";

const DEFAULT_HABITS = [
  { id: "h1", name: "Morning run", cat: "health", logs: generateSampleLogs(0.65) },
  { id: "h2", name: "Read 20 pages", cat: "learn", logs: generateSampleLogs(0.55) },
];

function loadHabits() {
  try {
    const saved = localStorage.getItem("heatmap_habits_v3");
    return saved ? JSON.parse(saved) : DEFAULT_HABITS;
  } catch {
    return DEFAULT_HABITS;
  }
}

export default function App() {
  const [habits, setHabits] = useState(loadHabits);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem("heatmap_habits_v3", JSON.stringify(habits));
    } catch {}
  }, [habits]);

  const addHabit = ({ name, cat }) => {
    setHabits((prev) => [
      ...prev,
      { id: "h" + Date.now(), name, cat, logs: [] },
    ]);
  };

  const deleteHabit = (id) => {
    setHabits((prev) => prev.filter((h) => h.id !== id));
  };

  const toggleDay = (id, key) => {
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== id) return h;
        const logs = h.logs.includes(key)
          ? h.logs.filter((l) => l !== key)
          : [...h.logs, key];
        return { ...h, logs };
      })
    );
  };

  const markToday = (id) => toggleDay(id, todayKey());

  return (
    <div className="app">
      <header className="top-bar">
        <div className="app-title">
          <span className="flame">🔥</span> Habit Heatmap
        </div>
        <button className="add-btn" onClick={() => setModalOpen(true)}>
          <span className="plus-icon">+</span> Add habit
        </button>
      </header>

      <SummaryBar habits={habits} />

      {habits.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🌱</div>
          <p>No habits yet — add one to start your streak!</p>
        </div>
      ) : (
        <div className="habit-list">
          {habits.map((habit) => (
            <HabitCard
              key={habit.id}
              habit={habit}
              onDelete={() => deleteHabit(habit.id)}
              onMarkToday={() => markToday(habit.id)}
              onToggleDay={(key) => toggleDay(habit.id, key)}
            />
          ))}
        </div>
      )}

      <AddHabitModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onAdd={(data) => {
          addHabit(data);
          setModalOpen(false);
        }}
      />
    </div>
  );
}
