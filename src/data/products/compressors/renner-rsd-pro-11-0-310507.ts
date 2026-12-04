import type { CompressorInput } from '../../../domain/catalog';

const product: CompressorInput = {
	"id": "renner-rsd-pro-11-0-310507",
	"slug": "renner-rsd-pro-11-0-310507",
	"brand": "RENNER",
	"model": "RSD-PRO 11.0",
	"mpn": "310507",
	"variant": {
		"familyId": "renner-rsd-pro-11-0",
		"label": "Cuve publiée : 500 L ; 7,5 bar",
		"distinguishingAttributes": {
			"reference": "310507",
			"pression": "7,5 bar",
			"cuve": "500 L",
			"configuration": "Cuve publiée : 500 L"
		}
	},
	"tankLiters": 500,
	"maxPressureBar": 7.5,
	"fadCurve": [
		{
			"pressureBar": 7.5,
			"litersPerMinute": 1610
		}
	],
	"oilType": "oil",
	"powerKw": 11,
	"weightKg": 357,
	"mobility": "fixed",
	"confidence": "B",
	"status": "unknown",
	"image": {
		"src": "/images/products/renner-rsd-pro-11-0-310507.webp",
		"alt": "Repères techniques : RENNER RSD-PRO 11.0, article 310507",
		"sourceUrl": "https://www.renner-kompressoren.de/fileadmin/DATA/Medien/Newsletter/Deutsch/03_2026/RENNER_-_Produktkatalog_-_2026_-_DE_3.pdf",
		"sourceLabel": "Carte technique CompatAir, établie à partir du document constructeur"
	},
	"specifications": [
		{
			"label": "Localisation du tableau",
			"value": "Page PDF 26",
			"evidenceIds": [
				"documented-20260930-renner-2026"
			]
		},
		{
			"label": "Configuration publiée",
			"value": "Cuve publiée : 500 L",
			"evidenceIds": [
				"documented-20260930-renner-2026"
			]
		},
		{
			"label": "Dimensions (L × l × h)",
			"value": "1778 × 668 × 1729 mm",
			"evidenceIds": [
				"documented-20260930-renner-2026"
			]
		},
		{
			"label": "Technologie",
			"value": "Vis lubrifiée à entraînement par courroie",
			"evidenceIds": [
				"documented-20260930-renner-2026"
			]
		}
	],
	"editorial": {
		"overview": "RENNER, catalogue 2026 p. 26, rang 310507. Groupe RSD-PRO 11,0 avec réservoir 500 L, 11 kW et débit restitué 1,61 m³/min pour la version 7,5 bar. Le 310508 indique 1,56 m³/min pour la version 10 bar et le 310509 relève d’un autre rang de pression. Choisir le code complet selon la pression et le volume de la cuve.",
		"verifiedFacts": [
			"Puissance moteur publiée : 11 kW ; poids de cette configuration : 357 kg.",
			"Débit restitué documenté : 1 610 L/min à 7,5 bar.",
			"Version et conditions de débit identifiées dans la table constructeur."
		],
		"limitations": [
			"Le taux de marche du groupe n’est pas quantifié par le document retenu. Le calcul ne suppose pas de service continu.",
			"La disponibilité commerciale actuelle n’a pas été confirmée.",
			"Les débits des autres versions de pression ne sont pas ajoutés à la courbe de cet article."
		]
	},
	"evidence": [
		{
			"id": "documented-20260930-renner-2026",
			"sourceUrl": "https://www.renner-kompressoren.de/fileadmin/DATA/Medien/Newsletter/Deutsch/03_2026/RENNER_-_Produktkatalog_-_2026_-_DE_3.pdf",
			"sourceLabel": "RENNER, catalogue 2026 : renner-2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-09-30",
			"confidence": "B",
			"notes": "Document constructeur consulté le 2026-09-30. SHA-256 35bd2421c2cc333bc6a0d6cd20c09bbf6b3c2af621021cb6cd2a254d23e74f8a. La transcription et les pages PDF sont versionnées dans le lot documentaire. Le lieu d’hébergement ne constitue pas une validation indépendante."
		},
		{
			"id": "documented-20260930-renner-belt-hbg",
			"sourceUrl": "https://shop.hbg-kompressoren.de/wp-content/uploads/2018/11/Prospekt_RS-PRO_RSF-PRO_30-110_DE.pdf",
			"sourceLabel": "Brochure constructeur RENNER RS-PRO 3–11 / RSF-PRO 5,5–11, hébergée par HBG",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-09-30",
			"confidence": "B",
			"notes": "Document constructeur consulté le 2026-09-30. SHA-256 9c0fb8f947202b1d1f0a04ceef4d26ed8863e8b6cbfe9d1f1451bf603a1f0ae8. La transcription et les pages PDF sont versionnées dans le lot documentaire. Le lieu d’hébergement ne constitue pas une validation indépendante."
		},
		{
			"id": "review-december3-2026-renner-rsd-pro-11-0-310507",
			"sourceUrl": "https://www.renner-kompressoren.de/fileadmin/DATA/Medien/Newsletter/Deutsch/03_2026/RENNER_-_Produktkatalog_-_2026_-_DE_3.pdf",
			"sourceLabel": "RENNER RSD-PRO 11.0, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet 35bd2421c2cc333bc6a0d6cd20c09bbf6b3c2af621021cb6cd2a254d23e74f8a. RENNER, catalogue 2026 p. 26, rang 310507. Groupe RSD-PRO 11,0 avec réservoir 500 L, 11 kW et débit restitué 1,61 m³/min pour la version 7,5 bar. Le 310508 indique 1,56 m³/min pour la version 10 bar et le 310509 relève d’un autre rang de pression. Choisir le code complet selon la pression et le volume de la cuve. Le taux de marche du groupe n’est pas quantifié par le document retenu. Le calcul ne suppose pas de service continu."
		}
	],
	"fieldSources": {
		"mpn": [
			"documented-20260930-renner-2026"
		],
		"fadCurve": [
			"documented-20260930-renner-2026"
		],
		"tankLiters": [
			"documented-20260930-renner-2026"
		],
		"maxPressureBar": [
			"documented-20260930-renner-2026"
		],
		"oilType": [
			"documented-20260930-renner-2026"
		],
		"powerKw": [
			"documented-20260930-renner-2026"
		],
		"weightKg": [
			"documented-20260930-renner-2026"
		]
	},
	"notes": [
		"Tableau de configuration : page PDF 26.",
		"Code d’article constructeur 310507, colonne 1."
	]
};

export default product;
