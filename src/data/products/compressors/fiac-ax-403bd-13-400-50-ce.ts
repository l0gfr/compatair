import type { CompressorInput } from '../../../domain/catalog';

const product: CompressorInput = {
	"id": "fiac-ax-403bd-13-400-50-ce",
	"slug": "fiac-ax-403bd-13-400-50-ce",
	"brand": "FIAC",
	"model": "AX 403BD 13 400/50 CE",
	"mpn": "4152026396",
	"tankLiters": 0,
	"maxPressureBar": 13,
	"fadCurve": [],
	"oilType": "oil",
	"confidence": "A",
	"status": "unknown",
	"image": {
		"src": "/images/products/fiac-ax-403bd-13-400-50-ce.webp",
		"alt": "Repères techniques FIAC AX 403BD 13 400/50 CE, référence 4152026396",
		"sourceUrl": "https://shop.fiac.it/en-IT/products/4152026396/ax-403bd-13-40050-ce",
		"sourceLabel": "Carte technique CompatAir, valeurs déclarées par le fabricant ; pas une photographie du produit"
	},
	"editorial": {
		"overview": "La fiche FIAC 4152026396 annonce un FAD de 3 436 L/min et une pression maximale de 13 bar dans des champs distincts. La 4152026395 documente 3 900 L/min et 10 bar. Le modèle sans montage de sécheur documenté se distingue de la référence DRY. Aucun point de calcul commun n’est dérivé de ces plafonds.",
		"verifiedFacts": [
			"Débit restitué déclaré : 3 436 L/min. Pression d’essai non indiquée.",
			"Compresseur rotatif à vis lubrifié à vitesse fixe. Puissance moteur publiée : 30 kW.",
			"Masse nette publiée : 470 kg.",
			"Alimentation publiée : 400 V, 50 Hz, triphasée."
		],
		"limitations": [
			"La fiche ne donne pas la pression d’essai du débit restitué. Le débit déclaré reste visible dans la documentation et le verdict reste insufficient_data.",
			"Le taux de marche continu n’est pas établi dans cette fiche. La disponibilité commerciale reste à confirmer.",
			"La référence commande prime sur le nom commercial : le catalogue utilise AIRBLOK et la fiche en ligne le code AX.",
			"Les puissances arrondies peuvent différer entre le catalogue PDF et la fiche actuelle. Les valeurs de cette fiche proviennent exclusivement de la fiche individuelle consultée."
		]
	},
	"specifications": [
		{
			"label": "Conditions du débit",
			"value": "3 436 L/min. Pression d’essai non indiquée.",
			"evidenceIds": [
				"review-december3-2026-fiac-ax-403bd-13-400-50-ce"
			]
		},
		{
			"label": "Équipement",
			"value": "Sans cuve intégrée. Version de base ; sécheur non intégré.",
			"evidenceIds": [
				"fiac-4152026396-20260926"
			]
		},
		{
			"label": "Dimensions publiées",
			"value": "1130 × 780 × 1220 mm (L × l × H)",
			"evidenceIds": [
				"fiac-4152026396-20260926"
			]
		}
	],
	"evidence": [
		{
			"id": "fiac-4152026396-20260926",
			"sourceUrl": "https://shop.fiac.it/en-IT/products/4152026396/ax-403bd-13-40050-ce",
			"sourceLabel": "FIAC, fiche officielle 4152026396, réf. 4152026396",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "La fiche individuelle 4152026396 publie un FAD de 3436 L/min pour cette version de 13 bar. Débit restitué fabricant, pas débit aspiré."
		},
		{
			"id": "fiac-4152026396-20260926-oiltype-1",
			"sourceUrl": "https://web.fiac.it/content/dam/brands/fiac/website/documents/Fiac_Cat%20S226-R1-062026%20-%20screen__compressed.pdf#page=34",
			"sourceLabel": "FIAC, catalogue S226-R1-062026, p. 34",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "Mode lubrifié documenté par les huiles prévues pour cette famille."
		},
		{
			"id": "review-december3-2026-fiac-ax-403bd-13-400-50-ce",
			"sourceUrl": "https://shop.fiac.it/en-IT/products/4152026396/ax-403bd-13-40050-ce",
			"sourceLabel": "FIAC AX 403BD 13 400/50 CE, document relu le 3 décembre 2026",
			"sourceType": "manufacturer",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet 191b0186edf20f443bd4843d58675eeaac983df4060251831fd41c5c4a72dd68. La fiche FIAC 4152026396 annonce un FAD de 3 436 L/min et une pression maximale de 13 bar dans des champs distincts. La 4152026395 documente 3 900 L/min et 10 bar. Le modèle sans montage de sécheur documenté se distingue de la référence DRY. Aucun point de calcul commun n’est dérivé de ces plafonds. La fiche ne donne pas la pression d’essai du débit restitué. Le débit déclaré reste visible dans la documentation et le verdict reste insufficient_data."
		}
	],
	"fieldSources": {
		"mpn": [
			"fiac-4152026396-20260926"
		],
		"tankLiters": [
			"fiac-4152026396-20260926"
		],
		"maxPressureBar": [
			"fiac-4152026396-20260926"
		],
		"fadCurve": [
			"review-december3-2026-fiac-ax-403bd-13-400-50-ce"
		],
		"oilType": [
			"fiac-4152026396-20260926-oiltype-1"
		],
		"powerKw": [
			"fiac-4152026396-20260926"
		],
		"weightKg": [
			"fiac-4152026396-20260926"
		],
		"voltage": [
			"fiac-4152026396-20260926"
		],
		"phase": [
			"fiac-4152026396-20260926"
		]
	},
	"notes": [
		"Caractéristiques déclarées par le fabricant. Les comparaisons dépendent des conditions de débit et de pression documentées."
	],
	"powerKw": 30,
	"weightKg": 470,
	"voltage": "400 V, 50 Hz",
	"phase": "three-phase"
};

export default product;
