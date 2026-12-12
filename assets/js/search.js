import { POSTS } from "./data/site.js";
import { renderPosts } from "./lists.js";

// Ignora tildes y mayúsculas
function norm(s) {
    if (!s) { return ""; }
    return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

export function initSearch() {
    var input = document.getElementById("q");
    if (!input) { return; }

    var chips = document.getElementById("tag-chips");
    var count = document.getElementById("result-count");
    var out = document.getElementById("results");

    var params = new URLSearchParams(location.search);
    var tag = params.get("tag") || "";
    input.value = params.get("q") || "";

    // Obtener todas las etiquetas únicas y ordenarlas sin usar Set ni flatMap
    var allTags = [];
    for (var i = 0; i < POSTS.length; i++) {
        var postTags = POSTS[i].tags || [];
        for (var j = 0; j < postTags.length; j++) {
            var currentTag = postTags[j];
            var exists = false;
            for (var k = 0; k < allTags.length; k++) {
                if (allTags[k] === currentTag) {
                    exists = true;
                    break;
                }
            }
            if (!exists) {
                allTags.push(currentTag);
            }
        }
    }
    allTags.sort();

    function run() {
        var rawTerms = norm(input.value).split(/\s+/);
        var terms = [];
        for (var i = 0; i < rawTerms.length; i++) {
            if (rawTerms[i]) {
                terms.push(rawTerms[i]);
            }
        }

        var list = [];
        for (var i = 0; i < POSTS.length; i++) {
            var p = POSTS[i];
            var pTags = p.tags || [];

            // Filtrar por etiqueta si existe
            var matchesTag = true;
            if (tag) {
                var hasTag = false;
                for (var j = 0; j < pTags.length; j++) {
                    if (pTags[j] === tag) {
                        hasTag = true;
                        break;
                    }
                }
                if (!hasTag) {
                    matchesTag = false;
                }
            }

            if (!matchesTag) {
                continue;
            }

            // Construir texto completo para buscar términos
            var fullText = p.title + " " + p.description;
            for (var k = 0; k < pTags.length; k++) {
                fullText += " " + pTags[k];
            }
            var normText = norm(fullText);

            // Comprobar que coincidan todos los términos de búsqueda
            var matchesTerms = true;
            for (var m = 0; m < terms.length; m++) {
                if (normText.indexOf(terms[m]) === -1) {
                    matchesTerms = false;
                    break;
                }
            }

            if (matchesTerms) {
                list.push(p);
            }
        }

        // Renderizar chips de etiquetas
        if (chips) {
            var chipsHtml = "";
            for (var n = 0; n < allTags.length; n++) {
                var t = allTags[n];
                var isActive = (t === tag);
                var activeClass = isActive ? " active" : "";
                var ariaPressed = isActive ? "true" : "false";

                chipsHtml += '<button type="button" class="tag' + activeClass + '" data-tag="' + t + '" aria-pressed="' + ariaPressed + '">' + t + '</button>';
            }
            chips.innerHTML = chipsHtml;
        }

        // Mostrar contador de resultados
        if (count) {
            var suffix = (list.length === 1) ? "" : "s";
            count.textContent = list.length + " resultado" + suffix;
        }

        renderPosts(out, list, 10, "Sin resultados. Prueba otras palabras o quita la etiqueta.");

        // Actualizar URL
        var qParams = new URLSearchParams();
        var queryValue = input.value.replace(/^\s+|\s+$/g, ""); // Equivalente a .trim()
        if (queryValue) {
            qParams.set("q", queryValue);
        }
        if (tag) {
            qParams.set("tag", tag);
        }

        var queryString = qParams.toString();
        var newUrl = location.pathname + (queryString ? "?" + queryString : "");
        history.replaceState(null, "", newUrl);
    }

    input.addEventListener("input", run);

    if (chips) {
        chips.addEventListener("click", function (e) {
            var target = e.target;
            var btn = null;

            if (target.closest) {
                btn = target.closest("[data-tag]");
            } else {
                while (target && target !== chips) {
                    if (target.getAttribute && target.getAttribute("data-tag")) {
                        btn = target;
                        break;
                    }
                    target = target.parentNode;
                }
            }

            if (!btn) { return; }

            var btnTag = btn.getAttribute("data-tag");
            tag = (tag === btnTag) ? "" : btnTag;
            run();
        });
    }

    run();
}