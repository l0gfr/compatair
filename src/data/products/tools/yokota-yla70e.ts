import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "yokota-yla70e",
	"slug": "yokota-yla70e",
	"brand": "Yokota",
	"model": "YLA70E",
	"mpn": "YLA70E",
	"categoryId": "cle-a-impulsions",
	"category": "cle-a-impulsions",
	"label": "Yokota YLA70E",
	"demandModel": "variable-volume",
	"workingPressureBar": {},
	"confidence": "B",
	"image": {
		"src": "/images/products/yokota-yla70e.webp",
		"alt": "Repères techniques Yokota YLA70E, référence YLA70E",
		"sourceUrl": "https://www.rami-yokota.com/media/godd0tdm/2026_fr_outils_d-assemblage_spreads.pdf#page=17",
		"sourceLabel": "Carte technique CompatAir, valeurs déclarées par le fabricant ; pas une photographie du produit"
	},
	"editorial": {
		"overview": "Le YLA70E à carré de 3/8 pouce couvre 20–35 Nm à la pression d’essai de couple de 0,5–0,6 MPa. Le YLA60E couvre 13–22 Nm avec le même carré et le YLA70A utilise un six pans de 1/4 pouce. Le couple et l’entraînement distinguent les versions.",
		"verifiedFacts": [
			"Référence fabricant : YLA70E.",
			"Couple indicatif publié : 20 à 35 Nm.",
			"Vitesse à vide : 7000 tr/min.",
			"Entraînement : 3/8\" carré.",
			"Consommation annoncée dans la documentation : 5,5 L/s à plein régime et 6,1 L/s à vide.",
			"Le tableau rattache 0,5–0,6 MPa à la colonne de couple."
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
			"value": "Le tableau rattache 0,5–0,6 MPa à la colonne de couple.",
			"evidenceIds": [
				"yokota-yla70e-20260926-workingpressurebar-1"
			]
		},
		{
			"label": "Condition de consommation",
			"value": "5,5 L/s à plein régime et 6,1 L/s à vide. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-yokota-yla70e"
			]
		},
		{
			"label": "Couple indicatif publié",
			"value": "20 à 35 Nm",
			"evidenceIds": [
				"yokota-yla70e-20260926"
			]
		},
		{
			"label": "Vitesse à vide",
			"value": "7000 tr/min",
			"evidenceIds": [
				"yokota-yla70e-20260926"
			]
		},
		{
			"label": "Entraînement",
			"value": "3/8\" carré",
			"evidenceIds": [
				"yokota-yla70e-20260926"
			]
		},
		{
			"label": "Masse publiée",
			"value": "0,8 kg",
			"evidenceIds": [
				"yokota-yla70e-20260926"
			]
		},
		{
			"label": "Diamètre intérieur de flexible conseillé",
			"value": "6,5 mm",
			"evidenceIds": [
				"yokota-yla70e-20260926"
			]
		},
		{
			"label": "Consommation en charge / à vide",
			"value": "5.5 / 6.1 L/s",
			"evidenceIds": [
				"yokota-yla70e-20260926"
			]
		},
		{
			"label": "Débit documentaire et conditions",
			"value": "5,5 L/s à plein régime et 6,1 L/s à vide. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-yokota-yla70e"
			]
		}
	],
	"evidence": [
		{
			"id": "yokota-yla70e-20260926",
			"sourceUrl": "https://www.rami-yokota.com/media/godd0tdm/2026_fr_outils_d-assemblage_spreads.pdf#page=17",
			"sourceLabel": "Rami Yokota, catalogue assemblage 2026, p. 17, réf. YLA70E",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "Le maximum entre la consommation en charge et à vide est retenu : 6.1 L/s, convertis en 366 L/min par multiplication par 60."
		},
		{
			"id": "yokota-yla70e-20260926-workingpressurebar-1",
			"sourceUrl": "https://www.rami-yokota.com/media/godd0tdm/2026_fr_outils_d-assemblage_spreads.pdf#page=17",
			"sourceLabel": "Rami Yokota, catalogue assemblage 2026, p. 17",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "Condition de pression spécifique du tableau Yokota à impulsions."
		},
		{
			"id": "review-december3-2026-yokota-yla70e",
			"sourceUrl": "https://www.rami-yokota.com/media/godd0tdm/2026_fr_outils_d-assemblage_spreads.pdf#page=17",
			"sourceLabel": "Yokota YLA70E, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet 6b7dca4923bfef1dbe2c7f6691e91e07f92fec5c1fa3b8d56f211ecbdb5e4845. Yokota, PDF p. 17. Le YLA70E à carré de 3/8 pouce couvre 20–35 Nm à la pression d’essai de couple de 0,5–0,6 MPa. Le YLA60E couvre 13–22 Nm avec le même carré et le YLA70A utilise un six pans de 1/4 pouce. Le couple et l’entraînement distinguent les versions. Débit publié : 5,5 L/s à plein régime et 6,1 L/s à vide. Le tableau rattache 0,5–0,6 MPa à la colonne de couple. Le document ne rattache pas le débit à une pression de mesure appariée. La donnée publiée reste documentaire et le moteur renvoie insufficient_data faute de conditions de mesure suffisantes."
		}
	],
	"fieldSources": {
		"mpn": [
			"yokota-yla70e-20260926"
		],
		"workingPressureBar": [
			"review-december3-2026-yokota-yla70e"
		],
		"recommendedHose": [
			"yokota-yla70e-20260926"
		]
	},
	"notes": [
		"Données déclarées par le fabricant ; aucune mesure physique CompatAir."
	],
	"recommendedHose": {
		"innerDiameterMm": 6.5
	},
	"demandExplanation": "Le document ne rattache pas le débit à une pression de mesure appariée."
};

export default product;
