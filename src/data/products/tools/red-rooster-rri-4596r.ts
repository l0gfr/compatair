import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "red-rooster-rri-4596r",
	"slug": "red-rooster-rri-4596r",
	"brand": "Red Rooster",
	"model": "RRI-4596R",
	"mpn": "RRI-4596R",
	"categoryId": "burineur",
	"category": "burineur",
	"label": "Red Rooster RRI-4596R",
	"demandModel": "variable-volume",
	"workingPressureBar": {
		"typical": 6.3
	},
	"confidence": "B",
	"image": {
		"src": "/images/products/red-rooster-rri-4596r.webp",
		"alt": "Repères techniques Red Rooster RRI-4596R, référence RRI-4596R",
		"sourceUrl": "https://www.rami-yokota.com/media/mpnb45zf/powertools_spread_fr.pdf#page=50",
		"sourceLabel": "Carte technique CompatAir, valeurs déclarées par le fabricant ; pas une photographie du produit"
	},
	"editorial": {
		"overview": "Le RRI-4596R a un emmanchement de 25 × 75 mm et une masse de 9,7 kg. Le RRI-4596/1 utilise 22 × 82 mm et pèse 10,7 kg. Le Toku THA-4BRH utilise 19 × 50 mm. Ces emmanchements tranchent le choix du burin.",
		"verifiedFacts": [
			"La notice générale du catalogue prescrit 0,63 MPa, soit 6,3 bar mesurés au moteur en fonctionnement.",
			"Référence fabricant : RRI-4596R.",
			"Masse publiée : 9,7 kg.",
			"Diamètre intérieur de flexible conseillé : 13 mm.",
			"Raccord pneumatique : PT 3/4\".",
			"Consommation annoncée dans la documentation : 15 L/s, régime non indiqué.",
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
				"red-rooster-rri-4596r-20260926-workingpressurebar-1"
			]
		},
		{
			"label": "Condition de consommation",
			"value": "15 L/s, régime non indiqué. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-red-rooster-rri-4596r"
			]
		},
		{
			"label": "Masse publiée",
			"value": "9,7 kg",
			"evidenceIds": [
				"red-rooster-rri-4596r-20260926"
			]
		},
		{
			"label": "Diamètre intérieur de flexible conseillé",
			"value": "13 mm",
			"evidenceIds": [
				"red-rooster-rri-4596r-20260926"
			]
		},
		{
			"label": "Raccord pneumatique",
			"value": "PT 3/4\"",
			"evidenceIds": [
				"red-rooster-rri-4596r-20260926"
			]
		},
		{
			"label": "Débit documentaire et conditions",
			"value": "15 L/s, régime non indiqué. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-red-rooster-rri-4596r"
			]
		}
	],
	"evidence": [
		{
			"id": "red-rooster-rri-4596r-20260926",
			"sourceUrl": "https://www.rami-yokota.com/media/mpnb45zf/powertools_spread_fr.pdf#page=50",
			"sourceLabel": "Rami Yokota, catalogue des outils pneumatiques, p. 50, réf. RRI-4596R",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "Consommation publiée : 15 L/s, convertis en 900 L/min par multiplication par 60."
		},
		{
			"id": "red-rooster-rri-4596r-20260926-workingpressurebar-1",
			"sourceUrl": "https://www.rami-yokota.com/media/mpnb45zf/powertools_spread_fr.pdf#page=106",
			"sourceLabel": "Rami Yokota, catalogue des outils pneumatiques, p. 106",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "Pression de service dynamique, explicitement mesurée au moteur en fonctionnement dans les consignes du catalogue."
		},
		{
			"id": "review-december3-2026-red-rooster-rri-4596r",
			"sourceUrl": "https://www.rami-yokota.com/media/mpnb45zf/powertools_spread_fr.pdf#page=50",
			"sourceLabel": "Red Rooster RRI-4596R, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet f22d1a57dc63da65a76cb6ba58b2c7f43dba3dbb28ee9032eca6ab1e1fa99c0e. Red Rooster, PDF p. 50. Le RRI-4596R a un emmanchement de 25 × 75 mm et une masse de 9,7 kg. Le RRI-4596/1 utilise 22 × 82 mm et pèse 10,7 kg. Le Toku THA-4BRH utilise 19 × 50 mm. Ces emmanchements tranchent le choix du burin. Débit publié : 15 L/s, régime non indiqué. Consigne générale de service dynamique : 6,3 bar à l’outil en fonctionnement. Le document ne rattache pas le débit à une pression de mesure appariée. La donnée publiée reste documentaire et le moteur renvoie insufficient_data faute de conditions de mesure suffisantes."
		}
	],
	"fieldSources": {
		"mpn": [
			"red-rooster-rri-4596r-20260926"
		],
		"workingPressureBar": [
			"red-rooster-rri-4596r-20260926-workingpressurebar-1"
		],
		"recommendedHose": [
			"red-rooster-rri-4596r-20260926"
		],
		"connectorSize": [
			"red-rooster-rri-4596r-20260926"
		]
	},
	"notes": [
		"Données déclarées par le fabricant ; aucune mesure physique CompatAir."
	],
	"recommendedHose": {
		"innerDiameterMm": 13
	},
	"connectorSize": "PT 3/4\"",
	"demandExplanation": "Le document ne rattache pas le débit à une pression de mesure appariée."
};

export default product;
