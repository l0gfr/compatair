import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "cleco-24raa07al3",
	"slug": "cleco-24raa07al3",
	"brand": "Cleco",
	"model": "24RAA07AL3",
	"mpn": "24RAA07AL3",
	"categoryId": "boulonneuse",
	"category": "boulonneuse",
	"label": "Cleco 24RAA07AL3",
	"demandModel": "fixed-flow",
	"workingPressureBar": {
		"min": 6.2,
		"typical": 6.2,
		"max": 6.2
	},
	"confidence": "B",
	"image": {
		"src": "/images/products/cleco-24raa07al3.webp",
		"alt": "Repères techniques Cleco 24RAA07AL3, référence 24RAA07AL3",
		"sourceUrl": "https://www.clecotools.com/sites/clecotools/files/pim_pdfs/ATG_GI-1250-EU_en.pdf#page=75",
		"sourceLabel": "Carte technique CompatAir, valeurs déclarées par le fabricant ; pas une photographie du produit"
	},
	"editorial": {
		"overview": "Le 24RAA07AL3 donne 5–7 Nm et 1 770 tr/min. Les 24RAA06AL3 et 24RAA11AL3 donnent respectivement 4–5,5 Nm à 2 200 tr/min et 7–11 Nm à 1 260 tr/min. La plage d’assemblage discrimine les trois lignes malgré une consommation annoncée identique.",
		"verifiedFacts": [
			"Performances publiées à 6,2 bar à l’entrée de l’outil, note de la page 75.",
			"Référence fabricant : 24RAA07AL3.",
			"Plage de couple publiée : 5 à 7 Nm.",
			"Vitesse à vide publiée : 1770 tr/min.",
			"Longueur publiée : 358 mm.",
			"Consommation annoncée dans la documentation : 0,68 m³/min, régime non indiqué.",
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
				"cleco-24raa07al3-20260926"
			]
		},
		{
			"label": "Condition de consommation",
			"value": "0,68 m³/min, régime non indiqué. La colonne de consommation ne qualifie pas le régime permettant de dimensionner le débit.",
			"evidenceIds": [
				"review-december3-2026-cleco-24raa07al3"
			]
		},
		{
			"label": "Plage de couple publiée",
			"value": "5 à 7 Nm",
			"evidenceIds": [
				"cleco-24raa07al3-20260926"
			]
		},
		{
			"label": "Vitesse à vide publiée",
			"value": "1770 tr/min",
			"evidenceIds": [
				"cleco-24raa07al3-20260926"
			]
		},
		{
			"label": "Longueur publiée",
			"value": "358 mm",
			"evidenceIds": [
				"cleco-24raa07al3-20260926"
			]
		},
		{
			"label": "Masse publiée",
			"value": "1.2 kg",
			"evidenceIds": [
				"cleco-24raa07al3-20260926"
			]
		},
		{
			"label": "Sortie",
			"value": "Carré 3/8 pouce",
			"evidenceIds": [
				"cleco-24raa07al3-20260926"
			]
		},
		{
			"label": "Forme",
			"value": "Tête d’angle",
			"evidenceIds": [
				"cleco-24raa07al3-20260926"
			]
		},
		{
			"label": "Débit documentaire et conditions",
			"value": "0,68 m³/min, régime non indiqué. La colonne de consommation ne qualifie pas le régime permettant de dimensionner le débit.",
			"evidenceIds": [
				"review-december3-2026-cleco-24raa07al3"
			]
		}
	],
	"evidence": [
		{
			"id": "cleco-24raa07al3-20260926",
			"sourceUrl": "https://www.clecotools.com/sites/clecotools/files/pim_pdfs/ATG_GI-1250-EU_en.pdf#page=75",
			"sourceLabel": "Cleco et Master Power, catalogue GI-1250-EU, p. 75, réf. 24RAA07AL3",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "Consommation publiée dans la colonne Air Cons. m³/min, multipliée par 1 000. Le régime de mesure n’est pas précisé dans ce tableau."
		},
		{
			"id": "review-december3-2026-cleco-24raa07al3",
			"sourceUrl": "https://www.clecotools.com/sites/clecotools/files/pim_pdfs/ATG_GI-1250-EU_en.pdf#page=75",
			"sourceLabel": "Cleco 24RAA07AL3, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet 8668d5e77a6b2469dc9b9012841e65bbfb947234a8087faa6fdd90384b3babac. Cleco, PDF p. 75. Le 24RAA07AL3 donne 5–7 Nm et 1 770 tr/min. Les 24RAA06AL3 et 24RAA11AL3 donnent respectivement 4–5,5 Nm à 2 200 tr/min et 7–11 Nm à 1 260 tr/min. La plage d’assemblage discrimine les trois lignes malgré une consommation annoncée identique. Débit publié : 0,68 m³/min, régime non indiqué. La note des performances indique 6,2 bar à l’entrée de l’outil. La colonne de consommation ne qualifie pas le régime permettant de dimensionner le débit. La donnée publiée reste documentaire et le moteur renvoie insufficient_data faute de conditions de mesure suffisantes."
		}
	],
	"fieldSources": {
		"mpn": [
			"cleco-24raa07al3-20260926"
		],
		"workingPressureBar": [
			"cleco-24raa07al3-20260926"
		],
		"airflowLpm": [
			"cleco-24raa07al3-20260926"
		],
		"airflowBasis": [
			"review-december3-2026-cleco-24raa07al3"
		]
	},
	"notes": [
		"Données déclarées par le fabricant ; aucune mesure physique CompatAir."
	],
	"airflowLpm": {
		"min": 680,
		"typical": 680,
		"max": 680
	},
	"airflowBasis": "unqualified"
};

export default product;
