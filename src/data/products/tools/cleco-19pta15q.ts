import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "cleco-19pta15q",
	"slug": "cleco-19pta15q",
	"brand": "Cleco",
	"model": "19PTA15Q",
	"mpn": "19PTA15Q",
	"categoryId": "visseuse",
	"category": "visseuse",
	"label": "Cleco 19PTA15Q",
	"demandModel": "fixed-flow",
	"workingPressureBar": {
		"min": 6.2,
		"typical": 6.2,
		"max": 6.2
	},
	"confidence": "B",
	"image": {
		"src": "/images/products/cleco-19pta15q.webp",
		"alt": "Repères techniques Cleco 19PTA15Q, référence 19PTA15Q",
		"sourceUrl": "https://www.clecotools.com/sites/clecotools/files/pim_pdfs/ATG_GI-1250-EU_en.pdf#page=69",
		"sourceLabel": "Carte technique CompatAir, valeurs déclarées par le fabricant ; pas une photographie du produit"
	},
	"editorial": {
		"overview": "Le 19PTA15Q est la version pistolet à sortie directe de 5,1–14,7 Nm et 260 tr/min. Le 19PTA09Q donne 1,7–8,9 Nm et 470 tr/min. Le 19TTA15Q partage le réglage de couple avec une autre sortie. La cadence, le couple et la sortie guident le choix.",
		"verifiedFacts": [
			"Performances publiées à 6,2 bar à l’entrée de l’outil, note de la page 69.",
			"Référence fabricant : 19PTA15Q.",
			"Plage de couple publiée : 5.1 à 14.7 Nm.",
			"Vitesse à vide publiée : 260 tr/min.",
			"Série et commande : 19P ; gâchette.",
			"Consommation annoncée dans la documentation : 310 L/min, consommation généralement annoncée.",
			"La note des performances indique 6,2 bar à l’entrée de l’outil."
		],
		"limitations": [
			"La colonne de consommation ne qualifie pas le régime permettant de dimensionner le débit.",
			"Données de catalogue industriel, sans essai physique CompatAir. Disponibilité et révision livrée à confirmer avec le fournisseur.",
			"Source : catalogue GI-1250-EU, édition archivée du fabricant. Vérifier la référence et la notice de la révision effectivement livrée."
		]
	},
	"specifications": [
		{
			"label": "Condition de pression",
			"value": "La note des performances indique 6,2 bar à l’entrée de l’outil.",
			"evidenceIds": [
				"cleco-19pta15q-20260926"
			]
		},
		{
			"label": "Condition de consommation",
			"value": "310 L/min, consommation généralement annoncée. La colonne de consommation ne qualifie pas le régime permettant de dimensionner le débit.",
			"evidenceIds": [
				"review-december3-2026-cleco-19pta15q"
			]
		},
		{
			"label": "Plage de couple publiée",
			"value": "5.1 à 14.7 Nm",
			"evidenceIds": [
				"cleco-19pta15q-20260926"
			]
		},
		{
			"label": "Vitesse à vide publiée",
			"value": "260 tr/min",
			"evidenceIds": [
				"cleco-19pta15q-20260926"
			]
		},
		{
			"label": "Série et commande",
			"value": "19P ; gâchette",
			"evidenceIds": [
				"cleco-19pta15q-20260926"
			]
		},
		{
			"label": "Longueur publiée",
			"value": "247 mm",
			"evidenceIds": [
				"cleco-19pta15q-20260926"
			]
		},
		{
			"label": "Masse publiée",
			"value": "0.9 kg",
			"evidenceIds": [
				"cleco-19pta15q-20260926"
			]
		},
		{
			"label": "Sortie",
			"value": "Porte-embout rapide 1/4 pouce",
			"evidenceIds": [
				"cleco-19pta15q-20260926"
			]
		},
		{
			"label": "Débit documentaire et conditions",
			"value": "310 L/min, consommation généralement annoncée. La colonne de consommation ne qualifie pas le régime permettant de dimensionner le débit.",
			"evidenceIds": [
				"review-december3-2026-cleco-19pta15q"
			]
		}
	],
	"evidence": [
		{
			"id": "cleco-19pta15q-20260926",
			"sourceUrl": "https://www.clecotools.com/sites/clecotools/files/pim_pdfs/ATG_GI-1250-EU_en.pdf#page=69",
			"sourceLabel": "Cleco et Master Power, catalogue GI-1250-EU, p. 69, réf. 19PTA15Q",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "Consommation générale publiée de 310 L/min pour la série 19 ; le catalogue ne la qualifie pas de maximum ou de moyenne."
		},
		{
			"id": "review-december3-2026-cleco-19pta15q",
			"sourceUrl": "https://www.clecotools.com/sites/clecotools/files/pim_pdfs/ATG_GI-1250-EU_en.pdf#page=69",
			"sourceLabel": "Cleco 19PTA15Q, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet 8668d5e77a6b2469dc9b9012841e65bbfb947234a8087faa6fdd90384b3babac. Cleco, PDF p. 69. Le 19PTA15Q est la version pistolet à sortie directe de 5,1–14,7 Nm et 260 tr/min. Le 19PTA09Q donne 1,7–8,9 Nm et 470 tr/min. Le 19TTA15Q partage le réglage de couple avec une autre sortie. La cadence, le couple et la sortie guident le choix. Débit publié : 310 L/min, consommation généralement annoncée. La note des performances indique 6,2 bar à l’entrée de l’outil. La colonne de consommation ne qualifie pas le régime permettant de dimensionner le débit. La donnée publiée reste documentaire et le moteur renvoie insufficient_data faute de conditions de mesure suffisantes."
		}
	],
	"fieldSources": {
		"mpn": [
			"cleco-19pta15q-20260926"
		],
		"workingPressureBar": [
			"cleco-19pta15q-20260926"
		],
		"airflowLpm": [
			"cleco-19pta15q-20260926"
		],
		"airflowBasis": [
			"review-december3-2026-cleco-19pta15q"
		]
	},
	"notes": [
		"Données déclarées par le fabricant ; aucune mesure physique CompatAir."
	],
	"airflowLpm": {
		"min": 310,
		"typical": 310,
		"max": 310
	},
	"airflowBasis": "unqualified"
};

export default product;
