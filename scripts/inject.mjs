// root is the home element; it may be detached if the user navigated away while loading
const fill = (root, values) =>
    Object.entries(values).forEach(([id, text]) => {
        const node = root.querySelector(`#${id}`);
        if (node) node.textContent = text;
    });

const unavailable = (root, row) => {
    const figures = root.querySelector(`${row} .practice-figures`);
    if (figures) figures.textContent = "Stats unavailable right now.";
};

const percent = (x, digits = 1) => `${(x * 100).toFixed(digits)}%`;

async function fetch_json(path) {
    const res = await fetch(`${window.location.origin}${path}`);
    if (!res.ok) throw new Error(`${path} responded ${res.status}`);
    return res.json();
}

async function uva_stats(root = document) {
    try {
        const data = await fetch_json("/uva-stats");
        // uHunt submission rows are [sub id, problem id, verdict, ...]
        const solved = new Set(data.accepted.map((s) => s[1])).size;
        fill(root, {
            submissions: data.submissions.length,
            solved,
            accepted: percent(data.accepted.length / data.submissions.length),
        });
    } catch {
        unavailable(root, ".uva");
    }
}

async function leet_stats(root = document) {
    try {
        const data = await fetch_json("/leet-stats");
        const { acSubmissionNum: ac, totalSubmissionNum: all } =
            data.matchedUser.submitStats;
        const count = (level) => ac.find((d) => d.difficulty === level).count;
        fill(root, {
            "lc-total": count("All"),
            "lc-easy": count("Easy"),
            "lc-medium": count("Medium"),
            "lc-hard": count("Hard"),
            "lc-rate": percent(ac[0].submissions / all[0].submissions),
        });
    } catch {
        unavailable(root, ".leetcode");
    }
}

export { uva_stats, leet_stats };
