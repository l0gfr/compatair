import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "meuleuse-uryu-ag-100s-in-53902",
	"slug": "meuleuse-uryu-ag-100s-in-53902",
	"categoryId": "meuleuse",
	"category": "meuleuse",
	"label": "URYU AG-100S(IN) (réf. 53902)",
	"brand": "URYU",
	"model": "AG-100S(IN)",
	"mpn": "53902",
	"demandModel": "variable-volume",
	"workingPressureBar": {
		"typical": 6
	},
	"confidence": "B",
	"image": {
		"src": "/images/products/meuleuse-uryu-ag-100s-in-53902.webp",
		"alt": "Repères techniques : URYU AG-100S(IN) (réf. 53902)",
		"sourceUrl": "https://www.uryu.co.jp/wordpress/wp-content/themes/uryu-new/assets/pdf/product/en/2020/P57_61.pdf",
		"sourceLabel": "Carte technique CompatAir, établie à partir du document constructeur"
	},
	"variant": {
		"familyId": "uryu-ag-100s-in",
		"label": "Code constructeur 53902",
		"distinguishingAttributes": {
			"codeCatalogue": "53902",
			"reference": "53902"
		}
	},
	"editorial": {
		"overview": "Le code 53902 identifie l’AG-100S avec échappement IN, disque de 100 mm, 13 500 tr/min et longueur de 175 mm. Le 53972 donne l’AG-100L OUT à 179 mm et conserve le diamètre. L’emplacement de l’échappement et l’encombrement distinguent les montages.",
		"verifiedFacts": [
			"Référence complète imprimée : 53902, page PDF 2.",
			"SPECIFICATIONS                                       Recommended Air Pressure : 0.6MPa (85psi)\nSPECIFICATIONS                                       Recommended Air Pressure : 0.6MPa (85psi)",
			"Consommation annoncée dans la documentation : 0,50 m³/min en moyenne.",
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
			"value": "Page PDF 2",
			"evidenceIds": [
				"documented-20260930-uryu-p57-61"
			]
		},
		{
			"label": "Code URYU du tableau",
			"value": "53902",
			"evidenceIds": [
				"documented-20260930-uryu-p57-61"
			]
		},
		{
			"label": "Consommation moyenne originale",
			"value": "0.5 m³/min ; 18.0 ft³/min",
			"evidenceIds": [
				"documented-20260930-uryu-p57-61"
			]
		},
		{
			"label": "Pression recommandée dans le tableau",
			"value": "Pression d’alimentation recommandée : 0,6 MPa.",
			"evidenceIds": [
				"documented-20260930-uryu-p57-61"
			]
		},
		{
			"label": "Débit documentaire et conditions",
			"value": "0,50 m³/min en moyenne. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-meuleuse-uryu-ag-100s-in-53902"
			]
		}
	],
	"evidence": [
		{
			"id": "documented-20260930-uryu-p57-61",
			"sourceUrl": "https://www.uryu.co.jp/wordpress/wp-content/themes/uryu-new/assets/pdf/product/en/2020/P57_61.pdf",
			"sourceLabel": "URYU, catalogue 2020 : uryu-P57_61",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-09-30",
			"confidence": "B",
			"notes": "Document constructeur consulté le 2026-09-30. SHA-256 f00ce52018de3cd2c8f093e9762bb4f6c63230f68c6a1b04217089408fe89245. La transcription et les pages PDF sont versionnées dans le lot documentaire. Le lieu d’hébergement ne constitue pas une validation indépendante."
		},
		{
			"id": "review-december3-2026-meuleuse-uryu-ag-100s-in-53902",
			"sourceUrl": "https://www.uryu.co.jp/wordpress/wp-content/themes/uryu-new/assets/pdf/product/en/2020/P57_61.pdf",
			"sourceLabel": "URYU AG-100S(IN), document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet f00ce52018de3cd2c8f093e9762bb4f6c63230f68c6a1b04217089408fe89245. URYU, PDF p. 2. Le code 53902 identifie l’AG-100S avec échappement IN, disque de 100 mm, 13 500 tr/min et longueur de 175 mm. Le 53972 donne l’AG-100L OUT à 179 mm et conserve le diamètre. L’emplacement de l’échappement et l’encombrement distinguent les montages. Débit publié : 0,50 m³/min en moyenne. Pression d’alimentation recommandée : 0,6 MPa. Le document ne rattache pas le débit à une pression de mesure appariée. La donnée publiée reste documentaire et le moteur renvoie insufficient_data faute de conditions de mesure suffisantes."
		}
	],
	"fieldSources": {
		"mpn": [
			"documented-20260930-uryu-p57-61"
		],
		"workingPressureBar": [
			"documented-20260930-uryu-p57-61"
		]
	},
	"notes": [
		"consommation moyenne ; aucune conversion en consommation en charge n’est effectuée.",
		"Pression publiée en MPa : 0.6."
	],
	"demandExplanation": "Le document ne rattache pas le débit à une pression de mesure appariée."
};

export default product;
