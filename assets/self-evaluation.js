(() => {
    const key = "self-evaluator";
    const items = Array.from(document.getElementsByClassName("evaluator-item"));
    const levels = Array.from(document.getElementsByClassName("evaluator-level"));
    const branches = Array.from(document.getElementsByClassName("tree-branch"));
    let assessmentStarted = false;

    function readAnswers() {
        try {
            const value = JSON.parse(localStorage.getItem(key));
            if (value && typeof value === "object" && !Array.isArray(value)) return value;
        } catch {
            // Storage may be unavailable or contain malformed JSON.
        }
        return {};
    }

    function showCount(container, output) {
        const total = container.querySelectorAll(".evaluator-item").length;
        const done = container.querySelectorAll(".evaluator-item:checked").length;
        output.textContent = done + " / " + total;
        output.parentElement.dataset.progress = done === total ? "complete" : done ? "started" : "empty";
        output.style.setProperty("--progress", (100 * done / total) + "%");
    }

    function refresh() {
        // Answers are authoritative, including when an answer changed in the other view.
        for (const level of levels) {
            level.classList.toggle("completed", !level.querySelector(".evaluator-item:not(:checked)"));
        }
        if (!branches.length) return;
        showCount(document, document.querySelector('[data-count="all"]'));
        for (const branch of branches) {
            showCount(branch, document.querySelector('[data-count="' + branch.id + '"]'));
            for (const group of branch.querySelectorAll(".tree-group")) {
                showCount(group, group.querySelector(".group-count"));
            }
        }
    }

    function restore() {
        const answers = readAnswers();
        for (const item of items) item.checked = answers[item.id] === "1";
        refresh();
    }

    for (const item of items) {
        item.addEventListener("change", () => {
            const answers = readAnswers();
            answers[item.id] = item.checked ? "1" : "0";
            try {
                localStorage.setItem(key, JSON.stringify(answers));
            } catch {
                // The current page remains usable without persistent storage.
            }
            refresh();
            if (!assessmentStarted && typeof gtag === "function") {
                assessmentStarted = true;
                gtag("event", "self_evaluation_start");
            }
        });
    }

    restore();
    window.addEventListener("storage", event => {
        if (event.key === key || event.key === null) restore();
    });
    window.addEventListener("pageshow", event => {
        if (event.persisted) restore();
    });

    if (!branches.length) return;
    function selectBranch() {
        const id = location.hash.slice(1);
        const item = items.find(input => input.id === id);
        const target = item ? item.closest(".tree-branch") : branches.find(branch => branch.id === id);
        const selected = target || branches.find(branch => !branch.hidden) || branches[0];
        for (const branch of branches) {
            branch.hidden = branch !== selected;
            const link = document.querySelector('.tree-node[href="#' + branch.id + '"]');
            if (branch === selected) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
        }
        if (target) {
            const destination = item || selected;
            destination.focus({ preventScroll: true });
            destination.scrollIntoView({ block: item ? "center" : "start" });
        }
    }
    selectBranch();
    window.addEventListener("hashchange", selectBranch);
})();
