(() => {
    const lang = document.documentElement.lang;
    const historyKey = language => "dinghy.practice.v1." + language;
    const languages = ["fr", "en"];
    const panel = document.getElementById("practice-history");

    function read(language) {
        const raw = localStorage.getItem(historyKey(language));
        if (!raw) return [];
        try {
            const rows = JSON.parse(raw);
            if (!Array.isArray(rows)) return [];
            return rows.filter(row => row && typeof row.set === "string" &&
                Number.isFinite(row.date) && Number.isInteger(row.total) &&
                Number.isInteger(row.score) && Array.isArray(row.review)).slice(0, 20);
        } catch {
            return [];
        }
    }

    function track(event, form) {
        if (typeof gtag === "function") {
            try {
                gtag("event", event, { exercise_type: form.dataset.exercise });
                if (event === "practice_start" && form.dataset.skill) {
                    gtag("event", "skill_quiz_start", { branch: form.dataset.skill, language: lang });
                }
            } catch { /* Analytics is optional. */ }
        }
    }

    document.querySelectorAll("form[data-exercise]").forEach(form => {
        let started = false;
        form.addEventListener("input", () => {
            if (!started) track("practice_start", form);
            started = true;
        });
        form.addEventListener("reset", () => { started = false; });
        form.addEventListener("exercise-complete", ({ detail }) => {
            const row = {
                set: form.dataset.exercise,
                topic: form.dataset.topic || "",
                date: Date.now(),
                score: detail.score,
                total: detail.total,
                results: detail.results.map(({ id, points, max }) => ({ id, points, max })),
                review: detail.results.filter(q => q.points < q.max).map(q => q.id)
            };
            try {
                localStorage.setItem(historyKey(lang), JSON.stringify([row, ...read(lang)].slice(0, 20)));
            } catch {
                const note = document.createElement("p");
                note.textContent = lang === "fr" ? "Résultat non enregistré sur cet appareil." : "Result not saved on this device.";
                form.querySelector("output").after(note);
            }
            track("practice_complete", form);
        });
    });

    if (!panel) return;
    const status = panel.querySelector("[role=status]");
    const list = panel.querySelector("ol");
    const clear = panel.querySelector("details");
    const catalog = panel.querySelector("#question-catalog").content;
    const links = Array.from(catalog.querySelectorAll("a"));

    const branches = panel.querySelectorAll("[data-branch]");
    const questions = new Map(links.filter(link => link.dataset.question)
        .map(link => [link.dataset.question, link.dataset.branches.split(" ").filter(Boolean)]));

    function renderBranches(rows, answers) {
        const totals = new Map();
        const seen = new Map();
        for (const row of rows) {
            // Legacy review lists cannot tell us which questions were attempted.
            if (!Array.isArray(row.results)) continue;
            for (const result of row.results) {
                if (!result || typeof result.id !== "string") continue;
                const { id, points, max } = result;
                const key = row.set + "/" + id;
                if (seen.has(key) || !Number.isInteger(points) || !Number.isInteger(max) ||
                    max <= 0 || points < 0 || points > max) continue;
                seen.set(key, { points, max, date: row.date });
                for (const branch of questions.get(key) || []) {
                    const total = totals.get(branch) || { points: 0, max: 0 };
                    total.points += points;
                    total.max += max;
                    totals.set(branch, total);
                }
            }
        }
        for (const branch of branches) {
            const total = totals.get(branch.dataset.branch);
            const items = branch.dataset.items.split(" ");
            const done = items.filter(id => answers?.[id] === "1").length;
            branch.querySelector("[data-theory]").textContent = total
                ? total.points + " / " + total.max : panel.dataset.unassessed;
            branch.querySelector("[data-practice]").textContent = done + " / " + items.length;
        }
        return seen;
    }

    function updatePlan(results, answers, available) {
        if (window.sessionPlan) window.sessionPlan(results, answers || {}, links, available);
    }

    function render() {
        list.replaceChildren();
        clear.hidden = true;
        clear.open = false;
        let rows, answers;
        try {
            rows = languages.flatMap(language => read(language).map(row => ({ ...row, language })))
                .sort((a, b) => b.date - a.date);
            const raw = localStorage.getItem("self-evaluator");
            try {
                answers = JSON.parse(raw);
            } catch {
                answers = {};
            }
        } catch {
            for (const cell of panel.querySelectorAll("td")) cell.textContent = "—";
            updatePlan(new Map(), {}, false);
            status.textContent = panel.dataset.unavailable;
            return;
        }
        updatePlan(renderBranches(rows, answers), answers, true);
        for (const row of rows) {
            const set = links.find(a => a.dataset.set === row.set);
            if (!set) continue;
            const item = document.createElement("li");
            const topic = Array.from(document.querySelectorAll(".practice-topics a, .training a[data-topic]"))
                .find(a => a.dataset.topic === row.topic);
            const link = (topic || set).cloneNode(true);
            if (row.set === "papera" || row.set === "paperb") {
                const code = row.set.slice(-1).toUpperCase();
                link.textContent = (lang === "fr" ? "Sujet " : "Paper ") + code;
            }
            item.append(link, " · " + row.language.toUpperCase() + " · " + row.score + "/" + row.total + " · " + new Date(row.date).toLocaleDateString(lang));
            if (row.review.length) {
                const details = document.createElement("details");
                const summary = document.createElement("summary");
                summary.textContent = panel.dataset.review;
                details.append(summary);
                for (const id of row.review) {
                    const lesson = links.find(a => a.dataset.question === row.set + "/" + id);
                    if (lesson) details.append(document.createElement("br"), lesson.cloneNode(true));
                }
                if (details.childElementCount > 1) item.append(details);
            }
            list.append(item);
        }
        clear.hidden = !list.children.length;
        status.textContent = clear.hidden ? panel.dataset.empty : "";
    }

    clear.querySelector("button").addEventListener("click", () => {
        try {
            for (const language of languages) localStorage.removeItem(historyKey(language));
            render();
        } catch {
            status.textContent = panel.dataset.unavailable;
        }
    });
    window.addEventListener("storage", render);
    window.addEventListener("pageshow", render);
    render();
})();
