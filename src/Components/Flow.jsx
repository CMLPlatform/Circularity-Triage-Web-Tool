import { useState } from "react";
import QuestionCard from "./QuestionCard";
import ResultCard from "./ResultCard";

/**
 * Props:
 *  - nodes: the flow data for the chosen option
 *  - start: id of the first node
 *  - level: the toggle value (0 or 1). A node is only shown when
 *           level >= node.advanced. Otherwise, if it has a `skip` id,
 *           the flow jumps to that node instead.
 */
export default function Flow({ nodes, start, level = 0 }) {
  // Follow `skip` links for as long as the node is too advanced for `level`.
  const resolve = (id) => {
    const seen = new Set();
    let node = nodes[id];
    while (node && node.skip && Number(node.advanced ?? 0) > level) {
      if (seen.has(id)) {
        console.warn("Skip loop detected at node:", id);
        break;
      }
      seen.add(id);
      id = node.skip;
      node = nodes[id];
    }
    return id;
  };

  const [path, setPath] = useState(() => [resolve(start)]);
  const currentId = path[path.length - 1];
  const node = nodes[currentId];

  const handleAnswer = (next) => setPath((p) => [...p, resolve(next)]);
  const goBack = () => setPath((p) => (p.length > 1 ? p.slice(0, -1) : p));
  const restart = () => setPath([resolve(start)]);

  return (
    <div>
      <div className="toolbar">
        <button className="link" onClick={goBack} disabled={path.length === 1}>
          ← Back
        </button>
        {node.type === "question" && (
          <span className="progress">Question {path.length}</span>
        )}
      </div>
      {node.type === "result" ? (
        <ResultCard node={node} onRestart={restart} />
      ) : (
        <QuestionCard key={currentId} node={node} onAnswer={handleAnswer} />
      )}
    </div>
  );
}