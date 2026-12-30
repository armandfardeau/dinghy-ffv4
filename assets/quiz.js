document.querySelectorAll(".sailing-quiz").forEach(form => {
    const questions = Array.from(form.querySelectorAll("fieldset"));
    const result = form.querySelector("output");
    const check = form.querySelector("[type=submit]");
    const retry = form.querySelector("[type=reset]");

    function prepare() {
        questions.forEach(question => {
            question.disabled = false;
            const details = question.querySelector("details");
            details.hidden = true;
            details.open = false;
            delete question.dataset.result;
        });
        result.value = "";
        check.hidden = false;
        retry.hidden = true;
    }

    form.addEventListener("submit", event => {
        event.preventDefault();
        let score = 0;
        questions.forEach(question => {
            const right = question.querySelector(":checked").value === question.dataset.correct;
            if (right) score++;
            question.dataset.result = right ? "right" : "wrong";
            const details = question.querySelector("details");
            details.querySelector("summary").textContent = form.dataset[question.dataset.result];
            details.hidden = false;
            details.open = true;
            question.disabled = true;
        });
        check.hidden = true;
        retry.hidden = false;
        result.value = "Score : " + score + " / " + questions.length;
        result.focus();
    });

    form.addEventListener("reset", () => {
        prepare();
        questions[0].querySelector("input").focus();
    });
    prepare();
});
