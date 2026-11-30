// CTA flottant (v2) — inspiré du widget « Pas maintenant ? » de martketing.fr.
// Apparaît une fois le hero dépassé, se cache près de la section Contact,
// et ne revient plus pendant la session si on clique « Pas maintenant ».
import { waLink } from "../../core/config.js";

export function initPeek(){
  const peek = document.getElementById("peek");
  if(!peek) return;
  if(sessionStorage.getItem("peekClosed")){ peek.remove(); return; }
  document.getElementById("peekWa")?.setAttribute("href", waLink);
  peek.hidden = false;

  const hero = document.querySelector(".hero");
  const contact = document.getElementById("contact");
  let pastHero = false, nearContact = false, closed = false;
  const update = () => peek.classList.toggle("show", pastHero && !nearContact && !closed);

  new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting && e.boundingClientRect.top < 0; update(); }, { threshold: 0 }).observe(hero);
  if(contact) new IntersectionObserver(([e]) => { nearContact = e.isIntersecting; update(); }, { threshold: 0.05 }).observe(contact);

  document.getElementById("peekClose")?.addEventListener("click", () => {
    closed = true; update();
    sessionStorage.setItem("peekClosed", "1");
    setTimeout(() => peek.remove(), 500);
  });
}
