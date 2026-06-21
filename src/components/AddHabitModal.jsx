import { useState, useEffect, useRef } from "react";
import { CATEGORIES } from "../utils/categories";
import { motion } from "framer-motion";


export default function AddHabitModal({ open, onClose, onAdd }) {
  const [name, setName] = useState("");
  const [cat, setCat] = useState("health");
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 150);
    } else {
      setName("");
      setCat("health");
    }
  }, [open]);

  const handleAdd = () => {
    const trimmed = name.trim();
    if (!trimmed) { inputRef.current?.focus(); return; }
    onAdd({ name: trimmed, cat });
  };

  const handleKey = (e) => {
    if (e.key === "Enter") handleAdd();
    if (e.key === "Escape") onClose();
  };

  return (
    <div
      className={`modal-bg${open ? " open" : ""}`}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className={`modal${open ? " open" : ""}`} onKeyDown={handleKey}>
        <h3 className="modal-title">New habit</h3>
        <input
          ref={inputRef}
          className="modal-input"
          type="text"
          placeholder="Habit name (e.g. Morning run)"
          maxLength={40}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <select
          className="modal-select"
          value={cat}
          onChange={(e) => setCat(e.target.value)}
        >
          {CATEGORIES.map((c) => (
            <option key={c.value} value={c.value}>
              {c.emoji} {c.label}
            </option>
          ))}
        </select>
        <div className="modal-btns">
          <button className="modal-cancel" onClick={onClose}>
            Cancel
          </button>
          <motion.button
              onClick={handleAdd}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                duration: 0.5,
                type: "spring"
              }}
              whileHover={{
                scale: 1.15
              }}
              whileTap={{
                scale: 0.9
              }}
              className="add-btn"
            >
              + Add Habit
            </motion.button>
        </div>
      </div>
    </div>
  );
}
