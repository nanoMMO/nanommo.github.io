// Text with `data-fault` shows that text on each second visit of the reader.
(() => {
  const visits = "docs-fault-visits";
  const count = () => {
    try {
      const before = Number(localStorage.getItem(visits)) || 0;
      localStorage.setItem(visits, String(before + 1));
      return before;
    } catch {
      return 0; // storage is off, which makes each visit the first
    }
  };
  document$.subscribe(() => {
    const texts = document.querySelectorAll("[data-fault]");
    if (texts.length === 0 || count() % 2 === 0) return;
    for (const text of texts) text.textContent = text.dataset.fault;
  });
})();
