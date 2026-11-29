const fileInput = document.querySelector("#file");
const fields = document.querySelector("#fields");
const save = document.querySelector("#save");
const statusLine = document.querySelector("[role=status]");
let page;
fileInput.addEventListener("change", async () => {
  fields.replaceChildren();
  save.disabled = true;
  statusLine.textContent = "";
  const file = fileInput.files[0];
  if (!file) return;
  page = new DOMParser().parseFromString(await file.text(), "text/html");
  const main = page.querySelector("main");
  if (!main) {
    statusLine.textContent =
      "Bitte wähle eine Inhaltsseite im Ordner ar oder fr.";
    return;
  }
  const walker = page.createTreeWalker(main, NodeFilter.SHOW_TEXT);
  let text;
  while ((text = walker.nextNode())) {
    if (!text.textContent.trim() || text.parentElement.closest("script,style"))
      continue;
    const target = text;
    const label = document.createElement("label");
    const input = document.createElement("textarea");
    label.textContent = text.textContent.trim().slice(0, 48);
    input.dir = "auto";
    input.rows = text.length > 100 ? 3 : 1;
    input.value = target.textContent.trim();
    input.addEventListener("input", () => (target.textContent = input.value));
    label.append(input);
    fields.append(label);
  }
  save.disabled = false;
});
save.addEventListener("click", () => {
  const blob = new Blob(["<!doctype html>\n", page.documentElement.outerHTML], {
    type: "text/html;charset=utf-8",
  });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = fileInput.files[0].name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  statusLine.textContent =
    "Ersetze die ursprüngliche Datei durch den Download.";
});
