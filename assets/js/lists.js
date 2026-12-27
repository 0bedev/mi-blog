import { SITE, POSTS, ROOT, sectionUrl, categoryUrl, postUrl, getSection, getCategory } from "./data/site.js";

function $(id) {
	return document.getElementById(id);
}

function byDate(a, b) {
	return b.date.localeCompare(a.date);
}

export function postCard(p) {
	var tagsHtml = "";
	var tags = p.tags || [];

	for (var i = 0; i < tags.length; i++) {
		tagsHtml += '<span class="tag">' + tags[i] + '</span>';
	}

	return '<a class="card" href="' + postUrl(p) + '">' +
		'<h3>' + p.title + '</h3>' +
		'<p>' + p.description + '</p>' +
		'<small>' + p.date + '</small>' + tagsHtml +
		'</a>';
}

// Pinta posts de a poco con un botón "Mostrar más".
export function renderPosts(el, list, size, emptyMsg) {
	if (typeof size === "undefined") { size = 6; }
	if (typeof emptyMsg === "undefined") { emptyMsg = "Aún no hay contenido aquí."; }

	var items = list.slice();
	items.sort(byDate);

	var nextEl = el.nextElementSibling;
	if (nextEl && nextEl.classList.contains("load-more")) {
		if (nextEl.parentNode) {
			nextEl.parentNode.removeChild(nextEl);
		}
	}

	if (items.length === 0) {
		el.innerHTML = '<p class="empty">' + emptyMsg + '</p>';
		return;
	}

	el.innerHTML = "";
	var shown = 0;

	var btn = document.createElement("button");
	btn.type = "button";
	btn.className = "load-more";

	function more() {
		var chunk = items.slice(shown, shown + size);
		var html = "";
		for (var i = 0; i < chunk.length; i++) {
			html += postCard(chunk[i]);
		}
		el.insertAdjacentHTML("beforeend", html);

		shown = Math.min(shown + size, items.length);
		btn.hidden = shown >= items.length;
		btn.textContent = "Mostrar más (" + (items.length - shown) + ")";
	}

	btn.addEventListener("click", more);

	if (el.parentNode) {
		el.parentNode.insertBefore(btn, el.nextSibling);
	}

	more();
}

export function renderPage() {
	var sid = document.body.getAttribute("data-section");
	var cslug = document.body.getAttribute("data-category");

	var section = getSection(sid);
	var category = getCategory(section, cslug);

	// Inicio: tarjetas de secciones + últimos posts
	var sectionCards = $("section-cards");
	if (sectionCards) {
		var htmlSections = "";
		for (var i = 0; i < SITE.sections.length; i++) {
			var s = SITE.sections[i];
			htmlSections += '<a class="card" href="' + sectionUrl(s) + '">' +
				'<span class="card-icon" aria-hidden="true">' +
				s.icon +
				'</span>' +
				'<h3>' +
				s.title +
				'</h3><p>' +
				s.description +
				'</p></a>';
		}
		sectionCards.innerHTML = htmlSections;
	}

	var studyGuidesHome = $("study-guides-home");
	if (studyGuidesHome) {
		var studySection = getSection("guias-estudio");
		var guideHtml = "";

		if (studySection) {
			for (var g = 0; g < studySection.categories.length; g++) {
				var guide = studySection.categories[g];
				var guidePostCount = 0;

				for (var p = 0; p < POSTS.length; p++) {
					if (POSTS[p].section === studySection.id && POSTS[p].category === guide.slug) {
						guidePostCount++;
					}
				}

				guideHtml += '<a class="card" href="' + categoryUrl(studySection, guide) + '">' +
					'<span class="eyebrow">RUTA DE ESTUDIO</span>' +
					'<h3>' + guide.title + '</h3>' +
					'<p>Aprende paso a paso con ' + guidePostCount + ' artículos.</p>' +
					'<small>Ver la guía →</small>' +
					'</a>';
			}
		}

		studyGuidesHome.innerHTML = guideHtml;
	}

	var latestPosts = $("latest-posts");
	if (latestPosts) {
		var recentPosts = [];
		for (var r = 0; r < POSTS.length; r++) {
			if (POSTS[r].section !== "guias-estudio") {
				recentPosts.push(POSTS[r]);
			}
		}
		renderPosts(latestPosts, recentPosts, 4);
	}

	// Página de sección: categorías + posts
	var pageTitle = $("page-title");
	var pageDesc = $("page-desc");
	var categoryCards = $("category-cards");
	var postList = $("post-list");

	if (pageTitle && section && !category) {
		pageTitle.textContent = section.title;

		if (pageDesc) {
			pageDesc.textContent = section.description;
		}

		document.title = section.title + " · " + SITE.name;

		if (categoryCards) {
			var htmlCategories = "";

			for (var j = 0; j < section.categories.length; j++) {
				var c = section.categories[j];
				htmlCategories += '<a class="card" href="' + categoryUrl(section, c) + '"><h3>' + c.title + '</h3></a>';
			}

			categoryCards.innerHTML = htmlCategories;
		}

		var sectionPosts = [];
		for (var k = 0; k < POSTS.length; k++) {
			if (POSTS[k].section === sid) {
				sectionPosts.push(POSTS[k]);
			}
		}
		if (postList) { renderPosts(postList, sectionPosts, 9); }
	}

	// Página de categoría: posts
	if (pageTitle && category) {
		pageTitle.textContent = category.title;

		if (pageDesc) {
			pageDesc.textContent = section.title + " · " + category.title;
		}

		document.title = category.title + " · " + section.title + " · " + SITE.name;

		var categoryPosts = [];
		for (var m = 0; m < POSTS.length; m++) {
			if (POSTS[m].section === sid && POSTS[m].category === cslug) {
				categoryPosts.push(POSTS[m]);
			}
		}
		if (postList) {
			var categoryPageSize = sid === "guias-estudio" ? categoryPosts.length : 9;
			renderPosts(postList, categoryPosts, categoryPageSize);
		}
	}

	// Migas de pan (secciones, categorías y artículos)
	var crumbs = $("breadcrumbs");
	if (crumbs && section) {
		var parts = [
			'<a href="' + ROOT + '">Inicio</a>',
			'<a href="' + sectionUrl(section) + '">' + section.title + '</a>'
		];

		if (category) {
			parts.push('<a href="' + categoryUrl(section, category) + '">' + category.title + '</a>');
		}

		crumbs.innerHTML = parts.join("<span>›</span>");
	}
}