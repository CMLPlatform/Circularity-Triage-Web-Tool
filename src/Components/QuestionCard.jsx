export default function QuestionCard({ node, onAnswer }) {
return (
<section className="card">
<h2>{node.text}</h2>
{node.body && <p>{node.body}</p>}
<div className="answers">
    {node.answers.map((answer) => (
        <button key={answer.label} onClick={() => onAnswer(answer.next)}>
            {answer.label}
        </button>
    ))}
</div>
</section>
);
}