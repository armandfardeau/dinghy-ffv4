(() => {
    const tree = document.querySelector(".skill-tree");
    const view = tree ? "tree" : "level";
    const language = document.documentElement.lang;
    function send(name, branch) {
        if (typeof gtag !== "function") return;
        try {
            gtag("event", name, branch ? { view, language, branch } : { view, language });
        } catch { /* Navigation works without analytics. */ }
    }
    function visit() {
        const section = document.getElementById(location.hash.slice(1));
        const branch = section?.closest(".tree-branch");
        if (branch) send("skill_branch_open", branch.id);
    }
    if (tree) {
        send("skill_tree_view");
        visit();
        window.addEventListener("hashchange", visit);
        tree.addEventListener("click", event => {
            const lesson = event.target.closest(".tree-lesson");
            if (lesson) send("skill_lesson_open", lesson.closest(".tree-branch").id);
        });
    }
    document.querySelector(".evaluation-switch").addEventListener("click", event => {
        if (event.target.closest("a:not([aria-current])")) send("evaluation_view_switch");
    });
})();
