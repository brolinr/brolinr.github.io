const links = [...document.querySelectorAll(".desk .nav")];
const sections = links.map((a) => document.querySelector(a.getAttribute("href")));
function spy() {
  let current = 0;
  sections.forEach((s, i) => {
    if (s.getBoundingClientRect().top < innerHeight * 0.2) current = i;
  });
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) current = links.length - 1;
  links.forEach((a, i) => {
    a.classList.toggle("active", i === current);
    if (i === current) a.setAttribute("aria-current", "true");
    else a.removeAttribute("aria-current");
  });
}
addEventListener("scroll", spy, { passive: true });
addEventListener("resize", spy);
spy();

// Phone: keep the newly opened section's title in view
document.querySelectorAll('.phone input[name="sec"]').forEach((radio) => {
  radio.addEventListener("change", () => {
    radio.parentElement.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
