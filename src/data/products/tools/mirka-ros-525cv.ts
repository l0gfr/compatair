import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "mirka-ros-525cv",
	"slug": "mirka-ros-525cv",
	"brand": "Mirka",
	"model": "ROS 525CV",
	"mpn": "8992725111",
	"categoryId": "ponceuse-orbitale",
	"category": "ponceuse-orbitale",
	"label": "Mirka ROS 525CV",
	"demandModel": "variable-volume",
	"workingPressureBar": {},
	"confidence": "B",
	"image": {
		"src": "/images/products/mirka-ros-525cv.webp",
		"alt": "Repères techniques Mirka ROS 525CV, référence 8992725111",
		"sourceUrl": "https://cms.mirka.com/globalassets/msc/pdf/mirka-product-catalog-2022-low-res.pdf#page=110",
		"sourceLabel": "Carte technique CompatAir, valeurs déclarées par le fabricant ; pas une photographie du produit"
	},
	"editorial": {
		"overview": "Le Mirka ROS 525CV, code 8992725111, possède un plateau centralisé de 125 mm et une orbite de 2,5 mm. Le ROS 550CV conserve 125 mm et passe à 5 mm d’orbite. L’orbite guide le choix de finition entre deux plateaux de même diamètre.",
		"verifiedFacts": [
			"Référence fabricant : 8992725111.",
			"Puissance publiée : 209 W.",
			"Vitesse de rotation : 12000 tr/min.",
			"Diamètre de plateau publié : 125 mm.",
			"Consommation annoncée dans la documentation : 481 L/min publiés sans pression de mesure associée.",
			"La pression d’essai du débit reste à confirmer."
		],
		"limitations": [
			"Le document ne rattache pas le débit à une pression de mesure appariée.",
			"Le besoin réel dépend de la charge, du cycle et des pertes de pression dans le flexible. Aucune mesure physique CompatAir.",
			"Catalogue 2022/2023 : vérifier la disponibilité actuelle et la référence de plateau avant commande."
		]
	},
	"specifications": [
		{
			"label": "Condition de pression",
			"value": "La pression d’essai du débit reste à confirmer.",
			"evidenceIds": [
				"mirka-8992725111-20260927"
			]
		},
		{
			"label": "Condition de consommation",
			"value": "481 L/min publiés sans pression de mesure associée. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-mirka-ros-525cv"
			]
		},
		{
			"label": "Puissance publiée",
			"value": "209 W",
			"evidenceIds": [
				"mirka-8992725111-20260927"
			]
		},
		{
			"label": "Vitesse de rotation",
			"value": "12000 tr/min",
			"evidenceIds": [
				"mirka-8992725111-20260927"
			]
		},
		{
			"label": "Diamètre de plateau publié",
			"value": "125 mm",
			"evidenceIds": [
				"mirka-8992725111-20260927"
			]
		},
		{
			"label": "Orbite",
			"value": "2.5 mm",
			"evidenceIds": [
				"mirka-8992725111-20260927"
			]
		},
		{
			"label": "Collecte des poussières",
			"value": "Aspiration centralisée",
			"evidenceIds": [
				"mirka-8992725111-20260927"
			]
		},
		{
			"label": "Débit documentaire et conditions",
			"value": "481 L/min publiés sans pression de mesure associée. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-mirka-ros-525cv"
			]
		}
	],
	"evidence": [
		{
			"id": "mirka-8992725111-20260927",
			"sourceUrl": "https://cms.mirka.com/globalassets/msc/pdf/mirka-product-catalog-2022-low-res.pdf#page=110",
			"sourceLabel": "Mirka Scandinavia, catalogue 2022/2023, p. 110, réf. 8992725111",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-27",
			"confidence": "A",
			"notes": "Consommation publiée : 481 L/min. Valeur SI du fabricant, sans conversion depuis une unité arrondie."
		},
		{
			"id": "review-december3-2026-mirka-ros-525cv",
			"sourceUrl": "https://cms.mirka.com/globalassets/msc/pdf/mirka-product-catalog-2022-low-res.pdf#page=110",
			"sourceLabel": "Mirka ROS 525CV, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet 2ced0651411b4d8c2cd50ec1e250c15d9fda73d452ffd72b2a9cbe8910647fc2. Mirka, PDF p. 110. Le Mirka ROS 525CV, code 8992725111, possède un plateau centralisé de 125 mm et une orbite de 2,5 mm. Le ROS 550CV conserve 125 mm et passe à 5 mm d’orbite. L’orbite guide le choix de finition entre deux plateaux de même diamètre. Débit publié : 481 L/min publiés sans pression de mesure associée. La pression d’essai du débit reste à confirmer. Le document ne rattache pas le débit à une pression de mesure appariée. La donnée publiée reste documentaire et le moteur renvoie insufficient_data faute de conditions de mesure suffisantes."
		}
	],
	"fieldSources": {
		"mpn": [
			"mirka-8992725111-20260927"
		],
		"workingPressureBar": [
			"review-december3-2026-mirka-ros-525cv"
		]
	},
	"notes": [
		"Données déclarées par le fabricant ; aucune mesure physique CompatAir."
	],
	"demandExplanation": "Le document ne rattache pas le débit à une pression de mesure appariée."
};

export default product;
