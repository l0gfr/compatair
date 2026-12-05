import type { CompressorInput } from '../../../domain/catalog';

const product: CompressorInput = {
	"id": "abac-spinn-11-8-400-50-tm270-sa",
	"slug": "abac-spinn-11-8-400-50-tm270-sa",
	"brand": "ABAC",
	"model": "SPINN 11 8 400/50 TM270 SA",
	"mpn": "4152022665",
	"tankLiters": 270,
	"maxPressureBar": 8,
	"fadCurve": [
		{
			"pressureBar": 8,
			"litersPerMinute": 1620
		}
	],
	"oilType": "oil",
	"confidence": "A",
	"status": "unknown",
	"image": {
		"src": "/images/products/abac-spinn-11-8-400-50-tm270-sa.svg",
		"alt": "Repères techniques ABAC SPINN 11 8 400/50 TM270 SA, référence 4152022665",
		"sourceUrl": "https://www.atlascopco.com/content/dam/brands/ABAC/pim_screw-compressors_salesleafltes/Salesleaflets_4152022665_en-GB_Abac.pdf#page=1",
		"sourceLabel": "Carte technique CompatAir, valeurs déclarées par le fabricant ; pas une photographie du produit"
	},
	"editorial": {
		"overview": "SPINN 11 TM270 SA, réf. 4152022665. Le tableau ABAC donne 1 620 L/min de débit restitué à 8 bar avec une cuve de 270 L. La masse déclarée est de 270 kg, contre 255 kg pour la réf. 4152022628 de même encombrement. Cette différence compte pour la manutention et l’implantation.",
		"verifiedFacts": [
			"FAD déclaré : 1 620 L/min à la pression maximale de travail de 8 bar.",
			"Cuve de 270 L et encombrement de 1 543 × 720 × 1 337 mm (L × l × H).",
			"Alimentation de la fiche : 400 V / 50 Hz. Puissance de moteur publiée : 11,2 kW."
		],
		"limitations": [
			"Les autres pressions restent sans débit caractérisé. Le cycle de service sous charge de cette référence reste à documenter.",
			"La puissance publiée concerne le moteur. La puissance absorbée du groupe reste à confirmer.",
			"Le contenu d’équipement associé au suffixe SA reste à confirmer à la commande."
		]
	},
	"specifications": [
		{
			"label": "Débit FAD à la pression maximale de travail",
			"value": "1 620 L/min à 8 bar",
			"evidenceIds": [
				"review-december5-2026-abac-4152022665"
			]
		},
		{
			"label": "Volume de cuve",
			"value": "270 L",
			"evidenceIds": [
				"review-december5-2026-abac-4152022665"
			]
		},
		{
			"label": "Dimensions (L × l × H)",
			"value": "1 543 × 720 × 1 337 mm",
			"evidenceIds": [
				"review-december5-2026-abac-4152022665"
			]
		},
		{
			"label": "Masse déclarée",
			"value": "270 kg",
			"evidenceIds": [
				"review-december5-2026-abac-4152022665"
			]
		},
		{
			"label": "Puissance du moteur publiée",
			"value": "11,2 kW",
			"evidenceIds": [
				"review-december5-2026-abac-4152022665"
			]
		},
		{
			"label": "Conditions du débit (relevé historique)",
			"value": "FAD capacity (l/min) : 1620 ; Max Working Pressure (bar) : 8, dans le tableau fabricant de la variante 4152022665. Valeur restituée, pas aspirée.",
			"evidenceIds": [
				"abac-4152022665-20260926"
			]
		},
		{
			"label": "Équipement (relevé historique)",
			"value": "Version sur cuve.",
			"evidenceIds": [
				"abac-4152022665-20260926"
			]
		},
		{
			"label": "Dimensions publiées (relevé historique)",
			"value": "1543 × 720 × 1337 mm (L × l × H)",
			"evidenceIds": [
				"abac-4152022665-20260926"
			]
		},
		{
			"label": "Taux de marche constructeur (relevé historique)",
			"value": "100 %, fonctionnement continu déclaré pour la gamme. Respecter les conditions de la notice de la référence.",
			"evidenceIds": [
				"abac-spinn-11-8-400-50-tm270-sa-continuous-duty-20260927"
			]
		}
	],
	"evidence": [
		{
			"id": "abac-4152022665-20260926",
			"sourceUrl": "https://shop.abacaircompressors.com/en-INT/products/4152054944/spinn22-8-40050k-e-ce",
			"sourceLabel": "ABAC, tableau officiel des variantes SPINN, réf. 4152022665",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "FAD capacity (l/min) : 1620 ; Max Working Pressure (bar) : 8, dans le tableau fabricant de la variante 4152022665. Valeur restituée, pas aspirée."
		},
		{
			"id": "abac-spinn-11-8-400-50-tm270-sa-continuous-duty-20260927",
			"sourceUrl": "https://www.abacaircompressors.com/en-international/products/screw-compressors",
			"sourceLabel": "ABAC, gamme de compresseurs à vis SPINN, FORMULA et GENESIS",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-27",
			"confidence": "A",
			"notes": "Déclaration de la gamme ABAC à vis ; uniquement les références SPINN, FORMULA et GENESIS revues individuellement dans ce lot."
		},
		{
			"id": "review-december5-2026-abac-4152022665",
			"sourceUrl": "https://www.atlascopco.com/content/dam/brands/ABAC/pim_screw-compressors_salesleafltes/Salesleaflets_4152022665_en-GB_Abac.pdf#page=1",
			"sourceLabel": "ABAC, fiche SPINN TM270 SA 4152022665, tableau de la référence p. 1",
			"sourceType": "manufacturer",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-05",
			"confidence": "A",
			"notes": "Colonne FAD à pression maximale : 1 620 L/min à 8 bar, cuve 270 L, 400 V / 50 Hz ; masse déclarée 270 kg. Corps complet SHA-256 5464f5ee18e1c58567a82c99cb2164cf4bf558d1e34108cbcc99ae73cd39e247."
		}
	],
	"fieldSources": {
		"mpn": [
			"review-december5-2026-abac-4152022665"
		],
		"tankLiters": [
			"review-december5-2026-abac-4152022665"
		],
		"maxPressureBar": [
			"review-december5-2026-abac-4152022665"
		],
		"fadCurve": [
			"review-december5-2026-abac-4152022665"
		],
		"powerKw": [
			"review-december5-2026-abac-4152022665"
		],
		"weightKg": [
			"review-december5-2026-abac-4152022665"
		],
		"voltage": [
			"review-december5-2026-abac-4152022665"
		],
		"oilType": [
			"review-december5-2026-abac-4152022665"
		]
	},
	"notes": [
		"Caractéristiques déclarées par le fabricant. Les comparaisons dépendent des conditions de débit et de pression documentées."
	],
	"powerKw": 11.2,
	"weightKg": 270,
	"voltage": "400 V, 50 Hz"
};

export default product;
