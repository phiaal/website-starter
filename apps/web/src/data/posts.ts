export interface Post {
	slug: string;
	title: string;
	date: string;
	dateISO: string;
	readingTime: string;
	tag: string;
	excerpt: string;
	image: {
		id: string;
		alt: string;
	};
}

export const posts: Post[] = [
	{
		slug: "kleinmasstab-zaehlt",
		title: "Warum der Kleinmaßstab zählt",
		date: "12. Mai 2026",
		dateISO: "2026-05-12",
		readingTime: "6 Min. Lesezeit",
		tag: "Essay",
		excerpt:
			"Wir reden über das große Ganze und vergessen darüber das kleine Konkrete. Ein Plädoyer für die Wirksamkeit alltäglicher Entscheidungen.",
		image: {
			id: "photo-1625246333195-78d9c38ad449",
			alt: "Grüner Sämling sprießt aus brauner Erde",
		},
	},
	{
		slug: "was-uns-die-felder-erzaehlen",
		title: "Was uns die Felder erzählen",
		date: "28. März 2026",
		dateISO: "2026-03-28",
		readingTime: "8 Min. Lesezeit",
		tag: "Reportage",
		excerpt:
			"Notizen von einem Hof in der Uckermark, der seit zehn Jahren ohne Pflug arbeitet — und vom Boden, der seither wieder atmet.",
		image: {
			id: "photo-1492496913980-501348b61469",
			alt: "Person trägt Erde in den Händen",
		},
	},
	{
		slug: "das-recht-auf-langsamkeit",
		title: "Das Recht auf Langsamkeit",
		date: "14. Februar 2026",
		dateISO: "2026-02-14",
		readingTime: "5 Min. Lesezeit",
		tag: "Essay",
		excerpt:
			"Wir behandeln Geschwindigkeit, als sei sie ein Naturgesetz. Dabei ist sie eine Wahl — und vielleicht die folgenreichste, die wir treffen.",
		image: {
			id: "photo-1448375240586-882707db888b",
			alt: "Sonnenstrahlen fallen durch hohen Wald",
		},
	},
];
