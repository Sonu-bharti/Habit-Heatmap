import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Heatmap from "./Heatmap";
import { todayKey, getStreak, getLongest, getCompletion } from "../utils/dateUtils";
import { CAT_CONFIG } from "../utils/categories";


export default function HabitCard({ habit, onDelete, onMarkToday, onToggleDay }) {
  const { name, cat, logs } = habit;
  const cfg = CAT_CONFIG[cat] || CAT_CONFIG.other;
  const isDone = new Set(logs).has(todayKey());
  const streak = getStreak(logs);
  const longest = getLongest(logs);
  const pct = getCompletion(logs);

  const barRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (mounted && barRef.current) {
      barRef.current.style.width = pct + "%";
    }
  }, [mounted, pct]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (barRef.current) observer.observe(barRef.current);
    return () => observer.disconnect();
  }, []);

  const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const iconBg = isDark ? cfg.darkBg : cfg.bg;

  return (
    <div className="habit-card">
      <div className="card-header">
        <div className="habit-meta">
          <div className="habit-icon" style={{ background: iconBg }}>
            {cfg.emoji}
          </div>
          <div>
            <div className="habit-name">{name}</div>
            <div className="habit-cat">{cfg.label}</div>
          </div>
        </div>
        <div className="card-actions">
          <button
            className={`today-btn${isDone ? " done" : ""}`}
            onClick={onMarkToday}
          >
            {isDone ? "✓ Done today" : "○ Mark today"}
          </button>
          <button
            className="del-btn"
            onClick={onDelete}
            aria-label="Delete habit"
          >
            🗑
          </button>
        </div>
      </div>

      <div className="stats-row">
        <div className="stat">
          <div className="stat-label">Current streak</div>
          <div className="stat-val">
            {streak} <span className="stat-unit">days</span>
          </div>
        </div>
        <div className="stat">
          <div className="stat-label">Best streak</div>
          <div className="stat-val">
            {longest} <span className="stat-unit">days</span>
          </div>
        </div>
        <div className="stat">
          <div className="stat-label">30-day rate</div>
          <div className="stat-val">{pct}%</div>
        </div>
      </div>

      <div className="progress-wrap">
        <div
          className="progress-fill"
          ref={barRef}
          style={{ width: visible ? pct + "%" : "0%" }}
        />
      </div>

      <Heatmap logs={logs} onToggleDay={onToggleDay} />
    </div>
  );
}
