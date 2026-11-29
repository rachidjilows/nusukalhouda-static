const button = document.querySelector(".menu-trigger");
const nav = document.querySelector("#primary-navigation");
if (button && nav) {
  const bar = button.closest(".bar");
  const compact = matchMedia("(max-width: 820px)");
  function setOpen(open) {
    button.setAttribute("aria-expanded", String(open));
    nav.hidden = compact.matches && !open;
  }
  function sync() {
    button.hidden = !compact.matches;
    setOpen(false);
  }
  sync();
  compact.addEventListener("change", sync);
  button.addEventListener("click", () => setOpen(nav.hidden));
  document.addEventListener("click", event => {
    if (!bar.contains(event.target)) setOpen(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && compact.matches && !nav.hidden) {
      setOpen(false);
      button.focus();
    }
  });
  bar.addEventListener("focusout", event => {
    if (!bar.contains(event.relatedTarget)) setOpen(false);
  });
}
