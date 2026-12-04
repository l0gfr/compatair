import type { CompressorInput } from '../../../domain/catalog';

const product: CompressorInput = {
	"id": "mattei-ercs-2",
	"slug": "mattei-ercs-2",
	"brand": "Mattei",
	"model": "ERCS 2",
	"variant": {
		"familyId": "mattei-ercs-2",
		"label": "Groupe Classic sur réservoir 90 L",
		"distinguishingAttributes": {
			"équipement": "Groupe Classic sur réservoir 90 L",
			"pressionMaximale": "10 bar",
			"cuve": "90 L",
			"fréquence": "50 Hz"
		}
	},
	"tankLiters": 90,
	"maxPressureBar": 10,
	"fadCurve": [
		{
			"pressureBar": 9.5,
			"litersPerMinute": 240
		}
	],
	"oilType": "oil",
	"powerKw": 2.2,
	"confidence": "B",
	"status": "unknown",
	"image": {
		"src": "/images/products/mattei-ercs-2.svg",
		"alt": "Repères techniques : Mattei ERCS 2",
		"sourceUrl": "https://4609801.fs1.hubspotusercontent-na1.net/hubfs/4609801/MATTEI%20CORPORATE%20NEW%20WEBSITE/CATALOGHI/INGLESE/EN_COMPRESSORI%20LUBRIFICATI/EN_SERIE%20CLASSIC/Classic_Range_EN.pdf",
		"sourceLabel": "Carte technique CompatAir, données déclarées par le constructeur"
	},
	"specifications": [
		{
			"label": "Configuration constructeur",
			"value": "Groupe Classic sur réservoir 90 L",
			"evidenceIds": [
				"october3d-mattei-pdf-03-p14"
			]
		},
		{
			"label": "Pression maximale de fonctionnement",
			"value": "10 bar relatifs",
			"evidenceIds": [
				"october3d-mattei-pdf-03-p6"
			]
		},
		{
			"label": "Air livré à 9,5 bar",
			"value": "240 L/min",
			"evidenceIds": [
				"october3d-mattei-pdf-03-p14"
			]
		},
		{
			"label": "Cuve de stockage",
			"value": "90 L",
			"evidenceIds": [
				"october3d-mattei-pdf-03-p14"
			]
		},
		{
			"label": "Alimentation publiée",
			"value": "230/1",
			"evidenceIds": [
				"october3d-mattei-pdf-03-p6"
			]
		},
		{
			"label": "Fréquence retenue",
			"value": "50 Hz",
			"evidenceIds": [
				"october3d-mattei-pdf-03-p6"
			]
		},
		{
			"label": "Puissance du rang 230 V monophasé",
			"value": "2,2 kW",
			"evidenceIds": [
				"review-december3-2026-mattei-ercs-2"
			]
		}
	],
	"editorial": {
		"overview": "Mattei Classic p. 14, table 50 Hz. ERCS 2 en alimentation 230 V monophasée et cuve de 90 L donne 2,2 kW et un FAD de 0,24 m³/min à la pression de travail 9,5 bar de la variante 10 bar. Les voisins ERCS 1 et ERCS 3 affichent 0,16 et 0,32 m³/min dans la même colonne. La puissance corrigée permet de choisir le raccordement électrique sans la confondre avec la pression totale ou le régime de service.",
		"verifiedFacts": [
			"Air livré rattaché à une pression et aux unités originales du constructeur.",
			"Cuve de stockage documentée : 90 L.",
			"Pression maximale de fonctionnement publiée : 10 bar.",
			"Puissance publiée du rang 230 V monophasé, cuve 90 L : 2,2 kW."
		],
		"limitations": [
			"La brochure distingue pression d’essai FAD et pression maximale. Le cycle de service du groupe n’est pas établi.",
			"La pression FAD est inférieure de 0,5 bar au maximum de la version ; ces deux valeurs restent distinctes.",
			"Aucun cycle de service du groupe complet publié dans la brochure retenue.",
			"La brochure Classic affiche 175 psig face à 13 bar ; le maximum SI explicite est conservé et cette contre-valeur impériale est exclue.",
			"Cycle de service non établi ; la tenue permanente reste indéterminée.",
			"Seules les pressions documentées sont utilisées. Aucun débit aspiré, prolongement de courbe ou essai physique CompatAir.",
			"Installation et disponibilité en France à confirmer selon l’alimentation et le raccordement publiés."
		]
	},
	"evidence": [
		{
			"id": "october3d-mattei-pdf-03-p6",
			"sourceUrl": "https://4609801.fs1.hubspotusercontent-na1.net/hubfs/4609801/MATTEI%20CORPORATE%20NEW%20WEBSITE/CATALOGHI/INGLESE/EN_COMPRESSORI%20LUBRIFICATI/EN_SERIE%20CLASSIC/Classic_Range_EN.pdf#page=6",
			"sourceLabel": "Mattei Classic, brochure constructeur, page PDF 6",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-10-03",
			"confidence": "B",
			"notes": "SHA-256 db466718453e214d4ec391d1efb9788f63bc90284ff8146cedb3d41cc46274c2 de la réponse originale. Documentation constructeur ; aucun essai physique CompatAir."
		},
		{
			"id": "october3d-mattei-pdf-03-p14",
			"sourceUrl": "https://4609801.fs1.hubspotusercontent-na1.net/hubfs/4609801/MATTEI%20CORPORATE%20NEW%20WEBSITE/CATALOGHI/INGLESE/EN_COMPRESSORI%20LUBRIFICATI/EN_SERIE%20CLASSIC/Classic_Range_EN.pdf#page=14",
			"sourceLabel": "Mattei Classic, brochure constructeur, page PDF 14",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-10-03",
			"confidence": "B",
			"notes": "SHA-256 db466718453e214d4ec391d1efb9788f63bc90284ff8146cedb3d41cc46274c2 de la réponse originale. Documentation constructeur ; aucun essai physique CompatAir."
		},
		{
			"id": "october3d-mattei-pdf-03-p3",
			"sourceUrl": "https://4609801.fs1.hubspotusercontent-na1.net/hubfs/4609801/MATTEI%20CORPORATE%20NEW%20WEBSITE/CATALOGHI/INGLESE/EN_COMPRESSORI%20LUBRIFICATI/EN_SERIE%20CLASSIC/Classic_Range_EN.pdf#page=3",
			"sourceLabel": "Mattei Classic, brochure constructeur, page PDF 3",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-10-03",
			"confidence": "B",
			"notes": "SHA-256 db466718453e214d4ec391d1efb9788f63bc90284ff8146cedb3d41cc46274c2 de la réponse originale. Documentation constructeur ; aucun essai physique CompatAir."
		},
		{
			"id": "review-december3-2026-mattei-ercs-2",
			"sourceUrl": "https://4609801.fs1.hubspotusercontent-na1.net/hubfs/4609801/MATTEI%20CORPORATE%20NEW%20WEBSITE/CATALOGHI/INGLESE/EN_COMPRESSORI%20LUBRIFICATI/EN_SERIE%20CLASSIC/Classic_Range_EN.pdf#page=14",
			"sourceLabel": "Mattei ERCS 2, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet db466718453e214d4ec391d1efb9788f63bc90284ff8146cedb3d41cc46274c2. Mattei Classic p. 14, table 50 Hz. ERCS 2 en alimentation 230 V monophasée et cuve de 90 L donne 2,2 kW et un FAD de 0,24 m³/min à la pression de travail 9,5 bar de la variante 10 bar. Les voisins ERCS 1 et ERCS 3 affichent 0,16 et 0,32 m³/min dans la même colonne. La puissance corrigée permet de choisir le raccordement électrique sans la confondre avec la pression totale ou le régime de service. La brochure distingue pression d’essai FAD et pression maximale. Le cycle de service du groupe n’est pas établi."
		}
	],
	"fieldSources": {
		"maxPressureBar": [
			"october3d-mattei-pdf-03-p6"
		],
		"tankLiters": [
			"october3d-mattei-pdf-03-p14"
		],
		"fadCurve": [
			"october3d-mattei-pdf-03-p14"
		],
		"powerKw": [
			"review-december3-2026-mattei-ercs-2"
		],
		"oilType": [
			"october3d-mattei-pdf-03-p3"
		]
	},
	"notes": [
		"La brochure Classic rattache le FAD à ISO 1217, annexe C. Les pressions de mesure sont indiquées sous le tableau."
	]
};

export default product;
