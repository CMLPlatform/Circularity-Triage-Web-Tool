export const LABELS = ["Novice", "Fluent", "Advanced"];

export default function ToggleButton({ value, onToggle }) {
  return (
    <div className="toggle">
      <button 
      type="button" 
      onClick={onToggle}
      >
        Skill level: {LABELS[value]}
      </button>
    </div>
  );
}
