import { useState } from "react";

const OPTIONS = ["Xbox 360 - E", "Test 1", "Test 2"];

/**
 * Dropdown with options A, B, C and a confirm button.
 * Styled by the .choice rules in App.css.
 *
 * Props:
 *  - onNavigate(choice): called when the user confirms.
 */
export default function ChoiceSelector({ onNavigate }) {
  const [choice, setChoice] = useState("");

  return (
    <div className="choice">
      <label htmlFor="choice">Choose a product</label>

      <select
        id="choice"
        value={choice}
        onChange={(e) => setChoice(e.target.value)}
      >
        <option value="" disabled>
          Select…
        </option>
        {OPTIONS.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>

      <button
        type="button"
        onClick={() => choice && onNavigate?.(choice)}
        disabled={!choice}
      >
        Confirm
      </button>
    </div>
  );
}
