export const CAT_CONFIG = {
  health: { emoji: "🏃", label: "Health & fitness", bg: "#EAF3DE", darkBg: "#27500A" },
  mind:   { emoji: "🧘", label: "Mind & wellness",  bg: "#EEEDFE", darkBg: "#3C3489" },
  learn:  { emoji: "📚", label: "Learning",          bg: "#E6F1FB", darkBg: "#0C447C" },
  create: { emoji: "🎨", label: "Creativity",        bg: "#FAEEDA", darkBg: "#412402" },
  social: { emoji: "🤝", label: "Social",            bg: "#FBEAF0", darkBg: "#4B1528" },
  other:  { emoji: "⭐", label: "Other",             bg: "#F1EFE8", darkBg: "#2C2C2A" },
};

export const CATEGORIES = Object.entries(CAT_CONFIG).map(([value, cfg]) => ({
  value,
  label: cfg.label,
  emoji: cfg.emoji,
}));
