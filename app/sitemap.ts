import type { MetadataRoute } from "next";

const BASE_URL = (
	process.env.NEXT_PUBLIC_URL || "http://localhost:7743"
).replace(/\/$/, "");

const routes = [
	"",
	"/audience",
	"/game",
	"/categories",
	"/settings",
	"/awesome",
	"/privacy",
	"/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
	return routes.map((route) => ({
		alternateRefs: [
			{ href: `${BASE_URL}${route}`, hreflang: "lt" },
			{ href: `${BASE_URL}/en${route}`, hreflang: "en" },
			{ href: `${BASE_URL}${route}`, hreflang: "x-default" },
		],
		changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
		lastModified: new Date(),
		priority: route === "" ? 1.0 : 0.7,
		url: `${BASE_URL}${route}`,
	}));
}
