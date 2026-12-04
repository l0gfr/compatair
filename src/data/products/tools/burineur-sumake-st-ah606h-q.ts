import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "burineur-sumake-st-ah606h-q",
	"slug": "burineur-sumake-st-ah606h-q",
	"categoryId": "burineur",
	"category": "burineur",
	"label": "Sumake ST-AH606H-Q",
	"brand": "Sumake",
	"model": "ST-AH606H-Q",
	"mpn": "ST-AH606H-Q",
	"demandModel": "variable-volume",
	"workingPressureBar": {
		"typical": 6.2
	},
	"confidence": "B",
	"image": {
		"src": "/images/products/burineur-sumake-st-ah606h-q.webp",
		"alt": "Repères techniques : Sumake ST-AH606H-Q",
		"sourceUrl": "https://sumakenorthamerica.com/wp-content/uploads/2024/06/2024-Pneumatic-Tools-Catalog.pdf",
		"sourceLabel": "Carte technique CompatAir, données déclarées par le fabricant"
	},
	"variant": {
		"familyId": "sumake-st-ah606h-q",
		"label": "Référence ST-AH606H-Q",
		"distinguishingAttributes": {
			"reference": "ST-AH606H-Q",
			"Consommation dans les unités du tableau": "480 L/min ; 17 cfm",
			"Configuration complète publiée": "ST-AH606H-Q",
			"Régime de consommation": "Non précisé par le tableau ; aucun équivalent en charge ou maximal calculé"
		}
	},
	"editorial": {
		"overview": "Le ST-AH606H-Q associe un emmanchement hexagonal de 11 mm à une course de 89 mm et 2 500 coups/min. Le ST-AH603H-Q utilise un hexagone de 10 mm. Ce diamètre vérifie la compatibilité des burins.",
		"verifiedFacts": [
			"Désignation et configuration documentées à la page PDF 53.",
			"Configuration complète publiée : ST-AH606H-Q.",
			"Consommation annoncée dans la documentation : 480 L/min et 17 cfm, régime non indiqué.",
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
			"value": "Page PDF 53",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p53"
			]
		},
		{
			"label": "Consommation dans les unités du tableau",
			"value": "480 L/min ; 17 cfm",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p53"
			]
		},
		{
			"label": "Configuration complète publiée",
			"value": "ST-AH606H-Q",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p53"
			]
		},
		{
			"label": "Régime de consommation",
			"value": "Non précisé par le tableau ; aucun équivalent en charge ou maximal calculé",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p53"
			]
		},
		{
			"label": "Ligne technique originale du modèle",
			"value": "ST-AH606H-Q Hex:11mm 19 3/4 89 3-1/2 2,500 290 11-3/7 1/4’’ 3/8’’ 480 17 2.76 6.01",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p53"
			]
		},
		{
			"label": "Débit documentaire et conditions",
			"value": "480 L/min et 17 cfm, régime non indiqué. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-burineur-sumake-st-ah606h-q"
			]
		}
	],
	"evidence": [
		{
			"id": "documented-d-sumake-na-2024-p53",
			"sourceUrl": "https://sumakenorthamerica.com/wp-content/uploads/2024/06/2024-Pneumatic-Tools-Catalog.pdf#page=53",
			"sourceLabel": "sumake-na-2024, page PDF 53",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-09-30",
			"confidence": "B",
			"notes": "SHA-256 9ad8de928d1401a57c1094677b32441ea89915e2248ef4e7950148ac1d955299. Transcription, unités originales et périmètre conservés dans le lot documentaire. Aucun essai physique réalisé."
		},
		{
			"id": "review-december3-2026-burineur-sumake-st-ah606h-q",
			"sourceUrl": "https://sumakenorthamerica.com/wp-content/uploads/2024/06/2024-Pneumatic-Tools-Catalog.pdf#page=53",
			"sourceLabel": "Sumake ST-AH606H-Q, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet 9ad8de928d1401a57c1094677b32441ea89915e2248ef4e7950148ac1d955299. Sumake, PDF p. 53. Le ST-AH606H-Q associe un emmanchement hexagonal de 11 mm à une course de 89 mm et 2 500 coups/min. Le ST-AH603H-Q utilise un hexagone de 10 mm. Ce diamètre vérifie la compatibilité des burins. Débit publié : 480 L/min et 17 cfm, régime non indiqué. Pression d’alimentation recommandée dans le catalogue : 6,2 bar. Le document ne rattache pas le débit à une pression de mesure appariée. La donnée publiée reste documentaire et le moteur renvoie insufficient_data faute de conditions de mesure suffisantes."
		}
	],
	"fieldSources": {
		"mpn": [
			"documented-d-sumake-na-2024-p53"
		],
		"workingPressureBar": [
			"documented-d-sumake-na-2024-p53"
		]
	},
	"notes": [],
	"demandExplanation": "Le document ne rattache pas le débit à une pression de mesure appariée."
};

export default product;
