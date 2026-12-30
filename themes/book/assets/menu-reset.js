(function() {
  var menu = document.querySelector("aside.book-menu nav");
  try {
    menu.scrollTop = localStorage.getItem("menu.scrollTop");
  } catch { return; }
  addEventListener("beforeunload", function() {
    try {
      localStorage.setItem("menu.scrollTop", menu.scrollTop);
    } catch { /* Storage is optional. */ }
  });
})();
