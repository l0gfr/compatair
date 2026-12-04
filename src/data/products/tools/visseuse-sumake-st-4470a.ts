import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "visseuse-sumake-st-4470a",
	"slug": "visseuse-sumake-st-4470a",
	"categoryId": "visseuse",
	"category": "visseuse",
	"label": "Sumake ST-4470A",
	"brand": "Sumake",
	"model": "ST-4470A",
	"mpn": "ST-4470A",
	"demandModel": "variable-volume",
	"workingPressureBar": {
		"typical": 6.2
	},
	"confidence": "B",
	"image": {
		"src": "/images/products/visseuse-sumake-st-4470a.webp",
		"alt": "Repères techniques : Sumake ST-4470A",
		"sourceUrl": "https://sumakenorthamerica.com/wp-content/uploads/2024/06/2024-Pneumatic-Tools-Catalog.pdf",
		"sourceLabel": "Carte technique CompatAir, données déclarées par le fabricant"
	},
	"variant": {
		"familyId": "sumake-st-4470a",
		"label": "Référence ST-4470A",
		"distinguishingAttributes": {
			"reference": "ST-4470A",
			"Consommation dans les unités du tableau": "270 L/min ; 9.5 cfm",
			"Configuration complète publiée": "ST-4470A",
			"Régime de consommation": "Non précisé par le tableau ; aucun équivalent en charge ou maximal calculé"
		}
	},
	"editorial": {
		"overview": "Le ST-4470A est donné à 8 000 tr/min à vide, 225 mm et 1,1 kg. À embout de 6,35 mm et couple de tableau de 148 Nm identiques, le ST-4469 indique 7 500 tr/min, 230 mm et 1,12 kg. Contrôler l’encombrement et la vitesse propres à la référence.",
		"verifiedFacts": [
			"Désignation et configuration documentées à la page PDF 12.",
			"Configuration complète publiée : ST-4470A.",
			"Consommation annoncée dans la documentation : 270 L/min et 9,5 cfm, régime non indiqué.",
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
			"value": "Page PDF 12",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p12"
			]
		},
		{
			"label": "Consommation dans les unités du tableau",
			"value": "270 L/min ; 9.5 cfm",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p12"
			]
		},
		{
			"label": "Configuration complète publiée",
			"value": "ST-4470A",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p12"
			]
		},
		{
			"label": "Régime de consommation",
			"value": "Non précisé par le tableau ; aucun équivalent en charge ou maximal calculé",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p12"
			]
		},
		{
			"label": "Ligne technique originale du modèle",
			"value": "ST-4470A 6.35 1/4 8,000 200 148 225 8-23/26 1/4” 3/8” 270 9.5 1.1 2.4 10/Ctn/13/0.9’",
			"evidenceIds": [
				"documented-d-sumake-na-2024-p12"
			]
		},
		{
			"label": "Débit documentaire et conditions",
			"value": "270 L/min et 9,5 cfm, régime non indiqué. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-visseuse-sumake-st-4470a"
			]
		}
	],
	"evidence": [
		{
			"id": "documented-d-sumake-na-2024-p12",
			"sourceUrl": "https://sumakenorthamerica.com/wp-content/uploads/2024/06/2024-Pneumatic-Tools-Catalog.pdf#page=12",
			"sourceLabel": "sumake-na-2024, page PDF 12",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-09-30",
			"confidence": "B",
			"notes": "SHA-256 9ad8de928d1401a57c1094677b32441ea89915e2248ef4e7950148ac1d955299. Transcription, unités originales et périmètre conservés dans le lot documentaire. Aucun essai physique réalisé."
		},
		{
			"id": "review-december3-2026-visseuse-sumake-st-4470a",
			"sourceUrl": "https://sumakenorthamerica.com/wp-content/uploads/2024/06/2024-Pneumatic-Tools-Catalog.pdf#page=12",
			"sourceLabel": "Sumake ST-4470A, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet 9ad8de928d1401a57c1094677b32441ea89915e2248ef4e7950148ac1d955299. Sumake, PDF p. 12. Le ST-4470A est donné à 8 000 tr/min à vide, 225 mm et 1,1 kg. À embout de 6,35 mm et couple de tableau de 148 Nm identiques, le ST-4469 indique 7 500 tr/min, 230 mm et 1,12 kg. Contrôler l’encombrement et la vitesse propres à la référence. Débit publié : 270 L/min et 9,5 cfm, régime non indiqué. Pression d’alimentation recommandée dans le catalogue : 6,2 bar. Le document ne rattache pas le débit à une pression de mesure appariée. La donnée publiée reste documentaire et le moteur renvoie insufficient_data faute de conditions de mesure suffisantes."
		}
	],
	"fieldSources": {
		"mpn": [
			"documented-d-sumake-na-2024-p12"
		],
		"workingPressureBar": [
			"documented-d-sumake-na-2024-p12"
		]
	},
	"notes": [],
	"demandExplanation": "Le document ne rattache pas le débit à une pression de mesure appariée."
};

export default product;
