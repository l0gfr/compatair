import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "biax-gaf-509",
	"slug": "biax-gaf-509",
	"brand": "BIAX",
	"model": "GAF 509",
	"mpn": "150619415",
	"categoryId": "visseuse",
	"category": "visseuse",
	"label": "BIAX GAF 509",
	"demandModel": "variable-volume",
	"workingPressureBar": {},
	"confidence": "B",
	"image": {
		"src": "/images/products/biax-gaf-509.webp",
		"alt": "Repères techniques BIAX GAF 509, référence 150619415",
		"sourceUrl": "https://biax.de/wp-content/uploads/2025/02/BIAX_Schrauber_DE.pdf#page=8",
		"sourceLabel": "Carte technique CompatAir, valeurs déclarées par le fabricant ; pas une photographie du produit"
	},
	"editorial": {
		"overview": "Le GAF 509 code 150 619 415 a une vitesse de 900 tr/min. Les GAF 505 et 513 sont respectivement à 500 et 1 300 tr/min, avec le même débit de tableau. Le choix de vitesse est lié à l’assemblage, avec référence exacte dans la colonne GAF.",
		"verifiedFacts": [
			"Le catalogue prescrit un fonctionnement à 6 bar dans la page de cette famille.",
			"Référence fabricant : 150619415.",
			"Vitesse à vide publiée : 900 tr/min.",
			"Masse publiée : 630 g.",
			"Consommation annoncée dans la documentation : 300 L/min, régime non indiqué.",
			"La note indique 6 bar dans la consigne de lubrification."
		],
		"limitations": [
			"Le document ne rattache pas le débit à une pression de mesure appariée.",
			"Le réglage du couple dépend de l’assemblage et des ressorts prévus par le fabricant.",
			"L’aspiration des vis et les équipements auxiliaires peuvent demander un dimensionnement séparé."
		]
	},
	"specifications": [
		{
			"label": "Condition de pression",
			"value": "La note indique 6 bar dans la consigne de lubrification.",
			"evidenceIds": [
				"biax-150619415-20260926"
			]
		},
		{
			"label": "Condition de consommation",
			"value": "300 L/min, régime non indiqué. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-biax-gaf-509"
			]
		},
		{
			"label": "Vitesse à vide publiée",
			"value": "900 tr/min",
			"evidenceIds": [
				"biax-150619415-20260926"
			]
		},
		{
			"label": "Masse publiée",
			"value": "630 g",
			"evidenceIds": [
				"biax-150619415-20260926"
			]
		},
		{
			"label": "Débit documentaire et conditions",
			"value": "300 L/min, régime non indiqué. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-biax-gaf-509"
			]
		}
	],
	"evidence": [
		{
			"id": "biax-150619415-20260926",
			"sourceUrl": "https://biax.de/wp-content/uploads/2025/02/BIAX_Schrauber_DE.pdf#page=8",
			"sourceLabel": "BIAX, catalogue des visseuses pneumatiques, p. 8, réf. 150619415",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "Consommation publiée dans la ligne Luftverbrauch en L/min ; le régime de charge n’est pas détaillé."
		},
		{
			"id": "review-december3-2026-biax-gaf-509",
			"sourceUrl": "https://biax.de/wp-content/uploads/2025/02/BIAX_Schrauber_DE.pdf#page=8",
			"sourceLabel": "BIAX GAF 509, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet 234541dfd789768204963f04e6df723f00c634bb38ced6d544e88ac762382718. BIAX, PDF p. 8. Le GAF 509 code 150 619 415 a une vitesse de 900 tr/min. Les GAF 505 et 513 sont respectivement à 500 et 1 300 tr/min, avec le même débit de tableau. Le choix de vitesse est lié à l’assemblage, avec référence exacte dans la colonne GAF. Débit publié : 300 L/min, régime non indiqué. La note indique 6 bar dans la consigne de lubrification. Le document ne rattache pas le débit à une pression de mesure appariée. La donnée publiée reste documentaire et le moteur renvoie insufficient_data faute de conditions de mesure suffisantes."
		}
	],
	"fieldSources": {
		"mpn": [
			"biax-150619415-20260926"
		],
		"workingPressureBar": [
			"review-december3-2026-biax-gaf-509"
		]
	},
	"notes": [
		"Données déclarées par le fabricant ; aucune mesure physique CompatAir."
	],
	"demandExplanation": "Le document ne rattache pas le débit à une pression de mesure appariée."
};

export default product;
