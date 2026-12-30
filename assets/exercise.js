document.querySelectorAll("form[data-exercise]").forEach(form => {
    const fields = Array.from(form.querySelectorAll("fieldset"));
    const output = form.querySelector("output");
    const submit = form.querySelector("[type=submit]");
    const retry = form.querySelector("[type=reset]");
    const initialLabel = submit.textContent;
    const selfMarked = Boolean(form.querySelector("select"));
    let phase;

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
        form.querySelector("input, textarea").focus();
    });
    prepare();
});
