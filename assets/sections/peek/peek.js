// Bulle WhatsApp flottante — apparaît après défilement du hero
// "Pas maintenant" la cache pour toute la visite (sessionStorage)
import { waLink } from "../../core/config.js";

export function initPeek(){
  // Ne pas réafficher si l'utilisateur a cliqué "Pas maintenant" durant cette visite
  if(sessionStorage.getItem("peek-dismissed") === "1") return;

  const peek = document.createElement("div");
  peek.className = "peek hidden";
  peek.setAttribute("aria-live", "polite");
  peek.innerHTML = `
    <a class="peek-bubble" id="peekBubble" href="${waLink}" target="_blank" rel="noopener">
      <div class="peek-avatar">
        <img src="assets/img/logo-avatar.jpg" alt="Edem Cyrille">
      </div>
      <div class="peek-text">
        <p class="peek-title">Un process qui grince ?</p>
        <span class="peek-cta">
          Parlons-en sur WhatsApp →
        </span>
      </div>
    </a>
    <button class="peek-dismiss" id="peekDismiss" aria-label="Fermer la suggestion">Pas maintenant</button>`;
  document.body.appendChild(peek);

  const bubble  = peek.querySelector("#peekBubble");
  const dismiss = peek.querySelector("#peekDismiss");

  // Apparaît quand l'utilisateur dépasse le hero (~100vh)
  let shown = false;
  function onScroll(){
    if(shown) return;
    if(window.scrollY > window.innerHeight * 0.9){
      shown = true;
      peek.classList.remove("hidden");
      setTimeout(() => {
        bubble.classList.add("visible");
        dismiss.classList.add("visible");
      }, 100);
      window.removeEventListener("scroll", onScroll);
    }
  }
  window.addEventListener("scroll", onScroll, { passive:true });

  // "Pas maintenant"
  dismiss.addEventListener("click", () => {
    peek.classList.add("hidden");
    sessionStorage.setItem("peek-dismissed", "1");
  });
}
