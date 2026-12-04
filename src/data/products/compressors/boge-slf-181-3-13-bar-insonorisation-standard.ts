import type { CompressorInput } from '../../../domain/catalog';

const product: CompressorInput = {
	"id": "boge-slf-181-3-13-bar-insonorisation-standard",
	"slug": "boge-slf-181-3-13-bar-insonorisation-standard",
	"brand": "BOGE",
	"model": "SLF 181-3",
	"variant": {
		"familyId": "boge-slf-181-3",
		"label": "13 bar, insonorisation standard ; 13 bar",
		"distinguishingAttributes": {
			"configuration": "S-3, insonorisation standard",
			"pression": "13 bar",
			"cuve": "0 L"
		}
	},
	"tankLiters": 0,
	"maxPressureBar": 13,
	"fadCurve": [],
	"oilType": "oil",
	"powerKw": 132,
	"mobility": "fixed",
	"confidence": "B",
	"status": "unknown",
	"image": {
		"src": "/images/products/boge-slf-181-3-13-bar-insonorisation-standard.webp",
		"alt": "Repères techniques : BOGE SLF 181-3, 13 bar, insonorisation standard",
		"sourceUrl": "https://www.boge.com/f/287325279136465/x/55679246a0/boge-datenblatt-schraubenkompressor-s-3.pdf",
		"sourceLabel": "Carte technique CompatAir, données déclarées par le fabricant"
	},
	"specifications": [
		{
			"label": "Localisation du tableau",
			"value": "Page PDF 1",
			"evidenceIds": [
				"documented-d-boge-s3-current-p1"
			]
		},
		{
			"label": "Configuration",
			"value": "S-3, insonorisation standard",
			"evidenceIds": [
				"documented-d-boge-s3-current-p1"
			]
		},
		{
			"label": "Dimensions (L × l × h)",
			"value": "3150 × 1910 × 2140 mm",
			"evidenceIds": [
				"documented-d-boge-s3-current-p1"
			]
		},
		{
			"label": "Conditions du débit",
			"value": "Effective delivery is associated with maximum pressure in the table; measurement pressure not separately established.",
			"evidenceIds": [
				"documented-d-boge-s3-current-p1"
			]
		},
		{
			"label": "Débit minimal de modulation publié",
			"value": "7 680 L/min ; condition du tableau conservée séparément",
			"evidenceIds": [
				"documented-d-boge-s3-current-p1"
			]
		},
		{
			"label": "Débit effectif publié, pression de mesure à confirmer",
			"value": "16 080 L/min ; aucun point FAD attribué à la pression maximale",
			"evidenceIds": [
				"documented-d-boge-s3-current-p1"
			]
		}
	],
	"editorial": {
		"overview": "BOGE, tableau SLF 181-3, rang de service 13 bar. La plage publiée est 7,68 à 16,08 m³/min. Les rangs 7,5 et 10 bar portent respectivement 8,12–22,77 et 7,97–19,65 m³/min. Environnements de pression distincts et moteur de 132 kW commun. La fiche documente le choix de version et conserve les plages hors du calcul.",
		"verifiedFacts": [
			"Dimensions publiées : 3150 × 1910 × 2140 mm.",
			"Puissance moteur publiée : 132 kW.",
			"Version et conditions de débit identifiées dans la table constructeur."
		],
		"limitations": [
			"Le taux de marche du groupe n’est pas quantifié par le document retenu. Le calcul ne suppose pas de service continu.",
			"La disponibilité actuelle et le contenu de la configuration livrée restent à confirmer.",
			"Le maximum de pression n’est pas assimilé à une pression de mesure du FAD. Le verdict reste insufficient_data.",
			"La classe de qualité d’air du réseau, les pertes de pression et le refroidissement nécessitent une vérification sur l’installation."
		]
	},
	"evidence": [
		{
			"id": "documented-d-boge-s3-current-p1",
			"sourceUrl": "https://www.boge.com/f/287325279136465/x/55679246a0/boge-datenblatt-schraubenkompressor-s-3.pdf#page=1",
			"sourceLabel": "boge-s3-current, page PDF 1",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-09-30",
			"confidence": "B",
			"notes": "SHA-256 516b7e8e9ad6af00cbdea1444d9394ba099b039f5d01c72db9c295211d69ef27. Transcription, unités originales et périmètre conservés dans le lot documentaire. Aucun essai physique réalisé."
		},
		{
			"id": "documented-d-boge-s3-duty",
			"sourceUrl": "https://www.boge.com/en-us/products/compressors/screw-compressors/",
			"sourceLabel": "boge-s3-duty, page constructeur",
			"sourceType": "manufacturer",
			"sourceRole": "primary",
			"retrievedAt": "2026-09-30",
			"confidence": "B",
			"notes": "SHA-256 721b071d19957929d82543cb2851fa494476c228f6440fe41e5ee21bcc5e038c. Transcription, unités originales et périmètre conservés dans le lot documentaire. Aucun essai physique réalisé."
		},
		{
			"id": "review-december3-2026-boge-slf-181-3-13-bar-insonorisation-standard",
			"sourceUrl": "https://www.boge.com/f/287325279136465/x/55679246a0/boge-datenblatt-schraubenkompressor-s-3.pdf#page=1",
			"sourceLabel": "BOGE SLF 181-3, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet 516b7e8e9ad6af00cbdea1444d9394ba099b039f5d01c72db9c295211d69ef27. BOGE, tableau SLF 181-3, rang de service 13 bar. La plage publiée est 7,68 à 16,08 m³/min. Les rangs 7,5 et 10 bar portent respectivement 8,12–22,77 et 7,97–19,65 m³/min. Environnements de pression distincts et moteur de 132 kW commun. La fiche documente le choix de version et conserve les plages hors du calcul. Le taux de marche du groupe n’est pas quantifié par le document retenu. Le calcul ne suppose pas de service continu."
		}
	],
	"fieldSources": {
		"tankLiters": [
			"documented-d-boge-s3-current-p1"
		],
		"maxPressureBar": [
			"documented-d-boge-s3-current-p1"
		],
		"powerKw": [
			"documented-d-boge-s3-current-p1"
		],
		"fadCurve": [
			"documented-d-boge-s3-current-p1"
		],
		"oilType": [
			"documented-d-boge-s3-current-p1"
		]
	},
	"notes": [
		"Configuration et unités vérifiées dans la ligne de la page 1."
	]
};

export default product;
