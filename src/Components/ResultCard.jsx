export default function ResultCard({ node, onRestart }) {
return (
<section className="card result">
<p className="eyebrow">Our recommendation</p>
<h2>{node.title}</h2>
<p>{node.body}</p>
{node.steps && (
<ol>
{node.steps.map((step) => (
<li key={step}>{step}</li>
))}
</ol>
)}
<button onClick={onRestart}>Start over</button>
</section>
);
}
