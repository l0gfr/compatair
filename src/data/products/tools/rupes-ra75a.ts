import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "rupes-ra75a",
	"slug": "rupes-ra75a",
	"brand": "RUPES",
	"model": "RA75A",
	"mpn": "RA75A",
	"categoryId": "ponceuse-orbitale",
	"category": "ponceuse-orbitale",
	"label": "RUPES RA75A",
	"demandModel": "variable-volume",
	"workingPressureBar": {
		"typical": 6.2
	},
	"confidence": "B",
	"image": {
		"src": "/images/products/rupes-ra75a.webp",
		"alt": "Repères techniques RUPES RA75A, référence RA75A",
		"sourceUrl": "https://www.rupes.com/catalogue/2026/RUPES_Catalogue-2026_EN.pdf#page=62",
		"sourceLabel": "Carte technique CompatAir, valeurs déclarées par le fabricant ; pas une photographie du produit"
	},
	"editorial": {
		"overview": "Le RA75A travaille avec un plateau 75 mm à trois trous, une orbite de 3 mm et une aspiration centralisée. Le RA75 de même diamètre n’a pas les trois trous ni le raccord d’aspiration. Le RA150A passe à 150 mm et 5 mm d’orbite. La version A détermine l’équipement d’aspiration.",
		"verifiedFacts": [
			"Référence fabricant : RA75A.",
			"Diamètre d’orbite : 3 mm.",
			"Diamètre de plateau : 75 mm.",
			"Masse publiée : 0,68 kg.",
			"Consommation annoncée dans la documentation : 380 L/min au maximum.",
			"La table indique 6,2 bar dans la ligne de pression de travail."
		],
		"limitations": [
			"Le document ne rattache pas le débit à une pression de mesure appariée.",
			"Le débit concerne l’outil. L’aspiration externe et les autres consommateurs de l’atelier doivent être examinés séparément.",
			"Les variantes d’orbite et de plateau ne sont pas interchangeables pour un même objectif de finition."
		]
	},
	"specifications": [
		{
			"label": "Condition de pression",
			"value": "La table indique 6,2 bar dans la ligne de pression de travail.",
			"evidenceIds": [
				"rupes-ra75a-20260926"
			]
		},
		{
			"label": "Condition de consommation",
			"value": "380 L/min au maximum. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-rupes-ra75a"
			]
		},
		{
			"label": "Diamètre d’orbite",
			"value": "3 mm",
			"evidenceIds": [
				"rupes-ra75a-20260926"
			]
		},
		{
			"label": "Diamètre de plateau",
			"value": "75 mm",
			"evidenceIds": [
				"rupes-ra75a-20260926"
			]
		},
		{
			"label": "Masse publiée",
			"value": "0,68 kg",
			"evidenceIds": [
				"rupes-ra75a-20260926"
			]
		},
		{
			"label": "Vitesse publiée",
			"value": "0 - 11000 tr/min",
			"evidenceIds": [
				"rupes-ra75a-20260926"
			]
		},
		{
			"label": "Débit documentaire et conditions",
			"value": "380 L/min au maximum. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-rupes-ra75a"
			]
		}
	],
	"evidence": [
		{
			"id": "rupes-ra75a-20260926",
			"sourceUrl": "https://www.rupes.com/catalogue/2026/RUPES_Catalogue-2026_EN.pdf#page=62",
			"sourceLabel": "RUPES, catalogue 2026, édition 2, p. 62, réf. RA75A",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "Consommation maximale explicitement publiée dans le tableau « Air consumption max », en L/min."
		},
		{
			"id": "review-december3-2026-rupes-ra75a",
			"sourceUrl": "https://www.rupes.com/catalogue/2026/RUPES_Catalogue-2026_EN.pdf#page=62",
			"sourceLabel": "RUPES RA75A, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet 018272fb053802b4e419d3f70bb75a46a02a62aec2a0404862ded7c21b443a63. RUPES, PDF p. 62. Le RA75A travaille avec un plateau 75 mm à trois trous, une orbite de 3 mm et une aspiration centralisée. Le RA75 de même diamètre n’a pas les trois trous ni le raccord d’aspiration. Le RA150A passe à 150 mm et 5 mm d’orbite. La version A détermine l’équipement d’aspiration. Débit publié : 380 L/min au maximum. La table indique 6,2 bar dans la ligne de pression de travail. Le document ne rattache pas le débit à une pression de mesure appariée. La donnée publiée reste documentaire et le moteur renvoie insufficient_data faute de conditions de mesure suffisantes."
		}
	],
	"fieldSources": {
		"mpn": [
			"rupes-ra75a-20260926"
		],
		"workingPressureBar": [
			"rupes-ra75a-20260926"
		]
	},
	"notes": [
		"Données déclarées par le fabricant ; aucune mesure physique CompatAir."
	],
	"demandExplanation": "Le document ne rattache pas le débit à une pression de mesure appariée."
};

export default product;
