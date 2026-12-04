import type { CompressorInput } from '../../../domain/catalog';

const product: CompressorInput = {
	"id": "aircraft-airprofi-403-90-v",
	"slug": "aircraft-airprofi-403-90-v",
	"brand": "Aircraft",
	"model": "AIRPROFI 403/90 V",
	"mpn": "2018434",
	"tankLiters": 90,
	"maxPressureBar": 10,
	"fadCurve": [],
	"oilType": "oil",
	"confidence": "B",
	"status": "unknown",
	"image": {
		"src": "/images/products/aircraft-airprofi-403-90-v.webp",
		"alt": "Repères techniques Aircraft AIRPROFI 403/90 V, référence 2018434",
		"sourceUrl": "https://raw.githubusercontent.com/l0gfr/compatair/6205a81599051d10cd378ed8e73f66a0e5f47e86/src/data/imports/catalog-compressors-2026-09-27.json",
		"sourceLabel": "Carte technique CompatAir, valeurs déclarées par le fabricant ; pas une photographie du produit ; fondée sur le relevé fabricant historique conservé par CompatAir"
	},
	"editorial": {
		"overview": "Notice originale Aircraft p. 9, article 2018434. Le rang donne 90 L, 400 V et environ 285 L/min de remplissage à 6 bar. La puissance en sortie est 2,2 kW pour 2,76 kW absorbés. Le 401/90 V partage l’encombrement selon le manuel, mais utilise 230 V et annonce environ 266 L/min de remplissage. Les deux puissances et les volumes aident à choisir le raccordement. La capacité de remplissage ne documente toujours pas un point FAD applicable au moteur.",
		"verifiedFacts": [
			"Puissance en sortie 2,2 kW et puissance absorbée 2,76 kW selon la table du manuel.",
			"Cuve 90 L. Masse 77 kg et dimensions 600 × 600 × 1030 mm dans cette édition.",
			"Débit aspiré approximatif 390 L/min. Capacité de remplissage à 6 bar : environ 285 L/min.",
			"Alimentation 400 V à 50 Hz. La notice déclare un régime S3 avec 60 % dans son tableau."
		],
		"limitations": [
			"La table de remplissage n’établit pas le FAD de calcul et le verdict reste insufficient_data.",
			"Les chiffres du manuel s’appliquent à l’article et à l’édition indiqués. Des différences sont conservées dans la transcription historique.",
			"Confirmer l’encombrement et le régime sur la plaque de la machine livrée."
		]
	},
	"specifications": [
		{
			"label": "Conditions du débit",
			"value": "Débit aspiré déclaré : 390 L/min. La capacité de remplissage est conservée séparément ; la fiche n’établit pas une mesure FAD normalisée.",
			"evidenceIds": [
				"aircraft-2018434-20260927"
			]
		},
		{
			"label": "Dimensions publiées",
			"value": "600 mm × 600 mm × 1030 mm (L × l × H, approximatives)",
			"evidenceIds": [
				"aircraft-2018434-20260927"
			]
		},
		{
			"label": "Capacité de remplissage approximative",
			"value": "285 l/min",
			"evidenceIds": [
				"aircraft-2018434-20260927"
			]
		},
		{
			"label": "Condition de remplissage publiée",
			"value": "à 6 bar de pression de travail",
			"evidenceIds": [
				"aircraft-2018434-20260927"
			]
		},
		{
			"label": "Nombre de cylindres",
			"value": "2",
			"evidenceIds": [
				"aircraft-2018434-20260927"
			]
		},
		{
			"label": "Nombre d’étages",
			"value": "1",
			"evidenceIds": [
				"aircraft-2018434-20260927"
			]
		},
		{
			"label": "Groupe de compression",
			"value": "HOS",
			"evidenceIds": [
				"aircraft-2018434-20260927"
			]
		},
		{
			"label": "Masse approximative publiée",
			"value": "77 kg",
			"evidenceIds": [
				"aircraft-2018434-20260927"
			]
		},
		{
			"label": "Écart documentaire fabricant",
			"value": "Puissance (kW, qualification à confirmer) : relevé de fiche du 27/09/2026 = 2,2 ; AIRCRAFT Hauptkatalog 2026/27 = 2,8.",
			"evidenceIds": [
				"aircraft-2018434-20260927",
				"aircraft-2018434-documentation-20261023"
			]
		},
		{
			"label": "Écart documentaire fabricant",
			"value": "Dimensions L × l × H (mm) : relevé de fiche du 27/09/2026 = 600 × 600 × 1030 ; AIRCRAFT Hauptkatalog 2026/27 = 600 × 600 × 1070.",
			"evidenceIds": [
				"aircraft-2018434-20260927",
				"aircraft-2018434-documentation-20261023"
			]
		},
		{
			"label": "Écart documentaire fabricant",
			"value": "Masse approximative (kg) : relevé de fiche du 27/09/2026 = 77 ; AIRCRAFT Hauptkatalog 2026/27 = 66.",
			"evidenceIds": [
				"aircraft-2018434-20260927",
				"aircraft-2018434-documentation-20261023"
			]
		},
		{
			"label": "Puissances en sortie et absorbée selon le manuel",
			"value": "2,2 kW et 2,76 kW",
			"evidenceIds": [
				"review-december3-2026-aircraft-airprofi-403-90-v"
			]
		},
		{
			"label": "Remplissage à 6 bar selon le manuel",
			"value": "Environ 285 L/min",
			"evidenceIds": [
				"review-december3-2026-aircraft-airprofi-403-90-v"
			]
		},
		{
			"label": "Encombrement et masse dans le manuel",
			"value": "600 × 600 × 1030 mm et 77 kg",
			"evidenceIds": [
				"review-december3-2026-aircraft-airprofi-403-90-v"
			]
		}
	],
	"evidence": [
		{
			"id": "aircraft-2018434-20260927",
			"sourceUrl": "https://raw.githubusercontent.com/l0gfr/compatair/6205a81599051d10cd378ed8e73f66a0e5f47e86/src/data/imports/catalog-compressors-2026-09-27.json",
			"sourceLabel": "Aircraft / Stürmer, fiche constructeur 2018434, réf. 2018434 ; relevé historique, archive CompatAir",
			"sourceType": "manufacturer",
			"sourceRole": "secondary",
			"retrievedAt": "2026-10-01",
			"confidence": "A",
			"notes": "Débit aspiré déclaré : 390 L/min. La capacité de remplissage est conservée séparément ; la fiche n’établit pas une mesure FAD normalisée. Archive secondaire : transcription de la fiche fabricant relevée le 27/09/2026, conservée dans le fichier JSON immuable du catalogue compressors. La fiche d’origine est hors ligne au 23/10/2026. SHA-256 de l’archive : af866f2323db4015b11fba728e6b8c50093e8998705ae6d1920deac66f83cc62. La date de consultation historique est conservée ; cette réparation de lien ne constitue pas une nouvelle vérification de ses valeurs."
		},
		{
			"id": "aircraft-2018434-documentation-20261023",
			"sourceUrl": "https://oxomi.com/portals/api/v1/documents/download?document=10714317&portal=3001205&pageNumber=48",
			"sourceLabel": "AIRCRAFT / Stürmer Maschinen, AIRCRAFT Hauptkatalog 2026/27, p. 48 (article 2018434)",
			"sourceType": "manufacturer",
			"sourceRole": "primary",
			"retrievedAt": "2026-10-23",
			"confidence": "A",
			"notes": "Document fabricant consulté le 23/10/2026. Diffusion : OXOMI, portail public MROSE, fournisseur Stürmer 702076. Empreinte PDF SHA-256 : 3917824170e53035dbe1f3eb1fbfd745f22d0ddb7009209b82efabe2ca9b1e7c. Identité exacte vérifiée. Périmètre et écarts consignés dans le registre de revue du 23/10/2026 ; les caractéristiques de la fiche web de septembre gardent leur preuve historique distincte."
		},
		{
			"id": "review-december3-2026-aircraft-airprofi-403-90-v",
			"sourceUrl": "https://www.vaentek.de/WebRoot/Store22/Shops/93216177/61FD/5955/0240/FB5B/7B7E/0A0C/6D10/77D5/AC_BA_AIRPROFI_401_853_DE4.pdf#page=9",
			"sourceLabel": "Aircraft AIRPROFI 403/90 V, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet 106d307937d02d330e53860b8e95d7278248ed5bb397e29d674303426883d065. Notice originale Aircraft p. 9, article 2018434. Le rang donne 90 L, 400 V et environ 285 L/min de remplissage à 6 bar. La puissance en sortie est 2,2 kW pour 2,76 kW absorbés. Le 401/90 V partage l’encombrement selon le manuel, mais utilise 230 V et annonce environ 266 L/min de remplissage. Les deux puissances et les volumes aident à choisir le raccordement. La capacité de remplissage ne documente toujours pas un point FAD applicable au moteur."
		}
	],
	"fieldSources": {
		"mpn": [
			"review-december3-2026-aircraft-airprofi-403-90-v"
		],
		"tankLiters": [
			"review-december3-2026-aircraft-airprofi-403-90-v"
		],
		"maxPressureBar": [
			"review-december3-2026-aircraft-airprofi-403-90-v"
		],
		"fadCurve": [
			"review-december3-2026-aircraft-airprofi-403-90-v"
		],
		"oilType": [
			"review-december3-2026-aircraft-airprofi-403-90-v"
		],
		"intakeFlowLpm": [
			"review-december3-2026-aircraft-airprofi-403-90-v"
		],
		"powerKw": [
			"review-december3-2026-aircraft-airprofi-403-90-v"
		],
		"voltage": [
			"review-december3-2026-aircraft-airprofi-403-90-v"
		]
	},
	"notes": [
		"Caractéristiques déclarées par le fabricant. Les comparaisons dépendent des conditions de débit et de pression documentées."
	],
	"intakeFlowLpm": 390,
	"powerKw": 2.2,
	"voltage": "400 V"
};

export default product;
