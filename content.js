// SludgeWorm™ v0.2
// Safer prototype: hides only smaller sludge blocks, not the whole page.

const sludgeTerms = [
  "ai overview",
  "people also ask",
  "sponsored",
  "related searches",
  "things to know",
  "from sources across the web",
  "generative ai",
  "popular products"
];

function isSludge(text) {
  const lower = text.toLowerCase();
  return sludgeTerms.some(term => lower.includes(term));
}

function compostSludge() {
  const candidates = document.querySelectorAll("div, section, aside");

  candidates.forEach(node => {
    const text = node.innerText || "";

    if (text.length < 5) return;
    if (text.length > 800) return;

    if (isSludge(text)) {
      node.style.display = "none";
      node.setAttribute("data-sludgeworm", "composted");
    }
  });

  console.log("SludgeWorm™ v0.2 compost pass complete.");
}

compostSludge();

const observer = new MutationObserver(() => {
  compostSludge();
});

observer.observe(document.body, {
  childList: true,
  subtree: true
});