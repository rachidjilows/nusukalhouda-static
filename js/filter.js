const month = document.querySelector("#month");
const kind = document.querySelector("#kind");
const duration = document.querySelector("#duration");

if (month && kind && duration) {
  const cards = [...document.querySelectorAll("[data-offer]")];
  const update = () => {
    let visible = 0;
    for (const card of cards) {
      const months = card.dataset.month.split(" ");
      const days = card.dataset.days.split(" ").map(Number);
      const matchesDuration = !duration.value || days.some(day =>
        duration.value === "short" ? day <= 14 : day > 14
      );
      card.hidden = !(matchesDuration &&
        (!kind.value || kind.value === card.dataset.type) &&
        (!month.value || months.includes(month.value)));
      if (!card.hidden) visible++;
    }
    document.querySelector("#empty").hidden = visible > 0;
  };
  for (const control of [month, kind, duration]) control.addEventListener("change", update);
  update();
}
