import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "ponceuse-rotative-sumake-st-c122-2",
	"slug": "ponceuse-rotative-sumake-st-c122-2",
	"categoryId": "ponceuse-rotative",
	"category": "ponceuse-rotative",
	"label": "Sumake ST-C122-2",
	"brand": "Sumake",
	"model": "ST-C122-2",
	"mpn": "ST-C122-2",
	"demandModel": "variable-volume",
	"workingPressureBar": {
		"typical": 6.2
	},
	"confidence": "B",
	"image": {
		"src": "/images/products/ponceuse-rotative-sumake-st-c122-2.webp",
		"alt": "Repères techniques : Sumake ST-C122-2",
		"sourceUrl": "https://sumakenorthamerica.com/wp-content/uploads/2024/06/2024-Pneumatic-Tools-Catalog.pdf",
		"sourceLabel": "Carte technique CompatAir, données déclarées par le fabricant"
	},
	"variant": {
		"familyId": "sumake-st-c122-2",
		"label": "Référence ST-C122-2",
		"distinguishingAttributes": {
			"reference": "ST-C122-2",
			"Consommation dans les unités du tableau": "340 L/min ; 12 cfm",
			"Configuration complète publiée": "ST-C122-2",
			"Régime de consommation": "Non précisé par le tableau ; aucun équivalent en charge ou maximal calculé"
		}
	},
	"editorial": {
		"overview": "Le ST-C122-2 prend un plateau de 51 mm et le ST-C122 un plateau de 76 mm. Les deux lignes donnent 17 000 tr/min et le filetage 1/4-20T. Le suffixe distingue la surface de travail pour une même vitesse.",
		"verifiedFacts": [
			"Désignation et configuration documentées à la page PDF 20.",
			"Configuration complète publiée : ST-C122-2.",
			"Consommation annoncée dans la documentation : 340 L/min et 12 cfm, régime non indiqué.",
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
			"value": "Page PDF 20",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p20"
			]
		},
		{
			"label": "Consommation dans les unités du tableau",
			"value": "340 L/min ; 12 cfm",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p20"
			]
		},
		{
			"label": "Configuration complète publiée",
			"value": "ST-C122-2",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p20"
			]
		},
		{
			"label": "Régime de consommation",
			"value": "Non précisé par le tableau ; aucun équivalent en charge ou maximal calculé",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p20"
			]
		},
		{
			"label": "Ligne technique originale du modèle",
			"value": "ST-C122-2 51 2 1/4\"-20T 17,000 145 5-2/3 1/4” 3/8” 340 12 0.7 1.5 10Pcs/Ctn/9/1'",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p20"
			]
		},
		{
			"label": "Débit documentaire et conditions",
			"value": "340 L/min et 12 cfm, régime non indiqué. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-ponceuse-rotative-sumake-st-c122-2"
			]
		}
	],
	"evidence": [
		{
			"id": "documented-d-sumake-na-2024-p20",
			"sourceUrl": "https://sumakenorthamerica.com/wp-content/uploads/2024/06/2024-Pneumatic-Tools-Catalog.pdf#page=20",
			"sourceLabel": "sumake-na-2024, page PDF 20",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-09-30",
			"confidence": "B",
			"notes": "SHA-256 9ad8de928d1401a57c1094677b32441ea89915e2248ef4e7950148ac1d955299. Transcription, unités originales et périmètre conservés dans le lot documentaire. Aucun essai physique réalisé."
		},
		{
			"id": "review-december3-2026-ponceuse-rotative-sumake-st-c122-2",
			"sourceUrl": "https://sumakenorthamerica.com/wp-content/uploads/2024/06/2024-Pneumatic-Tools-Catalog.pdf#page=20",
			"sourceLabel": "Sumake ST-C122-2, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet 9ad8de928d1401a57c1094677b32441ea89915e2248ef4e7950148ac1d955299. Sumake, PDF p. 20. Le ST-C122-2 prend un plateau de 51 mm et le ST-C122 un plateau de 76 mm. Les deux lignes donnent 17 000 tr/min et le filetage 1/4-20T. Le suffixe distingue la surface de travail pour une même vitesse. Débit publié : 340 L/min et 12 cfm, régime non indiqué. Pression d’alimentation recommandée dans le catalogue : 6,2 bar. Le document ne rattache pas le débit à une pression de mesure appariée. La donnée publiée reste documentaire et le moteur renvoie insufficient_data faute de conditions de mesure suffisantes."
		}
	],
	"fieldSources": {
		"mpn": [
			"documented-d-sumake-na-2024-p20"
		],
		"workingPressureBar": [
			"documented-d-sumake-na-2024-p20"
		]
	},
	"notes": [],
	"demandExplanation": "Le document ne rattache pas le débit à une pression de mesure appariée."
};

export default product;
