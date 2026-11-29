const form = document.querySelector("[data-inquiry]");
if (form) {
  const program = form.elements.namedItem("program");
  const initial = new URLSearchParams(location.search).get("program");
  if ([...program.options].some((option) => option.value === initial))
    program.value = initial;
  form.querySelector("button[type=submit]").disabled = false;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const fields = new FormData(form);
    const ar = document.documentElement.lang === "ar";
    const title = program.selectedOptions[0].textContent.trim();
    const subject = (ar ? "استفسار — " : "Demande — ") + title;
    const body = [
      fields.get("name"),
      fields.get("email"),
      title,
      "",
      fields.get("message"),
    ].join("\r\n");
    form.querySelector("[role=status]").textContent = ar
      ? "أرسل المسودة من تطبيق البريد. إذا لم يفتح، تواصل مع الوكالة عبر واتساب."
      : "Envoyez le brouillon depuis votre messagerie. Si elle ne s’ouvre pas, contactez l’agence sur WhatsApp.";
    location.href =
      "mailto:nusukalhouda@gmail.com?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);
  });
}

if (form) {
  const alternate = document.querySelector("a.language-option");
  const program = form.elements.namedItem("program");
  function syncLanguageLink() {
    const target = new URL(alternate.href);
    if (program.value) target.searchParams.set("program", program.value);
    else target.searchParams.delete("program");
    alternate.href = target.href;
  }
  syncLanguageLink();
  program.addEventListener("change", syncLanguageLink);
}
