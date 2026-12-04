import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "cle-a-chocs-sumake-st-55883",
	"slug": "cle-a-chocs-sumake-st-55883",
	"categoryId": "cle-a-chocs",
	"category": "cle-a-chocs",
	"label": "Sumake ST-55883",
	"brand": "Sumake",
	"model": "ST-55883",
	"mpn": "ST-55883",
	"demandModel": "variable-volume",
	"workingPressureBar": {
		"typical": 6.2
	},
	"confidence": "B",
	"image": {
		"src": "/images/products/cle-a-chocs-sumake-st-55883.webp",
		"alt": "Repères techniques : Sumake ST-55883",
		"sourceUrl": "https://sumakenorthamerica.com/wp-content/uploads/2024/06/2024-Pneumatic-Tools-Catalog.pdf",
		"sourceLabel": "Carte technique CompatAir, données déclarées par le fabricant"
	},
	"variant": {
		"familyId": "sumake-st-55883",
		"label": "Référence ST-55883",
		"distinguishingAttributes": {
			"reference": "ST-55883",
			"Consommation dans les unités du tableau": "708 L/min ; 25 cfm",
			"Configuration complète publiée": "ST-55883",
			"Régime de consommation": "Non précisé par le tableau ; aucun équivalent en charge ou maximal calculé"
		}
	},
	"editorial": {
		"overview": "Le ST-55883 a un carré de 1 pouce dans la configuration standard. Le ST-55883-8 ajoute une enclume allongée de 8 pouces et le ST-55886 passe au carré de 1½ pouce. Choisir la référence en fonction du dégagement et des douilles.",
		"verifiedFacts": [
			"Désignation et configuration documentées à la page PDF 7.",
			"Configuration complète publiée : ST-55883.",
			"Consommation annoncée dans la documentation : 708 L/min et 25 cfm, régime non indiqué.",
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
			"value": "Page PDF 7",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p7"
			]
		},
		{
			"label": "Consommation dans les unités du tableau",
			"value": "708 L/min ; 25 cfm",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p7"
			]
		},
		{
			"label": "Configuration complète publiée",
			"value": "ST-55883",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p7"
			]
		},
		{
			"label": "Régime de consommation",
			"value": "Non précisé par le tableau ; aucun équivalent en charge ou maximal calculé",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p7"
			]
		},
		{
			"label": "Ligne technique originale du modèle",
			"value": "ST-55883 1 M48 1-7/8 3,000 3,388 2,500 448 17-2/3 1/2” 1/2” 708 25 15.2 33.5 1Pcs/Ctn/16.5/0.9’",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p7"
			]
		},
		{
			"label": "Débit documentaire et conditions",
			"value": "708 L/min et 25 cfm, régime non indiqué. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-cle-a-chocs-sumake-st-55883"
			]
		}
	],
	"evidence": [
		{
			"id": "documented-d-sumake-na-2024-p7",
			"sourceUrl": "https://sumakenorthamerica.com/wp-content/uploads/2024/06/2024-Pneumatic-Tools-Catalog.pdf#page=7",
			"sourceLabel": "sumake-na-2024, page PDF 7",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-09-30",
			"confidence": "B",
			"notes": "SHA-256 9ad8de928d1401a57c1094677b32441ea89915e2248ef4e7950148ac1d955299. Transcription, unités originales et périmètre conservés dans le lot documentaire. Aucun essai physique réalisé."
		},
		{
			"id": "review-december3-2026-cle-a-chocs-sumake-st-55883",
			"sourceUrl": "https://sumakenorthamerica.com/wp-content/uploads/2024/06/2024-Pneumatic-Tools-Catalog.pdf#page=7",
			"sourceLabel": "Sumake ST-55883, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet 9ad8de928d1401a57c1094677b32441ea89915e2248ef4e7950148ac1d955299. Sumake, PDF p. 7. Le ST-55883 a un carré de 1 pouce dans la configuration standard. Le ST-55883-8 ajoute une enclume allongée de 8 pouces et le ST-55886 passe au carré de 1½ pouce. Choisir la référence en fonction du dégagement et des douilles. Débit publié : 708 L/min et 25 cfm, régime non indiqué. Pression d’alimentation recommandée dans le catalogue : 6,2 bar. Le document ne rattache pas le débit à une pression de mesure appariée. La donnée publiée reste documentaire et le moteur renvoie insufficient_data faute de conditions de mesure suffisantes."
		}
	],
	"fieldSources": {
		"mpn": [
			"documented-d-sumake-na-2024-p7"
		],
		"workingPressureBar": [
			"documented-d-sumake-na-2024-p7"
		]
	},
	"notes": [],
	"demandExplanation": "Le document ne rattache pas le débit à une pression de mesure appariée."
};

export default product;
