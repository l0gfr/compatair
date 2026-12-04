import type { CompressorInput } from '../../../domain/catalog';

const product: CompressorInput = {
	"id": "aircraft-airprofi-440-100-of-pro",
	"slug": "aircraft-airprofi-440-100-of-pro",
	"brand": "Aircraft",
	"model": "AIRPROFI 440/100 OF PRO",
	"mpn": "2015446",
	"tankLiters": 100,
	"maxPressureBar": 10,
	"fadCurve": [],
	"oilType": "oil-free",
	"confidence": "B",
	"status": "unknown",
	"image": {
		"src": "/images/products/aircraft-airprofi-440-100-of-pro.webp",
		"alt": "Repères techniques Aircraft AIRPROFI 440/100 OF PRO, référence 2015446",
		"sourceUrl": "https://raw.githubusercontent.com/l0gfr/compatair/6205a81599051d10cd378ed8e73f66a0e5f47e86/src/data/imports/catalog-compressors-2026-09-27.json",
		"sourceLabel": "Carte technique CompatAir, valeurs déclarées par le fabricant ; pas une photographie du produit ; fondée sur le relevé fabricant historique conservé par CompatAir"
	},
	"editorial": {
		"overview": "Notice originale Aircraft p. 9, article 2015446. Le rang donne 100 L, 400 V et environ 270 L/min de remplissage à 6 bar. La puissance en sortie est 1,7 kW pour 2,2 kW absorbés. Le 440/90 V partage le débit de tableau avec une cuve de 90 L et une implantation verticale. Les deux puissances et les volumes aident à choisir le raccordement. La capacité de remplissage ne documente toujours pas un point FAD applicable au moteur.",
		"verifiedFacts": [
			"Puissance en sortie 1,7 kW et puissance absorbée 2,2 kW selon la table du manuel.",
			"Cuve 100 L. Masse 91 kg et dimensions 1260 × 490 × 970 mm dans cette édition.",
			"Débit aspiré approximatif 440 L/min. Capacité de remplissage à 6 bar : environ 270 L/min.",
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
			"value": "Débit aspiré déclaré : 440 L/min. La capacité de remplissage est conservée séparément ; la fiche n’établit pas une mesure FAD normalisée.",
			"evidenceIds": [
				"aircraft-2015446-20260927"
			]
		},
		{
			"label": "Dimensions publiées",
			"value": "1260 mm × 490 mm × 970 mm (L × l × H, approximatives)",
			"evidenceIds": [
				"aircraft-2015446-20260927"
			]
		},
		{
			"label": "Capacité de remplissage approximative",
			"value": "270 l/min",
			"evidenceIds": [
				"aircraft-2015446-20260927"
			]
		},
		{
			"label": "Condition de remplissage publiée",
			"value": "à 6 bar de pression de travail",
			"evidenceIds": [
				"aircraft-2015446-20260927"
			]
		},
		{
			"label": "Nombre de cylindres",
			"value": "4",
			"evidenceIds": [
				"aircraft-2015446-20260927"
			]
		},
		{
			"label": "Nombre d’étages",
			"value": "1",
			"evidenceIds": [
				"aircraft-2015446-20260927"
			]
		},
		{
			"label": "Masse approximative publiée",
			"value": "91 kg",
			"evidenceIds": [
				"aircraft-2015446-20260927"
			]
		},
		{
			"label": "Écart documentaire fabricant",
			"value": "Puissance (kW, qualification à confirmer) : relevé de fiche du 27/09/2026 = 1,7 ; AIRCRAFT Hauptkatalog 2026/27 = 2,2.",
			"evidenceIds": [
				"aircraft-2015446-20260927",
				"aircraft-2015446-documentation-20261023"
			]
		},
		{
			"label": "Puissances en sortie et absorbée selon le manuel",
			"value": "1,7 kW et 2,2 kW",
			"evidenceIds": [
				"review-december3-2026-aircraft-airprofi-440-100-of-pro"
			]
		},
		{
			"label": "Remplissage à 6 bar selon le manuel",
			"value": "Environ 270 L/min",
			"evidenceIds": [
				"review-december3-2026-aircraft-airprofi-440-100-of-pro"
			]
		},
		{
			"label": "Encombrement et masse dans le manuel",
			"value": "1260 × 490 × 970 mm et 91 kg",
			"evidenceIds": [
				"review-december3-2026-aircraft-airprofi-440-100-of-pro"
			]
		}
	],
	"evidence": [
		{
			"id": "aircraft-2015446-20260927",
			"sourceUrl": "https://raw.githubusercontent.com/l0gfr/compatair/6205a81599051d10cd378ed8e73f66a0e5f47e86/src/data/imports/catalog-compressors-2026-09-27.json",
			"sourceLabel": "Aircraft / Stürmer, fiche constructeur 2015446, réf. 2015446 ; relevé historique, archive CompatAir",
			"sourceType": "manufacturer",
			"sourceRole": "secondary",
			"retrievedAt": "2026-10-01",
			"confidence": "A",
			"notes": "Débit aspiré déclaré : 440 L/min. La capacité de remplissage est conservée séparément ; la fiche n’établit pas une mesure FAD normalisée. Archive secondaire : transcription de la fiche fabricant relevée le 27/09/2026, conservée dans le fichier JSON immuable du catalogue compressors. La fiche d’origine est hors ligne au 23/10/2026. SHA-256 de l’archive : af866f2323db4015b11fba728e6b8c50093e8998705ae6d1920deac66f83cc62. La date de consultation historique est conservée ; cette réparation de lien ne constitue pas une nouvelle vérification de ses valeurs."
		},
		{
			"id": "aircraft-2015446-documentation-20261023",
			"sourceUrl": "https://oxomi.com/portals/api/v1/documents/download?document=10714317&portal=3001205&pageNumber=26",
			"sourceLabel": "AIRCRAFT / Stürmer Maschinen, AIRCRAFT Hauptkatalog 2026/27, p. 26 (article 2015446)",
			"sourceType": "manufacturer",
			"sourceRole": "primary",
			"retrievedAt": "2026-10-23",
			"confidence": "A",
			"notes": "Document fabricant consulté le 23/10/2026. Diffusion : OXOMI, portail public MROSE, fournisseur Stürmer 702076. Empreinte PDF SHA-256 : e9b55e6ee7b50814dbe841f5e09c407f38557fa89a4cc33309974bb77a1ddf25. Identité exacte vérifiée. Périmètre et écarts consignés dans le registre de revue du 23/10/2026 ; les caractéristiques de la fiche web de septembre gardent leur preuve historique distincte."
		},
		{
			"id": "review-december3-2026-aircraft-airprofi-440-100-of-pro",
			"sourceUrl": "https://www.mystuermer.com/MeDaPro/Rohdaten/Dokumente/Betriebsanleitung_de/AC_BA_AIRPROFI_220_440_OF-PRO_DE.pdf#page=9",
			"sourceLabel": "Aircraft AIRPROFI 440/100 OF PRO, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet 29ec41c29eebd4bdaafc0116731531fa1dca4287e9df2c5627c8dbeb05dd9a4b. Notice originale Aircraft p. 9, article 2015446. Le rang donne 100 L, 400 V et environ 270 L/min de remplissage à 6 bar. La puissance en sortie est 1,7 kW pour 2,2 kW absorbés. Le 440/90 V partage le débit de tableau avec une cuve de 90 L et une implantation verticale. Les deux puissances et les volumes aident à choisir le raccordement. La capacité de remplissage ne documente toujours pas un point FAD applicable au moteur."
		}
	],
	"fieldSources": {
		"mpn": [
			"review-december3-2026-aircraft-airprofi-440-100-of-pro"
		],
		"tankLiters": [
			"review-december3-2026-aircraft-airprofi-440-100-of-pro"
		],
		"maxPressureBar": [
			"review-december3-2026-aircraft-airprofi-440-100-of-pro"
		],
		"fadCurve": [
			"review-december3-2026-aircraft-airprofi-440-100-of-pro"
		],
		"oilType": [
			"review-december3-2026-aircraft-airprofi-440-100-of-pro"
		],
		"intakeFlowLpm": [
			"review-december3-2026-aircraft-airprofi-440-100-of-pro"
		],
		"powerKw": [
			"review-december3-2026-aircraft-airprofi-440-100-of-pro"
		],
		"voltage": [
			"review-december3-2026-aircraft-airprofi-440-100-of-pro"
		]
	},
	"notes": [
		"Caractéristiques déclarées par le fabricant. Les comparaisons dépendent des conditions de débit et de pression documentées."
	],
	"intakeFlowLpm": 440,
	"powerKw": 1.7,
	"voltage": "400 V"
};

export default product;
