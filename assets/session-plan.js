(() => {
    const plan = document.getElementById("session-plan");
    const lang = document.documentElement.lang;
    const copy = (fr, en) => lang === "fr" ? fr : en;
    const cards = [...plan.querySelector("template").content.querySelectorAll("article")];
    const items = cards.flatMap(card => [...card.querySelectorAll("[data-item]")]);
    const goalsKey = "dinghy.goals.v1";
    const status = plan.querySelector(".plan-status");
    const temporary = copy("Choix conservés sur cette page uniquement.", "Choices kept on this page only.");
    let chosen = [];
    let volatile = false;
    let answers;

    function recommend(card, results, links) {
        const options = [...card.querySelectorAll("[data-item]")];
        const selected = options.find(item => chosen.includes(item));
        const questions = links.filter(a => a.dataset.branches?.split(" ").includes(card.dataset.skill));
        const attempts = questions.map(link => ({ link, result: results.get(link.dataset.question) }));
        const error = attempts.filter(a => a.result && a.result.points < a.result.max)
            .sort((a, b) => b.result.date - a.result.date)[0];
        const unseen = attempts.find(a => !a.result);
        const oldest = attempts.filter(a => a.result).sort((a, b) => a.result.date - b.result.date)[0];
        const target = error || unseen || oldest;
        const keys = target?.link.dataset.criteria.split(" ").map(k => k.replace("_section_", "_section"));
        const related = options.filter(a => keys?.includes(a.dataset.item));
        const pool = related.length ? related : options;
        const item = selected || pool.find(a => answers[a.dataset.item] !== "1") || pool[0];
        const date = target?.result?.date || 0;
        const when = new Date(date).toLocaleDateString(lang);
        const reason = error ? copy("À reprendre après une erreur du ", "Review a miss from ") + when
            : unseen ? copy("Question encore non évaluée", "Question not assessed yet")
            : oldest ? copy("Dernière réponse le ", "Last answered on ") + when
            : copy("Première révision au fil du cours", "Start with the lesson");
        card.querySelector("p").textContent = selected && !pool.includes(selected)
            ? copy("Objectif choisi pour la prochaine sortie", "Chosen for the next outing") : reason;
        card.querySelector("span").textContent = item.textContent;
        card.querySelector(".gesture").href = item.href;
        card.querySelector(".lesson").href = selected ? item.dataset.lesson : target?.link.href || item.dataset.lesson;
        const input = card.querySelector("input");
        input.checked = Boolean(selected);
        input.value = item.dataset.item;
        return { card, priority: selected ? 0 : error ? 1 : unseen ? 2 : 3, order: error ? -date : date };
    }

    window.sessionPlan = (results, checklist, links, available) => {
        answers = checklist;
        if (!volatile && available) {
            try {
                const saved = JSON.parse(localStorage.getItem(goalsKey));
                chosen = Array.isArray(saved) ? items.filter(a => saved.includes(a.dataset.item)).slice(0, 3) : [];
            } catch { chosen = []; }
        }
        status.textContent = available && !volatile ? "" : temporary;
        const suggestions = cards.map(card => recommend(card, results, links))
            .sort((a, b) => a.priority - b.priority || a.order - b.order).slice(0, 3);
        plan.querySelector("#suggestions").replaceChildren(...suggestions.map(s => s.card));
        plan.hidden = false;
    };

    plan.addEventListener("change", ({ target }) => {
        const item = items.find(a => a.dataset.item === target.value);
        if (!item) return;
        chosen = chosen.filter(a => a !== item);
        if (target.checked) chosen.push(item);
        try {
            localStorage.setItem(goalsKey, JSON.stringify(chosen.map(a => a.dataset.item)));
        } catch {
            volatile = true;
            status.textContent = temporary;
        }
    });

    const report = document.createElement("section");
    report.id = "skill-report";
    document.body.append(report);
    function line(tag, text) {
        const node = document.createElement(tag);
        node.textContent = text;
        report.append(node);
    }
    window.addEventListener("beforeprint", () => {
        report.replaceChildren();
        line("h1", copy("Carnet de dériveur", "Dinghy log") + " · " + new Date().toLocaleDateString(lang));
        line("p", copy("Bilan personnel sans valeur de certification. Théorie en points et gestes déclarés sur le total. Un tiret indique une donnée indisponible.",
            "Personal record only. No certification. Theory in points and self-reported skills out of the total. A dash indicates unavailable data."));
        report.append(document.querySelector(".branch-progress").cloneNode(true));
        line("h2", copy("Objectifs avec mon encadrant", "Goals with my instructor"));
        if (!chosen.length) line("p", copy("Aucun objectif choisi", "No goals selected"));
        chosen.forEach(a => line("p", "□ " + a.textContent));
        line("h2", copy("Notes", "Notes"));
        line("aside", "");
        const done = items.filter(a => answers?.[a.dataset.item] === "1");
        if (done.length) line("h2", copy("Gestes déclarés acquis", "Self-reported skills"));
        done.forEach(a => line("p", "✓ " + a.textContent));
    });
    plan.querySelector("button").addEventListener("click", () => window.print());
})();
