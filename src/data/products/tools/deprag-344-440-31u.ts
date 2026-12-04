import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "deprag-344-440-31u",
	"slug": "deprag-344-440-31u",
	"brand": "DEPRAG",
	"model": "344-440-31U",
	"mpn": "384210B",
	"categoryId": "visseuse",
	"category": "visseuse",
	"label": "DEPRAG 344-440-31U",
	"demandModel": "fixed-flow",
	"workingPressureBar": {
		"min": 6.3,
		"typical": 6.3,
		"max": 6.3
	},
	"confidence": "B",
	"image": {
		"src": "/images/products/deprag-344-440-31u.webp",
		"alt": "Repères techniques DEPRAG 344-440-31U, référence 384210B",
		"sourceUrl": "https://www.deprag.com/fileadmin/bilder_content/emedia/broschueren_pics/emedia_schraubtechnik/D3130/D3130en.pdf#page=12",
		"sourceLabel": "Carte technique CompatAir, valeurs déclarées par le fabricant ; pas une photographie du produit"
	},
	"editorial": {
		"overview": "Le DEPRAG 344-440-31U code 384210B associe 3,5–8 Nm à 1 700 tr/min. Le 344-340-31U présente 3,5–6,5 Nm à 2 400 tr/min et le 344-740-31U change de porte-embout et de plage de couple. Le suffixe et le code guident le choix de l’unité intégrée.",
		"verifiedFacts": [
			"Référence fabricant : 384210B.",
			"Couple minimal : 3.5 Nm.",
			"Couple maximal : 8 Nm.",
			"Vitesse à vide : 1700 tr/min.",
			"Consommation annoncée dans la documentation : 1,1 m³/min, régime non indiqué.",
			"La note des performances indique 6,3 bar."
		],
		"limitations": [
			"La colonne de consommation ne qualifie pas le régime permettant de dimensionner le débit.",
			"Le couple et la vitesse correspondent à la colonne de cette référence commande, pas à l’ensemble de la famille.",
			"Les broches intégrées nécessitent aussi le dimensionnement des auxiliaires de l’installation, qui ne sont pas inclus dans la consommation du moteur de vissage."
		]
	},
	"specifications": [
		{
			"label": "Condition de pression",
			"value": "La note des performances indique 6,3 bar.",
			"evidenceIds": [
				"deprag-384210b-20260926"
			]
		},
		{
			"label": "Condition de consommation",
			"value": "1,1 m³/min, régime non indiqué. La colonne de consommation ne qualifie pas le régime permettant de dimensionner le débit.",
			"evidenceIds": [
				"review-december3-2026-deprag-344-440-31u"
			]
		},
		{
			"label": "Couple minimal",
			"value": "3.5 Nm",
			"evidenceIds": [
				"deprag-384210b-20260926"
			]
		},
		{
			"label": "Couple maximal",
			"value": "8 Nm",
			"evidenceIds": [
				"deprag-384210b-20260926"
			]
		},
		{
			"label": "Vitesse à vide",
			"value": "1700 tr/min",
			"evidenceIds": [
				"deprag-384210b-20260926"
			]
		},
		{
			"label": "Démarrage / exécution du catalogue",
			"value": "Remote Start in drive direction and in reverse",
			"evidenceIds": [
				"deprag-384210b-20260926"
			]
		},
		{
			"label": "Type de corps / rotation",
			"value": "Spindle reversible, right shut-off",
			"evidenceIds": [
				"deprag-384210b-20260926"
			]
		},
		{
			"label": "Débit documentaire et conditions",
			"value": "1,1 m³/min, régime non indiqué. La colonne de consommation ne qualifie pas le régime permettant de dimensionner le débit.",
			"evidenceIds": [
				"review-december3-2026-deprag-344-440-31u"
			]
		}
	],
	"evidence": [
		{
			"id": "deprag-384210b-20260926",
			"sourceUrl": "https://www.deprag.com/fileadmin/bilder_content/emedia/broschueren_pics/emedia_schraubtechnik/D3130/D3130en.pdf#page=12",
			"sourceLabel": "DEPRAG, brochure technique D3130en, p. 12, réf. 384210B",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "Consommation publiée en m³/min dans le tableau de la référence ; conversion × 1 000 en L/min, contrôlée avec la valeur CFM voisine."
		},
		{
			"id": "review-december3-2026-deprag-344-440-31u",
			"sourceUrl": "https://www.deprag.com/fileadmin/bilder_content/emedia/broschueren_pics/emedia_schraubtechnik/D3130/D3130en.pdf#page=12",
			"sourceLabel": "DEPRAG 344-440-31U, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet 9d445214624acd388e222274452a61e9bc2026c82f3d78fae74d146516a75dbd. DEPRAG, PDF p. 12. Le DEPRAG 344-440-31U code 384210B associe 3,5–8 Nm à 1 700 tr/min. Le 344-340-31U présente 3,5–6,5 Nm à 2 400 tr/min et le 344-740-31U change de porte-embout et de plage de couple. Le suffixe et le code guident le choix de l’unité intégrée. Débit publié : 1,1 m³/min, régime non indiqué. La note des performances indique 6,3 bar. La colonne de consommation ne qualifie pas le régime permettant de dimensionner le débit. La donnée publiée reste documentaire et le moteur renvoie insufficient_data faute de conditions de mesure suffisantes."
		}
	],
	"fieldSources": {
		"mpn": [
			"deprag-384210b-20260926"
		],
		"workingPressureBar": [
			"deprag-384210b-20260926"
		],
		"airflowLpm": [
			"deprag-384210b-20260926"
		],
		"airflowBasis": [
			"review-december3-2026-deprag-344-440-31u"
		]
	},
	"notes": [
		"Données déclarées par le fabricant ; aucune mesure physique CompatAir."
	],
	"airflowLpm": {
		"min": 1100,
		"typical": 1100,
		"max": 1100
	},
	"airflowBasis": "unqualified"
};

export default product;
