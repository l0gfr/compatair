import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "boulonneuse-uryu-uan-611rm-30c-26822",
	"slug": "boulonneuse-uryu-uan-611rm-30c-26822",
	"categoryId": "boulonneuse",
	"category": "boulonneuse",
	"label": "URYU UAN-611RM-30C (réf. 26822)",
	"brand": "URYU",
	"model": "UAN-611RM-30C",
	"mpn": "26822",
	"demandModel": "variable-volume",
	"workingPressureBar": {
		"typical": 6
	},
	"confidence": "B",
	"image": {
		"src": "/images/products/boulonneuse-uryu-uan-611rm-30c-26822.webp",
		"alt": "Repères techniques : URYU UAN-611RM-30C (réf. 26822)",
		"sourceUrl": "https://www.uryu.co.jp/wordpress/wp-content/themes/uryu-new/assets/pdf/product/en/2020/P37.pdf",
		"sourceLabel": "Carte technique CompatAir, établie à partir du document constructeur"
	},
	"variant": {
		"familyId": "uryu-uan-611rm-30c",
		"label": "Code constructeur 26822",
		"distinguishingAttributes": {
			"codeCatalogue": "26822",
			"reference": "26822"
		}
	},
	"editorial": {
		"overview": "Le code 26822 du UAN-611RM-30C indique 270 tr/min et une plage indicative de 13 à 25 Nm. Le 40C code 26832 affiche 400 tr/min et 10 à 18 Nm pour la même longueur de 409 mm. La vitesse et le couple séparent deux références d’encombrement égal.",
		"verifiedFacts": [
			"Référence complète imprimée : 26822, page PDF 1.",
			"SPECIFICATIONS                                        Recommended Air Pressure : 0.6MPa (85psi)\nSPECIFICATIONS                                        Recommended Air Pressure : 0.6MPa (85psi)",
			"Consommation annoncée dans la documentation : 0,60 m³/min en moyenne.",
			"Pression d’alimentation recommandée : 0,6 MPa."
		],
		"limitations": [
			"Le document ne rattache pas le débit à une pression de mesure appariée.",
			"La disponibilité actuelle, les accessoires inclus et les conditions de sécurité doivent être confirmés sur la notice de cette référence."
		]
	},
	"specifications": [
		{
			"label": "Localisation du tableau",
			"value": "Page PDF 1",
			"evidenceIds": [
				"documented-20260930-uryu-p37"
			]
		},
		{
			"label": "Code URYU du tableau",
			"value": "26822",
			"evidenceIds": [
				"documented-20260930-uryu-p37"
			]
		},
		{
			"label": "Consommation moyenne originale",
			"value": "0.6 m³/min ; 21.2 ft³/min",
			"evidenceIds": [
				"documented-20260930-uryu-p37"
			]
		},
		{
			"label": "Pression recommandée dans le tableau",
			"value": "Pression d’alimentation recommandée : 0,6 MPa.",
			"evidenceIds": [
				"documented-20260930-uryu-p37"
			]
		},
		{
			"label": "Débit documentaire et conditions",
			"value": "0,60 m³/min en moyenne. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-boulonneuse-uryu-uan-611rm-30c-26822"
			]
		}
	],
	"evidence": [
		{
			"id": "documented-20260930-uryu-p37",
			"sourceUrl": "https://www.uryu.co.jp/wordpress/wp-content/themes/uryu-new/assets/pdf/product/en/2020/P37.pdf",
			"sourceLabel": "URYU, catalogue 2020 : uryu-P37",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-09-30",
			"confidence": "B",
			"notes": "Document constructeur consulté le 2026-09-30. SHA-256 89b37c84865085c98aa0bfaa6639cfbe9e7634d09c3657d12e05e9a8cef17a7b. La transcription et les pages PDF sont versionnées dans le lot documentaire. Le lieu d’hébergement ne constitue pas une validation indépendante."
		},
		{
			"id": "review-december3-2026-boulonneuse-uryu-uan-611rm-30c-26822",
			"sourceUrl": "https://www.uryu.co.jp/wordpress/wp-content/themes/uryu-new/assets/pdf/product/en/2020/P37.pdf",
			"sourceLabel": "URYU UAN-611RM-30C, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet 89b37c84865085c98aa0bfaa6639cfbe9e7634d09c3657d12e05e9a8cef17a7b. URYU, PDF p. 1. Le code 26822 du UAN-611RM-30C indique 270 tr/min et une plage indicative de 13 à 25 Nm. Le 40C code 26832 affiche 400 tr/min et 10 à 18 Nm pour la même longueur de 409 mm. La vitesse et le couple séparent deux références d’encombrement égal. Débit publié : 0,60 m³/min en moyenne. Pression d’alimentation recommandée : 0,6 MPa. Le document ne rattache pas le débit à une pression de mesure appariée. La donnée publiée reste documentaire et le moteur renvoie insufficient_data faute de conditions de mesure suffisantes."
		}
	],
	"fieldSources": {
		"mpn": [
			"documented-20260930-uryu-p37"
		],
		"workingPressureBar": [
			"documented-20260930-uryu-p37"
		]
	},
	"notes": [
		"consommation moyenne ; aucune conversion en consommation en charge n’est effectuée.",
		"Pression publiée en MPa : 0.6."
	],
	"demandExplanation": "Le document ne rattache pas le débit à une pression de mesure appariée."
};

export default product;
