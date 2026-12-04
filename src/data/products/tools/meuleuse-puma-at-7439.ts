import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "meuleuse-puma-at-7439",
	"slug": "meuleuse-puma-at-7439",
	"categoryId": "meuleuse",
	"category": "meuleuse",
	"label": "PUMA AT-7439",
	"brand": "PUMA",
	"model": "AT-7439",
	"mpn": "AT-7439",
	"demandModel": "variable-volume",
	"workingPressureBar": {},
	"demandExplanation": "La table publie la consommation moyenne sans sa pression de mesure.",
	"confidence": "B",
	"image": {
		"src": "/images/products/meuleuse-puma-at-7439.webp",
		"alt": "Repères techniques : PUMA AT-7439",
		"sourceUrl": "https://www.pumaair.com/product-Air-Die-Grinder-AirDieGrinder-.html",
		"sourceLabel": "Carte technique CompatAir, données déclarées par le fabricant"
	},
	"variant": {
		"familyId": "puma-at-7439",
		"label": "Référence AT-7439",
		"distinguishingAttributes": {
			"reference": "AT-7439",
			"Pince": "1/4 pouce",
			"Vitesse à vide": "20 000 tr/min"
		}
	},
	"editorial": {
		"overview": "PUMA, tableau fabricant des meuleuses. Le rang AT-7439 donne une pince de 1/4 pouce, 20 000 tr/min, 220 mm, 0,84 kg, un raccord PT 1/4 et un flexible intérieur de 3/8 pouce. La consommation moyenne publiée est 13 scfm et 368 L/min. Le rang AT-7438 donne 24 000 tr/min et 205 mm. Le AT-7439M conserve le corps et la vitesse avec une pince de 6 mm. Vérifier la pince et l’encombrement de la référence livrée.",
		"verifiedFacts": [
			"Pince 1/4 pouce et 20 000 tr/min à vide.",
			"Longueur 220 mm, masse nette de tableau 0,84 kg."
		],
		"limitations": [
			"La consommation moyenne n’est pas utilisée pour le calcul. Les deux cellules 0,7 et 500 ne sont pas interprétées en l’absence d’unités fiables dans l’en-tête."
		]
	},
	"specifications": [
		{
			"label": "Vitesse à vide",
			"value": "20 000 tr/min",
			"evidenceIds": [
				"review-december3-2026-meuleuse-puma-at-7439"
			]
		},
		{
			"label": "Pince",
			"value": "1/4 pouce",
			"evidenceIds": [
				"review-december3-2026-meuleuse-puma-at-7439"
			]
		},
		{
			"label": "Longueur",
			"value": "220 mm",
			"evidenceIds": [
				"review-december3-2026-meuleuse-puma-at-7439"
			]
		},
		{
			"label": "Raccord",
			"value": "PT 1/4 pouce",
			"evidenceIds": [
				"review-december3-2026-meuleuse-puma-at-7439"
			]
		},
		{
			"label": "Flexible, diamètre intérieur",
			"value": "3/8 pouce",
			"evidenceIds": [
				"review-december3-2026-meuleuse-puma-at-7439"
			]
		},
		{
			"label": "Masse nette",
			"value": "0,84 kg",
			"evidenceIds": [
				"review-december3-2026-meuleuse-puma-at-7439"
			]
		},
		{
			"label": "Consommation moyenne hors calcul",
			"value": "13 scfm ou 368 L/min selon les unités de la table",
			"evidenceIds": [
				"review-december3-2026-meuleuse-puma-at-7439"
			]
		}
	],
	"evidence": [
		{
			"id": "october2-tools-puma-cat-41-pdp-263-p1",
			"sourceUrl": "https://www.pumaair.com/product-Air-Die-Grinder-AirDieGrinder-.html",
			"sourceLabel": "PUMA Industrial, tableau fabricant de la famille product-Air-Die-Grinder-AirDieGrinder-.html",
			"sourceType": "manufacturer",
			"sourceRole": "primary",
			"retrievedAt": "2026-10-01",
			"confidence": "B",
			"notes": "SHA-256 de la réponse source : 08b9f9c7d1898261da064b9521bc097278817d20a1ebb50c4f75c23188e0a7c7. Caractéristiques déclarées par le fabricant, sans essai physique CompatAir."
		},
		{
			"id": "review-december3-2026-meuleuse-puma-at-7439",
			"sourceUrl": "https://www.pumaair.com/product-Air-Die-Grinder-AirDieGrinder-.html",
			"sourceLabel": "PUMA AT-7439, document relu le 3 décembre 2026",
			"sourceType": "manufacturer",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet 88c358540d4f9f7e7a8a80814394047f181a06868b06c9ab2f446507be7c51d7. PUMA, tableau fabricant des meuleuses. Le rang AT-7439 donne une pince de 1/4 pouce, 20 000 tr/min, 220 mm, 0,84 kg, un raccord PT 1/4 et un flexible intérieur de 3/8 pouce. La consommation moyenne publiée est 13 scfm et 368 L/min. Le rang AT-7438 donne 24 000 tr/min et 205 mm. Le AT-7439M conserve le corps et la vitesse avec une pince de 6 mm. Vérifier la pince et l’encombrement de la référence livrée."
		}
	],
	"fieldSources": {
		"mpn": [
			"october2-tools-puma-cat-41-pdp-263-p1"
		],
		"workingPressureBar": [
			"review-december3-2026-meuleuse-puma-at-7439"
		],
		"demandExplanation": [
			"october2-tools-puma-cat-41-pdp-263-p1"
		]
	},
	"notes": [
		"Les caractéristiques sont relues par unité et par rang du tableau fabricant."
	]
};

export default product;
