# Habit Streak Heatmap

A GitHub-style habit tracker built with React + Vite. Track your daily habits with animated heatmaps, streaks, and completion stats.

## Features

- **GitHub-style heatmap** — 18-week grid, click any cell to toggle a day
- **Streak tracking** — current streak, best streak, 30-day completion rate
- **Animated progress bars** — smooth fill animation on load
- **Categories** — Health, Mind, Learning, Creativity, Social, Other
- **Mark today** — one-click daily completion button
- **Persistent storage** — habits saved to localStorage
- **Dark mode** — auto-adapts to system preference
- **Responsive** — works on mobile

## Project Structure

```
src/
├── App.jsx                  # Root component, state management
├── main.jsx                 # Entry point
├── components/
│   ├── HabitCard.jsx        # Individual habit with heatmap + stats
│   ├── Heatmap.jsx          # GitHub-style grid component
│   ├── SummaryBar.jsx       # Top summary cards
│   └── AddHabitModal.jsx    # Add habit modal dialog
├── utils/
│   ├── dateUtils.js         # Date helpers, streak calc, grid builder
│   └── categories.js        # Category config (emoji, colors)
└── styles/
    └── index.css            # All styles (CSS variables, dark mode)
```

## Getting Started

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Build for Production

```bash
npm run build
npm run preview
```
