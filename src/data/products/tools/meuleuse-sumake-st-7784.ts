import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "meuleuse-sumake-st-7784",
	"slug": "meuleuse-sumake-st-7784",
	"categoryId": "meuleuse",
	"category": "meuleuse",
	"label": "Sumake ST-7784",
	"brand": "Sumake",
	"model": "ST-7784",
	"mpn": "ST-7784",
	"demandModel": "variable-volume",
	"workingPressureBar": {
		"typical": 6.2
	},
	"confidence": "B",
	"image": {
		"src": "/images/products/meuleuse-sumake-st-7784.webp",
		"alt": "Repères techniques : Sumake ST-7784",
		"sourceUrl": "https://sumakenorthamerica.com/wp-content/uploads/2024/06/2024-Pneumatic-Tools-Catalog.pdf",
		"sourceLabel": "Carte technique CompatAir, données déclarées par le fabricant"
	},
	"variant": {
		"familyId": "sumake-st-7784",
		"label": "Référence ST-7784",
		"distinguishingAttributes": {
			"reference": "ST-7784",
			"Consommation dans les unités du tableau": "1130 L/min ; 40 cfm",
			"Configuration complète publiée": "ST-7784",
			"Régime de consommation": "Non précisé par le tableau ; aucun équivalent en charge ou maximal calculé"
		}
	},
	"editorial": {
		"overview": "Le ST-7784 utilise un disque de 230 mm à 5 900 tr/min. Le ST-77847 utilise 178 mm à 7 000 tr/min. Le ST-7789 retrouve 230 mm à 6 500 tr/min avec une broche M16 × 2,0. Le disque et la broche doivent correspondre à la version.",
		"verifiedFacts": [
			"Désignation et configuration documentées à la page PDF 39.",
			"Configuration complète publiée : ST-7784.",
			"Consommation annoncée dans la documentation : 1 130 L/min et 40 cfm, régime non indiqué.",
			"Pression d’alimentation recommandée dans le catalogue : 6,2 bar."
		],
		"limitations": [
			"Le document ne rattache pas le débit à une pression de mesure appariée.",
			"Caractéristiques déclarées par le fabricant. Aucun essai physique réalisé par CompatAir.",
			"La disponibilité locale, les raccords, les accessoires et la notice de sécurité de la référence livrée restent à vérifier."
		]
	},
	"specifications": [
		{
			"label": "Localisation du tableau",
			"value": "Page PDF 39",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p39"
			]
		},
		{
			"label": "Consommation dans les unités du tableau",
			"value": "1130 L/min ; 40 cfm",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p39"
			]
		},
		{
			"label": "Configuration complète publiée",
			"value": "ST-7784",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p39"
			]
		},
		{
			"label": "Régime de consommation",
			"value": "Non précisé par le tableau ; aucun équivalent en charge ou maximal calculé",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p39"
			]
		},
		{
			"label": "Ligne technique originale du modèle",
			"value": "ST-7784 5,900 230 9 279 10-63/64 1/2” 3/4” 1130 40 5.8 12.87 4Pcs/Ctn/24.5/2.9’",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p39"
			]
		},
		{
			"label": "Débit documentaire et conditions",
			"value": "1 130 L/min et 40 cfm, régime non indiqué. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-meuleuse-sumake-st-7784"
			]
		}
	],
	"evidence": [
		{
			"id": "documented-d-sumake-na-2024-p39",
			"sourceUrl": "https://sumakenorthamerica.com/wp-content/uploads/2024/06/2024-Pneumatic-Tools-Catalog.pdf#page=39",
			"sourceLabel": "sumake-na-2024, page PDF 39",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-09-30",
			"confidence": "B",
			"notes": "SHA-256 9ad8de928d1401a57c1094677b32441ea89915e2248ef4e7950148ac1d955299. Transcription, unités originales et périmètre conservés dans le lot documentaire. Aucun essai physique réalisé."
		},
		{
			"id": "review-december3-2026-meuleuse-sumake-st-7784",
			"sourceUrl": "https://sumakenorthamerica.com/wp-content/uploads/2024/06/2024-Pneumatic-Tools-Catalog.pdf#page=39",
			"sourceLabel": "Sumake ST-7784, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet 9ad8de928d1401a57c1094677b32441ea89915e2248ef4e7950148ac1d955299. Sumake, PDF p. 39. Le ST-7784 utilise un disque de 230 mm à 5 900 tr/min. Le ST-77847 utilise 178 mm à 7 000 tr/min. Le ST-7789 retrouve 230 mm à 6 500 tr/min avec une broche M16 × 2,0. Le disque et la broche doivent correspondre à la version. Débit publié : 1 130 L/min et 40 cfm, régime non indiqué. Pression d’alimentation recommandée dans le catalogue : 6,2 bar. Le document ne rattache pas le débit à une pression de mesure appariée. La donnée publiée reste documentaire et le moteur renvoie insufficient_data faute de conditions de mesure suffisantes."
		}
	],
	"fieldSources": {
		"mpn": [
			"documented-d-sumake-na-2024-p39"
		],
		"workingPressureBar": [
			"documented-d-sumake-na-2024-p39"
		]
	},
	"notes": [],
	"demandExplanation": "Le document ne rattache pas le débit à une pression de mesure appariée."
};

export default product;
