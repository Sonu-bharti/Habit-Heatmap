import { useState, useRef } from "react";
import { dateKey, todayKey, buildWeeks } from "../utils/dateUtils";

const WEEKS = 18;
const DAY_LABELS = ["", "M", "", "W", "", "F", ""];

function getCellLevel(day, logSet) {
  const key = dateKey(day);
  if (!logSet.has(key)) return 0;
  return key === todayKey() ? 4 : 2;
}

export default function Heatmap({ logs, onToggleDay }) {
  const logSet = new Set(logs);
  const columns = buildWeeks(WEEKS);
  const [tooltip, setTooltip] = useState(null);
  const [pulsing, setPulsing] = useState(null);
  const wrapRef = useRef(null);

  const handleClick = (day) => {
    const key = dateKey(day);
    setPulsing(key);
    setTimeout(() => setPulsing(null), 400);
    onToggleDay(key);
  };

  const handleMouseEnter = (e, day) => {
    const done = logSet.has(dateKey(day));
    const label =
      day.toLocaleDateString("default", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }) + (done ? " · completed" : " · not logged");
    const rect = e.currentTarget.getBoundingClientRect();
    const wrapRect = wrapRef.current?.getBoundingClientRect();
    setTooltip({
      label,
      x: rect.left - (wrapRect?.left ?? 0) + rect.width / 2,
      y: rect.top - (wrapRect?.top ?? 0) - 8,
    });
  };

  const monthSeen = new Set();
  const monthLabels = columns.map(({ weekStart }, wi) => {
    const mo = weekStart.getMonth();
    if (!monthSeen.has(mo)) {
      monthSeen.add(mo);
      return (
        <span key={wi} className="month-lbl-cell">
          {weekStart.toLocaleString("default", { month: "short" })}
        </span>
      );
    }
    return <span key={wi} className="month-lbl-cell" />;
  });

  return (
    <div className="heatmap-outer" ref={wrapRef}>
      {tooltip && (
        <div
          className="hm-tooltip"
          style={{ left: tooltip.x, top: tooltip.y }}
        >
          {tooltip.label}
        </div>
      )}
      <div className="heatmap-scroll">
        <div className="month-row">{monthLabels}</div>
        <div className="grid-with-days">
          <div className="day-labels">
            {DAY_LABELS.map((l, i) => (
              <div key={i} className="day-lbl">
                {l}
              </div>
            ))}
          </div>
          <div className="heatmap-grid">
            {columns.map(({ days }, wi) => (
              <div key={wi} className="hm-col">
                {days.map((day, di) => {
                  if (!day) return <div key={di} className="hm-placeholder" />;
                  const key = dateKey(day);
                  const level = getCellLevel(day, logSet);
                  const isToday = key === todayKey();
                  return (
                    <div
                      key={di}
                      role="gridcell"
                      aria-label={`${key}${logSet.has(key) ? " completed" : ""}`}
                      className={[
                        "hm-cell",
                        `level-${level}`,
                        isToday ? "today-cell" : "",
                        pulsing === key ? "pulse" : "",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                      onClick={() => handleClick(day)}
                      onMouseEnter={(e) => handleMouseEnter(e, day)}
                      onMouseLeave={() => setTooltip(null)}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
        <div className="legend">
          <span>Less</span>
          {[0, 1, 2, 3, 4].map((l) => (
            <div key={l} className={`leg-cell level-${l}`} />
          ))}
          <span>More</span>
        </div>
      </div>
    </div>
  );
}
