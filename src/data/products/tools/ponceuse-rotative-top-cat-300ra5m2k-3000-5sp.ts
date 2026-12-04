import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "ponceuse-rotative-top-cat-300ra5m2k-3000-5sp",
	"slug": "ponceuse-rotative-top-cat-300ra5m2k-3000-5sp",
	"categoryId": "ponceuse-rotative",
	"category": "ponceuse-rotative",
	"label": "Top Cat 300RA5m2K;3000;5SP",
	"brand": "Top Cat",
	"model": "300RA5m2K;3000;5SP",
	"mpn": "300RA5m2K;3000;5SP",
	"demandModel": "variable-volume",
	"workingPressureBar": {},
	"confidence": "B",
	"image": {
		"src": "/images/products/ponceuse-rotative-top-cat-300ra5m2k-3000-5sp.webp",
		"alt": "Repères techniques : Top Cat 300RA5m2K;3000;5SP",
		"sourceUrl": "https://www.intlairtool.com/content/catalogs-page-pdfs/Top-Cat-Air-Tools.pdf",
		"sourceLabel": "Carte technique CompatAir, établie à partir du document constructeur"
	},
	"variant": {
		"familyId": "top-cat-300ra5m2k",
		"label": "Code constructeur 300RA5m2K;3000;5SP",
		"distinguishingAttributes": {
			"codeCatalogue": "300RA5m2K;3000;5SP"
		}
	},
	"editorial": {
		"overview": "Le 300RA5M2K à levier de sécurité prend un plateau de 5 pouces à 3 000 tr/min. Le 400RA5M2K de même type de levier prend 7 pouces à 2 200 tr/min. Vérifier la dimension du plateau et le régime admissible de son support.",
		"verifiedFacts": [
			"Référence complète imprimée : 300RA5m2K;3000;5SP, page PDF 40.",
			"All tools are designed to operate at an air line pressure of 90 PSI (6.2 Bar) maximum. Catalogue PDF page 7.",
			"Consommation annoncée dans la documentation : 11,8 L/s au maximum pour la série 300.",
			"La notice indique 90 psi comme limite de service."
		],
		"limitations": [
			"Le document ne rattache pas le débit à une pression de mesure appariée.",
			"Le débit maximal est un besoin conservateur ; la cadence réelle de travail n’est pas déduite du catalogue.",
			"La disponibilité actuelle, les accessoires inclus et les conditions de sécurité doivent être confirmés sur la notice de cette référence."
		]
	},
	"specifications": [
		{
			"label": "Localisation du tableau",
			"value": "Page PDF 40",
			"evidenceIds": [
				"documented-20260930-topcat-issued"
			]
		},
		{
			"label": "Code complet de configuration",
			"value": "300RA5m2K;3000;5SP",
			"evidenceIds": [
				"documented-20260930-topcat-issued"
			]
		},
		{
			"label": "Vitesse comprise dans la désignation",
			"value": "3000 min⁻¹",
			"evidenceIds": [
				"documented-20260930-topcat-issued"
			]
		},
		{
			"label": "Consommation maximale publiée",
			"value": "11.8 L/s ; 25 cfm",
			"evidenceIds": [
				"documented-20260930-topcat-issued"
			]
		},
		{
			"label": "Débit documentaire et conditions",
			"value": "11,8 L/s au maximum pour la série 300. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-ponceuse-rotative-top-cat-300ra5m2k-3000-5sp"
			]
		}
	],
	"evidence": [
		{
			"id": "documented-20260930-topcat-issued",
			"sourceUrl": "https://www.intlairtool.com/content/catalogs-page-pdfs/Top-Cat-Air-Tools.pdf",
			"sourceLabel": "Catalogue constructeur Top Cat, hébergé par International Air Tool",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-09-30",
			"confidence": "B",
			"notes": "Document constructeur consulté le 2026-09-30. SHA-256 4b4cea2c0cb0cfea87b1e287908e271388254005eda2136bb116549893decf7a. La transcription et les pages PDF sont versionnées dans le lot documentaire. Le lieu d’hébergement ne constitue pas une validation indépendante."
		},
		{
			"id": "review-december3-2026-ponceuse-rotative-top-cat-300ra5m2k-3000-5sp",
			"sourceUrl": "https://www.intlairtool.com/content/catalogs-page-pdfs/Top-Cat-Air-Tools.pdf",
			"sourceLabel": "Top Cat 300RA5m2K;3000;5SP, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet 4b4cea2c0cb0cfea87b1e287908e271388254005eda2136bb116549893decf7a. Top Cat, PDF p. 40. Le 300RA5M2K à levier de sécurité prend un plateau de 5 pouces à 3 000 tr/min. Le 400RA5M2K de même type de levier prend 7 pouces à 2 200 tr/min. Vérifier la dimension du plateau et le régime admissible de son support. Débit publié : 11,8 L/s au maximum pour la série 300. La notice indique 90 psi comme limite de service. Le document ne rattache pas le débit à une pression de mesure appariée. La donnée publiée reste documentaire et le moteur renvoie insufficient_data faute de conditions de mesure suffisantes."
		}
	],
	"fieldSources": {
		"mpn": [
			"documented-20260930-topcat-issued"
		],
		"workingPressureBar": [
			"review-december3-2026-ponceuse-rotative-top-cat-300ra5m2k-3000-5sp"
		]
	},
	"notes": [
		"consommation maximale ; aucune conversion en consommation en charge n’est effectuée.",
		"Pression publiée en bar : 6.2."
	],
	"demandExplanation": "Le document ne rattache pas le débit à une pression de mesure appariée."
};

export default product;
