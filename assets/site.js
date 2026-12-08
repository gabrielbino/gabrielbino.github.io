// Borda no topo ao rolar + lightbox da galeria.
(() => {
  const bar = document.querySelector(".topbar");
  if (bar) {
    const onScroll = () => bar.classList.toggle("scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  const shots = document.querySelectorAll(".gallery button");
  if (!shots.length) return;
  const dlg = document.createElement("dialog");
  dlg.className = "lightbox";
  dlg.innerHTML = '<button class="close" aria-label="Fechar">×</button><img alt=""><p></p>';
  document.body.appendChild(dlg);
  const img = dlg.querySelector("img");
  const cap = dlg.querySelector("p");
  shots.forEach((b) => {
    b.addEventListener("click", () => {
      const i = b.querySelector("img");
      img.src = i.currentSrc || i.src;
      img.alt = i.alt;
      cap.textContent = b.closest("figure")?.querySelector("figcaption")?.textContent || "";
      dlg.showModal();
    });
  });
  dlg.addEventListener("click", (e) => { if (e.target !== img) dlg.close(); });
})();
