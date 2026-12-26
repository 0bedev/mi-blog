// ÚNICA FUENTE DE VERDAD: menú, tarjetas, listados y migas salen de aquí.
export const ROOT = new URL("../../../", import.meta.url).href; // raíz del sitio

export const SITE = {
	name: "0bedev",

	sections:
		[
			{
				id: "proyectos",
				title: "Mis proyectos",
				icon: "⚙︎",
				description: "Proyectos, experimentos y cosas que estoy construyendo.",
				categories:
					[
					]
			},
			{
				id: "documentacion",
				title: "Documentación",
				icon: "▤",
				description: "Notas y documentación técnica.",
				categories:
					[
						{ slug: "linux", title: "Linux" },
					]

			},

			{
				id: "tutos",
				title: "Tutos",
				icon: "▶",
				description: "Tutoriales paso a paso.",
				categories:
					[
						{ slug: "linux", title: "Linux" },
					]
			},

			{
				id: "guias",
				title: "Guías",
				icon: "☷",
				description: "Procedimientos y referencias.",
				categories:
					[
						{ slug: "android", title: "Android" },
						{ slug: "linux", title: "Linux" },
					]
			},
		],
};

// Un artículo nuevo = crear su .html + añadir un objeto aquí.
export const POSTS =
	[
		{
			section: "tutos", category: "linux", slug: "install_artix_linux_base_runit",
			title: "Instalar Artix linux base con runit", description: "Como instalar Artix linux con el sistema de inicio runit",
			date: "2026-12-07", tags: ["linux", "terminal", "runit"]
		},

		{
			section: "tutos", category: "linux", slug: "config_and_install_pipewire",
			title: "Instalar y configurar Pipewire", description: "Como hacerlo funcionar",
			date: "2026-12-07", tags: ["linux", "terminal"]
		},

		{
			section: "guias", category: "android", slug: "android-studio",
			title: "Android Studio New Project", description: "Entender la estructura de un proyecto.",
			date: "2026-10-31", tags: ["poo", "programacion", "android"]
		},

		{
			section: "documentacion", category: "linux", slug: "cfdisk",
			title: "cfdisk", description: "Documentacion de la herramienta cfdisk",
			date: "2026-12-17", tags: ["terminal", "linux"]
		},

		{
			section: "tutos", category: "linux", slug: "zsh_and_oh_my_zsh_with_plugins",
			title: "zsh y oh my zsh con plugins", description: "Instalar y personalizar zsh.",
			date: "2026-12-17", tags: ["terminal", "linux"]
		},

		{
			section: "tutos", category: "linux", slug: "install_niri_in_artix",
			title: "Instalar gestor de ventanas niri en Artix", description: "Instalar, configurar y personalizar.",
			date: "2026-12-18", tags: ["terminal", "linux"]
		},

		{
			section: "guias", category: "linux", slug: "preparing_artix_for_graphical",
			title: "Preparar Artix Linux para un entorno gráfico", description: "Preparar una instalación base de artix y revisar drivers antes de instalar un entorno gráfico.",
			date: "2026-12-18", tags: ["terminal", "linux", "hardware"]
		},

	];



export function sectionUrl(s) {
	return ROOT + "pages/" + s.id + "/";
}

export function categoryUrl(s, c) {
	return ROOT + "pages/" + s.id + "/" + c.slug + "/";
}

export function postUrl(p) {
	return ROOT + "pages/" + p.section + "/" + p.category + "/" + p.slug + ".html";
}

export function getSection(id) {
	var sections = SITE.sections;
	for (var i = 0; i < sections.length; i++) {
		if (sections[i].id === id) {
			return sections[i];
		}
	}
	return null;
}

export function getCategory(s, slug) {
	if (s && s.categories) {
		var categories = s.categories;
		for (var i = 0; i < categories.length; i++) {
			if (categories[i].slug === slug) {
				return categories[i];
			}
		}
	}
	return null;
}

export function searchUrl() {
	return ROOT + "buscar.html";
}

export function tagUrl(t) {
	return ROOT + "buscar.html?tag=" + encodeURIComponent(t);
}