import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "perceuse-top-cat-300d3mk-8250-d3-8",
	"slug": "perceuse-top-cat-300d3mk-8250-d3-8",
	"categoryId": "perceuse",
	"category": "perceuse",
	"label": "Top Cat 300D3mK;8250;D3/8",
	"brand": "Top Cat",
	"model": "300D3mK;8250;D3/8",
	"mpn": "300D3mK;8250;D3/8",
	"demandModel": "variable-volume",
	"workingPressureBar": {},
	"confidence": "B",
	"image": {
		"src": "/images/products/perceuse-top-cat-300d3mk-8250-d3-8.webp",
		"alt": "Repères techniques : Top Cat 300D3mK;8250;D3/8",
		"sourceUrl": "https://www.intlairtool.com/content/catalogs-page-pdfs/Top-Cat-Air-Tools.pdf",
		"sourceLabel": "Carte technique CompatAir, établie à partir du document constructeur"
	},
	"variant": {
		"familyId": "top-cat-300d3mk",
		"label": "Code constructeur 300D3mK;8250;D3/8",
		"distinguishingAttributes": {
			"codeCatalogue": "300D3mK;8250;D3/8"
		}
	},
	"editorial": {
		"overview": "Le 300D3MK associe le rapport 3:1, un levier de sécurité, un mandrin 3/8 pouce et 8 250 tr/min. Le 400D3MK associe 1/2 pouce à 5 500 tr/min. Le 300D5M à mandrin 3/8 passe à 5:1 et 6 000 tr/min avec levier standard. La réduction et la commande déterminent la variante.",
		"verifiedFacts": [
			"Référence complète imprimée : 300D3mK;8250;D3/8, page PDF 70.",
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
			"value": "Page PDF 70",
			"evidenceIds": [
				"documented-20260930-topcat-issued"
			]
		},
		{
			"label": "Code complet de configuration",
			"value": "300D3mK;8250;D3/8",
			"evidenceIds": [
				"documented-20260930-topcat-issued"
			]
		},
		{
			"label": "Vitesse comprise dans la désignation",
			"value": "8250 min⁻¹",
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
				"review-december3-2026-perceuse-top-cat-300d3mk-8250-d3-8"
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
			"id": "review-december3-2026-perceuse-top-cat-300d3mk-8250-d3-8",
			"sourceUrl": "https://www.intlairtool.com/content/catalogs-page-pdfs/Top-Cat-Air-Tools.pdf",
			"sourceLabel": "Top Cat 300D3mK;8250;D3/8, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet 4b4cea2c0cb0cfea87b1e287908e271388254005eda2136bb116549893decf7a. Top Cat, PDF p. 70. Le 300D3MK associe le rapport 3:1, un levier de sécurité, un mandrin 3/8 pouce et 8 250 tr/min. Le 400D3MK associe 1/2 pouce à 5 500 tr/min. Le 300D5M à mandrin 3/8 passe à 5:1 et 6 000 tr/min avec levier standard. La réduction et la commande déterminent la variante. Débit publié : 11,8 L/s au maximum pour la série 300. La notice indique 90 psi comme limite de service. Le document ne rattache pas le débit à une pression de mesure appariée. La donnée publiée reste documentaire et le moteur renvoie insufficient_data faute de conditions de mesure suffisantes."
		}
	],
	"fieldSources": {
		"mpn": [
			"documented-20260930-topcat-issued"
		],
		"workingPressureBar": [
			"review-december3-2026-perceuse-top-cat-300d3mk-8250-d3-8"
		]
	},
	"notes": [
		"consommation maximale ; aucune conversion en consommation en charge n’est effectuée.",
		"Pression publiée en bar : 6.2."
	],
	"demandExplanation": "Le document ne rattache pas le débit à une pression de mesure appariée."
};

export default product;
