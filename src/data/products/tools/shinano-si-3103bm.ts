import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "shinano-si-3103bm",
	"slug": "shinano-si-3103bm",
	"brand": "Shinano",
	"model": "SI-3103BM",
	"mpn": "SI-3103BM",
	"categoryId": "ponceuse-orbitale",
	"category": "ponceuse-orbitale",
	"label": "Shinano SI-3103BM",
	"demandModel": "variable-volume",
	"workingPressureBar": {
		"typical": 6.3
	},
	"confidence": "B",
	"image": {
		"src": "/images/products/shinano-si-3103bm.webp",
		"alt": "Repères techniques Shinano SI-3103BM, référence SI-3103BM",
		"sourceUrl": "https://shinanoinc.com/wp-content/uploads/SHINANO_General-Catalog_2025.pdf#page=11",
		"sourceLabel": "Carte technique CompatAir, valeurs déclarées par le fabricant ; pas une photographie du produit"
	},
	"editorial": {
		"overview": "Le SI-3103BM annonce un plateau autoagrippant de 125 mm, une orbite de 5 mm et 9 000 tr/min. Le SI-3103B du même bloc est fourni avec un plateau cuir. Le suffixe M qualifie le support d’abrasif à commander.",
		"verifiedFacts": [
			"Le catalogue général 2025, page PDF 43 (page imprimée 83), indique 0,63 MPa, soit 6,3 bar, outil en fonctionnement et commande entièrement actionnée.",
			"Référence fabricant : SI-3103BM.",
			"Version et équipement : Plateau 125 mm, autoagrippant (Velcro) ; orbite 5 mm ; version Heavy Duty.",
			"Vitesse à vide publiée : 9000 tr/min.",
			"Masse publiée : 1.18 kg.",
			"Consommation annoncée dans la documentation : 7,9 L/s au maximum et 1,3 L/s en moyenne.",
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
				"shinano-si-3103bm-20260926-workingpressurebar-1"
			]
		},
		{
			"label": "Condition de consommation",
			"value": "7,9 L/s au maximum et 1,3 L/s en moyenne. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-shinano-si-3103bm"
			]
		},
		{
			"label": "Version et équipement",
			"value": "Plateau 125 mm, autoagrippant (Velcro) ; orbite 5 mm ; version Heavy Duty.",
			"evidenceIds": [
				"shinano-si-3103bm-20260926"
			]
		},
		{
			"label": "Vitesse à vide publiée",
			"value": "9000 tr/min",
			"evidenceIds": [
				"shinano-si-3103bm-20260926"
			]
		},
		{
			"label": "Masse publiée",
			"value": "1.18 kg",
			"evidenceIds": [
				"shinano-si-3103bm-20260926"
			]
		},
		{
			"label": "Débit documentaire et conditions",
			"value": "7,9 L/s au maximum et 1,3 L/s en moyenne. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-shinano-si-3103bm"
			]
		}
	],
	"evidence": [
		{
			"id": "shinano-si-3103bm-20260926",
			"sourceUrl": "https://shinanoinc.com/wp-content/uploads/SHINANO_General-Catalog_2025.pdf#page=11",
			"sourceLabel": "Shinano, catalogue général 2025, p. 11, réf. SI-3103BM",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "Consommation maximale, colonne Max Air Consumption : 16.8 CFM / 7.9 L/s, soit 474 L/min. Tableau partagé uniquement entre les références nommées par Shinano."
		},
		{
			"id": "shinano-si-3103bm-20260926-workingpressurebar-1",
			"sourceUrl": "https://shinanoinc.com/wp-content/uploads/SHINANO_General-Catalog_2025.pdf#page=43",
			"sourceLabel": "Shinano, catalogue général 2025, p. 43",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "Pression publiée outil en fonctionnement, tableau Air Supply System. Ce modèle figure dans le même catalogue."
		},
		{
			"id": "review-december3-2026-shinano-si-3103bm",
			"sourceUrl": "https://shinanoinc.com/wp-content/uploads/SHINANO_General-Catalog_2025.pdf#page=11",
			"sourceLabel": "Shinano SI-3103BM, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet 03b3841b7d1e4a2df2330b806ac10d0e67067766a4b3daaca3f7da7e4ebc0e6b. Shinano, PDF p. 11. Le SI-3103BM annonce un plateau autoagrippant de 125 mm, une orbite de 5 mm et 9 000 tr/min. Le SI-3103B du même bloc est fourni avec un plateau cuir. Le suffixe M qualifie le support d’abrasif à commander. Débit publié : 7,9 L/s au maximum et 1,3 L/s en moyenne. Consigne de service de la notice p. 43, à l’outil en fonctionnement : 0,63 MPa. Le document ne rattache pas le débit à une pression de mesure appariée. La donnée publiée reste documentaire et le moteur renvoie insufficient_data faute de conditions de mesure suffisantes."
		}
	],
	"fieldSources": {
		"mpn": [
			"shinano-si-3103bm-20260926"
		],
		"workingPressureBar": [
			"shinano-si-3103bm-20260926-workingpressurebar-1"
		]
	},
	"notes": [
		"Données déclarées par le fabricant ; aucune mesure physique CompatAir."
	],
	"demandExplanation": "Le document ne rattache pas le débit à une pression de mesure appariée."
};

export default product;
