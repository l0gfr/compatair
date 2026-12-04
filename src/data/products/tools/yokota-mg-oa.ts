import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "yokota-mg-oa",
	"slug": "yokota-mg-oa",
	"brand": "Yokota",
	"model": "MG-OA",
	"mpn": "MG-OA",
	"categoryId": "meuleuse",
	"category": "meuleuse",
	"label": "Yokota MG-OA",
	"demandModel": "variable-volume",
	"workingPressureBar": {
		"typical": 6.3
	},
	"confidence": "B",
	"image": {
		"src": "/images/products/yokota-mg-oa.webp",
		"alt": "Repères techniques Yokota MG-OA, référence MG-OA",
		"sourceUrl": "https://www.rami-yokota.com/media/mpnb45zf/powertools_spread_fr.pdf#page=44",
		"sourceLabel": "Carte technique CompatAir, valeurs déclarées par le fabricant ; pas une photographie du produit"
	},
	"editorial": {
		"overview": "Le MG-OA est la meuleuse d’angle de 20 mm à pince de 6 mm et 25 000 tr/min. Le RRI-3430 du même tableau indique des pinces de 3 et 6 mm à 30 000 tr/min. Le MG-OC figure dans l’autre groupe du tableau. Les pinces et le format du corps guident le choix pour un accès étroit.",
		"verifiedFacts": [
			"La notice générale du catalogue prescrit 0,63 MPa, soit 6,3 bar mesurés au moteur en fonctionnement.",
			"Référence fabricant : MG-OA.",
			"Vitesse à vide publiée : 25000 tr/min.",
			"Masse publiée : 0,5 kg.",
			"Diamètre intérieur de flexible conseillé : 6,5 mm.",
			"Consommation annoncée dans la documentation : 6,2 L/s, régime non indiqué.",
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
				"yokota-mg-oa-20260926-workingpressurebar-1"
			]
		},
		{
			"label": "Condition de consommation",
			"value": "6,2 L/s, régime non indiqué. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-yokota-mg-oa"
			]
		},
		{
			"label": "Vitesse à vide publiée",
			"value": "25000 tr/min",
			"evidenceIds": [
				"yokota-mg-oa-20260926"
			]
		},
		{
			"label": "Masse publiée",
			"value": "0,5 kg",
			"evidenceIds": [
				"yokota-mg-oa-20260926"
			]
		},
		{
			"label": "Diamètre intérieur de flexible conseillé",
			"value": "6,5 mm",
			"evidenceIds": [
				"yokota-mg-oa-20260926"
			]
		},
		{
			"label": "Raccord pneumatique",
			"value": "PT 1/4\"",
			"evidenceIds": [
				"yokota-mg-oa-20260926"
			]
		},
		{
			"label": "Débit documentaire et conditions",
			"value": "6,2 L/s, régime non indiqué. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-yokota-mg-oa"
			]
		}
	],
	"evidence": [
		{
			"id": "yokota-mg-oa-20260926",
			"sourceUrl": "https://www.rami-yokota.com/media/mpnb45zf/powertools_spread_fr.pdf#page=44",
			"sourceLabel": "Rami Yokota, catalogue des outils pneumatiques, p. 44, réf. MG-OA",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "Consommation publiée : 6.2 L/s, convertis en 372 L/min par multiplication par 60."
		},
		{
			"id": "yokota-mg-oa-20260926-workingpressurebar-1",
			"sourceUrl": "https://www.rami-yokota.com/media/mpnb45zf/powertools_spread_fr.pdf#page=106",
			"sourceLabel": "Rami Yokota, catalogue des outils pneumatiques, p. 106",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "Pression de service dynamique, explicitement mesurée au moteur en fonctionnement dans les consignes du catalogue."
		},
		{
			"id": "review-december3-2026-yokota-mg-oa",
			"sourceUrl": "https://www.rami-yokota.com/media/mpnb45zf/powertools_spread_fr.pdf#page=44",
			"sourceLabel": "Yokota MG-OA, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet f22d1a57dc63da65a76cb6ba58b2c7f43dba3dbb28ee9032eca6ab1e1fa99c0e. Yokota, PDF p. 44. Le MG-OA est la meuleuse d’angle de 20 mm à pince de 6 mm et 25 000 tr/min. Le RRI-3430 du même tableau indique des pinces de 3 et 6 mm à 30 000 tr/min. Le MG-OC figure dans l’autre groupe du tableau. Les pinces et le format du corps guident le choix pour un accès étroit. Débit publié : 6,2 L/s, régime non indiqué. Consigne générale de service dynamique : 6,3 bar à l’outil en fonctionnement. Le document ne rattache pas le débit à une pression de mesure appariée. La donnée publiée reste documentaire et le moteur renvoie insufficient_data faute de conditions de mesure suffisantes."
		}
	],
	"fieldSources": {
		"mpn": [
			"yokota-mg-oa-20260926"
		],
		"workingPressureBar": [
			"yokota-mg-oa-20260926-workingpressurebar-1"
		],
		"recommendedHose": [
			"yokota-mg-oa-20260926"
		],
		"connectorSize": [
			"yokota-mg-oa-20260926"
		]
	},
	"notes": [
		"Données déclarées par le fabricant ; aucune mesure physique CompatAir."
	],
	"recommendedHose": {
		"innerDiameterMm": 6.5
	},
	"connectorSize": "PT 1/4\"",
	"demandExplanation": "Le document ne rattache pas le débit à une pression de mesure appariée."
};

export default product;
