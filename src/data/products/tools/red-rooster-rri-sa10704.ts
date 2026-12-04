import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "red-rooster-rri-sa10704",
	"slug": "red-rooster-rri-sa10704",
	"brand": "Red Rooster",
	"model": "RRI-SA10704",
	"mpn": "RRI-SA10704",
	"categoryId": "visseuse",
	"category": "visseuse",
	"label": "Red Rooster RRI-SA10704",
	"demandModel": "variable-volume",
	"workingPressureBar": {
		"typical": 6.3
	},
	"confidence": "B",
	"image": {
		"src": "/images/products/red-rooster-rri-sa10704.webp",
		"alt": "Repères techniques Red Rooster RRI-SA10704, référence RRI-SA10704",
		"sourceUrl": "https://www.rami-yokota.com/media/godd0tdm/2026_fr_outils_d-assemblage_spreads.pdf#page=29",
		"sourceLabel": "Carte technique CompatAir, valeurs déclarées par le fabricant ; pas une photographie du produit"
	},
	"editorial": {
		"overview": "Le RRI-SA10704 emploie un carré de 1/4 pouce à 750 tr/min et couvre 0,8–4 Nm. Le suffixe W passe à 3/8 pouce. Le SA11103 revient au carré 1/4 pouce avec une plage de 0,5–3 Nm et 1 100 tr/min. Le carré et la plage de serrage permettent de départager ces exécutions.",
		"verifiedFacts": [
			"La notice générale du catalogue prescrit 0,63 MPa, soit 6,3 bar mesurés au moteur en fonctionnement.",
			"Référence fabricant : RRI-SA10704.",
			"Couple indicatif publié : 0,8 à 4,0 Nm.",
			"Vitesse à vide : 750 tr/min.",
			"Masse publiée : 1,02 kg.",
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
				"red-rooster-rri-sa10704-20260926-workingpressurebar-1"
			]
		},
		{
			"label": "Condition de consommation",
			"value": "7,5 L/s, régime non indiqué. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-red-rooster-rri-sa10704"
			]
		},
		{
			"label": "Couple indicatif publié",
			"value": "0,8 à 4,0 Nm",
			"evidenceIds": [
				"red-rooster-rri-sa10704-20260926"
			]
		},
		{
			"label": "Vitesse à vide",
			"value": "750 tr/min",
			"evidenceIds": [
				"red-rooster-rri-sa10704-20260926"
			]
		},
		{
			"label": "Masse publiée",
			"value": "1,02 kg",
			"evidenceIds": [
				"red-rooster-rri-sa10704-20260926"
			]
		},
		{
			"label": "Diamètre intérieur de flexible conseillé",
			"value": "6,5 mm",
			"evidenceIds": [
				"red-rooster-rri-sa10704-20260926"
			]
		},
		{
			"label": "Raccord pneumatique",
			"value": "1/4\"",
			"evidenceIds": [
				"red-rooster-rri-sa10704-20260926"
			]
		},
		{
			"label": "Débit documentaire et conditions",
			"value": "7,5 L/s, régime non indiqué. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-red-rooster-rri-sa10704"
			]
		}
	],
	"evidence": [
		{
			"id": "red-rooster-rri-sa10704-20260926",
			"sourceUrl": "https://www.rami-yokota.com/media/godd0tdm/2026_fr_outils_d-assemblage_spreads.pdf#page=29",
			"sourceLabel": "Rami Yokota, catalogue assemblage 2026, p. 29, réf. RRI-SA10704",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "Consommation publiée : 7.5 L/s, convertis en 450 L/min par multiplication par 60."
		},
		{
			"id": "red-rooster-rri-sa10704-20260926-workingpressurebar-1",
			"sourceUrl": "https://www.rami-yokota.com/media/mpnb45zf/powertools_spread_fr.pdf#page=106",
			"sourceLabel": "Rami Yokota, catalogue des outils pneumatiques, p. 106",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "Pression de service dynamique, explicitement mesurée au moteur en fonctionnement dans les consignes du catalogue."
		},
		{
			"id": "review-december3-2026-red-rooster-rri-sa10704",
			"sourceUrl": "https://www.rami-yokota.com/media/godd0tdm/2026_fr_outils_d-assemblage_spreads.pdf#page=29",
			"sourceLabel": "Red Rooster RRI-SA10704, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet 6b7dca4923bfef1dbe2c7f6691e91e07f92fec5c1fa3b8d56f211ecbdb5e4845. Red Rooster, PDF p. 29. Le RRI-SA10704 emploie un carré de 1/4 pouce à 750 tr/min et couvre 0,8–4 Nm. Le suffixe W passe à 3/8 pouce. Le SA11103 revient au carré 1/4 pouce avec une plage de 0,5–3 Nm et 1 100 tr/min. Le carré et la plage de serrage permettent de départager ces exécutions. Débit publié : 7,5 L/s, régime non indiqué. Consigne générale de service dynamique : 6,3 bar à l’outil en fonctionnement. Le document ne rattache pas le débit à une pression de mesure appariée. La donnée publiée reste documentaire et le moteur renvoie insufficient_data faute de conditions de mesure suffisantes."
		}
	],
	"fieldSources": {
		"mpn": [
			"red-rooster-rri-sa10704-20260926"
		],
		"workingPressureBar": [
			"red-rooster-rri-sa10704-20260926-workingpressurebar-1"
		],
		"recommendedHose": [
			"red-rooster-rri-sa10704-20260926"
		],
		"connectorSize": [
			"red-rooster-rri-sa10704-20260926"
		]
	},
	"notes": [
		"Données déclarées par le fabricant ; aucune mesure physique CompatAir."
	],
	"recommendedHose": {
		"innerDiameterMm": 6.5
	},
	"connectorSize": "1/4\"",
	"demandExplanation": "Le document ne rattache pas le débit à une pression de mesure appariée."
};

export default product;
