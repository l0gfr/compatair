import type { CompressorInput } from '../../../domain/catalog';

const product: CompressorInput = {
	"id": "kaeser-aircenter-3-secheur-et-cuve-integres-11-bar",
	"slug": "kaeser-aircenter-3-secheur-et-cuve-integres-11-bar",
	"brand": "KAESER",
	"model": "AIRCENTER 3",
	"variant": {
		"familyId": "kaeser-aircenter-3",
		"label": "sécheur et cuve intégrés ; 11 bar",
		"distinguishingAttributes": {
			"configuration": "sécheur et cuve intégrés",
			"pression": "11 bar",
			"cuve": "200 L"
		}
	},
	"tankLiters": 200,
	"maxPressureBar": 11,
	"fadCurve": [
		{
			"pressureBar": 10,
			"litersPerMinute": 260
		}
	],
	"oilType": "unknown",
	"powerKw": 2.2,
	"weightKg": 285,
	"mobility": "fixed",
	"confidence": "B",
	"status": "unknown",
	"image": {
		"src": "/images/products/kaeser-aircenter-3-secheur-et-cuve-integres-11-bar.webp",
		"alt": "Repères techniques : KAESER AIRCENTER 3, sécheur et cuve intégrés, 11 bar",
		"sourceUrl": "https://d15gaovuyz6h3b.cloudfront.net/asset/204664918567/document_hta8dripf17chev8lit7a8c21t?content-disposition=inline",
		"sourceLabel": "Carte technique CompatAir, données déclarées par le fabricant"
	},
	"specifications": [
		{
			"label": "Configuration",
			"value": "sécheur et cuve intégrés",
			"evidenceIds": [
				"review-december3-2026-kaeser-aircenter-3-secheur-et-cuve-integres-11-bar"
			]
		},
		{
			"label": "Pression de mesure du FAD",
			"value": "10 bar ; maximum de cette configuration : 11 bar",
			"evidenceIds": [
				"review-december3-2026-kaeser-aircenter-3-secheur-et-cuve-integres-11-bar"
			]
		},
		{
			"label": "FAD publié dans son unité originale",
			"value": "0,26 m3/min",
			"evidenceIds": [
				"review-december3-2026-kaeser-aircenter-3-secheur-et-cuve-integres-11-bar"
			]
		},
		{
			"label": "Dimensions (largeur × profondeur × hauteur)",
			"value": "590 × 1090 × 1560 mm",
			"evidenceIds": [
				"review-december3-2026-kaeser-aircenter-3-secheur-et-cuve-integres-11-bar"
			]
		}
	],
	"editorial": {
		"overview": "AIRCENTER 3 avec sécheur frigorifique ABT 4, cuve de 200 L, moteur 2,2 kW et masse 285 kg. Configuration 11 bar : 260 L/min à 10 bar. La configuration 8 bar donne 340 L/min à 7,5 bar.",
		"verifiedFacts": [
			"AIRCENTER 3 avec sécheur frigorifique ABT 4, cuve de 200 L, moteur 2,2 kW et masse 285 kg.",
			"Configuration 11 bar : 260 L/min à 10 bar. La configuration 8 bar donne 340 L/min à 7,5 bar.",
			"Le débit du groupe complet est donné à la pression de travail selon ISO 1217:2009, annexe C/E, pression d’admission 1 bar absolu et températures d’admission et de refroidissement de 20 °C."
		],
		"limitations": [
			"La brochure retrouvée ne quantifie pas le taux de marche du groupe. Seul le point de débit de la configuration exacte est utilisé.",
			"Un seul point FAD publié pour cette configuration de pression ; aucune extrapolation vers une pression supérieure.",
			"Version du catalogue identifiée, sans numéro d’article artificiel. La disponibilité, la tension électrique et les options livrées doivent être confirmées sur le devis.",
			"Le fluide de refroidissement ne suffit pas à établir le type de lubrification ; aucune qualité d’air garantie."
		]
	},
	"evidence": [
		{
			"id": "october-b-kaeser-sx-p8",
			"sourceUrl": "https://nl.kaeser.com/download.ashx?id=tcm:32-5919#page=8",
			"sourceLabel": "KAESER, brochure SX, page PDF 8",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-10-01",
			"confidence": "B",
			"notes": "SHA-256 1c595545d11b0d2780a857ed63958320bf5e1bccb5e8e1852b6816dca5c9f0f3. Données déclarées par le fabricant ; aucun essai physique CompatAir."
		},
		{
			"id": "october-b-kaeser-duty",
			"sourceUrl": "https://us.kaeser.com/compressed-air-resources/applications/automotive-services/",
			"sourceLabel": "KAESER, applications atelier automobile, séries SX SM SK",
			"sourceType": "manufacturer",
			"sourceRole": "primary",
			"retrievedAt": "2026-10-01",
			"confidence": "B",
			"notes": "SHA-256 3f5687777a06c60ed4f3918036cfb4edab945e750016d89b42305f3a2bc6b9fe. Données déclarées par le fabricant ; aucun essai physique CompatAir."
		},
		{
			"id": "review-december3-2026-kaeser-aircenter-3-secheur-et-cuve-integres-11-bar",
			"sourceUrl": "https://d15gaovuyz6h3b.cloudfront.net/asset/204664918567/document_hta8dripf17chev8lit7a8c21t?content-disposition=inline#page=8",
			"sourceLabel": "KAESER AIRCENTER 3, document relu le 3 décembre 2026",
			"sourceType": "manufacturer",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet f787092631e05fd6445ec9a68de0498865f7aaae7f2dd538cdc345ae390b166e. Brochure KAESER SX reliée à la page constructeur AIRCENTER, pages PDF 5 et 8. AIRCENTER 3 avec sécheur frigorifique ABT 4, cuve de 200 L, moteur 2,2 kW et masse 285 kg. Configuration 11 bar : 260 L/min à 10 bar. La configuration 8 bar donne 340 L/min à 7,5 bar. Le débit du groupe complet est donné à la pression de travail selon ISO 1217:2009, annexe C/E, pression d’admission 1 bar absolu et températures d’admission et de refroidissement de 20 °C. La brochure retrouvée ne quantifie pas le taux de marche du groupe. Seul le point de débit de la configuration exacte est utilisé."
		}
	],
	"fieldSources": {
		"tankLiters": [
			"review-december3-2026-kaeser-aircenter-3-secheur-et-cuve-integres-11-bar"
		],
		"maxPressureBar": [
			"review-december3-2026-kaeser-aircenter-3-secheur-et-cuve-integres-11-bar"
		],
		"fadCurve": [
			"review-december3-2026-kaeser-aircenter-3-secheur-et-cuve-integres-11-bar"
		],
		"powerKw": [
			"review-december3-2026-kaeser-aircenter-3-secheur-et-cuve-integres-11-bar"
		],
		"weightKg": [
			"review-december3-2026-kaeser-aircenter-3-secheur-et-cuve-integres-11-bar"
		]
	},
	"notes": [
		"La brochure retrouvée ne quantifie pas le taux de marche du groupe. Seul le point de débit de la configuration exacte est utilisé."
	]
};

export default product;
