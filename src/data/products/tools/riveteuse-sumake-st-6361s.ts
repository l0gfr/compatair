import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "riveteuse-sumake-st-6361s",
	"slug": "riveteuse-sumake-st-6361s",
	"categoryId": "riveteuse",
	"category": "riveteuse",
	"label": "Sumake ST-6361S",
	"brand": "Sumake",
	"model": "ST-6361S",
	"mpn": "ST-6361S",
	"demandModel": "variable-volume",
	"workingPressureBar": {
		"typical": 6.2
	},
	"confidence": "B",
	"image": {
		"src": "/images/products/riveteuse-sumake-st-6361s.webp",
		"alt": "Repères techniques : Sumake ST-6361S",
		"sourceUrl": "https://sumakenorthamerica.com/wp-content/uploads/2024/06/2024-Pneumatic-Tools-Catalog.pdf",
		"sourceLabel": "Carte technique CompatAir, données déclarées par le fabricant"
	},
	"variant": {
		"familyId": "sumake-st-6361s",
		"label": "Référence ST-6361S",
		"distinguishingAttributes": {
			"reference": "ST-6361S",
			"Consommation dans les unités du tableau": "450 L/min ; 16 cfm",
			"Configuration complète publiée": "ST-6361S",
			"Régime de consommation": "Non précisé par le tableau ; aucun équivalent en charge ou maximal calculé"
		}
	},
	"editorial": {
		"overview": "Le ST-6361S emploie les filetages en pouces du #8-32 au 1/2-13 dans les tailles listées, avec une course de 7 mm. Le ST-6361M est métrique, M4 à M12, et le ST-6360S se limite aux tailles en pouces allant jusqu’au 5/16. Vérifier le mandrin et la taille d’écrou avant de choisir.",
		"verifiedFacts": [
			"Désignation et configuration documentées à la page PDF 62.",
			"Configuration complète publiée : ST-6361S.",
			"Consommation annoncée dans la documentation : 450 L/min et 16 cfm, régime non indiqué.",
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
			"value": "Page PDF 62",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p62"
			]
		},
		{
			"label": "Consommation dans les unités du tableau",
			"value": "450 L/min ; 16 cfm",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p62"
			]
		},
		{
			"label": "Configuration complète publiée",
			"value": "ST-6361S",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p62"
			]
		},
		{
			"label": "Régime de consommation",
			"value": "Non précisé par le tableau ; aucun équivalent en charge ou maximal calculé",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p62"
			]
		},
		{
			"label": "Ligne technique originale du modèle",
			"value": "ST-6361S ■: #8-32, #10-24, #10-32, 1/4\"-20, 5/16\"-18, 3/8\"-16, 1/2\"-13 7 0.28 2,724 6,000 450 16 2.1 4.6 5Pcs/Ctn/20.5/2.8'",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p62"
			]
		},
		{
			"label": "Débit documentaire et conditions",
			"value": "450 L/min et 16 cfm, régime non indiqué. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-riveteuse-sumake-st-6361s"
			]
		}
	],
	"evidence": [
		{
			"id": "documented-d-sumake-na-2024-p62",
			"sourceUrl": "https://sumakenorthamerica.com/wp-content/uploads/2024/06/2024-Pneumatic-Tools-Catalog.pdf#page=62",
			"sourceLabel": "sumake-na-2024, page PDF 62",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-09-30",
			"confidence": "B",
			"notes": "SHA-256 9ad8de928d1401a57c1094677b32441ea89915e2248ef4e7950148ac1d955299. Transcription, unités originales et périmètre conservés dans le lot documentaire. Aucun essai physique réalisé."
		},
		{
			"id": "review-december3-2026-riveteuse-sumake-st-6361s",
			"sourceUrl": "https://sumakenorthamerica.com/wp-content/uploads/2024/06/2024-Pneumatic-Tools-Catalog.pdf#page=62",
			"sourceLabel": "Sumake ST-6361S, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet 9ad8de928d1401a57c1094677b32441ea89915e2248ef4e7950148ac1d955299. Sumake, PDF p. 62. Le ST-6361S emploie les filetages en pouces du #8-32 au 1/2-13 dans les tailles listées, avec une course de 7 mm. Le ST-6361M est métrique, M4 à M12, et le ST-6360S se limite aux tailles en pouces allant jusqu’au 5/16. Vérifier le mandrin et la taille d’écrou avant de choisir. Débit publié : 450 L/min et 16 cfm, régime non indiqué. Pression d’alimentation recommandée dans le catalogue : 6,2 bar. Le document ne rattache pas le débit à une pression de mesure appariée. La donnée publiée reste documentaire et le moteur renvoie insufficient_data faute de conditions de mesure suffisantes."
		}
	],
	"fieldSources": {
		"mpn": [
			"documented-d-sumake-na-2024-p62"
		],
		"workingPressureBar": [
			"documented-d-sumake-na-2024-p62"
		]
	},
	"notes": [],
	"demandExplanation": "Le document ne rattache pas le débit à une pression de mesure appariée."
};

export default product;
