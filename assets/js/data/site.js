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
			section: "guias-practicas", category: "android", slug: "android-studio",
			title: "Android Studio New Project", description: "Entender la estructura de un proyecto.",
			date: "2026-10-31", tags: ["poo", "programacion", "android"]
		},

		{
			section: "documentacion", category: "linux", slug: "cfdisk",
			title: "cfdisk", description: "Documentacion de la herramienta cfdisk",
			date: "2026-12-17", tags: ["terminal", "linux"]
		},

		{
			section: "guias-estudio", category: "redes", slug: "01-que-es-una-red",
			title: "01. ¿Qué es una red informática?", description: "Conceptos iniciales: dispositivos, conexiones, datos y diferencia entre una red e Internet.",
			date: "2026-12-26", tags: ["redes", "fundamentos"]
		},
		{
			section: "guias-estudio", category: "redes", slug: "02-tipos-de-redes",
			title: "02. Tipos de redes según su alcance", description: "PAN, LAN, WLAN, MAN y WAN: cómo se agrupan las redes y qué significan estas siglas.",
			date: "2026-12-26", tags: ["redes", "LAN", "WAN"]
		},
		{
			section: "guias-estudio", category: "redes", slug: "03-topologias-de-red",
			title: "03. Topologías de red", description: "Las formas físicas y lógicas en que se conectan los dispositivos de una red.",
			date: "2026-12-26", tags: ["redes", "topología"]
		},
		{
			section: "guias-estudio", category: "redes", slug: "04-componentes-de-una-red",
			title: "04. Componentes básicos de una red", description: "Qué hacen las tarjetas de red, switches, routers, puntos de acceso y otros equipos.",
			date: "2026-12-26", tags: ["redes", "hardware"]
		},
		{
			section: "guias-estudio", category: "redes", slug: "05-modelos-osi-y-tcp-ip",
			title: "05. Los modelos OSI y TCP/IP", description: "Una forma ordenada de entender las funciones que intervienen al comunicar dispositivos.",
			date: "2026-12-26", tags: ["redes", "protocolos", "OSI"]
		},
		{
			section: "guias-estudio", category: "redes", slug: "06-direcciones-mac-e-ip",
			title: "06. Direcciones MAC e IP", description: "Qué identifica cada dirección y por qué las redes necesitan ambas.",
			date: "2026-12-26", tags: ["redes", "MAC", "IP"]
		},
		{
			section: "guias-estudio", category: "redes", slug: "07-direcciones-ipv4-e-ipv6",
			title: "07. Direcciones IPv4 e IPv6", description: "Formato, usos y diferencias entre las dos versiones del protocolo IP.",
			date: "2026-12-26", tags: ["redes", "IPv4", "IPv6"]
		},
		{
			section: "guias-estudio", category: "redes", slug: "08-subredes-mascaras-y-cidr",
			title: "08. Subredes, máscaras y CIDR", description: "Cómo interpretar prefijos, calcular redes IPv4 sencillas y distinguir direcciones locales.",
			date: "2026-12-26", tags: ["redes", "subredes", "CIDR"]
		},
		{
			section: "guias-estudio", category: "redes", slug: "09-arp-y-vecinos-de-red",
			title: "09. ARP y la resolución de direcciones", description: "Cómo un equipo descubre la dirección MAC del siguiente dispositivo en una LAN IPv4.",
			date: "2026-12-26", tags: ["redes", "ARP", "Ethernet"]
		},
		{
			section: "guias-estudio", category: "redes", slug: "10-puerta-de-enlace-y-enrutamiento",
			title: "10. Puerta de enlace y enrutamiento", description: "Cómo se reenvían paquetes entre redes y cómo leer las rutas básicas en Linux.",
			date: "2026-12-26", tags: ["redes", "routing", "IP"]
		},
		{
			section: "guias-estudio", category: "redes", slug: "11-dhcp-configuracion-automatica",
			title: "11. DHCP: configuración automática", description: "Cómo un cliente obtiene una dirección IP y otros parámetros de red.",
			date: "2026-12-26", tags: ["redes", "DHCP", "IPv4"]
		},
		{
			section: "guias-estudio", category: "redes", slug: "12-dns-resolucion-de-nombres",
			title: "12. DNS: resolución de nombres", description: "Cómo se consultan los registros DNS para encontrar servicios por su nombre.",
			date: "2026-12-26", tags: ["redes", "DNS", "Internet"]
		},
		{
			section: "guias-estudio", category: "redes", slug: "13-tcp-udp-y-puertos",
			title: "13. TCP, UDP y puertos", description: "Cómo el transporte comunica procesos y permite que múltiples servicios compartan una dirección IP.",
			date: "2026-12-26", tags: ["redes", "TCP", "UDP"]
		},
		{
			section: "guias-estudio", category: "redes", slug: "14-nat-y-firewall",
			title: "14. NAT y firewall", description: "Diferencias entre traducir direcciones y filtrar tráfico, con ejemplos de redes domésticas.",
			date: "2026-12-26", tags: ["redes", "NAT", "seguridad"]
		},
		{
			section: "guias-estudio", category: "redes", slug: "15-diagnostico-de-red-en-linux",
			title: "15. Diagnóstico de red en Linux", description: "Comandos seguros para revisar interfaces, direcciones, rutas, DNS y conectividad.",
			date: "2026-12-26", tags: ["redes", "Linux", "diagnóstico"]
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
			section: "guias-practicas", category: "linux", slug: "preparing_artix_for_graphical",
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