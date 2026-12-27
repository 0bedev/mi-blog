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
				id: "guias-practicas",
				title: "Guías prácticas",
				icon: "☷",
				description: "Procedimientos y referencias paso a paso.",
				categories:
					[
						{ slug: "android", title: "Android" },
						{ slug: "linux", title: "Linux" },
					]
			},

			{
				id: "guias-estudio",
				title: "Guías de estudio",
				icon: "◎",
				description: "Rutas de aprendizaje organizadas por pasos.",
				categories:
					[
						{ slug: "redes", title: "Guía de redes" },
					]
			},
		],
};

// Índice cargado desde assets/data/posts.json.
export var POSTS = [];

export async function loadPosts() {
	if (POSTS.length) { return POSTS; }

	try {
		var response = await fetch(new URL("../../data/posts.json", import.meta.url), { cache: "no-cache" });
		if (!response.ok) { throw new Error("No se pudo cargar posts.json: " + response.status); }
		var data = await response.json();
		POSTS.push.apply(POSTS, Array.isArray(data) ? data : (data.posts || []));
	} catch (error) {
		console.error(error);
	}

	return POSTS;
}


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