(function () {
  if (!matchMedia("(max-width:860px)").matches) return;
  var secs = [].slice.call(document.querySelectorAll("main>section")),
    tr = document.querySelector(".tr");
  function open(i, scroll) {
    secs.forEach(function (s, k) {
      s.classList.toggle("open", k === i);
      tr.children[k].classList.toggle("on", k === i);
      s.firstElementChild.setAttribute("aria-expanded", k === i);
    });
    if (scroll) secs[i].scrollIntoView({ behavior: "smooth" });
  }
  secs.forEach(function (s, i) {
    var h = s.firstElementChild,
      b = document.createElement("button");
    h.tabIndex = 0;
    h.setAttribute("role", "button");
    b.setAttribute("aria-label", h.textContent);
    b.innerHTML = "<span></span>";
    tr.appendChild(b);
    b.onclick = function () {
      open(i, true);
    };
    h.onclick = function () {
      open(i, true);
    };
    h.onkeydown = function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open(i, true);
      }
    };
  });
  document.querySelectorAll("header nav a").forEach(function (a) {
    a.onclick = function () {
      var i = secs.findIndex(function (s) {
        return "#" + s.id === a.getAttribute("href");
      });
      if (i > -1) open(i);
    };
  });
  open(0);
})();
