import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "meuleuse-top-cat-300ge-30000-1-4",
	"slug": "meuleuse-top-cat-300ge-30000-1-4",
	"categoryId": "meuleuse",
	"category": "meuleuse",
	"label": "Top Cat 300GE;30000;1/4",
	"brand": "Top Cat",
	"model": "300GE;30000;1/4",
	"mpn": "300GE;30000;1/4",
	"demandModel": "variable-volume",
	"workingPressureBar": {},
	"confidence": "B",
	"image": {
		"src": "/images/products/meuleuse-top-cat-300ge-30000-1-4.webp",
		"alt": "Repères techniques : Top Cat 300GE;30000;1/4",
		"sourceUrl": "https://www.intlairtool.com/content/catalogs-page-pdfs/Top-Cat-Air-Tools.pdf",
		"sourceLabel": "Carte technique CompatAir, établie à partir du document constructeur"
	},
	"variant": {
		"familyId": "top-cat-300ge",
		"label": "Code constructeur 300GE;30000;1/4",
		"distinguishingAttributes": {
			"codeCatalogue": "300GE;30000;1/4"
		}
	},
	"editorial": {
		"overview": "Le 300GE à 30 000 tr/min utilise la pince de 1/4 pouce et un levier standard. Le 300GEK à même vitesse a le levier de sécurité. Le 300GE à 25 000 tr/min conserve le principe de commande standard. Choisir ensemble le type de levier et la vitesse.",
		"verifiedFacts": [
			"Référence complète imprimée : 300GE;30000;1/4, page PDF 62.",
			"All tools are designed to operate at an air line pressure of 90 PSI (6.2 Bar) maximum. Catalogue PDF page 7.",
			"Consommation annoncée dans la documentation : 11,8 L/s au maximum pour la série 300GE.",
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
			"value": "Page PDF 62",
			"evidenceIds": [
				"documented-20260930-topcat-issued"
			]
		},
		{
			"label": "Code complet de configuration",
			"value": "300GE;30000;1/4",
			"evidenceIds": [
				"documented-20260930-topcat-issued"
			]
		},
		{
			"label": "Vitesse comprise dans la désignation",
			"value": "30000 min⁻¹",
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
			"value": "11,8 L/s au maximum pour la série 300GE. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-meuleuse-top-cat-300ge-30000-1-4"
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
			"id": "review-december3-2026-meuleuse-top-cat-300ge-30000-1-4",
			"sourceUrl": "https://www.intlairtool.com/content/catalogs-page-pdfs/Top-Cat-Air-Tools.pdf",
			"sourceLabel": "Top Cat 300GE;30000;1/4, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet 4b4cea2c0cb0cfea87b1e287908e271388254005eda2136bb116549893decf7a. Top Cat, PDF p. 62. Le 300GE à 30 000 tr/min utilise la pince de 1/4 pouce et un levier standard. Le 300GEK à même vitesse a le levier de sécurité. Le 300GE à 25 000 tr/min conserve le principe de commande standard. Choisir ensemble le type de levier et la vitesse. Débit publié : 11,8 L/s au maximum pour la série 300GE. La notice indique 90 psi comme limite de service. Le document ne rattache pas le débit à une pression de mesure appariée. La donnée publiée reste documentaire et le moteur renvoie insufficient_data faute de conditions de mesure suffisantes."
		}
	],
	"fieldSources": {
		"mpn": [
			"documented-20260930-topcat-issued"
		],
		"workingPressureBar": [
			"review-december3-2026-meuleuse-top-cat-300ge-30000-1-4"
		]
	},
	"notes": [
		"consommation maximale ; aucune conversion en consommation en charge n’est effectuée.",
		"Pression publiée en bar : 6.2."
	],
	"demandExplanation": "Le document ne rattache pas le débit à une pression de mesure appariée."
};

export default product;
