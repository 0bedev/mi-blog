export function initTheme() {
    var themeToggle = document.getElementById("themeToggle");
    
    if (themeToggle) {
        themeToggle.addEventListener("click", function() {
            var currentTheme = document.documentElement.getAttribute("data-theme");
            var next;

            if (currentTheme === "dark") {
                next = "light";
            } else {
                next = "dark";
            }

            document.documentElement.setAttribute("data-theme", next);

            try {
                localStorage.setItem("theme", next);
            } catch (e) {
                // Manejo silencioso si localStorage está desactivado
            }
        });
    }
}