(() => {
    const lang = document.documentElement.lang;
    const key = "dinghy.practice.v1." + lang;
    const panel = document.getElementById("practice-history");

    function read() {
        const raw = localStorage.getItem(key);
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
            gtag("event", event, { exercise_type: form.dataset.exercise });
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
                review: detail.results.filter(q => q.points < q.max).map(q => q.id)
            };
            try {
                localStorage.setItem(key, JSON.stringify([row, ...read()].slice(0, 20)));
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
    const catalog = panel.querySelector("template").content;
    const links = Array.from(catalog.querySelectorAll("a"));

    function render() {
        list.replaceChildren();
        clear.hidden = true;
        clear.open = false;
        let rows;
        try {
            rows = read();
        } catch {
            status.textContent = panel.dataset.unavailable;
            return;
        }
        for (const row of rows) {
            const set = links.find(a => a.dataset.set === row.set);
            if (!set) continue;
            const item = document.createElement("li");
            const topic = Array.from(document.querySelectorAll(".practice-topics a"))
                .find(a => a.dataset.topic === row.topic);
            const link = (topic || set).cloneNode(true);
            if (row.set === "papera" || row.set === "paperb") {
                const code = row.set.slice(-1).toUpperCase();
                link.textContent = (lang === "fr" ? "Sujet " : "Paper ") + code;
            }
            item.append(link, " · " + row.score + "/" + row.total + " · " + new Date(row.date).toLocaleDateString(lang));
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
            localStorage.removeItem(key);
            render();
        } catch {
            status.textContent = panel.dataset.unavailable;
        }
    });
    window.addEventListener("pageshow", render);
    render();
})();
