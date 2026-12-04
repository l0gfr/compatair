import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "fiam-fo16p",
	"slug": "fiam-fo16p",
	"brand": "Fiam",
	"model": "FO16P",
	"mpn": "127011516",
	"categoryId": "perceuse",
	"category": "perceuse",
	"label": "Fiam FO16P",
	"demandModel": "variable-volume",
	"workingPressureBar": {
		"typical": 6.3
	},
	"confidence": "B",
	"image": {
		"src": "/images/products/fiam-fo16p.webp",
		"alt": "Repères techniques Fiam FO16P, référence 127011516",
		"sourceUrl": "https://www.fiamgroup.com/en/products/air-drills/fo16p/",
		"sourceLabel": "Carte technique CompatAir, valeurs déclarées par le fabricant ; pas une photographie du produit"
	},
	"editorial": {
		"overview": "Code Fiam 127011516, 950 tr/min à vide, 745 W et 3,6 kg. Sortie conique nº 2, sans mandrin fourni. La FO12P tourne à 2 000 tr/min et la FO20P à 600 tr/min.",
		"verifiedFacts": [
			"Code Fiam 127011516, 950 tr/min à vide, 745 W et 3,6 kg.",
			"Sortie conique nº 2, sans mandrin fourni. La FO12P tourne à 2 000 tr/min et la FO20P à 600 tr/min.",
			"Consommation du tableau : 14 L/s (840 L/min) à 6,3 bar."
		],
		"limitations": [
			"Le régime de consommation nécessaire au dimensionnement reste inconnu.",
			"Le verdict reste insuffisant pour un besoin d’air en charge."
		]
	},
	"specifications": [
		{
			"label": "Condition de pression",
			"value": "Pression de référence et de service recommandée : 6,3 bar (ISO 2787).",
			"evidenceIds": [
				"review-december3-2026-fiam-fo16p"
			]
		},
		{
			"label": "Condition de consommation",
			"value": "14 L/s (840 L/min) à 6,3 bar, régime non indiqué.",
			"evidenceIds": [
				"review-december3-2026-fiam-fo16p"
			]
		},
		{
			"label": "Vitesse à vide",
			"value": "950 tr/min",
			"evidenceIds": [
				"fiam-127011516-20260926"
			]
		},
		{
			"label": "Masse publiée",
			"value": "3.6 kg",
			"evidenceIds": [
				"fiam-127011516-20260926"
			]
		},
		{
			"label": "Dimensions publiées",
			"value": "Ø 65 x L 236 x H 360 mm",
			"evidenceIds": [
				"fiam-127011516-20260926"
			]
		},
		{
			"label": "Démarrage",
			"value": "Push button",
			"evidenceIds": [
				"fiam-127011516-20260926"
			]
		},
		{
			"label": "Puissance",
			"value": "745 W",
			"evidenceIds": [
				"fiam-127011516-20260926"
			]
		}
	],
	"evidence": [
		{
			"id": "fiam-127011516-20260926",
			"sourceUrl": "https://www.fiamgroup.com/en/products/air-drills/fo16p/",
			"sourceLabel": "Fiam, fiche technique FO16P, réf. 127011516",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "La fiche fabricant publie 14 L/s, soit 840 L/min après conversion × 60. Le régime de charge n’est pas précisé sur la fiche HTML."
		},
		{
			"id": "fiam-127011516-20260926-workingpressurebar-1",
			"sourceUrl": "https://www.fiamgroup.com/wp-content/uploads/2019/11/en-34.pdf#page=13",
			"sourceLabel": "Fiam, brochure technique en-34, p. 13",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "Pression de mesure et pression recommandée de la brochure directement liée à cette fiche produit."
		},
		{
			"id": "review-december3-2026-fiam-fo16p",
			"sourceUrl": "https://www.fiamgroup.com/wp-content/uploads/2019/11/en-34.pdf#page=13",
			"sourceLabel": "Fiam FO16P, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet 4bc7b8a199880ed886511848f97c3d61ae9b8a50dbb5f0f0318dddc819dcbf62. Fiam, fiche constructeur et PDF p. 13. Code Fiam 127011516, 950 tr/min à vide, 745 W et 3,6 kg. Sortie conique nº 2, sans mandrin fourni. La FO12P tourne à 2 000 tr/min et la FO20P à 600 tr/min. Le tableau donne 14 L/s (840 L/min) à la pression de référence 6,3 bar. Le régime de consommation nécessaire au dimensionnement reste inconnu."
		}
	],
	"fieldSources": {
		"mpn": [
			"fiam-127011516-20260926"
		],
		"workingPressureBar": [
			"review-december3-2026-fiam-fo16p"
		],
		"demandExplanation": [
			"review-december3-2026-fiam-fo16p"
		]
	},
	"notes": [
		"Le régime de consommation nécessaire au dimensionnement reste inconnu.",
		"Caractéristiques déclarées par le fabricant."
	],
	"demandExplanation": "Le régime de consommation nécessaire au dimensionnement reste inconnu."
};

export default product;
