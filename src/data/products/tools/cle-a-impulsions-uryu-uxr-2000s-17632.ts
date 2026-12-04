import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "cle-a-impulsions-uryu-uxr-2000s-17632",
	"slug": "cle-a-impulsions-uryu-uxr-2000s-17632",
	"categoryId": "cle-a-impulsions",
	"category": "cle-a-impulsions",
	"label": "URYU UXR-2000S (réf. 17632)",
	"brand": "URYU",
	"model": "UXR-2000S",
	"mpn": "17632",
	"demandModel": "variable-volume",
	"workingPressureBar": {
		"typical": 6
	},
	"confidence": "B",
	"image": {
		"src": "/images/products/cle-a-impulsions-uryu-uxr-2000s-17632.webp",
		"alt": "Repères techniques : URYU UXR-2000S (réf. 17632)",
		"sourceUrl": "https://www.uryu.co.jp/wordpress/wp-content/themes/uryu-new/assets/pdf/product/en/2020/P30_34.pdf",
		"sourceLabel": "Carte technique CompatAir, établie à partir du document constructeur"
	},
	"variant": {
		"familyId": "uryu-uxr-2000s",
		"label": "Code constructeur 17632",
		"distinguishingAttributes": {
			"codeCatalogue": "17632",
			"reference": "17632"
		}
	},
	"editorial": {
		"overview": "La ligne UXR-2000S code 17632 donne 340 mm, 7 kg et les deux vitesses de tableau 4 000 et 4 200 tr/min. Le UXR-2400S est plus long et donne 3 700 et 4 000 tr/min. La longueur et les régimes propres à la référence orientent le choix du poste.",
		"verifiedFacts": [
			"Référence complète imprimée : 17632, page PDF 5.",
			"SPECIFICATIONS                                       Recommended Air Pressure : 0.6MPa (85psi)\nSPECIFICATIONS                                       Recommended Air Pressure : 0.6MPa (85psi)\nSPECIFICATIONS                                       Recommended Air Pressure : 0.6MPa (85psi)",
			"Consommation annoncée dans la documentation : 0,90 m³/min en moyenne.",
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
			"value": "Page PDF 5",
			"evidenceIds": [
				"documented-20260930-uryu-p30-34"
			]
		},
		{
			"label": "Code URYU du tableau",
			"value": "17632",
			"evidenceIds": [
				"documented-20260930-uryu-p30-34"
			]
		},
		{
			"label": "Consommation moyenne originale",
			"value": "0.9 m³/min ; 31.6 ft³/min",
			"evidenceIds": [
				"documented-20260930-uryu-p30-34"
			]
		},
		{
			"label": "Pression recommandée dans le tableau",
			"value": "Pression d’alimentation recommandée : 0,6 MPa.",
			"evidenceIds": [
				"documented-20260930-uryu-p30-34"
			]
		},
		{
			"label": "Débit documentaire et conditions",
			"value": "0,90 m³/min en moyenne. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-cle-a-impulsions-uryu-uxr-2000s-17632"
			]
		}
	],
	"evidence": [
		{
			"id": "documented-20260930-uryu-p30-34",
			"sourceUrl": "https://www.uryu.co.jp/wordpress/wp-content/themes/uryu-new/assets/pdf/product/en/2020/P30_34.pdf",
			"sourceLabel": "URYU, catalogue 2020 : uryu-P30_34",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-09-30",
			"confidence": "B",
			"notes": "Document constructeur consulté le 2026-09-30. SHA-256 bfedea87f312ccc461b6512e0086d674afcec922db3881306259e050187bb373. La transcription et les pages PDF sont versionnées dans le lot documentaire. Le lieu d’hébergement ne constitue pas une validation indépendante."
		},
		{
			"id": "review-december3-2026-cle-a-impulsions-uryu-uxr-2000s-17632",
			"sourceUrl": "https://www.uryu.co.jp/wordpress/wp-content/themes/uryu-new/assets/pdf/product/en/2020/P30_34.pdf",
			"sourceLabel": "URYU UXR-2000S, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet bfedea87f312ccc461b6512e0086d674afcec922db3881306259e050187bb373. URYU, PDF p. 5. La ligne UXR-2000S code 17632 donne 340 mm, 7 kg et les deux vitesses de tableau 4 000 et 4 200 tr/min. Le UXR-2400S est plus long et donne 3 700 et 4 000 tr/min. La longueur et les régimes propres à la référence orientent le choix du poste. Débit publié : 0,90 m³/min en moyenne. Pression d’alimentation recommandée : 0,6 MPa. Le document ne rattache pas le débit à une pression de mesure appariée. La donnée publiée reste documentaire et le moteur renvoie insufficient_data faute de conditions de mesure suffisantes."
		}
	],
	"fieldSources": {
		"mpn": [
			"documented-20260930-uryu-p30-34"
		],
		"workingPressureBar": [
			"documented-20260930-uryu-p30-34"
		]
	},
	"notes": [
		"consommation moyenne ; aucune conversion en consommation en charge n’est effectuée.",
		"Pression publiée en MPa : 0.6."
	],
	"demandExplanation": "Le document ne rattache pas le débit à une pression de mesure appariée."
};

export default product;
