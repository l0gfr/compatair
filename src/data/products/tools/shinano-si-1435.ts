import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "shinano-si-1435",
	"slug": "shinano-si-1435",
	"brand": "Shinano",
	"model": "SI-1435",
	"mpn": "SI-1435",
	"categoryId": "cle-a-cliquet",
	"category": "cle-a-cliquet",
	"label": "Shinano SI-1435",
	"demandModel": "variable-volume",
	"workingPressureBar": {
		"typical": 6.3
	},
	"confidence": "B",
	"image": {
		"src": "/images/products/shinano-si-1435.webp",
		"alt": "Repères techniques Shinano SI-1435, référence SI-1435",
		"sourceUrl": "https://shinanoinc.com/wp-content/uploads/SHINANO_General-Catalog_2025.pdf#page=10",
		"sourceLabel": "Carte technique CompatAir, valeurs déclarées par le fabricant ; pas une photographie du produit"
	},
	"editorial": {
		"overview": "Le SI-1435 a un carré de 1/2 pouce, 160 Nm maximum et 140 tr/min à vide. Le SI-1262 à même carré annonce 115 Nm et 170 tr/min. Le SI-1435 mesure 368 mm d’après le dessin, contre 259 mm pour le SI-1262. Le dégagement et le couple distinguent ces deux cliquets.",
		"verifiedFacts": [
			"Le catalogue général 2025, page PDF 43 (page imprimée 83), indique 0,63 MPa, soit 6,3 bar, outil en fonctionnement et commande entièrement actionnée.",
			"Colonne Max Air Consumption : 28.2 CFM / 13.3 L/s. Conversion du maximum publié : 13.3 × 60 = 798 L/min.",
			"Référence fabricant : SI-1435.",
			"Couple maximal publié : 160 Nm.",
			"Vitesse à vide publiée : 140 tr/min.",
			"Masse publiée : 1,95 kg.",
			"Consommation annoncée dans la documentation : 13,3 L/s au maximum et 2,2 L/s en moyenne.",
			"Consigne de service de la notice p. 43, à l’outil en fonctionnement : 0,63 MPa."
		],
		"limitations": [
			"Le document ne rattache pas le débit à une pression de mesure appariée.",
			"Caractéristiques déclarées par Shinano, sans essai physique CompatAir.",
			"La consommation moyenne, lorsqu’elle est également publiée, n’est pas utilisée à la place de la consommation de référence.",
			"La taille de raccord ne suffit pas à établir son profil de filetage ; vérifier la version livrée."
		]
	},
	"specifications": [
		{
			"label": "Condition de pression",
			"value": "Consigne de service de la notice p. 43, à l’outil en fonctionnement : 0,63 MPa.",
			"evidenceIds": [
				"shinano-si-1435-20260926-workingpressurebar-1"
			]
		},
		{
			"label": "Condition de consommation",
			"value": "13,3 L/s au maximum et 2,2 L/s en moyenne. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-shinano-si-1435"
			]
		},
		{
			"label": "Couple maximal publié",
			"value": "160 Nm",
			"evidenceIds": [
				"shinano-si-1435-20260926"
			]
		},
		{
			"label": "Vitesse à vide publiée",
			"value": "140 tr/min",
			"evidenceIds": [
				"shinano-si-1435-20260926"
			]
		},
		{
			"label": "Masse publiée",
			"value": "1,95 kg",
			"evidenceIds": [
				"shinano-si-1435-20260926"
			]
		},
		{
			"label": "Débit documentaire et conditions",
			"value": "13,3 L/s au maximum et 2,2 L/s en moyenne. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-shinano-si-1435"
			]
		}
	],
	"evidence": [
		{
			"id": "shinano-si-1435-20260926",
			"sourceUrl": "https://shinanoinc.com/wp-content/uploads/SHINANO_General-Catalog_2025.pdf#page=10",
			"sourceLabel": "Shinano, catalogue général 2025, p. 10, réf. SI-1435",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "Colonne Max Air Consumption : 28.2 CFM / 13.3 L/s. Conversion du maximum publié : 13.3 × 60 = 798 L/min."
		},
		{
			"id": "shinano-si-1435-20260926-workingpressurebar-1",
			"sourceUrl": "https://shinanoinc.com/wp-content/uploads/SHINANO_General-Catalog_2025.pdf#page=43",
			"sourceLabel": "Shinano, catalogue général 2025, p. 43",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "Pression publiée outil en fonctionnement, tableau Air Supply System. Ce modèle figure dans le même catalogue."
		},
		{
			"id": "review-december3-2026-shinano-si-1435",
			"sourceUrl": "https://shinanoinc.com/wp-content/uploads/SHINANO_General-Catalog_2025.pdf#page=10",
			"sourceLabel": "Shinano SI-1435, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet 03b3841b7d1e4a2df2330b806ac10d0e67067766a4b3daaca3f7da7e4ebc0e6b. Shinano, PDF p. 10. Le SI-1435 a un carré de 1/2 pouce, 160 Nm maximum et 140 tr/min à vide. Le SI-1262 à même carré annonce 115 Nm et 170 tr/min. Le SI-1435 mesure 368 mm d’après le dessin, contre 259 mm pour le SI-1262. Le dégagement et le couple distinguent ces deux cliquets. Débit publié : 13,3 L/s au maximum et 2,2 L/s en moyenne. Consigne de service de la notice p. 43, à l’outil en fonctionnement : 0,63 MPa. Le document ne rattache pas le débit à une pression de mesure appariée. La donnée publiée reste documentaire et le moteur renvoie insufficient_data faute de conditions de mesure suffisantes."
		}
	],
	"fieldSources": {
		"mpn": [
			"shinano-si-1435-20260926"
		],
		"workingPressureBar": [
			"shinano-si-1435-20260926-workingpressurebar-1"
		]
	},
	"notes": [
		"Données déclarées par le fabricant ; aucune mesure physique CompatAir."
	],
	"demandExplanation": "Le document ne rattache pas le débit à une pression de mesure appariée."
};

export default product;
