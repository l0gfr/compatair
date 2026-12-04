import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "marteau-a-river-uryu-brh-5ud-70952",
	"slug": "marteau-a-river-uryu-brh-5ud-70952",
	"categoryId": "marteau-a-river",
	"category": "marteau-a-river",
	"label": "URYU BRH-5UD (réf. 70952)",
	"brand": "URYU",
	"model": "BRH-5UD",
	"mpn": "70952",
	"demandModel": "variable-volume",
	"workingPressureBar": {
		"typical": 6
	},
	"confidence": "B",
	"image": {
		"src": "/images/products/marteau-a-river-uryu-brh-5ud-70952.webp",
		"alt": "Repères techniques : URYU BRH-5UD (réf. 70952)",
		"sourceUrl": "https://www.uryu.co.jp/wordpress/wp-content/themes/uryu-new/assets/pdf/product/en/2020/P70_71.pdf",
		"sourceLabel": "Carte technique CompatAir, établie à partir du document constructeur"
	},
	"variant": {
		"familyId": "uryu-brh-5ud",
		"label": "Code constructeur 70952",
		"distinguishingAttributes": {
			"codeCatalogue": "70952",
			"reference": "70952"
		}
	},
	"editorial": {
		"overview": "Le 70952 appartient à la colonne H du BRH-5UD, frappe à 1 800 coups/min et mesure 211 mm. Le 70892 est le BRH-1UD H à 2 800 coups/min et 143 mm. Vérifier la variante H et l’accès en bout de pièce.",
		"verifiedFacts": [
			"Référence complète imprimée : 70952, page PDF 1.",
			"SPECIFICATIONS                                       Recommended Air Pressure : 0.6MPa (85psi)\nSPECIFICATIONS                                       Recommended Air Pressure : 0.6MPa (85psi)",
			"Consommation annoncée dans la documentation : 0,37 m³/min en moyenne.",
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
				"documented-20260930-uryu-p70-71"
			]
		},
		{
			"label": "Code URYU du tableau",
			"value": "70952",
			"evidenceIds": [
				"documented-20260930-uryu-p70-71"
			]
		},
		{
			"label": "Consommation moyenne originale",
			"value": "0.37 m³/min ; 13.0 ft³/min",
			"evidenceIds": [
				"documented-20260930-uryu-p70-71"
			]
		},
		{
			"label": "Pression recommandée dans le tableau",
			"value": "Pression d’alimentation recommandée : 0,6 MPa.",
			"evidenceIds": [
				"documented-20260930-uryu-p70-71"
			]
		},
		{
			"label": "Débit documentaire et conditions",
			"value": "0,37 m³/min en moyenne. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-marteau-a-river-uryu-brh-5ud-70952"
			]
		}
	],
	"evidence": [
		{
			"id": "documented-20260930-uryu-p70-71",
			"sourceUrl": "https://www.uryu.co.jp/wordpress/wp-content/themes/uryu-new/assets/pdf/product/en/2020/P70_71.pdf",
			"sourceLabel": "URYU, catalogue 2020 : uryu-P70_71",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-09-30",
			"confidence": "B",
			"notes": "Document constructeur consulté le 2026-09-30. SHA-256 51a1fe7622e1fe09d10ce44fc0fdbe4bc87c11f14d72836a26e18c2a733d7884. La transcription et les pages PDF sont versionnées dans le lot documentaire. Le lieu d’hébergement ne constitue pas une validation indépendante."
		},
		{
			"id": "review-december3-2026-marteau-a-river-uryu-brh-5ud-70952",
			"sourceUrl": "https://www.uryu.co.jp/wordpress/wp-content/themes/uryu-new/assets/pdf/product/en/2020/P70_71.pdf",
			"sourceLabel": "URYU BRH-5UD, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet 51a1fe7622e1fe09d10ce44fc0fdbe4bc87c11f14d72836a26e18c2a733d7884. URYU, PDF p. 1. Le 70952 appartient à la colonne H du BRH-5UD, frappe à 1 800 coups/min et mesure 211 mm. Le 70892 est le BRH-1UD H à 2 800 coups/min et 143 mm. Vérifier la variante H et l’accès en bout de pièce. Débit publié : 0,37 m³/min en moyenne. Pression d’alimentation recommandée : 0,6 MPa. Le document ne rattache pas le débit à une pression de mesure appariée. La donnée publiée reste documentaire et le moteur renvoie insufficient_data faute de conditions de mesure suffisantes."
		}
	],
	"fieldSources": {
		"mpn": [
			"documented-20260930-uryu-p70-71"
		],
		"workingPressureBar": [
			"documented-20260930-uryu-p70-71"
		]
	},
	"notes": [
		"consommation moyenne ; aucune conversion en consommation en charge n’est effectuée.",
		"Pression publiée en MPa : 0.6."
	],
	"demandExplanation": "Le document ne rattache pas le débit à une pression de mesure appariée."
};

export default product;
