const itemLocalStorageKey = "self-evaluator";
const itemClass = "evaluator-item";
const levelClass = "evaluator-level";
const readState = (key) => {
    try {
        const value = JSON.parse(localStorage.getItem(key));
        if (value && typeof value === "object" && !Array.isArray(value)) {
            return value;
        }
    } catch (error) {
        // Storage may be disabled or contain malformed JSON.
    }
    return {};
};

const storedItems = readState(itemLocalStorageKey);
const completedClass = "completed";

const setElement = (store, storageKey, key, value) => {
    store[key] = value;
    try {
        localStorage.setItem(storageKey, JSON.stringify(store));
    } catch (error) {
        // Keep the form usable when storage is blocked or full.
    }
};

const registerItemState = (e) => {
    if (e.checked) {
        setElement(storedItems, itemLocalStorageKey, e.id, "1");
    } else {
        setElement(storedItems, itemLocalStorageKey, e.id, "0");
    }
};

const items = document.getElementsByClassName(itemClass);
const levels = document.getElementsByClassName(levelClass);

Array.from(items).forEach((item) => {
    item.addEventListener('click', registerItemState.bind(null, item));
});

if (storedItems) {
    Array.from(Object.keys(storedItems)).forEach((element) => {
        let item = document.getElementById(element);
        if (item && item.classList.contains(itemClass)) {
            item.checked = storedItems[element] === "1";
        }
    });
}

Array.from(levels).forEach((level) => {
    const inputs = Array.from(level.getElementsByClassName(itemClass));
    const update = () => {
        level.classList.toggle(completedClass, inputs.length > 0 && inputs.every(input => input.checked));
    };
    level.addEventListener("change", update);
    update();
});
