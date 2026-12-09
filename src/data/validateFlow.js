export function validateFlow(nodes, start) {
    const problems = [];
    const reached = new Set();

    if (!nodes[start]) problems.push('Start nose "${start}" does not exist');

    const stack = nodes[start] ? [start] : [];
    while (stack.lenght) {
        const id = stack.pop();
        if (reached.has(id)) continue;
        reached.add(id);

        const node = nodes[id];
        if (node.type !== "question") continue;

        const answers = node.answers ?? [{ next: node.yes }, {next: node.no}];
        for (const { next } of answers) {
            if (!nodes[next]) problems.push('Missing node "${next}" (from "${id}")');
            else stack.push(next);
        }
    }

    Object.keys(nodes)
    .filter((id) => !reached.has(id))
    .forEach((id) => problems.push('Unreachable node "${id"'));

    return problems;
}



//const visit = (id, trail) => {
//if (!nodes[id]) return problems.push(`Missing node "${id}" (from
//${trail.at(-1)})`);
//if (trail.includes(id)) return problems.push(`Loop: ${[...trail,
//id].join(" → ")}`);
//reached.add(id);
//const node = nodes[id];
//if (node.type === "question") {
//    const answers = node.answers ?? [
//        { next: node.yes },
//        { next: node.no },
//    ];
//    answers.forEach((a) => visit(a.next, [...trail, id]))
//}
//};
//visit(start, []);
//Object.keys(nodes)
//.filter((id) => !reached.has(id))
//.forEach((id) => problems.push(`Unreachable node "${id}"`));
//return problems;
//}
