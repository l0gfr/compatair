import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "red-rooster-rrg-260rel",
	"slug": "red-rooster-rrg-260rel",
	"brand": "Red Rooster",
	"model": "RRG-260REL",
	"mpn": "RRG-260REL",
	"categoryId": "meuleuse",
	"category": "meuleuse",
	"label": "Red Rooster RRG-260REL",
	"demandModel": "variable-volume",
	"workingPressureBar": {
		"typical": 6.3
	},
	"confidence": "B",
	"image": {
		"src": "/images/products/red-rooster-rrg-260rel.webp",
		"alt": "Repères techniques Red Rooster RRG-260REL, référence RRG-260REL",
		"sourceUrl": "https://www.rami-yokota.com/media/mpnb45zf/powertools_spread_fr.pdf#page=44",
		"sourceLabel": "Carte technique CompatAir, valeurs déclarées par le fabricant ; pas une photographie du produit"
	},
	"editorial": {
		"overview": "Le RRG-260REL a un axe de 116 mm, une pince de 6 mm et une vitesse à vide de 25 000 tr/min. Le RRG-541REL porte l’axe à 180 mm. Comparer la profondeur d’accès plutôt que déduire la portée de la seule désignation longue.",
		"verifiedFacts": [
			"La notice générale du catalogue prescrit 0,63 MPa, soit 6,3 bar mesurés au moteur en fonctionnement.",
			"Référence fabricant : RRG-260REL.",
			"Vitesse à vide publiée : 25000 tr/min.",
			"Masse publiée : 0,7 kg.",
			"Diamètre intérieur de flexible conseillé : 10 mm.",
			"Consommation annoncée dans la documentation : 7,5 L/s, régime non indiqué.",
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
				"red-rooster-rrg-260rel-20260926-workingpressurebar-1"
			]
		},
		{
			"label": "Condition de consommation",
			"value": "7,5 L/s, régime non indiqué. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-red-rooster-rrg-260rel"
			]
		},
		{
			"label": "Vitesse à vide publiée",
			"value": "25000 tr/min",
			"evidenceIds": [
				"red-rooster-rrg-260rel-20260926"
			]
		},
		{
			"label": "Masse publiée",
			"value": "0,7 kg",
			"evidenceIds": [
				"red-rooster-rrg-260rel-20260926"
			]
		},
		{
			"label": "Diamètre intérieur de flexible conseillé",
			"value": "10 mm",
			"evidenceIds": [
				"red-rooster-rrg-260rel-20260926"
			]
		},
		{
			"label": "Raccord pneumatique",
			"value": "PT 1/4\"",
			"evidenceIds": [
				"red-rooster-rrg-260rel-20260926"
			]
		},
		{
			"label": "Débit documentaire et conditions",
			"value": "7,5 L/s, régime non indiqué. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-red-rooster-rrg-260rel"
			]
		}
	],
	"evidence": [
		{
			"id": "red-rooster-rrg-260rel-20260926",
			"sourceUrl": "https://www.rami-yokota.com/media/mpnb45zf/powertools_spread_fr.pdf#page=44",
			"sourceLabel": "Rami Yokota, catalogue des outils pneumatiques, p. 44, réf. RRG-260REL",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "Consommation publiée : 7.5 L/s, convertis en 450 L/min par multiplication par 60."
		},
		{
			"id": "red-rooster-rrg-260rel-20260926-workingpressurebar-1",
			"sourceUrl": "https://www.rami-yokota.com/media/mpnb45zf/powertools_spread_fr.pdf#page=106",
			"sourceLabel": "Rami Yokota, catalogue des outils pneumatiques, p. 106",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "Pression de service dynamique, explicitement mesurée au moteur en fonctionnement dans les consignes du catalogue."
		},
		{
			"id": "review-december3-2026-red-rooster-rrg-260rel",
			"sourceUrl": "https://www.rami-yokota.com/media/mpnb45zf/powertools_spread_fr.pdf#page=44",
			"sourceLabel": "Red Rooster RRG-260REL, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet f22d1a57dc63da65a76cb6ba58b2c7f43dba3dbb28ee9032eca6ab1e1fa99c0e. Red Rooster, PDF p. 44. Le RRG-260REL a un axe de 116 mm, une pince de 6 mm et une vitesse à vide de 25 000 tr/min. Le RRG-541REL porte l’axe à 180 mm. Comparer la profondeur d’accès plutôt que déduire la portée de la seule désignation longue. Débit publié : 7,5 L/s, régime non indiqué. Consigne générale de service dynamique : 6,3 bar à l’outil en fonctionnement. Le document ne rattache pas le débit à une pression de mesure appariée. La donnée publiée reste documentaire et le moteur renvoie insufficient_data faute de conditions de mesure suffisantes."
		}
	],
	"fieldSources": {
		"mpn": [
			"red-rooster-rrg-260rel-20260926"
		],
		"workingPressureBar": [
			"red-rooster-rrg-260rel-20260926-workingpressurebar-1"
		],
		"recommendedHose": [
			"red-rooster-rrg-260rel-20260926"
		],
		"connectorSize": [
			"red-rooster-rrg-260rel-20260926"
		]
	},
	"notes": [
		"Données déclarées par le fabricant ; aucune mesure physique CompatAir."
	],
	"recommendedHose": {
		"innerDiameterMm": 10
	},
	"connectorSize": "PT 1/4\"",
	"demandExplanation": "Le document ne rattache pas le débit à une pression de mesure appariée."
};

export default product;
