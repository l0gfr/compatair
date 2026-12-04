import type { CompressorInput } from '../../../domain/catalog';

const product: CompressorInput = {
	"id": "ceccato-csa-20-pack-au-sol-10-bar",
	"slug": "ceccato-csa-20-pack-au-sol-10-bar",
	"brand": "Ceccato",
	"model": "CSA 20",
	"variant": {
		"familyId": "ceccato-csa-20",
		"label": "PACK au sol ; 10 bar",
		"distinguishingAttributes": {
			"configuration": "PACK au sol",
			"pression": "10 bar",
			"cuve": "0 L"
		}
	},
	"tankLiters": 0,
	"maxPressureBar": 10,
	"fadCurve": [
		{
			"pressureBar": 9.5,
			"litersPerMinute": 1983.333
		}
	],
	"oilType": "unknown",
	"powerKw": 15,
	"weightKg": 310,
	"mobility": "fixed",
	"confidence": "B",
	"status": "unknown",
	"image": {
		"src": "/images/products/ceccato-csa-20-pack-au-sol-10-bar.webp",
		"alt": "Repères techniques : Ceccato CSA 20, PACK au sol ; 10 bar",
		"sourceUrl": "https://www.ceccato.com/content/dam/brands/Ceccato/restyling-website-ceccato/products/screw-compressors/fixed-speed/csa-7-5-20-hp/leaflets/Ceccato_CSA_7.5-20_Leaflet_EN.pdf",
		"sourceLabel": "Carte technique CompatAir, données déclarées par le fabricant"
	},
	"specifications": [
		{
			"label": "Configuration",
			"value": "PACK au sol",
			"evidenceIds": [
				"october-ceccato-csa-7-5-20-hp-pdf-p6"
			]
		},
		{
			"label": "Dimensions (L × l × h)",
			"value": "1000 × 665 × 1045 mm",
			"evidenceIds": [
				"october-ceccato-csa-7-5-20-hp-pdf-p6"
			]
		},
		{
			"label": "Condition du FAD",
			"value": "Débit d’air réel, ISO 1217 annexe C ; pression de référence séparée du maximum",
			"evidenceIds": [
				"october-ceccato-csa-7-5-20-hp-pdf-p6"
			]
		},
		{
			"label": "Pression maximale et pression de référence",
			"value": "10 bar maximum ; FAD mesuré à 9,5 bar",
			"evidenceIds": [
				"october-ceccato-csa-7-5-20-hp-pdf-p6"
			]
		}
	],
	"editorial": {
		"overview": "Ceccato CSA 20 PACK, brochure p. 6. Le rang de pression maximale 10 bar donne 119 m³/h à 9,5 bar. Le rang 13 bar documente 97 m³/h à 12,5 bar. Le PACK au sol est distinct des montages sur réservoir. Choisir le rang de pression et le montage avant de comparer le débit.",
		"verifiedFacts": [
			"Dimensions publiées : 1000 × 665 × 1045 mm.",
			"Masse de cette configuration : 310 kg ; puissance moteur : 15 kW.",
			"Version et conditions de débit identifiées dans la table constructeur."
		],
		"limitations": [
			"Le taux de marche du groupe n’est pas quantifié par le document retenu. Le calcul ne suppose pas de service continu.",
			"Le point FAD appartient à cette configuration et à sa pression de référence ; aucune courbe de fonctionnement supplémentaire n’est inventée.",
			"Mode de lubrification non établi dans cette fiche ; aucune qualité d’air déduite.",
			"Configuration et pression explicites du catalogue, sans numéro d’article attribué artificiellement ; faire confirmer la version commandée.",
			"Disponibilité locale, alimentation électrique, dégagements d’entretien et qualité d’air au point d’usage à vérifier avant installation."
		]
	},
	"evidence": [
		{
			"id": "october-ceccato-csa-7-5-20-hp-pdf-p6",
			"sourceUrl": "https://www.ceccato.com/content/dam/brands/Ceccato/restyling-website-ceccato/products/screw-compressors/fixed-speed/csa-7-5-20-hp/leaflets/Ceccato_CSA_7.5-20_Leaflet_EN.pdf#page=6",
			"sourceLabel": "Ceccato, documentation constructeur, page 6",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-09-30",
			"confidence": "B",
			"notes": "SHA-256 b36c0fbb8a63a69867b66a6e663923588ccfd8e2def16303b3be948aa706c23c. Caractéristiques déclarées, sans essai physique CompatAir."
		},
		{
			"id": "october-ceccato-csa-7-5-20-hp",
			"sourceUrl": "https://www.ceccato.com/fr-international/air-compressor-products/rotary-screw-compressor/fixed-speed/csa-7-5-20-hp",
			"sourceLabel": "Ceccato, documentation constructeur",
			"sourceType": "manufacturer",
			"sourceRole": "primary",
			"retrievedAt": "2026-09-30",
			"confidence": "B",
			"notes": "SHA-256 a396f7642312e7bc1e0f7624ec55b4836b176f0deb7ba6e0ae70e4ce9cbe4df6. Caractéristiques déclarées, sans essai physique CompatAir."
		},
		{
			"id": "review-december3-2026-ceccato-csa-20-pack-au-sol-10-bar",
			"sourceUrl": "https://www.ceccato.com/content/dam/brands/Ceccato/restyling-website-ceccato/products/screw-compressors/fixed-speed/csa-7-5-20-hp/leaflets/Ceccato_CSA_7.5-20_Leaflet_EN.pdf#page=6",
			"sourceLabel": "Ceccato CSA 20, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet b36c0fbb8a63a69867b66a6e663923588ccfd8e2def16303b3be948aa706c23c. Ceccato CSA 20 PACK, brochure p. 6. Le rang de pression maximale 10 bar donne 119 m³/h à 9,5 bar. Le rang 13 bar documente 97 m³/h à 12,5 bar. Le PACK au sol est distinct des montages sur réservoir. Choisir le rang de pression et le montage avant de comparer le débit. Le taux de marche du groupe n’est pas quantifié par le document retenu. Le calcul ne suppose pas de service continu."
		}
	],
	"fieldSources": {
		"tankLiters": [
			"october-ceccato-csa-7-5-20-hp-pdf-p6"
		],
		"maxPressureBar": [
			"october-ceccato-csa-7-5-20-hp-pdf-p6"
		],
		"fadCurve": [
			"october-ceccato-csa-7-5-20-hp-pdf-p6"
		],
		"powerKw": [
			"october-ceccato-csa-7-5-20-hp-pdf-p6"
		],
		"weightKg": [
			"october-ceccato-csa-7-5-20-hp-pdf-p6"
		]
	},
	"notes": [
		"Tableau page 6 ; conditions ISO 1217 conservées. Aucun essai physique réalisé."
	]
};

export default product;
