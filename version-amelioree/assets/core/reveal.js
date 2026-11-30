// Animation d'apparition au scroll pour tout élément marqué [data-reveal].
// v2 : les éléments ajoutés plus tard (changement de langue, filtres, re-rendu d'une section)
// sont aussi observés grâce à un MutationObserver — sinon ils restaient invisibles.
// Les enfants d'un même parent apparaissent en cascade (léger décalage).
export function initReveal(){
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if(e.isIntersecting){
        const el = e.target;
        el.classList.add("in");
        io.unobserve(el);
        // Retire le décalage une fois apparu, pour ne pas ralentir les effets de survol
        setTimeout(() => { el.style.transitionDelay = ""; }, 1200);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

  function watch(el){
    if(el.classList.contains("in") || el.dataset.revealWatched) return;
    el.dataset.revealWatched = "1";
    if(reduce){ el.classList.add("in"); return; }
    // Cascade : index parmi les frères [data-reveal] du même parent
    const sibs = el.parentElement ? [...el.parentElement.children].filter(c => c.hasAttribute("data-reveal")) : [];
    const i = Math.max(0, sibs.indexOf(el));
    if(!el.style.transitionDelay) el.style.transitionDelay = Math.min(i, 6) * 70 + "ms";
    io.observe(el);
  }

  document.querySelectorAll("[data-reveal]").forEach(watch);

  new MutationObserver(muts => {
    muts.forEach(m => m.addedNodes.forEach(n => {
      if(n.nodeType !== 1) return;
      if(n.hasAttribute("data-reveal")) watch(n);
      n.querySelectorAll?.("[data-reveal]").forEach(watch);
    }));
  }).observe(document.body, { childList: true, subtree: true });
}
