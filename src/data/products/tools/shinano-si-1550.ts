import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "shinano-si-1550",
	"slug": "shinano-si-1550",
	"brand": "Shinano",
	"model": "SI-1550",
	"mpn": "SI-1550",
	"categoryId": "cle-a-chocs",
	"category": "cle-a-chocs",
	"label": "Shinano SI-1550",
	"demandModel": "variable-volume",
	"workingPressureBar": {
		"typical": 6.3
	},
	"confidence": "B",
	"image": {
		"src": "/images/products/shinano-si-1550.webp",
		"alt": "Repères techniques Shinano SI-1550, référence SI-1550",
		"sourceUrl": "https://shinanoinc.com/wp-content/uploads/SHINANO_General-Catalog_2025.pdf#page=5",
		"sourceLabel": "Carte technique CompatAir, valeurs déclarées par le fabricant ; pas une photographie du produit"
	},
	"editorial": {
		"overview": "Le SI-1550 à carré de 3/4 pouce mesure 218 mm et annonce 1 650 Nm maximum. Le SI-1556 à enclume prolongée de 6 pouces mesure 366 mm et annonce 1 550 Nm. Le SI-1550SR ajoute la commande de pleine puissance en marche arrière. Choisir l’enclume et la commande pour l’assemblage.",
		"verifiedFacts": [
			"Le catalogue général 2025, page PDF 43 (page imprimée 83), indique 0,63 MPa, soit 6,3 bar, outil en fonctionnement et commande entièrement actionnée.",
			"Référence fabricant : SI-1550.",
			"Version et équipement : Carré 3/4 pouce ; couple maximal publié 1650 Nm ; version sans suffixe SR.",
			"Masse publiée : 3.25 kg.",
			"Vitesses à vide : 6000 tr/min avant ; 6500 tr/min arrière.",
			"Consommation annoncée dans la documentation : 22,6 L/s au maximum et 3,8 L/s en moyenne.",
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
				"shinano-si-1550-20260926-workingpressurebar-1"
			]
		},
		{
			"label": "Condition de consommation",
			"value": "22,6 L/s au maximum et 3,8 L/s en moyenne. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-shinano-si-1550"
			]
		},
		{
			"label": "Version et équipement",
			"value": "Carré 3/4 pouce ; couple maximal publié 1650 Nm ; version sans suffixe SR.",
			"evidenceIds": [
				"shinano-si-1550-20260926"
			]
		},
		{
			"label": "Masse publiée",
			"value": "3.25 kg",
			"evidenceIds": [
				"shinano-si-1550-20260926"
			]
		},
		{
			"label": "Vitesses à vide",
			"value": "6000 tr/min avant ; 6500 tr/min arrière",
			"evidenceIds": [
				"shinano-si-1550-20260926"
			]
		},
		{
			"label": "Débit documentaire et conditions",
			"value": "22,6 L/s au maximum et 3,8 L/s en moyenne. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-shinano-si-1550"
			]
		}
	],
	"evidence": [
		{
			"id": "shinano-si-1550-20260926",
			"sourceUrl": "https://shinanoinc.com/wp-content/uploads/SHINANO_General-Catalog_2025.pdf#page=5",
			"sourceLabel": "Shinano, catalogue général 2025, p. 5, réf. SI-1550",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "Consommation maximale, colonne Max Air Consumption : 48 CFM / 22.6 L/s, soit 1356 L/min. Tableau partagé uniquement entre les références nommées par Shinano."
		},
		{
			"id": "shinano-si-1550-20260926-workingpressurebar-1",
			"sourceUrl": "https://shinanoinc.com/wp-content/uploads/SHINANO_General-Catalog_2025.pdf#page=43",
			"sourceLabel": "Shinano, catalogue général 2025, p. 43",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "Pression publiée outil en fonctionnement, tableau Air Supply System. Ce modèle figure dans le même catalogue."
		},
		{
			"id": "review-december3-2026-shinano-si-1550",
			"sourceUrl": "https://shinanoinc.com/wp-content/uploads/SHINANO_General-Catalog_2025.pdf#page=5",
			"sourceLabel": "Shinano SI-1550, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet 03b3841b7d1e4a2df2330b806ac10d0e67067766a4b3daaca3f7da7e4ebc0e6b. Shinano, PDF p. 5. Le SI-1550 à carré de 3/4 pouce mesure 218 mm et annonce 1 650 Nm maximum. Le SI-1556 à enclume prolongée de 6 pouces mesure 366 mm et annonce 1 550 Nm. Le SI-1550SR ajoute la commande de pleine puissance en marche arrière. Choisir l’enclume et la commande pour l’assemblage. Débit publié : 22,6 L/s au maximum et 3,8 L/s en moyenne. Consigne de service de la notice p. 43, à l’outil en fonctionnement : 0,63 MPa. Le document ne rattache pas le débit à une pression de mesure appariée. La donnée publiée reste documentaire et le moteur renvoie insufficient_data faute de conditions de mesure suffisantes."
		}
	],
	"fieldSources": {
		"mpn": [
			"shinano-si-1550-20260926"
		],
		"workingPressureBar": [
			"shinano-si-1550-20260926-workingpressurebar-1"
		]
	},
	"notes": [
		"Données déclarées par le fabricant ; aucune mesure physique CompatAir."
	],
	"demandExplanation": "Le document ne rattache pas le débit à une pression de mesure appariée."
};

export default product;
