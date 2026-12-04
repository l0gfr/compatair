import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "red-rooster-rri-200",
	"slug": "red-rooster-rri-200",
	"brand": "Red Rooster",
	"model": "RRI-200",
	"mpn": "RRI-200",
	"categoryId": "cle-a-impulsions",
	"category": "cle-a-impulsions",
	"label": "Red Rooster RRI-200",
	"demandModel": "variable-volume",
	"workingPressureBar": {
		"typical": 6.3
	},
	"confidence": "B",
	"image": {
		"src": "/images/products/red-rooster-rri-200.webp",
		"alt": "Repères techniques Red Rooster RRI-200, référence RRI-200",
		"sourceUrl": "https://www.rami-yokota.com/media/godd0tdm/2026_fr_outils_d-assemblage_spreads.pdf#page=23",
		"sourceLabel": "Carte technique CompatAir, valeurs déclarées par le fabricant ; pas une photographie du produit"
	},
	"editorial": {
		"overview": "Le RRI-200 est annoncé à 220–390 Nm et 3 000 tr/min. Le RRI-180 est à 180–255 Nm et 2 700 tr/min. Partageant le carré 3/4 pouce, les deux appareils couvrent des plages de serrage différentes.",
		"verifiedFacts": [
			"La notice générale du catalogue prescrit 0,63 MPa, soit 6,3 bar mesurés au moteur en fonctionnement.",
			"Référence fabricant : RRI-200.",
			"Couple indicatif publié : 220 à 390 Nm.",
			"Vitesse à vide : 3000 tr/min.",
			"Entraînement : 3/4\" carré.",
			"Consommation annoncée dans la documentation : 26 L/s, régime non indiqué.",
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
				"red-rooster-rri-200-20260926-workingpressurebar-1"
			]
		},
		{
			"label": "Condition de consommation",
			"value": "26 L/s, régime non indiqué. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-red-rooster-rri-200"
			]
		},
		{
			"label": "Couple indicatif publié",
			"value": "220 à 390 Nm",
			"evidenceIds": [
				"red-rooster-rri-200-20260926"
			]
		},
		{
			"label": "Vitesse à vide",
			"value": "3000 tr/min",
			"evidenceIds": [
				"red-rooster-rri-200-20260926"
			]
		},
		{
			"label": "Entraînement",
			"value": "3/4\" carré",
			"evidenceIds": [
				"red-rooster-rri-200-20260926"
			]
		},
		{
			"label": "Masse publiée",
			"value": "4,3 kg",
			"evidenceIds": [
				"red-rooster-rri-200-20260926"
			]
		},
		{
			"label": "Diamètre intérieur de flexible conseillé",
			"value": "13 mm",
			"evidenceIds": [
				"red-rooster-rri-200-20260926"
			]
		},
		{
			"label": "Débit documentaire et conditions",
			"value": "26 L/s, régime non indiqué. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-red-rooster-rri-200"
			]
		}
	],
	"evidence": [
		{
			"id": "red-rooster-rri-200-20260926",
			"sourceUrl": "https://www.rami-yokota.com/media/godd0tdm/2026_fr_outils_d-assemblage_spreads.pdf#page=23",
			"sourceLabel": "Rami Yokota, catalogue assemblage 2026, p. 23, réf. RRI-200",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "Consommation publiée : 26 L/s, convertis en 1560 L/min par multiplication par 60."
		},
		{
			"id": "red-rooster-rri-200-20260926-workingpressurebar-1",
			"sourceUrl": "https://www.rami-yokota.com/media/mpnb45zf/powertools_spread_fr.pdf#page=106",
			"sourceLabel": "Rami Yokota, catalogue des outils pneumatiques, p. 106",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "Pression de service dynamique, explicitement mesurée au moteur en fonctionnement dans les consignes du catalogue."
		},
		{
			"id": "review-december3-2026-red-rooster-rri-200",
			"sourceUrl": "https://www.rami-yokota.com/media/godd0tdm/2026_fr_outils_d-assemblage_spreads.pdf#page=23",
			"sourceLabel": "Red Rooster RRI-200, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet 6b7dca4923bfef1dbe2c7f6691e91e07f92fec5c1fa3b8d56f211ecbdb5e4845. Red Rooster, PDF p. 23. Le RRI-200 est annoncé à 220–390 Nm et 3 000 tr/min. Le RRI-180 est à 180–255 Nm et 2 700 tr/min. Partageant le carré 3/4 pouce, les deux appareils couvrent des plages de serrage différentes. Débit publié : 26 L/s, régime non indiqué. Consigne générale de service dynamique : 6,3 bar à l’outil en fonctionnement. Le document ne rattache pas le débit à une pression de mesure appariée. La donnée publiée reste documentaire et le moteur renvoie insufficient_data faute de conditions de mesure suffisantes."
		}
	],
	"fieldSources": {
		"mpn": [
			"red-rooster-rri-200-20260926"
		],
		"workingPressureBar": [
			"red-rooster-rri-200-20260926-workingpressurebar-1"
		],
		"recommendedHose": [
			"red-rooster-rri-200-20260926"
		]
	},
	"notes": [
		"Données déclarées par le fabricant ; aucune mesure physique CompatAir."
	],
	"recommendedHose": {
		"innerDiameterMm": 13
	},
	"demandExplanation": "Le document ne rattache pas le débit à une pression de mesure appariée."
};

export default product;
