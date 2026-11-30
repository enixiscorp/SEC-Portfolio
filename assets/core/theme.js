// Gestion du toggle Dark / Light
// Le thème est stocké dans localStorage et appliqué sur <html data-theme>.

export function initTheme(){
  const saved = localStorage.getItem("theme") || "dark";
  applyTheme(saved);

  document.querySelectorAll(".nav-theme").forEach(btn => {
    btn.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
      applyTheme(next);
      localStorage.setItem("theme", next);
    });
  });
}

function applyTheme(theme){
  document.documentElement.setAttribute("data-theme", theme);
  // Met à jour le fond des sections "light" qui utilisent var(--bg-light)
  // — géré automatiquement via CSS variables
}
