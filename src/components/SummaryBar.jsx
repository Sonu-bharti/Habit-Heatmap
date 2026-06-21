import { todayKey, getStreak } from "../utils/dateUtils";

export default function SummaryBar({ habits }) {
  const total = habits.length;
  const doneTodayCount = habits.filter((h) =>
    new Set(h.logs).has(todayKey())
  ).length;
  const maxStreak =
    habits.length > 0 ? Math.max(...habits.map((h) => getStreak(h.logs))) : 0;

  return (
    <div className="summary-bar">
      <div className="sum-card">
        <div className="sum-label">Habits tracked</div>
        <div className="sum-val">{total}</div>
      </div>
      <div className="sum-card">
        <div className="sum-label">Done today</div>
        <div className="sum-val">
          {doneTodayCount}
          <span className="sum-denom">/{total}</span>
        </div>
      </div>
      <div className="sum-card">
        <div className="sum-label">Top streak</div>
        <div className="sum-val">
          {maxStreak}
          <span className="sum-unit"> days</span>
        </div>
      </div>
    </div>
  );
}
