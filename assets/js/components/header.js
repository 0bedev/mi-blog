import { SITE, ROOT, sectionUrl, categoryUrl } from "../data/site.js";

export function renderHeader() {
	const host = document.getElementById("site-header");

	if (!host) {
		return;
	}

	const current = document.body.dataset.section;
	const page = document.body.dataset.page;

	const dropdowns = SITE.sections.map((s) => `
    <li class="nav-dropdown${s.id === current ? " active" : ""}">

		<button type="button" aria-expanded="false" aria-haspopup="true">
			${s.title} 
			<span class="dropdown-arrow" aria-hidden="true">
				⌄
			</span>
		</button>

		<div class="submenu">
			<a href="${sectionUrl(s)}">
				Ver ${s.title}
			</a>

			<div class="submenu-divider">
			
			</div>
			
			${s.categories.map((c) => `<a href="${categoryUrl(s, c)}">${c.title}</a>`).join("")}
		</div>

    </li>
    `).join("");


	host.innerHTML = `
  	<header class="site-header">
  
		<div class="header-inner">
			<a class="logo" href="${ROOT}">
				${SITE.name}
			</a>

			<button class="menu-toggle" id="menuToggle" type="button" aria-label="Abrir menú" aria-expanded="false" aria-controls="mainNavigation">
				☰
			</button>

			<nav class="main-navigation" id="mainNavigation" aria-label="Principal">

				<ul>
					<li>
						<a class="nav-link" href="${ROOT}"${page === "home" ? ' aria-current="page"' : ""}>
							Inicio
						</a>
					</li>

					${dropdowns}

					<li>
						<a class="nav-link" href="${ROOT}buscar.html"${page === "search" ? ' aria-current="page"' : ""}>
							Buscar
						</a>
					</li>
				</ul>
			</nav>

			<button class="theme-toggle" id="themeToggle" type="button" aria-label="Cambiar tema">◐</button>
		</div>
  	</header>
  	`;

	initMenu();
}


function initMenu() {
	const toggle = document.getElementById("menuToggle");
	const nav = document.getElementById("mainNavigation");
	const dropdowns = [...document.querySelectorAll(".nav-dropdown")];

	toggle.addEventListener("click", () => {
		toggle.setAttribute("aria-expanded", nav.classList.toggle("open"));
	});

	const closeAll = (except) => dropdowns.forEach((dd) => {
		if (dd === except) return;
		dd.classList.remove("open");
		dd.querySelector("button").setAttribute("aria-expanded", "false");
	});

	dropdowns.forEach((dd) => {
		const btn = dd.querySelector("button");

		btn.addEventListener("click", (e) => {
			e.stopPropagation();
			closeAll(dd);
			btn.setAttribute("aria-expanded", dd.classList.toggle("open"));
		});
		dd.addEventListener("mouseenter", () => {
			if (window.innerWidth > 850) closeAll(dd);
		});
	});

	document.addEventListener("click", () => closeAll());
	document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeAll(); });
}
