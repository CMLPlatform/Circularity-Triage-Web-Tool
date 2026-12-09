import { useState } from "react";
import ChoiceSelector from "./Components/ChoiceSelector";
import ToggleButton, { LABELS } from "./Components/ToggleButton";
import { validateFlow } from "./data/validateFlow";
import Flow from "./Components/Flow";
import "./App.css";

const loaders = {
  "Xbox 360 - E": () => import("./data/flow"),
  "Test 1": () => import("./data/flow2"),
  "Test 2": () => import("./data/flow3"),
};

export default function App() {
    const [choice, setChoice] = useState(null);
    const [flow, setFlow] = useState(null); // { nodes, START }
    const [error, setError] = useState(null);
    const [toggle, setToggle] = useState(0);

async function handleChoice(c) {
    try {
      const { nodes, START } = await loaders[c]();
      if (import.meta.env.DEV) {
        const problems = validateFlow(nodes, START);
        if (problems.length) console.warn(`Flow ${c} problems:`, problems);
      }
      setChoice(c);
      setFlow({ nodes, START });
      setError(null);
    } catch (e) {
      setError("Couldn't load that flow. Try again.");
      console.error(e);
    }
  }

return (
<main className="app">
<h1>Repair? Refurbish? Recycle?</h1>
{flow ? (
    <>
    <button className="link" onClick={() => setFlow(null)}>
    Change option
    </button>
    <Flow key={choice} nodes={flow.nodes} start={flow.START} level={toggle}/>
    </>
) : (
    <div className="card">
        <ToggleButton value={toggle} 
        onToggle={() => setToggle((t) => (1 + t) % LABELS.length)}
/>
        <ChoiceSelector onNavigate={handleChoice} />
        {error && <p role="alert">{error}</p>}
    </div>
)}
</main>
);
}

