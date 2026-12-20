import { POSTS, postUrl, tagUrl } from "./data/site.js";

export function initArticle() {
	var slug = document.body.getAttribute("data-post");
	var section = document.body.getAttribute("data-section");
	var category = document.body.getAttribute("data-category");

	if (!slug) {
		return;
	}

	var post = null;

	for (var i = 0; i < POSTS.length; i++) {
		var p = POSTS[i];

		if (p.slug === slug && p.section === section && p.category === category) {
			post = p;
			break;
		}
	}

	renderMeta(post);
	renderToc();
	renderPostNav(post);
	wrapTables();
	addCopyButtons();
	highlightCode();
}

// Fecha y etiquetas desde POSTS (no hay que escribirlas en el HTML)
function renderMeta(post) {
	var el = document.getElementById("post-meta");
	if (!el || !post) { return; }

	var tagsHtml = "";
	var tags = post.tags || [];

	for (var i = 0; i < tags.length; i++) {
		tagsHtml += '<a class="tag" href="' + tagUrl(tags[i]) + '">' + tags[i] + '</a>';
	}

	el.innerHTML = post.date + " " + tagsHtml;
}

// Tabla de contenidos a partir de los h2/h3
function renderToc() {
	var host = document.getElementById("toc");
	var heads = document.querySelectorAll(".article h2, .article h3");

	if (!host || heads.length < 3) {
		return;
	}

	var used = [];

	for (var i = 0; i < heads.length; i++) {
		var h = heads[i];
		var id = h.id;

		if (!id) {
			var rawText = h.textContent || "";
			id = rawText.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
			id = id.replace(/^\s+|\s+$/g, ""); // trim
			id = id.replace(/[^a-z0-9]+/g, "-");
			id = id.replace(/^-|-$/g, "");
		}

		var tempId = id;
		while (arrayContains(used, tempId)) {
			tempId += "-2";
		}
		id = tempId;
		used.push(id);
		h.id = id;
	}

	var itemsHtml = "";

	for (var j = 0; j < heads.length; j++) {
		var head = heads[j];
		var isH3 = (head.tagName === "H3" || head.tagName === "h3");
		var subClass = isH3 ? ' class="toc-sub"' : "";

		itemsHtml += '<li' + subClass + '><a href="#' + head.id + '">' + head.textContent + '</a></li>';
	}

	host.innerHTML = '<details open><summary>En este artículo</summary><ul>' + itemsHtml + '</ul></details>';
}

function arrayContains(arr, val) {
	for (var i = 0; i < arr.length; i++) {
		if (arr[i] === val) {
			return true;
		}
	}
	return false;
}

// Anterior (más antiguo) / Siguiente (más nuevo) dentro de la misma categoría
function renderPostNav(post) {
	var host = document.getElementById("post-nav");
	if (!host || !post) { return; }

	var list = [];
	for (var i = 0; i < POSTS.length; i++) {
		var p = POSTS[i];
		if (p.section === post.section && p.category === post.category) {
			list.push(p);
		}
	}

	list.sort(function (a, b) {
		return a.date.localeCompare(b.date);
	});

	var index = -1;
	for (var j = 0; j < list.length; j++) {
		if (list[j].slug === post.slug) {
			index = j;
			break;
		}
	}

	function createLink(pItem, cls, label) {
		if (pItem) {
			return '<a class="' + cls + '" href="' + postUrl(pItem) + '"><small>' + label + '</small>' + pItem.title + '</a>';
		}
		return '<span></span>';
	}

	if (list.length > 1) {
		var prevPost = (index > 0) ? list[index - 1] : null;
		var nextPost = (index < list.length - 1) ? list[index + 1] : null;

		host.innerHTML = createLink(prevPost, "prev", "← Anterior") + createLink(nextPost, "next", "Siguiente →");
	}
}

function addCopyButtons() {
	var pres = document.querySelectorAll(".article pre");

	for (var i = 0; i < pres.length; i++) {
		(function (pre) {
			var btn = document.createElement("button");
			btn.type = "button";
			btn.className = "copy-btn";
			btn.textContent = "Copiar";
			btn.setAttribute("aria-label", "Copiar código");

			btn.addEventListener("click", function () {
				var codeEl = pre.querySelector("code") || pre;
				var textToCopy = codeEl.innerText || codeEl.textContent;

				if (navigator.clipboard && navigator.clipboard.writeText) {
					navigator.clipboard.writeText(textToCopy).then(function () {
						btn.textContent = "Copiado";
					}).catch(function () {
						btn.textContent = "Error";
					});
				} else {
					btn.textContent = "Error";
				}

				setTimeout(function () {
					btn.textContent = "Copiar";
				}, 1500);
			});

			var wrap = document.createElement("div");
			wrap.className = "code-block";
			pre.parentNode.insertBefore(wrap, pre);
			// Oculta el botón mientras haces scroll y lo muestra, de vuelta en la esquina, cuando el texto se detiene
			var timer = null;
			pre.addEventListener("scroll", function () {
				btn.classList.add("is-hidden");
				clearTimeout(timer);
				timer = setTimeout(function () {
					btn.classList.remove("is-hidden");
				}, 150);
			});
			wrap.appendChild(pre);
			wrap.appendChild(btn);
		})(pres[i]);
	}
}

var PRISM = "https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/";

function loadScript(src, callback, errorCallback) {
	var s = document.createElement("script");
	s.src = src;
	s.onload = function () {
		if (callback) { callback(); }
	};
	s.onerror = function () {
		if (errorCallback) { errorCallback(); }
	};
	document.head.appendChild(s);
}

// Prism se carga solo si hay bloques <code class="language-xxx">.
function highlightCode() {
	if (!document.querySelector('.article code[class*="language-"]')) { return; }

	window.Prism = { manual: true };

	loadScript(PRISM + "components/prism-core.min.js", function () {
		loadScript(PRISM + "plugins/autoloader/prism-autoloader.min.js", function () {
			if (window.Prism && window.Prism.plugins && window.Prism.plugins.autoloader) {
				window.Prism.plugins.autoloader.languages_path = PRISM + "components/";
				window.Prism.highlightAll();
			}
		});
	});
}


/*
// Envuelve cada tabla en un contenedor con scroll horizontal propio
function wrapTables() {
	var tables = document.querySelectorAll(".article table");

	for (var i = 0; i < tables.length; i++) {
		var t = tables[i];
		if (t.parentNode.classList.contains("table-scroll")) { continue; }

		var wrap = document.createElement("div");
		wrap.className = "table-scroll";
		t.parentNode.insertBefore(wrap, t);
		wrap.appendChild(t);
	}
}
*/