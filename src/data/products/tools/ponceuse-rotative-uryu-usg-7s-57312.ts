import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "ponceuse-rotative-uryu-usg-7s-57312",
	"slug": "ponceuse-rotative-uryu-usg-7s-57312",
	"categoryId": "ponceuse-rotative",
	"category": "ponceuse-rotative",
	"label": "URYU USG-7S (réf. 57312)",
	"brand": "URYU",
	"model": "USG-7S",
	"mpn": "57312",
	"demandModel": "variable-volume",
	"workingPressureBar": {
		"typical": 6
	},
	"confidence": "B",
	"image": {
		"src": "/images/products/ponceuse-rotative-uryu-usg-7s-57312.webp",
		"alt": "Repères techniques : URYU USG-7S (réf. 57312)",
		"sourceUrl": "https://www.uryu.co.jp/wordpress/wp-content/themes/uryu-new/assets/pdf/product/en/2020/P57_61.pdf",
		"sourceLabel": "Carte technique CompatAir, établie à partir du document constructeur"
	},
	"variant": {
		"familyId": "uryu-usg-7s",
		"label": "Code constructeur 57312",
		"distinguishingAttributes": {
			"codeCatalogue": "57312",
			"reference": "57312"
		}
	},
	"editorial": {
		"overview": "Le USG-7S code 57312 indique 180 mm, 7 600 tr/min et un raccord NPT 3/8. Le USG-4S indique 100 mm et NPT 1/4. Le USG-L180D conserve 180 mm mais mesure 267 mm contre 296 mm. Les écarts orientent le choix du disque et du raccordement.",
		"verifiedFacts": [
			"Référence complète imprimée : 57312, page PDF 2.",
			"SPECIFICATIONS                                       Recommended Air Pressure : 0.6MPa (85psi)\nSPECIFICATIONS                                       Recommended Air Pressure : 0.6MPa (85psi)",
			"Consommation annoncée dans la documentation : 1,30 m³/min en moyenne.",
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
			"value": "57312",
			"evidenceIds": [
				"documented-20260930-uryu-p57-61"
			]
		},
		{
			"label": "Consommation moyenne originale",
			"value": "1.3 m³/min ; 46.0 ft³/min",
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
			"value": "1,30 m³/min en moyenne. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-ponceuse-rotative-uryu-usg-7s-57312"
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
			"id": "review-december3-2026-ponceuse-rotative-uryu-usg-7s-57312",
			"sourceUrl": "https://www.uryu.co.jp/wordpress/wp-content/themes/uryu-new/assets/pdf/product/en/2020/P57_61.pdf",
			"sourceLabel": "URYU USG-7S, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet f00ce52018de3cd2c8f093e9762bb4f6c63230f68c6a1b04217089408fe89245. URYU, PDF p. 2. Le USG-7S code 57312 indique 180 mm, 7 600 tr/min et un raccord NPT 3/8. Le USG-4S indique 100 mm et NPT 1/4. Le USG-L180D conserve 180 mm mais mesure 267 mm contre 296 mm. Les écarts orientent le choix du disque et du raccordement. Débit publié : 1,30 m³/min en moyenne. Pression d’alimentation recommandée : 0,6 MPa. Le document ne rattache pas le débit à une pression de mesure appariée. La donnée publiée reste documentaire et le moteur renvoie insufficient_data faute de conditions de mesure suffisantes."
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
