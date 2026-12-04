import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "red-rooster-rr-24n",
	"slug": "red-rooster-rr-24n",
	"brand": "Red Rooster",
	"model": "RR-24N",
	"mpn": "RR-24N",
	"categoryId": "cle-a-chocs",
	"category": "cle-a-chocs",
	"label": "Red Rooster RR-24N",
	"demandModel": "variable-volume",
	"workingPressureBar": {
		"typical": 6.3
	},
	"confidence": "B",
	"image": {
		"src": "/images/products/red-rooster-rr-24n.webp",
		"alt": "Repères techniques Red Rooster RR-24N, référence RR-24N",
		"sourceUrl": "https://www.rami-yokota.com/media/mpnb45zf/powertools_spread_fr.pdf#page=38",
		"sourceLabel": "Carte technique CompatAir, valeurs déclarées par le fabricant ; pas une photographie du produit"
	},
	"editorial": {
		"overview": "Le RR-24N à carré de 3/4 pouce pèse 3,4 kg. Le RR-24N 1 utilise un carré de 1 pouce et pèse 3,7 kg malgré la même valeur de débit. Le MI-20PG à carré de 3/4 publie quatre niveaux avant et arrière. Le choix dépend du carré et du réglage par sens.",
		"verifiedFacts": [
			"La notice générale du catalogue prescrit 0,63 MPa, soit 6,3 bar mesurés au moteur en fonctionnement.",
			"Référence fabricant : RR-24N.",
			"Vitesse à vide publiée : 5500 tr/min.",
			"Masse publiée : 3,4 kg.",
			"Diamètre intérieur de flexible conseillé : 10 mm.",
			"Consommation annoncée dans la documentation : 16 L/s en charge selon le tableau.",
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
				"red-rooster-rr-24n-20260926-workingpressurebar-1"
			]
		},
		{
			"label": "Condition de consommation",
			"value": "16 L/s en charge selon le tableau. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-red-rooster-rr-24n"
			]
		},
		{
			"label": "Vitesse à vide publiée",
			"value": "5500 tr/min",
			"evidenceIds": [
				"red-rooster-rr-24n-20260926"
			]
		},
		{
			"label": "Masse publiée",
			"value": "3,4 kg",
			"evidenceIds": [
				"red-rooster-rr-24n-20260926"
			]
		},
		{
			"label": "Diamètre intérieur de flexible conseillé",
			"value": "10 mm",
			"evidenceIds": [
				"red-rooster-rr-24n-20260926"
			]
		},
		{
			"label": "Raccord pneumatique",
			"value": "PT 3/8\"",
			"evidenceIds": [
				"red-rooster-rr-24n-20260926"
			]
		},
		{
			"label": "Débit documentaire et conditions",
			"value": "16 L/s en charge selon le tableau. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-red-rooster-rr-24n"
			]
		}
	],
	"evidence": [
		{
			"id": "red-rooster-rr-24n-20260926",
			"sourceUrl": "https://www.rami-yokota.com/media/mpnb45zf/powertools_spread_fr.pdf#page=38",
			"sourceLabel": "Rami Yokota, catalogue des outils pneumatiques, p. 38, réf. RR-24N",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "Consommation en charge publiée : 16 L/s, convertis en 960 L/min par multiplication par 60."
		},
		{
			"id": "red-rooster-rr-24n-20260926-workingpressurebar-1",
			"sourceUrl": "https://www.rami-yokota.com/media/mpnb45zf/powertools_spread_fr.pdf#page=106",
			"sourceLabel": "Rami Yokota, catalogue des outils pneumatiques, p. 106",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "Pression de service dynamique, explicitement mesurée au moteur en fonctionnement dans les consignes du catalogue."
		},
		{
			"id": "review-december3-2026-red-rooster-rr-24n",
			"sourceUrl": "https://www.rami-yokota.com/media/mpnb45zf/powertools_spread_fr.pdf#page=38",
			"sourceLabel": "Red Rooster RR-24N, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet f22d1a57dc63da65a76cb6ba58b2c7f43dba3dbb28ee9032eca6ab1e1fa99c0e. Red Rooster, PDF p. 38. Le RR-24N à carré de 3/4 pouce pèse 3,4 kg. Le RR-24N 1 utilise un carré de 1 pouce et pèse 3,7 kg malgré la même valeur de débit. Le MI-20PG à carré de 3/4 publie quatre niveaux avant et arrière. Le choix dépend du carré et du réglage par sens. Débit publié : 16 L/s en charge selon le tableau. Consigne générale de service dynamique : 6,3 bar à l’outil en fonctionnement. Le document ne rattache pas le débit à une pression de mesure appariée. La donnée publiée reste documentaire et le moteur renvoie insufficient_data faute de conditions de mesure suffisantes."
		}
	],
	"fieldSources": {
		"mpn": [
			"red-rooster-rr-24n-20260926"
		],
		"workingPressureBar": [
			"red-rooster-rr-24n-20260926-workingpressurebar-1"
		],
		"recommendedHose": [
			"red-rooster-rr-24n-20260926"
		],
		"connectorSize": [
			"red-rooster-rr-24n-20260926"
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
