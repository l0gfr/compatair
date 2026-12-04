import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "pferd-pg-8-160-hv",
	"slug": "pferd-pg-8-160-hv",
	"brand": "PFERD",
	"model": "PG 8/160 HV",
	"mpn": "80107041",
	"categoryId": "meuleuse",
	"category": "meuleuse",
	"label": "PFERD PG 8/160 HV",
	"demandModel": "variable-volume",
	"workingPressureBar": {
		"typical": 6.3
	},
	"confidence": "B",
	"image": {
		"src": "/images/products/pferd-pg-8-160-hv.webp",
		"alt": "Repères techniques PFERD PG 8/160 HV, référence 80107041",
		"sourceUrl": "https://fr.pferd.com/fr/meuleuse-droite-pneumatique-pg-8160",
		"sourceLabel": "Carte technique CompatAir, valeurs déclarées par le fabricant ; pas une photographie du produit"
	},
	"editorial": {
		"overview": "Article PFERD 80107041, 600 W, 16 000 tr/min et pince de 6 mm fournie. La PG 8/100 HV a la même puissance mais tourne à 10 000 tr/min. Vérifier la vitesse admise par l’outil monté.",
		"verifiedFacts": [
			"Article PFERD 80107041, 600 W, 16 000 tr/min et pince de 6 mm fournie.",
			"La PG 8/100 HV a la même puissance mais tourne à 10 000 tr/min. Vérifier la vitesse admise par l’outil monté.",
			"Débits du tableau : 0,85 m³/min sous charge et 0,34 m³/min à vide.",
			"Pression de service recommandée : 6,3 bar."
		],
		"limitations": [
			"La fiche ne donne pas la pression de mesure associée à ces valeurs.",
			"Les deux valeurs documentent les régimes sans fournir un point de calcul à la pression de service."
		]
	},
	"specifications": [
		{
			"label": "Condition de pression",
			"value": "Pression de service recommandée : 6,3 bar. La fiche ne donne pas la pression de mesure associée à ces valeurs.",
			"evidenceIds": [
				"review-december3-2026-pferd-pg-8-160-hv"
			]
		},
		{
			"label": "Condition de consommation",
			"value": "0,85 m³/min sous charge et 0,34 m³/min à vide. Pression d’essai absente du tableau.",
			"evidenceIds": [
				"review-december3-2026-pferd-pg-8-160-hv"
			]
		},
		{
			"label": "Longueur",
			"value": "184 mm",
			"evidenceIds": [
				"pferd-80107041-20260927"
			]
		},
		{
			"label": "Pince de serrage Ø comprise [mm]",
			"value": "6 mm",
			"evidenceIds": [
				"pferd-80107041-20260927"
			]
		},
		{
			"label": "Poids net de la machine",
			"value": "0.95 kg",
			"evidenceIds": [
				"pferd-80107041-20260927"
			]
		},
		{
			"label": "Puissance",
			"value": "600 Watt",
			"evidenceIds": [
				"pferd-80107041-20260927"
			]
		},
		{
			"label": "Vitesse de rotation",
			"value": "16000 t/min",
			"evidenceIds": [
				"pferd-80107041-20260927"
			]
		},
		{
			"label": "Échappement d'air",
			"value": "Avant",
			"evidenceIds": [
				"pferd-80107041-20260927"
			]
		},
		{
			"label": "ø intérieur flexible d'alimentation",
			"value": "8.5 mm",
			"evidenceIds": [
				"pferd-80107041-20260927"
			]
		}
	],
	"evidence": [
		{
			"id": "pferd-80107041-20260927",
			"sourceUrl": "https://fr.pferd.com/fr/meuleuse-droite-pneumatique-pg-8160",
			"sourceLabel": "PFERD TOOLS, fiche technique PG 8/160 HV, réf. 80107041",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-27",
			"confidence": "A",
			"notes": "Consommation sous charge : 0.85 m³/min ; à vide : 0.34 m³/min. La valeur la plus élevée est retenue pour le dimensionnement : 850 L/min (m³/min × 1 000)."
		},
		{
			"id": "review-december3-2026-pferd-pg-8-160-hv",
			"sourceUrl": "https://fr.pferd.com/fr/meuleuse-droite-pneumatique-pg-8160",
			"sourceLabel": "PFERD PG 8/160 HV, document relu le 3 décembre 2026",
			"sourceType": "manufacturer",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet fdf302d1721b2d625706b5fdbcb8b6871b6df59d8afec5fc54af6a64797660a5. Fiches PFERD de la référence et de sa voisine. Article PFERD 80107041, 600 W, 16 000 tr/min et pince de 6 mm fournie. La PG 8/100 HV a la même puissance mais tourne à 10 000 tr/min. Vérifier la vitesse admise par l’outil monté. Débits distincts : 0,85 m³/min sous charge et 0,34 m³/min à vide. Pression de service recommandée : 6,3 bar. La fiche ne donne pas la pression de mesure associée à ces valeurs."
		}
	],
	"fieldSources": {
		"mpn": [
			"pferd-80107041-20260927"
		],
		"workingPressureBar": [
			"review-december3-2026-pferd-pg-8-160-hv"
		],
		"demandExplanation": [
			"review-december3-2026-pferd-pg-8-160-hv"
		]
	},
	"notes": [
		"La fiche ne donne pas la pression de mesure associée à ces valeurs.",
		"Caractéristiques déclarées par le fabricant."
	],
	"demandExplanation": "La fiche ne donne pas la pression de mesure associée à ces valeurs."
};

export default product;
