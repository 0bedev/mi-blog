import { SITE } from "../data/site.js";

export function renderFooter() {
	const host = document.getElementById("site-footer");

	if (!host) {
		return;
	}

	host.innerHTML = `
    <footer class="site-footer">
      	<div class="container">
        	<p>
        		© ${new Date().getFullYear()} ${SITE.name}. Sitio construido puramente con HTML, CSS y JavaScript :3
        	</p>
      	</div>
    </footer>`;
}
