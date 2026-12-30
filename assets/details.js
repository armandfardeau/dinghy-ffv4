const detailsLocalStorageKey = "details-state";
const className = "collabsible";

let detailsStoredItems = {};
try {
    const saved = JSON.parse(localStorage.getItem(detailsLocalStorageKey));
    if (saved && typeof saved === "object") detailsStoredItems = saved;
} catch { /* Use page defaults. */ }

const setDetailsItem = (key, value) => {
    detailsStoredItems[key] = value;
    try {
        localStorage.setItem(detailsLocalStorageKey, JSON.stringify(detailsStoredItems));
    } catch { /* Keep state in memory. */ }
};

const registerDetailsItemState = (item) => {
    if (item.parentNode.nodeName === "DETAILS") {
        item = item.parentNode
    }

    if (item.open) {
        setDetailsItem(item.id, "close");
    } else {
        setDetailsItem(item.id, "open");
    }
};

const detailsItems = document.getElementsByClassName(className);

Array.from(detailsItems).forEach((item) => {
    item.addEventListener('click', registerDetailsItemState.bind(null, item));
});

if (detailsStoredItems) {
    Array.from(Object.keys(detailsStoredItems)).forEach((element) => {
        let item = document.getElementById(element);
        if (item) {
            item.open = detailsStoredItems[element] === "open";
        }
    });
}

