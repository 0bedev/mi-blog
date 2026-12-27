import { renderHeader } from "./components/header.js";
import { renderFooter } from "./components/footer.js";
import { initTheme } from "./theme.js";
import { renderPage } from "./lists.js";
import { initSearch } from "./search.js";
import { initArticle } from "./article.js";
import { initLightbox } from "./lightbox.js";
import { loadPosts } from "./data/site.js";


async function init() {
	await loadPosts();
	renderHeader();   // primero: crea los botones que usan los demás módulos
	renderFooter();   // crea el pie de pagina
	initTheme();      // cambiar tema
	renderPage();     // inicio, secciones, categorías, migas
	initSearch();     // buscar.html
	initArticle();    // artículos: meta, índice, anterior/siguiente, código
	initLightbox();   // visor de imágenes
}

init();
