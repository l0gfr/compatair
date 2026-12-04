import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "ponceuse-bande-sumake-st-bs111k",
	"slug": "ponceuse-bande-sumake-st-bs111k",
	"categoryId": "ponceuse-bande",
	"category": "ponceuse-bande",
	"label": "Sumake ST-BS111K",
	"brand": "Sumake",
	"model": "ST-BS111K",
	"mpn": "ST-BS111K",
	"demandModel": "variable-volume",
	"workingPressureBar": {
		"typical": 6.2
	},
	"confidence": "B",
	"image": {
		"src": "/images/products/ponceuse-bande-sumake-st-bs111k.webp",
		"alt": "Repères techniques : Sumake ST-BS111K",
		"sourceUrl": "https://sumakenorthamerica.com/wp-content/uploads/2024/06/2024-Pneumatic-Tools-Catalog.pdf",
		"sourceLabel": "Carte technique CompatAir, données déclarées par le fabricant"
	},
	"variant": {
		"familyId": "sumake-st-bs111k",
		"label": "Référence ST-BS111K",
		"distinguishingAttributes": {
			"reference": "ST-BS111K",
			"Consommation dans les unités du tableau": "480 L/min ; 17 cfm",
			"Configuration complète publiée": "ST-BS111K",
			"Régime de consommation": "Non précisé par le tableau ; aucun équivalent en charge ou maximal calculé"
		}
	},
	"editorial": {
		"overview": "Le kit ST-BS111K à 16 000 tr/min prévoit cinq formats de bandes, dont 10 × 330 mm pour la bande fournie. Le ST-BS111G et le ST-BS112G sont décrits avec bande 20 × 520 mm et galets respectivement en fer et caoutchouc. Le kit se distingue par le choix du galet et du format.",
		"verifiedFacts": [
			"Désignation et configuration documentées à la page PDF 49.",
			"Configuration complète publiée : ST-BS111K.",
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
			"value": "Page PDF 49",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p49"
			]
		},
		{
			"label": "Consommation dans les unités du tableau",
			"value": "480 L/min ; 17 cfm",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p49"
			]
		},
		{
			"label": "Configuration complète publiée",
			"value": "ST-BS111K",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p49"
			]
		},
		{
			"label": "Régime de consommation",
			"value": "Non précisé par le tableau ; aucun équivalent en charge ou maximal calculé",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p49"
			]
		},
		{
			"label": "Ligne technique originale du modèle",
			"value": "ST-BS111K 10x330 3/8x13 16,000 32 0 12-3/5 1/4’’ 3/8’’ 480 17 0.85 1.80 10PCS/Ctn/11/1.4'",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p49"
			]
		},
		{
			"label": "Débit documentaire et conditions",
			"value": "480 L/min et 17 cfm, régime non indiqué. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-ponceuse-bande-sumake-st-bs111k"
			]
		}
	],
	"evidence": [
		{
			"id": "documented-d-sumake-na-2024-p49",
			"sourceUrl": "https://sumakenorthamerica.com/wp-content/uploads/2024/06/2024-Pneumatic-Tools-Catalog.pdf#page=49",
			"sourceLabel": "sumake-na-2024, page PDF 49",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-09-30",
			"confidence": "B",
			"notes": "SHA-256 9ad8de928d1401a57c1094677b32441ea89915e2248ef4e7950148ac1d955299. Transcription, unités originales et périmètre conservés dans le lot documentaire. Aucun essai physique réalisé."
		},
		{
			"id": "review-december3-2026-ponceuse-bande-sumake-st-bs111k",
			"sourceUrl": "https://sumakenorthamerica.com/wp-content/uploads/2024/06/2024-Pneumatic-Tools-Catalog.pdf#page=49",
			"sourceLabel": "Sumake ST-BS111K, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet 9ad8de928d1401a57c1094677b32441ea89915e2248ef4e7950148ac1d955299. Sumake, PDF p. 49. Le kit ST-BS111K à 16 000 tr/min prévoit cinq formats de bandes, dont 10 × 330 mm pour la bande fournie. Le ST-BS111G et le ST-BS112G sont décrits avec bande 20 × 520 mm et galets respectivement en fer et caoutchouc. Le kit se distingue par le choix du galet et du format. Débit publié : 480 L/min et 17 cfm, régime non indiqué. Pression d’alimentation recommandée dans le catalogue : 6,2 bar. Le document ne rattache pas le débit à une pression de mesure appariée. La donnée publiée reste documentaire et le moteur renvoie insufficient_data faute de conditions de mesure suffisantes."
		}
	],
	"fieldSources": {
		"mpn": [
			"documented-d-sumake-na-2024-p49"
		],
		"workingPressureBar": [
			"documented-d-sumake-na-2024-p49"
		]
	},
	"notes": [],
	"demandExplanation": "Le document ne rattache pas le débit à une pression de mesure appariée."
};

export default product;
