import type { CompressorInput } from '../../../domain/catalog';

const product: CompressorInput = {
	"id": "lupamat-lpyi-110-14-kd",
	"slug": "lupamat-lpyi-110-14-kd",
	"brand": "Lupamat",
	"model": "LPYI 110/14 KD",
	"variant": {
		"familyId": "lupamat-lpyi-110-14-kd",
		"label": "Receiver Mounted Cabinet Type",
		"distinguishingAttributes": {
			"équipement": "Receiver Mounted Cabinet Type",
			"pressionDeConfiguration": "14 bar",
			"cuve": "387 L"
		}
	},
	"tankLiters": 387,
	"maxPressureBar": 14,
	"fadCurve": [],
	"intakeFlowLpm": 1545,
	"powerKw": 11,
	"oilType": "oil-free",
	"confidence": "B",
	"status": "unknown",
	"image": {
		"src": "/images/products/lupamat-lpyi-110-14-kd.svg",
		"alt": "Repères techniques : Lupamat LPYI 110/14 KD",
		"sourceUrl": "https://lupamat.com/pdf/Lupamat-EN-Katalog.pdf",
		"sourceLabel": "Carte technique CompatAir, données déclarées par le constructeur"
	},
	"specifications": [
		{
			"label": "Configuration constructeur",
			"value": "Receiver Mounted Cabinet Type",
			"evidenceIds": [
				"october4-lupamat-current-catalog-p22"
			]
		},
		{
			"label": "Pression maximale de fonctionnement publiée",
			"value": "14 bar",
			"evidenceIds": [
				"october4-lupamat-current-catalog-p22"
			]
		},
		{
			"label": "Cuve de stockage",
			"value": "387 L",
			"evidenceIds": [
				"october4-lupamat-current-catalog-p22"
			]
		},
		{
			"label": "FAD documentaire hors calcul",
			"value": "1 050 L/min, pression d’essai non indiquée.",
			"evidenceIds": [
				"review-december3-2026-lupamat-lpyi-110-14-kd"
			]
		},
		{
			"label": "Débit aspiré / déplacement publié, distinct du FAD",
			"value": "1 545 L/min",
			"evidenceIds": [
				"october4-lupamat-current-catalog-p22"
			]
		},
		{
			"label": "Puissance publiée",
			"value": "11 kW",
			"evidenceIds": [
				"october4-lupamat-current-catalog-p22"
			]
		}
	],
	"editorial": {
		"overview": "La variante KD combine caisson et cuve de 387 L dans la rubrique Receiver Mounted Cabinet Type. Les modèles K, KD et D de 11 kW à 14 bar se distinguent par leur montage. Le D utilise une cuve de 387 L avec une autre implantation.",
		"verifiedFacts": [
			"La variante KD combine caisson et cuve de 387 L dans la rubrique Receiver Mounted Cabinet Type.",
			"Les modèles K, KD et D de 11 kW à 14 bar se distinguent par leur montage. Le D utilise une cuve de 387 L avec une autre implantation.",
			"La table sépare 1 545 L/min de déplacement et 1 050 L/min de FAD. Elle donne 14 bar comme pression maximale."
		],
		"limitations": [
			"La table n’indique pas de pression d’essai pour le FAD de 1 050 L/min. Le taux de marche du groupe reste indéterminé."
		]
	},
	"evidence": [
		{
			"id": "october4-lupamat-current-catalog-p22",
			"sourceUrl": "https://lupamat.com/pdf/Lupamat-EN-Katalog.pdf#page=22",
			"sourceLabel": "Lupamat, catalogue anglais actuellement relié à la page Documents, page PDF 22",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-10-04",
			"confidence": "B",
			"notes": "SHA-256 3330cc258da3e7cf4f293c5af0da2ae3ced11d881237b550687f50e1f01fd978 de la réponse HTTP originale. Données constructeur ; aucun essai physique CompatAir."
		},
		{
			"id": "review-december3-2026-lupamat-lpyi-110-14-kd",
			"sourceUrl": "https://lupamat.com/pdf/Lupamat-EN-Katalog.pdf#page=22",
			"sourceLabel": "Lupamat LPYI 110/14 KD, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet 3330cc258da3e7cf4f293c5af0da2ae3ced11d881237b550687f50e1f01fd978. Catalogue Lupamat, page PDF 22, tableau de droite. La variante KD combine caisson et cuve de 387 L dans la rubrique Receiver Mounted Cabinet Type. Les modèles K, KD et D de 11 kW à 14 bar se distinguent par leur montage. Le D utilise une cuve de 387 L avec une autre implantation. La table sépare 1 545 L/min de déplacement et 1 050 L/min de FAD. Elle donne 14 bar comme pression maximale. La table n’indique pas de pression d’essai pour le FAD de 1 050 L/min. Le taux de marche du groupe reste indéterminé."
		}
	],
	"fieldSources": {
		"model": [
			"october4-lupamat-current-catalog-p22"
		],
		"maxPressureBar": [
			"october4-lupamat-current-catalog-p22"
		],
		"tankLiters": [
			"october4-lupamat-current-catalog-p22"
		],
		"fadCurve": [
			"review-december3-2026-lupamat-lpyi-110-14-kd"
		],
		"intakeFlowLpm": [
			"october4-lupamat-current-catalog-p22"
		],
		"powerKw": [
			"october4-lupamat-current-catalog-p22"
		],
		"oilType": [
			"october4-lupamat-current-catalog-p22"
		]
	},
	"notes": [
		"La table n’indique pas de pression d’essai pour le FAD de 1 050 L/min. Le taux de marche du groupe reste indéterminé."
	]
};

export default product;
