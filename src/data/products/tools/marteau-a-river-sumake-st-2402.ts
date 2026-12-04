import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "marteau-a-river-sumake-st-2402",
	"slug": "marteau-a-river-sumake-st-2402",
	"categoryId": "marteau-a-river",
	"category": "marteau-a-river",
	"label": "Sumake ST-2402",
	"brand": "Sumake",
	"model": "ST-2402",
	"mpn": "ST-2402",
	"demandModel": "variable-volume",
	"workingPressureBar": {
		"typical": 6.2
	},
	"confidence": "B",
	"image": {
		"src": "/images/products/marteau-a-river-sumake-st-2402.webp",
		"alt": "Repères techniques : Sumake ST-2402",
		"sourceUrl": "https://sumakenorthamerica.com/wp-content/uploads/2024/06/2024-Pneumatic-Tools-Catalog.pdf",
		"sourceLabel": "Carte technique CompatAir, données déclarées par le fabricant"
	},
	"variant": {
		"familyId": "sumake-st-2402",
		"label": "Référence ST-2402",
		"distinguishingAttributes": {
			"reference": "ST-2402",
			"Consommation dans les unités du tableau": "400 L/min ; 14 cfm",
			"Configuration complète publiée": "ST-2402",
			"Régime de consommation": "Non précisé par le tableau ; aucun équivalent en charge ou maximal calculé"
		}
	},
	"editorial": {
		"overview": "Le ST-2402 à poignée pistolet mesure 170 mm et donne 2 580 coups/min pour une course de 57,2 mm. Le ST-2402S droit mesure 215 mm avec les mêmes cadence et course. La forme de la poignée aide à choisir l’outil pour l’espace disponible.",
		"verifiedFacts": [
			"Désignation et configuration documentées à la page PDF 57.",
			"Configuration complète publiée : ST-2402.",
			"Consommation annoncée dans la documentation : 400 L/min et 14 cfm, régime non indiqué.",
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
			"value": "Page PDF 57",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p57"
			]
		},
		{
			"label": "Consommation dans les unités du tableau",
			"value": "400 L/min ; 14 cfm",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p57"
			]
		},
		{
			"label": "Configuration complète publiée",
			"value": "ST-2402",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p57"
			]
		},
		{
			"label": "Régime de consommation",
			"value": "Non précisé par le tableau ; aucun équivalent en charge ou maximal calculé",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p57"
			]
		},
		{
			"label": "Ligne technique originale du modèle",
			"value": "ST-2402 0.401 12.7 1/2 57.2 2-1/4 2,580 3/32 1/8 170 6-11/16 1/4 3/8 400 14 1.1 2.4",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p57"
			]
		},
		{
			"label": "Débit documentaire et conditions",
			"value": "400 L/min et 14 cfm, régime non indiqué. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-marteau-a-river-sumake-st-2402"
			]
		}
	],
	"evidence": [
		{
			"id": "documented-d-sumake-na-2024-p57",
			"sourceUrl": "https://sumakenorthamerica.com/wp-content/uploads/2024/06/2024-Pneumatic-Tools-Catalog.pdf#page=57",
			"sourceLabel": "sumake-na-2024, page PDF 57",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-09-30",
			"confidence": "B",
			"notes": "SHA-256 9ad8de928d1401a57c1094677b32441ea89915e2248ef4e7950148ac1d955299. Transcription, unités originales et périmètre conservés dans le lot documentaire. Aucun essai physique réalisé."
		},
		{
			"id": "review-december3-2026-marteau-a-river-sumake-st-2402",
			"sourceUrl": "https://sumakenorthamerica.com/wp-content/uploads/2024/06/2024-Pneumatic-Tools-Catalog.pdf#page=57",
			"sourceLabel": "Sumake ST-2402, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet 9ad8de928d1401a57c1094677b32441ea89915e2248ef4e7950148ac1d955299. Sumake, PDF p. 57. Le ST-2402 à poignée pistolet mesure 170 mm et donne 2 580 coups/min pour une course de 57,2 mm. Le ST-2402S droit mesure 215 mm avec les mêmes cadence et course. La forme de la poignée aide à choisir l’outil pour l’espace disponible. Débit publié : 400 L/min et 14 cfm, régime non indiqué. Pression d’alimentation recommandée dans le catalogue : 6,2 bar. Le document ne rattache pas le débit à une pression de mesure appariée. La donnée publiée reste documentaire et le moteur renvoie insufficient_data faute de conditions de mesure suffisantes."
		}
	],
	"fieldSources": {
		"mpn": [
			"documented-d-sumake-na-2024-p57"
		],
		"workingPressureBar": [
			"documented-d-sumake-na-2024-p57"
		]
	},
	"notes": [],
	"demandExplanation": "Le document ne rattache pas le débit à une pression de mesure appariée."
};

export default product;
