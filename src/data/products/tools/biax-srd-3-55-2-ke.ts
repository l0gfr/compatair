import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "biax-srd-3-55-2-ke",
	"slug": "biax-srd-3-55-2-ke",
	"brand": "BIAX",
	"model": "SRD 3-55/2 KE",
	"mpn": "150000965",
	"categoryId": "meuleuse",
	"category": "meuleuse",
	"label": "BIAX SRD 3-55/2 KE",
	"demandModel": "variable-volume",
	"workingPressureBar": {},
	"confidence": "B",
	"image": {
		"src": "/images/products/biax-srd-3-55-2-ke.webp",
		"alt": "Repères techniques BIAX SRD 3-55/2 KE, référence 150000965",
		"sourceUrl": "https://biax.de/en/product/srd-3-55-2-ke-kantenentgrater/",
		"sourceLabel": "Carte technique CompatAir, valeurs déclarées par le fabricant ; pas une photographie du produit"
	},
	"editorial": {
		"overview": "Le SRD 3-55/2 KE code 150000965 tourne à 55 000 tr/min et ajoute un dispositif de cassage d’arête au SRD 3-55/2. Le suffixe KE est pertinent quand une largeur de chanfrein régulière doit être obtenue.",
		"verifiedFacts": [
			"Le catalogue de cette référence indique un fonctionnement à 6 bar.",
			"Référence fabricant : 150000965.",
			"Puissance publiée : < 100 W.",
			"Vitesse de rotation : 55.000 tr/min.",
			"Masse publiée : 95 g.",
			"Consommation annoncée dans la documentation : 170 L/min, régime non indiqué.",
			"La note indique 6 bar dans la consigne de lubrification."
		],
		"limitations": [
			"Le document ne rattache pas le débit à une pression de mesure appariée.",
			"Le choix de la fraise, du disque ou de l’accessoire doit respecter la vitesse et les dimensions prescrites par BIAX.",
			"Débit déclaré par le fabricant, sans mesure physique CompatAir."
		]
	},
	"specifications": [
		{
			"label": "Condition de pression",
			"value": "La note indique 6 bar dans la consigne de lubrification.",
			"evidenceIds": [
				"biax-150000965-20260926-workingpressurebar-1"
			]
		},
		{
			"label": "Condition de consommation",
			"value": "170 L/min, régime non indiqué. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-biax-srd-3-55-2-ke"
			]
		},
		{
			"label": "Puissance publiée",
			"value": "< 100 W",
			"evidenceIds": [
				"biax-150000965-20260926"
			]
		},
		{
			"label": "Vitesse de rotation",
			"value": "55.000 tr/min",
			"evidenceIds": [
				"biax-150000965-20260926"
			]
		},
		{
			"label": "Masse publiée",
			"value": "95 g",
			"evidenceIds": [
				"biax-150000965-20260926"
			]
		},
		{
			"label": "Diamètre maximal de queue",
			"value": "3 mm",
			"evidenceIds": [
				"biax-150000965-20260926"
			]
		},
		{
			"label": "Débit documentaire et conditions",
			"value": "170 L/min, régime non indiqué. Le document ne rattache pas le débit à une pression de mesure appariée.",
			"evidenceIds": [
				"review-december3-2026-biax-srd-3-55-2-ke"
			]
		}
	],
	"evidence": [
		{
			"id": "biax-150000965-20260926",
			"sourceUrl": "https://biax.de/en/product/srd-3-55-2-ke-kantenentgrater/",
			"sourceLabel": "BIAX, fiche technique SRD 3-55/2 KE – Deburring edges, réf. 150000965",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "La fiche fabricant publie une consommation de 170 L/min. Le régime de charge n’est pas précisé dans ce tableau."
		},
		{
			"id": "biax-150000965-20260926-workingpressurebar-1",
			"sourceUrl": "https://biax.de/wp-content/uploads/2025/08/BIAX_Grinders-Files-and-Deburring-tools_EN-2.pdf#page=15",
			"sourceLabel": "BIAX, catalogue technique biax-pneumatic-en, p. 15",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "Consigne de fonctionnement à 6 bar dans la page mentionnant cette référence commande."
		},
		{
			"id": "review-december3-2026-biax-srd-3-55-2-ke",
			"sourceUrl": "https://biax.de/wp-content/uploads/2025/08/BIAX_Grinders-Files-and-Deburring-tools_EN-2.pdf#page=15",
			"sourceLabel": "BIAX SRD 3-55/2 KE, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet 318971fb9ba951f395b81cbca3d1e57938ce23b74db3aef25ff98bb8f0edc6c8. BIAX, PDF p. 15. Le SRD 3-55/2 KE code 150000965 tourne à 55 000 tr/min et ajoute un dispositif de cassage d’arête au SRD 3-55/2. Le suffixe KE est pertinent quand une largeur de chanfrein régulière doit être obtenue. Débit publié : 170 L/min, régime non indiqué. La note indique 6 bar dans la consigne de lubrification. Le document ne rattache pas le débit à une pression de mesure appariée. La donnée publiée reste documentaire et le moteur renvoie insufficient_data faute de conditions de mesure suffisantes."
		}
	],
	"fieldSources": {
		"mpn": [
			"biax-150000965-20260926"
		],
		"workingPressureBar": [
			"review-december3-2026-biax-srd-3-55-2-ke"
		]
	},
	"notes": [
		"Données déclarées par le fabricant ; aucune mesure physique CompatAir."
	],
	"demandExplanation": "Le document ne rattache pas le débit à une pression de mesure appariée."
};

export default product;
