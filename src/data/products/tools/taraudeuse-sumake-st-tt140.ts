import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "taraudeuse-sumake-st-tt140",
	"slug": "taraudeuse-sumake-st-tt140",
	"categoryId": "taraudeuse",
	"category": "taraudeuse",
	"label": "Sumake ST-TT140",
	"brand": "Sumake",
	"model": "ST-TT140",
	"mpn": "ST-TT140",
	"demandModel": "variable-volume",
	"workingPressureBar": {
		"typical": 6.2
	},
	"confidence": "B",
	"image": {
		"src": "/images/products/taraudeuse-sumake-st-tt140.webp",
		"alt": "Repères techniques : Sumake ST-TT140",
		"sourceUrl": "https://sumakenorthamerica.com/wp-content/uploads/2024/06/2024-Pneumatic-Tools-Catalog.pdf",
		"sourceLabel": "Carte technique CompatAir, données déclarées par le fabricant"
	},
	"variant": {
		"familyId": "sumake-st-tt140",
		"label": "Référence ST-TT140",
		"distinguishingAttributes": {
			"reference": "ST-TT140",
			"Consommation dans les unités du tableau": "396 L/min ; 14 cfm",
			"Configuration complète publiée": "ST-TT140",
			"Régime de consommation": "Non précisé par le tableau ; aucun équivalent en charge ou maximal calculé"
		}
	},
	"editorial": {
		"overview": "Le ST-TT140 couvre M3 à M12 avec attache B16 et 350 tr/min. Le ST-TT130 couvre M3 à M8 avec B12 à la même vitesse. L’attache du mandrin et le diamètre maximal séparent les deux références.",
		"verifiedFacts": [
			"Désignation et configuration documentées à la page PDF 27.",
			"Configuration complète publiée : ST-TT140.",
			"Consommation annoncée dans la documentation : 396 L/min et 14 cfm, régime non indiqué.",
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
			"value": "Page PDF 27",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p27"
			]
		},
		{
			"label": "Consommation dans les unités du tableau",
			"value": "396 L/min ; 14 cfm",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p27"
			]
		},
		{
			"label": "Configuration complète publiée",
			"value": "ST-TT140",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p27"
			]
		},
		{
			"label": "Régime de consommation",
			"value": "Non précisé par le tableau ; aucun équivalent en charge ou maximal calculé",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p27"
			]
		},
		{
			"label": "Ligne technique originale du modèle",
			"value": "ST-TT140 M3-M12 350 B16 396 14 380 15 1/4\" 2.23 4.91 10Pcs/Ctn/28.37/1.4'",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p27"
			]
		},
		{
			"label": "Débit documentaire et conditions",
			"value": "396 L/min et 14 cfm, régime non indiqué. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-taraudeuse-sumake-st-tt140"
			]
		}
	],
	"evidence": [
		{
			"id": "documented-d-sumake-na-2024-p27",
			"sourceUrl": "https://sumakenorthamerica.com/wp-content/uploads/2024/06/2024-Pneumatic-Tools-Catalog.pdf#page=27",
			"sourceLabel": "sumake-na-2024, page PDF 27",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-09-30",
			"confidence": "B",
			"notes": "SHA-256 9ad8de928d1401a57c1094677b32441ea89915e2248ef4e7950148ac1d955299. Transcription, unités originales et périmètre conservés dans le lot documentaire. Aucun essai physique réalisé."
		},
		{
			"id": "review-december3-2026-taraudeuse-sumake-st-tt140",
			"sourceUrl": "https://sumakenorthamerica.com/wp-content/uploads/2024/06/2024-Pneumatic-Tools-Catalog.pdf#page=27",
			"sourceLabel": "Sumake ST-TT140, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet 9ad8de928d1401a57c1094677b32441ea89915e2248ef4e7950148ac1d955299. Sumake, PDF p. 27. Le ST-TT140 couvre M3 à M12 avec attache B16 et 350 tr/min. Le ST-TT130 couvre M3 à M8 avec B12 à la même vitesse. L’attache du mandrin et le diamètre maximal séparent les deux références. Débit publié : 396 L/min et 14 cfm, régime non indiqué. Pression d’alimentation recommandée dans le catalogue : 6,2 bar. Le document ne rattache pas le débit à une pression de mesure appariée. La donnée publiée reste documentaire et le moteur renvoie insufficient_data faute de conditions de mesure suffisantes."
		}
	],
	"fieldSources": {
		"mpn": [
			"documented-d-sumake-na-2024-p27"
		],
		"workingPressureBar": [
			"documented-d-sumake-na-2024-p27"
		]
	},
	"notes": [],
	"demandExplanation": "Le document ne rattache pas le débit à une pression de mesure appariée."
};

export default product;
