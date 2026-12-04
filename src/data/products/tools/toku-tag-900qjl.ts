import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "toku-tag-900qjl",
	"slug": "toku-tag-900qjl",
	"brand": "Toku",
	"model": "TAG-900QJL",
	"mpn": "TAG-900QJL",
	"categoryId": "meuleuse",
	"category": "meuleuse",
	"label": "Toku TAG-900QJL",
	"demandModel": "variable-volume",
	"workingPressureBar": {
		"typical": 6.3
	},
	"confidence": "B",
	"image": {
		"src": "/images/products/toku-tag-900qjl.webp",
		"alt": "Repères techniques Toku TAG-900QJL, référence TAG-900QJL",
		"sourceUrl": "https://www.rami-yokota.com/media/mpnb45zf/powertools_spread_fr.pdf#page=45",
		"sourceLabel": "Carte technique CompatAir, valeurs déclarées par le fabricant ; pas une photographie du produit"
	},
	"editorial": {
		"overview": "Le TAG-900QJL accepte 230 mm à 6 500 tr/min. Le TAG-700QJL accepte 180 mm à 8 500 tr/min. Le tableau donne le même alésage de 22,2 mm et le même débit, ce qui laisse diamètre et vitesse comme critères de choix de meule.",
		"verifiedFacts": [
			"La notice générale du catalogue prescrit 0,63 MPa, soit 6,3 bar mesurés au moteur en fonctionnement.",
			"Référence fabricant : TAG-900QJL.",
			"Vitesse à vide publiée : 6500 tr/min.",
			"Masse publiée : 3,1 kg.",
			"Diamètre intérieur de flexible conseillé : 13 mm.",
			"Consommation annoncée dans la documentation : 16,6 L/s, régime non indiqué.",
			"Consigne générale de service dynamique : 6,3 bar à l’outil en fonctionnement."
		],
		"limitations": [
			"Le document ne rattache pas le débit à une pression de mesure appariée.",
			"Les couples indiqués sont des valeurs indicatives, sensibles à l’assemblage et à l’accessoire.",
			"La pression doit être vérifiée pendant le fonctionnement ; la pression statique du réservoir ne suffit pas."
		]
	},
	"specifications": [
		{
			"label": "Condition de pression",
			"value": "Consigne générale de service dynamique : 6,3 bar à l’outil en fonctionnement.",
			"evidenceIds": [
				"toku-tag-900qjl-20260926-workingpressurebar-1"
			]
		},
		{
			"label": "Condition de consommation",
			"value": "16,6 L/s, régime non indiqué. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-toku-tag-900qjl"
			]
		},
		{
			"label": "Vitesse à vide publiée",
			"value": "6500 tr/min",
			"evidenceIds": [
				"toku-tag-900qjl-20260926"
			]
		},
		{
			"label": "Masse publiée",
			"value": "3,1 kg",
			"evidenceIds": [
				"toku-tag-900qjl-20260926"
			]
		},
		{
			"label": "Diamètre intérieur de flexible conseillé",
			"value": "13 mm",
			"evidenceIds": [
				"toku-tag-900qjl-20260926"
			]
		},
		{
			"label": "Raccord pneumatique",
			"value": "PT 3/8\"",
			"evidenceIds": [
				"toku-tag-900qjl-20260926"
			]
		},
		{
			"label": "Débit documentaire et conditions",
			"value": "16,6 L/s, régime non indiqué. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-toku-tag-900qjl"
			]
		}
	],
	"evidence": [
		{
			"id": "toku-tag-900qjl-20260926",
			"sourceUrl": "https://www.rami-yokota.com/media/mpnb45zf/powertools_spread_fr.pdf#page=45",
			"sourceLabel": "Rami Yokota, catalogue des outils pneumatiques, p. 45, réf. TAG-900QJL",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "Consommation publiée : 16.6 L/s, convertis en 996 L/min par multiplication par 60."
		},
		{
			"id": "toku-tag-900qjl-20260926-workingpressurebar-1",
			"sourceUrl": "https://www.rami-yokota.com/media/mpnb45zf/powertools_spread_fr.pdf#page=106",
			"sourceLabel": "Rami Yokota, catalogue des outils pneumatiques, p. 106",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "Pression de service dynamique, explicitement mesurée au moteur en fonctionnement dans les consignes du catalogue."
		},
		{
			"id": "review-december3-2026-toku-tag-900qjl",
			"sourceUrl": "https://www.rami-yokota.com/media/mpnb45zf/powertools_spread_fr.pdf#page=45",
			"sourceLabel": "Toku TAG-900QJL, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet f22d1a57dc63da65a76cb6ba58b2c7f43dba3dbb28ee9032eca6ab1e1fa99c0e. Toku, PDF p. 45. Le TAG-900QJL accepte 230 mm à 6 500 tr/min. Le TAG-700QJL accepte 180 mm à 8 500 tr/min. Le tableau donne le même alésage de 22,2 mm et le même débit, ce qui laisse diamètre et vitesse comme critères de choix de meule. Débit publié : 16,6 L/s, régime non indiqué. Consigne générale de service dynamique : 6,3 bar à l’outil en fonctionnement. Le document ne rattache pas le débit à une pression de mesure appariée. La donnée publiée reste documentaire et le moteur renvoie insufficient_data faute de conditions de mesure suffisantes."
		}
	],
	"fieldSources": {
		"mpn": [
			"toku-tag-900qjl-20260926"
		],
		"workingPressureBar": [
			"toku-tag-900qjl-20260926-workingpressurebar-1"
		],
		"recommendedHose": [
			"toku-tag-900qjl-20260926"
		],
		"connectorSize": [
			"toku-tag-900qjl-20260926"
		]
	},
	"notes": [
		"Données déclarées par le fabricant ; aucune mesure physique CompatAir."
	],
	"recommendedHose": {
		"innerDiameterMm": 13
	},
	"connectorSize": "PT 3/8\"",
	"demandExplanation": "Le document ne rattache pas le débit à une pression de mesure appariée."
};

export default product;
