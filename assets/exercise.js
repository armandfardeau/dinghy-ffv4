document.querySelectorAll("form[data-exercise]").forEach(form => {
    const fields = Array.from(form.querySelectorAll("fieldset"));
    const output = form.querySelector("output");
    const submit = form.querySelector("[type=submit]");
    const retry = form.querySelector("[type=reset]");
    const initialLabel = submit.textContent;
    const selfMarked = Boolean(form.querySelector("select"));
    let phase;

    function chooseSet() {
        if (form.dataset.exercise !== "quiz") return;
        const heading = document.getElementById("series");
        const key = new URLSearchParams(location.search).get("topic");
        const link = Array.from(document.querySelectorAll(".practice-topics a"))
            .find(a => a.dataset.topic === key && fields.some(f => f.dataset.topic === key));
        const topic = link ? key : "quick";
        form.dataset.topic = form.dataset.skill || topic;
        const pool = link ? fields.filter(f => f.dataset.topic === key) : fields.slice();
        for (let i = pool.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [pool[i], pool[j]] = [pool[j], pool[i]];
        }
        const selected = link ? pool : pool.slice(0, 10);
        for (const field of fields) {
            field.hidden = field.disabled = !selected.includes(field);
        }
        selected.forEach((field, index) => {
            field.querySelector("legend span").textContent = (index + 1) + ".";
            form.insertBefore(field, submit);
        });
        heading.textContent = (link ? link.textContent : heading.dataset.quick) + " · " + selected.length;
    }

    function prepare() {
        phase = "answer";
        for (const field of fields) {
            field.disabled = false;
            delete field.dataset.result;
            const details = field.querySelector("details");
            details.hidden = true;
            details.open = false;
            for (const input of field.querySelectorAll("textarea, input")) {
                input.disabled = false;
                input.readOnly = false;
            }
            const mark = field.querySelector("select");
            if (mark) {
                mark.disabled = true;
                mark.parentElement.hidden = true;
            }
        }
        chooseSet();
        output.value = "";
        submit.textContent = initialLabel;
        submit.hidden = false;
        retry.hidden = true;
    }

    function reveal(field) {
        const details = field.querySelector("details");
        details.hidden = false;
        details.open = true;
        for (const input of field.querySelectorAll("input")) input.disabled = true;
        const mark = field.querySelector("select");
        if (mark) {
            field.querySelector("textarea").readOnly = true;
            mark.parentElement.hidden = false;
            mark.disabled = false;
        }
    }

    function grade(field) {
        const mark = field.querySelector("select");
        const max = mark ? mark.options.length - 2 : 1;
        let points;
        if (mark) {
            points = Number(mark.value);
            mark.disabled = true;
        } else {
            const choice = field.querySelector("input:checked");
            const value = choice ? choice.value : field.querySelector("input").value.replace(",", ".");
            points = Number(Number(value) === Number(field.dataset.correct));
        }
        field.dataset.result = points === max ? "right" : "wrong";
        field.querySelector("summary").textContent = form.dataset[field.dataset.result] + " · " + points + "/" + max;
        return { id: field.dataset.id, points, max };
    }

    form.addEventListener("submit", event => {
        event.preventDefault();
        if (phase === "done") return;
        const active = fields.filter(field => !field.hidden);
        if (phase === "answer") {
            const blank = form.querySelectorAll("textarea");
            for (const input of blank) {
                if (!input.disabled && !input.value.trim()) {
                    input.value = "";
                    input.reportValidity();
                    return;
                }
            }
            active.forEach(reveal);
            if (selfMarked) {
                phase = "mark";
                output.value = form.dataset.grade;
                submit.textContent = form.dataset.total;
                output.focus();
                return;
            }
        }
        phase = "done";
        const results = active.map(grade);
        const score = results.reduce((sum, row) => sum + row.points, 0);
        const total = results.reduce((sum, row) => sum + row.max, 0);
        submit.hidden = true;
        retry.hidden = false;
        output.value = "Score · " + score + " / " + total;
        output.focus();
        form.dispatchEvent(new CustomEvent("exercise-complete", {
            bubbles: true, detail: { results, score, total }
        }));
    });

    form.addEventListener("reset", () => {
        prepare();
        form.querySelector("fieldset:not([hidden]) input, fieldset:not([hidden]) textarea").focus();
    });
    prepare();
});
