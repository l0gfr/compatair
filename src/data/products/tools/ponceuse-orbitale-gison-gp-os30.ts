import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "ponceuse-orbitale-gison-gp-os30",
	"slug": "ponceuse-orbitale-gison-gp-os30",
	"categoryId": "ponceuse-orbitale",
	"category": "ponceuse-orbitale",
	"label": "GISON GP-OS30",
	"brand": "GISON",
	"model": "GP-OS30",
	"mpn": "GP-OS30",
	"demandModel": "variable-volume",
	"workingPressureBar": {
		"typical": 6.205
	},
	"demandExplanation": "La table donne 0,45 m³/min sans pression de mesure ni régime associés.",
	"confidence": "B",
	"image": {
		"src": "/images/products/ponceuse-orbitale-gison-gp-os30.webp",
		"alt": "Repères techniques : GISON GP-OS30",
		"sourceUrl": "https://www.gison.com.tw/Templates/att/GISON-Air-Tools-Pneumatic-Tools-Catalogs-2018-2019-en-A4.pdf?lng=en",
		"sourceLabel": "Carte technique CompatAir, données déclarées par le fabricant"
	},
	"variant": {
		"familyId": "gison-gp-os30",
		"label": "Référence GP-OS30",
		"distinguishingAttributes": {
			"reference": "GP-OS30",
			"Plateau": "75 mm",
			"Encombrement": "80 × 80 × 75 mm"
		}
	},
	"editorial": {
		"overview": "GISON p. 37 du PDF, tableau des ponceuses pour bras robotisé. Le GP-OS30 pèse 1,15 kg et mesure 80 × 80 × 75 mm. Le 0,45 est la consommation en m³/min, sans régime ou pression de mesure associés. Le plateau de 75 mm distingue le modèle des GP-OS50 de 125 mm et GP-OS60 de 150 mm. Les trois diamètres d’orbite annoncés sont 2,5, 5 ou 7 mm selon l’exécution. Choisir le diamètre de plateau et confirmer l’orbite lors de la commande.",
		"verifiedFacts": [
			"Masse nette : 1,15 kg. Dimensions : 80 × 80 × 75 mm.",
			"Plateau : 75 mm. Vitesse à vide : 12 000 tr/min.",
			"Consigne de pression : 90 psi."
		],
		"limitations": [
			"La ligne ne documente aucun diamètre de flexible.",
			"Le débit documentaire de 0,45 m³/min reste hors calcul."
		]
	},
	"specifications": [
		{
			"label": "Référence constructeur",
			"value": "GP-OS30",
			"evidenceIds": [
				"october-b-gison-tools-p37"
			]
		},
		{
			"label": "Condition de pression originale",
			"value": "Recommended Air Pressure 90 psi (6.3 kg/cm2)",
			"evidenceIds": [
				"october-b-gison-tools-p37"
			]
		},
		{
			"label": "Localisation documentaire",
			"value": "GISON, catalogue pneumatique 2018–2019, page PDF 37",
			"evidenceIds": [
				"october-b-gison-tools-p37"
			]
		},
		{
			"label": "Masse nette",
			"value": "1,15 kg",
			"evidenceIds": [
				"review-december3-2026-ponceuse-orbitale-gison-gp-os30"
			]
		},
		{
			"label": "Encombrement",
			"value": "80 × 80 × 75 mm",
			"evidenceIds": [
				"review-december3-2026-ponceuse-orbitale-gison-gp-os30"
			]
		},
		{
			"label": "Diamètre du plateau",
			"value": "75 mm",
			"evidenceIds": [
				"review-december3-2026-ponceuse-orbitale-gison-gp-os30"
			]
		},
		{
			"label": "Consommation documentaire hors calcul",
			"value": "0,45 m³/min",
			"evidenceIds": [
				"review-december3-2026-ponceuse-orbitale-gison-gp-os30"
			]
		}
	],
	"evidence": [
		{
			"id": "october-b-gison-tools-p37",
			"sourceUrl": "https://www.gison.com.tw/Templates/att/GISON-Air-Tools-Pneumatic-Tools-Catalogs-2018-2019-en-A4.pdf?lng=en#page=37",
			"sourceLabel": "GISON, catalogue pneumatique 2018–2019, page PDF 37",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-10-01",
			"confidence": "B",
			"notes": "SHA-256 a2a15bbc194483ea2ed75229c0aea942929e93844a169903e6690ba1a2cb6077. Données déclarées par le fabricant ; aucun essai physique CompatAir."
		},
		{
			"id": "review-december3-2026-ponceuse-orbitale-gison-gp-os30",
			"sourceUrl": "https://www.gison.com.tw/Templates/att/GISON-Air-Tools-Pneumatic-Tools-Catalogs-2018-2019-en-A4.pdf?lng=en#page=37",
			"sourceLabel": "GISON GP-OS30, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet a2a15bbc194483ea2ed75229c0aea942929e93844a169903e6690ba1a2cb6077. GISON p. 37 du PDF, tableau des ponceuses pour bras robotisé. Le GP-OS30 pèse 1,15 kg et mesure 80 × 80 × 75 mm. Le 0,45 est la consommation en m³/min, sans régime ou pression de mesure associés. Le plateau de 75 mm distingue le modèle des GP-OS50 de 125 mm et GP-OS60 de 150 mm. Les trois diamètres d’orbite annoncés sont 2,5, 5 ou 7 mm selon l’exécution. Choisir le diamètre de plateau et confirmer l’orbite lors de la commande."
		}
	],
	"fieldSources": {
		"mpn": [
			"october-b-gison-tools-p37"
		],
		"workingPressureBar": [
			"review-december3-2026-ponceuse-orbitale-gison-gp-os30"
		],
		"demandExplanation": [
			"october-b-gison-tools-p37"
		]
	},
	"notes": [
		"La table des modèles de bras robotisé a ses propres colonnes. Les références GP-OS50 et GP-OS60 partagent le corps à plateaux plus larges."
	]
};

export default product;
