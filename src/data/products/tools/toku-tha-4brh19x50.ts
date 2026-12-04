import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "toku-tha-4brh19x50",
	"slug": "toku-tha-4brh19x50",
	"brand": "Toku",
	"model": "THA-4BRH19x50",
	"mpn": "THA-4BRH19x50",
	"categoryId": "burineur",
	"category": "burineur",
	"label": "Toku THA-4BRH19x50",
	"demandModel": "variable-volume",
	"workingPressureBar": {
		"typical": 6.3
	},
	"confidence": "B",
	"image": {
		"src": "/images/products/toku-tha-4brh19x50.webp",
		"alt": "Repères techniques Toku THA-4BRH19x50, référence THA-4BRH19x50",
		"sourceUrl": "https://www.rami-yokota.com/media/mpnb45zf/powertools_spread_fr.pdf#page=50",
		"sourceLabel": "Carte technique CompatAir, valeurs déclarées par le fabricant ; pas une photographie du produit"
	},
	"editorial": {
		"overview": "La version THA-4BRH19x50 combine l’emmanchement 19 × 50 mm, une course de 102 mm et 1 800 coups/min. Le RRI-4596R utilise 25 × 75 mm et le TPB-40SV 25 × 108 mm. La géométrie des accessoires évite de transférer un burin d’une variante à l’autre.",
		"verifiedFacts": [
			"La notice générale du catalogue prescrit 0,63 MPa, soit 6,3 bar mesurés au moteur en fonctionnement.",
			"Référence fabricant : THA-4BRH19x50.",
			"Masse publiée : 7,8 kg.",
			"Diamètre intérieur de flexible conseillé : 13 mm.",
			"Raccord pneumatique : PT 3/8\".",
			"Consommation annoncée dans la documentation : 15,8 L/s, régime non indiqué.",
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
				"toku-tha-4brh19x50-20260926-workingpressurebar-1"
			]
		},
		{
			"label": "Condition de consommation",
			"value": "15,8 L/s, régime non indiqué. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-toku-tha-4brh19x50"
			]
		},
		{
			"label": "Masse publiée",
			"value": "7,8 kg",
			"evidenceIds": [
				"toku-tha-4brh19x50-20260926"
			]
		},
		{
			"label": "Diamètre intérieur de flexible conseillé",
			"value": "13 mm",
			"evidenceIds": [
				"toku-tha-4brh19x50-20260926"
			]
		},
		{
			"label": "Raccord pneumatique",
			"value": "PT 3/8\"",
			"evidenceIds": [
				"toku-tha-4brh19x50-20260926"
			]
		},
		{
			"label": "Débit documentaire et conditions",
			"value": "15,8 L/s, régime non indiqué. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-toku-tha-4brh19x50"
			]
		}
	],
	"evidence": [
		{
			"id": "toku-tha-4brh19x50-20260926",
			"sourceUrl": "https://www.rami-yokota.com/media/mpnb45zf/powertools_spread_fr.pdf#page=50",
			"sourceLabel": "Rami Yokota, catalogue des outils pneumatiques, p. 50, réf. THA-4BRH19x50",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "Consommation publiée : 15.8 L/s, convertis en 948 L/min par multiplication par 60."
		},
		{
			"id": "toku-tha-4brh19x50-20260926-workingpressurebar-1",
			"sourceUrl": "https://www.rami-yokota.com/media/mpnb45zf/powertools_spread_fr.pdf#page=106",
			"sourceLabel": "Rami Yokota, catalogue des outils pneumatiques, p. 106",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "Pression de service dynamique, explicitement mesurée au moteur en fonctionnement dans les consignes du catalogue."
		},
		{
			"id": "review-december3-2026-toku-tha-4brh19x50",
			"sourceUrl": "https://www.rami-yokota.com/media/mpnb45zf/powertools_spread_fr.pdf#page=50",
			"sourceLabel": "Toku THA-4BRH19x50, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet f22d1a57dc63da65a76cb6ba58b2c7f43dba3dbb28ee9032eca6ab1e1fa99c0e. Toku, PDF p. 50. La version THA-4BRH19x50 combine l’emmanchement 19 × 50 mm, une course de 102 mm et 1 800 coups/min. Le RRI-4596R utilise 25 × 75 mm et le TPB-40SV 25 × 108 mm. La géométrie des accessoires évite de transférer un burin d’une variante à l’autre. Débit publié : 15,8 L/s, régime non indiqué. Consigne générale de service dynamique : 6,3 bar à l’outil en fonctionnement. Le document ne rattache pas le débit à une pression de mesure appariée. La donnée publiée reste documentaire et le moteur renvoie insufficient_data faute de conditions de mesure suffisantes."
		}
	],
	"fieldSources": {
		"mpn": [
			"toku-tha-4brh19x50-20260926"
		],
		"workingPressureBar": [
			"toku-tha-4brh19x50-20260926-workingpressurebar-1"
		],
		"recommendedHose": [
			"toku-tha-4brh19x50-20260926"
		],
		"connectorSize": [
			"toku-tha-4brh19x50-20260926"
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
