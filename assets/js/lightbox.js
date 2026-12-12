// Visor de imágenes: clic = pantalla completa, segundo clic = tamaño real.
export function initLightbox() {
    const imgs = [...document.querySelectorAll(".article img:not(.no-zoom)")]
        .filter((img) => !img.closest("a")); // si la imagen ya es un enlace, se respeta el enlace
    if (!imgs.length) return;

    const dlg = document.createElement("dialog");
    dlg.className = "lightbox";
    dlg.setAttribute("aria-label", "Imagen ampliada");
    dlg.innerHTML = `
    <button type="button" class="lb-close" aria-label="Cerrar">✕</button>
    <div class="lb-stage"><img alt=""></div>
    <p class="lb-caption"></p>`;
    document.body.append(dlg);

    const stage = dlg.querySelector(".lb-stage");
    const big = stage.querySelector("img");
    const caption = dlg.querySelector(".lb-caption");

    const open = (img) => {
        big.src = img.dataset.full || img.currentSrc || img.src; // data-full: versión de mayor calidad (opcional)
        big.alt = img.alt;
        caption.textContent = img.closest("figure")?.querySelector("figcaption")?.textContent || img.alt;
        dlg.classList.remove("zoomed");
        stage.scrollTo(0, 0);
        dlg.showModal();
    };

    const enable = (img) => {
        img.tabIndex = 0;
        img.setAttribute("role", "button");
        img.setAttribute("aria-label", `Ampliar imagen: ${img.alt || "sin descripción"}`);
        img.addEventListener("click", () => open(img));
        img.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(img); }
        });
    };

    // Solo se activa si el archivo tiene más detalle del que se muestra (o si fuerzas con class="zoom")
    imgs.forEach((img) => {
        const check = () => {
            const hayMasDetalle = img.naturalWidth > img.clientWidth + 8;
            if (hayMasDetalle || img.classList.contains("zoom")) enable(img);
        };
        img.complete ? check() : img.addEventListener("load", check, { once: true });
    });

    big.addEventListener("click", () => dlg.classList.toggle("zoomed"));        // alterna ajustar / tamaño real
    dlg.querySelector(".lb-close").addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (e) => { if (e.target === dlg || e.target === stage) dlg.close(); });
}