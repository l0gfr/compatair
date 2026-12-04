import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "toku-mi-20pg",
	"slug": "toku-mi-20pg",
	"brand": "Toku",
	"model": "MI-20PG",
	"mpn": "MI-20PG",
	"categoryId": "cle-a-chocs",
	"category": "cle-a-chocs",
	"label": "Toku MI-20PG",
	"demandModel": "variable-volume",
	"workingPressureBar": {
		"typical": 6.3
	},
	"confidence": "B",
	"image": {
		"src": "/images/products/toku-mi-20pg.webp",
		"alt": "Repères techniques Toku MI-20PG, référence MI-20PG",
		"sourceUrl": "https://www.rami-yokota.com/media/mpnb45zf/powertools_spread_fr.pdf#page=38",
		"sourceLabel": "Carte technique CompatAir, valeurs déclarées par le fabricant ; pas une photographie du produit"
	},
	"editorial": {
		"overview": "Le MI-20PG indique 3/4 pouce, 5 000 tr/min, 1 000 Nm et quatre niveaux dans les deux sens. Le MI-20PGL reprend ces données avec le rang de 4 kg contre 3,9 kg. Le RR-24N partage le carré et compte trois niveaux avant. Vérifier la commande par sens et la variante de corps lors du choix.",
		"verifiedFacts": [
			"La notice générale du catalogue prescrit 0,63 MPa, soit 6,3 bar mesurés au moteur en fonctionnement.",
			"Référence fabricant : MI-20PG.",
			"Vitesse à vide publiée : 5000 tr/min.",
			"Masse publiée : 3,9 kg.",
			"Diamètre intérieur de flexible conseillé : 10 mm.",
			"Consommation annoncée dans la documentation : 15 L/s en charge selon le tableau.",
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
				"toku-mi-20pg-20260926-workingpressurebar-1"
			]
		},
		{
			"label": "Condition de consommation",
			"value": "15 L/s en charge selon le tableau. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-toku-mi-20pg"
			]
		},
		{
			"label": "Vitesse à vide publiée",
			"value": "5000 tr/min",
			"evidenceIds": [
				"toku-mi-20pg-20260926"
			]
		},
		{
			"label": "Masse publiée",
			"value": "3,9 kg",
			"evidenceIds": [
				"toku-mi-20pg-20260926"
			]
		},
		{
			"label": "Diamètre intérieur de flexible conseillé",
			"value": "10 mm",
			"evidenceIds": [
				"toku-mi-20pg-20260926"
			]
		},
		{
			"label": "Raccord pneumatique",
			"value": "PT 3/8\"",
			"evidenceIds": [
				"toku-mi-20pg-20260926"
			]
		},
		{
			"label": "Débit documentaire et conditions",
			"value": "15 L/s en charge selon le tableau. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-toku-mi-20pg"
			]
		}
	],
	"evidence": [
		{
			"id": "toku-mi-20pg-20260926",
			"sourceUrl": "https://www.rami-yokota.com/media/mpnb45zf/powertools_spread_fr.pdf#page=38",
			"sourceLabel": "Rami Yokota, catalogue des outils pneumatiques, p. 38, réf. MI-20PG",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "Consommation en charge publiée : 15 L/s, convertis en 900 L/min par multiplication par 60."
		},
		{
			"id": "toku-mi-20pg-20260926-workingpressurebar-1",
			"sourceUrl": "https://www.rami-yokota.com/media/mpnb45zf/powertools_spread_fr.pdf#page=106",
			"sourceLabel": "Rami Yokota, catalogue des outils pneumatiques, p. 106",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "Pression de service dynamique, explicitement mesurée au moteur en fonctionnement dans les consignes du catalogue."
		},
		{
			"id": "review-december3-2026-toku-mi-20pg",
			"sourceUrl": "https://www.rami-yokota.com/media/mpnb45zf/powertools_spread_fr.pdf#page=38",
			"sourceLabel": "Toku MI-20PG, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet f22d1a57dc63da65a76cb6ba58b2c7f43dba3dbb28ee9032eca6ab1e1fa99c0e. Toku, PDF p. 38. Le MI-20PG indique 3/4 pouce, 5 000 tr/min, 1 000 Nm et quatre niveaux dans les deux sens. Le MI-20PGL reprend ces données avec le rang de 4 kg contre 3,9 kg. Le RR-24N partage le carré et compte trois niveaux avant. Vérifier la commande par sens et la variante de corps lors du choix. Débit publié : 15 L/s en charge selon le tableau. Consigne générale de service dynamique : 6,3 bar à l’outil en fonctionnement. Le document ne rattache pas le débit à une pression de mesure appariée. La donnée publiée reste documentaire et le moteur renvoie insufficient_data faute de conditions de mesure suffisantes."
		}
	],
	"fieldSources": {
		"mpn": [
			"toku-mi-20pg-20260926"
		],
		"workingPressureBar": [
			"toku-mi-20pg-20260926-workingpressurebar-1"
		],
		"recommendedHose": [
			"toku-mi-20pg-20260926"
		],
		"connectorSize": [
			"toku-mi-20pg-20260926"
		]
	},
	"notes": [
		"Données déclarées par le fabricant ; aucune mesure physique CompatAir."
	],
	"recommendedHose": {
		"innerDiameterMm": 10
	},
	"connectorSize": "PT 3/8\"",
	"demandExplanation": "Le document ne rattache pas le débit à une pression de mesure appariée."
};

export default product;
