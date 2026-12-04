import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "shinano-si-2022s-6",
	"slug": "shinano-si-2022s-6",
	"brand": "Shinano",
	"model": "SI-2022S-6",
	"mpn": "SI-2022S-6",
	"categoryId": "meuleuse",
	"category": "meuleuse",
	"label": "Shinano SI-2022S-6",
	"demandModel": "variable-volume",
	"workingPressureBar": {
		"typical": 6.3
	},
	"confidence": "B",
	"image": {
		"src": "/images/products/shinano-si-2022s-6.webp",
		"alt": "Repères techniques Shinano SI-2022S-6, référence SI-2022S-6",
		"sourceUrl": "https://shinanoinc.com/wp-content/uploads/SHINANO_General-Catalog_2025.pdf#page=20",
		"sourceLabel": "Carte technique CompatAir, valeurs déclarées par le fabricant ; pas une photographie du produit"
	},
	"editorial": {
		"overview": "Le SI-2022S-6 à pince de 6 mm et axe prolongé annonce 24 000 tr/min. Le SI-2022S utilise une pince de 1/4 pouce, et le SI-2023-6 à pince de 6 mm fonctionne à 6 000 tr/min. La pince métrique et la vitesse à vide déterminent l’accessoire approprié.",
		"verifiedFacts": [
			"Le catalogue général 2025, page PDF 43 (page imprimée 83), indique 0,63 MPa, soit 6,3 bar, outil en fonctionnement et commande entièrement actionnée.",
			"Référence fabricant : SI-2022S-6.",
			"Version et équipement : Pince 6 mm ; puissance publiée 537 W.",
			"Vitesse à vide publiée : 24000 tr/min.",
			"Masse publiée : 1.34 kg.",
			"Consommation annoncée dans la documentation : 12,7 L/s au maximum et 2,1 L/s en moyenne.",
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
				"shinano-si-2022s-6-20260926-workingpressurebar-1"
			]
		},
		{
			"label": "Condition de consommation",
			"value": "12,7 L/s au maximum et 2,1 L/s en moyenne. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-shinano-si-2022s-6"
			]
		},
		{
			"label": "Version et équipement",
			"value": "Pince 6 mm ; puissance publiée 537 W.",
			"evidenceIds": [
				"shinano-si-2022s-6-20260926"
			]
		},
		{
			"label": "Vitesse à vide publiée",
			"value": "24000 tr/min",
			"evidenceIds": [
				"shinano-si-2022s-6-20260926"
			]
		},
		{
			"label": "Masse publiée",
			"value": "1.34 kg",
			"evidenceIds": [
				"shinano-si-2022s-6-20260926"
			]
		},
		{
			"label": "Débit documentaire et conditions",
			"value": "12,7 L/s au maximum et 2,1 L/s en moyenne. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-shinano-si-2022s-6"
			]
		}
	],
	"evidence": [
		{
			"id": "shinano-si-2022s-6-20260926",
			"sourceUrl": "https://shinanoinc.com/wp-content/uploads/SHINANO_General-Catalog_2025.pdf#page=20",
			"sourceLabel": "Shinano, catalogue général 2025, p. 20, réf. SI-2022S-6",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "Consommation maximale, colonne Max Air Consumption : 27 CFM / 12.7 L/s, soit 762 L/min. Tableau partagé uniquement entre les références nommées par Shinano."
		},
		{
			"id": "shinano-si-2022s-6-20260926-workingpressurebar-1",
			"sourceUrl": "https://shinanoinc.com/wp-content/uploads/SHINANO_General-Catalog_2025.pdf#page=43",
			"sourceLabel": "Shinano, catalogue général 2025, p. 43",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "Pression publiée outil en fonctionnement, tableau Air Supply System. Ce modèle figure dans le même catalogue."
		},
		{
			"id": "review-december3-2026-shinano-si-2022s-6",
			"sourceUrl": "https://shinanoinc.com/wp-content/uploads/SHINANO_General-Catalog_2025.pdf#page=20",
			"sourceLabel": "Shinano SI-2022S-6, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet 03b3841b7d1e4a2df2330b806ac10d0e67067766a4b3daaca3f7da7e4ebc0e6b. Shinano, PDF p. 20. Le SI-2022S-6 à pince de 6 mm et axe prolongé annonce 24 000 tr/min. Le SI-2022S utilise une pince de 1/4 pouce, et le SI-2023-6 à pince de 6 mm fonctionne à 6 000 tr/min. La pince métrique et la vitesse à vide déterminent l’accessoire approprié. Débit publié : 12,7 L/s au maximum et 2,1 L/s en moyenne. Consigne de service de la notice p. 43, à l’outil en fonctionnement : 0,63 MPa. Le document ne rattache pas le débit à une pression de mesure appariée. La donnée publiée reste documentaire et le moteur renvoie insufficient_data faute de conditions de mesure suffisantes."
		}
	],
	"fieldSources": {
		"mpn": [
			"shinano-si-2022s-6-20260926"
		],
		"workingPressureBar": [
			"shinano-si-2022s-6-20260926-workingpressurebar-1"
		]
	},
	"notes": [
		"Données déclarées par le fabricant ; aucune mesure physique CompatAir."
	],
	"demandExplanation": "Le document ne rattache pas le débit à une pression de mesure appariée."
};

export default product;
