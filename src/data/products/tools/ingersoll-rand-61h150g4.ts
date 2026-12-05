import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "ingersoll-rand-61h150g4",
	"slug": "ingersoll-rand-61h150g4",
	"brand": "Ingersoll Rand",
	"model": "61H150G4",
	"mpn": "61H150G4",
	"categoryId": "meuleuse",
	"category": "meuleuse",
	"label": "Ingersoll Rand 61H150G4",
	"demandModel": "variable-volume",
	"workingPressureBar": {},
	"confidence": "B",
	"image": {
		"src": "/images/products/ingersoll-rand-61h150g4.svg",
		"alt": "Repères techniques Ingersoll Rand 61H150G4, référence 61H150G4",
		"sourceUrl": "https://irtechpubs.com/ir_pdfs/Tools/Finishing%20-%20Surface%20Prep/Die%20Grinders/16576126_ed1.pdf#page=3",
		"sourceLabel": "Carte technique CompatAir, valeurs déclarées par le fabricant ; pas une photographie du produit"
	},
	"editorial": {
		"overview": "Meuleuse droite 61H150G4, 15 000 tr/min à vide et pince de 1/4 pouce. La 61H120G4 utilise la même taille de pince à 12 000 tr/min. La vitesse admissible de l’accessoire distingue le choix des deux variantes.",
		"verifiedFacts": [
			"Vitesse à vide de la 61H150G4 : 15 000 tr/min.",
			"Pince de 1/4 pouce.",
			"Tableau d’installation commun : flexible de 1/2 pouce, raccord d’entrée 3/8 NPT."
		],
		"limitations": [
			"La notice applicable documente la vitesse à vide et le montage. Le débit en charge et la pression d’essai restent à confirmer.",
			"Le relevé historique conserve les valeurs de débit et de pression pour la traçabilité."
		]
	},
	"specifications": [
		{
			"label": "Vitesse à vide",
			"value": "15 000 tr/min",
			"evidenceIds": [
				"review-december5-2026-ingersoll-rand-61h150g4"
			]
		},
		{
			"label": "Diamètre de pince",
			"value": "1/4 pouce",
			"evidenceIds": [
				"review-december5-2026-ingersoll-rand-61h150g4"
			]
		},
		{
			"label": "Diamètre intérieur du flexible préconisé",
			"value": "1/2 pouce (13 mm)",
			"evidenceIds": [
				"review-december5-2026-ingersoll-rand-61h150g4"
			]
		},
		{
			"label": "Filetage d’entrée de la notice",
			"value": "3/8 NPT",
			"evidenceIds": [
				"review-december5-2026-ingersoll-rand-61h150g4"
			]
		},
		{
			"label": "Condition de pression (relevé historique)",
			"value": "Le fabricant donne les performances à 90 psi, avec l’équivalence publiée de 6,2 bar dans les consignes du même catalogue.",
			"evidenceIds": [
				"ingersoll-rand-61h150g4-20260926-workingpressurebar-1"
			]
		},
		{
			"label": "Condition de consommation (relevé historique)",
			"value": "Valeur de la colonne CFM : 40. Conversion en L/min par le facteur 28,316846592 ; arrondi à 0,001 L/min.",
			"evidenceIds": [
				"ingersoll-rand-61h150g4-20260926"
			]
		},
		{
			"label": "Puissance publiée (relevé historique)",
			"value": "1.33 hp",
			"evidenceIds": [
				"ingersoll-rand-61h150g4-20260926"
			]
		},
		{
			"label": "Vitesse à vide (relevé historique)",
			"value": "15000 tr/min",
			"evidenceIds": [
				"ingersoll-rand-61h150g4-20260926"
			]
		},
		{
			"label": "Échappement (relevé historique)",
			"value": "Latéral",
			"evidenceIds": [
				"ingersoll-rand-61h150g4-20260926"
			]
		}
	],
	"evidence": [
		{
			"id": "ingersoll-rand-61h150g4-20260926",
			"sourceUrl": "https://powertools.ingersollrand.com/en-gb/asset-library/#page=13",
			"sourceLabel": "Ingersoll Rand, IR Industrial Air Surface Preparation Tool Catalog.pdf, bibliothèque officielle, p. 13, réf. 61H150G4",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "Valeur de la colonne CFM : 40. Conversion en L/min par le facteur 28,316846592 ; arrondi à 0,001 L/min."
		},
		{
			"id": "ingersoll-rand-61h150g4-20260926-workingpressurebar-1",
			"sourceUrl": "https://powertools.ingersollrand.com/en-gb/asset-library/#page=26",
			"sourceLabel": "Ingersoll Rand, IR Industrial Air Surface Preparation Tool Catalog.pdf, bibliothèque officielle, p. 26",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "Consigne de fonctionnement à 90 psi avec l’équivalence de 6,2 bar, et tableaux de performances à 90 psi."
		},
		{
			"id": "review-december5-2026-ingersoll-rand-61h150g4",
			"sourceUrl": "https://irtechpubs.com/ir_pdfs/Tools/Finishing%20-%20Surface%20Prep/Die%20Grinders/16576126_ed1.pdf#page=3",
			"sourceLabel": "Ingersoll Rand, notice 16576126 édition 1, tableau 61H150G4 et installation, p. 2–3",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-05",
			"confidence": "A",
			"notes": "Notice intégrale SHA-256 1eb9a3d9ec0b959e5a358ab0b3d325df40bfcf3b8dcefd9d2e607dbfc108b48a. Ligne de cette référence relue avec la variante voisine."
		}
	],
	"fieldSources": {
		"mpn": [
			"review-december5-2026-ingersoll-rand-61h150g4"
		],
		"workingPressureBar": [
			"review-december5-2026-ingersoll-rand-61h150g4"
		],
		"demandExplanation": [
			"review-december5-2026-ingersoll-rand-61h150g4"
		]
	},
	"notes": [
		"Données déclarées par le fabricant ; aucune mesure physique CompatAir."
	],
	"demandExplanation": "Le débit en charge et sa pression de mesure restent à documenter avant de dimensionner le compresseur pour cet outil."
};

export default product;
