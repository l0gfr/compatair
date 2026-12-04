import type { CompressorInput } from '../../../domain/catalog';

const product: CompressorInput = {
	"id": "dalgakiran-inversys-plus-pm-37",
	"slug": "dalgakiran-inversys-plus-pm-37",
	"brand": "Dalgakiran",
	"model": "INVERSYS PLUS PM 37",
	"variant": {
		"familyId": "dalgakiran-inversys-plus-pm-37",
		"label": "Base Mounted, stockage d’air externe",
		"distinguishingAttributes": {
			"équipement": "Base Mounted, stockage d’air externe",
			"pressionDeConfiguration": "13 bar",
			"cuve": "0 L"
		}
	},
	"tankLiters": 0,
	"maxPressureBar": 13,
	"maxPressureBasis": "selected-working-pressure-ceiling",
	"fadCurve": [
		{
			"pressureBar": 13,
			"litersPerMinute": 4540
		}
	],
	"powerKw": 37,
	"oilType": "oil",
	"confidence": "B",
	"status": "unknown",
	"image": {
		"src": "/images/products/dalgakiran-inversys-plus-pm-37.svg",
		"alt": "Repères techniques : Dalgakiran INVERSYS PLUS PM 37",
		"sourceUrl": "https://www.dalgakiran.com/Files/compressor-catalogue.pdf",
		"sourceLabel": "Carte technique CompatAir, données déclarées par le constructeur"
	},
	"specifications": [
		{
			"label": "Configuration constructeur",
			"value": "Base Mounted, stockage d’air externe",
			"evidenceIds": [
				"october4-dalgakiran-catalog-p20"
			]
		},
		{
			"label": "Pression de la configuration retenue",
			"value": "13 bar",
			"evidenceIds": [
				"october4-dalgakiran-catalog-p20"
			]
		},
		{
			"label": "Cuve de stockage",
			"value": "Stockage intégré absent, montage constructeur documenté",
			"evidenceIds": [
				"october4-dalgakiran-catalog-p20"
			]
		},
		{
			"label": "Plage de FAD à 13 bar",
			"value": "1 310 L/min à 4 540 L/min",
			"evidenceIds": [
				"review-december3-2026-dalgakiran-inversys-plus-pm-37"
			]
		},
		{
			"label": "Puissance publiée",
			"value": "37 kW",
			"evidenceIds": [
				"october4-dalgakiran-catalog-p20"
			]
		}
	],
	"editorial": {
		"overview": "Dalgakiran, tableau de capacité p. 20. Le INVERSYS PLUS PM 37 est donné pour 1 310 L/min à 4 540 L/min au rang 13 bar, selon l’essai de FAD déclaré par le catalogue suivant ISO 1217, annexe E. À 13 bar, le PM 30 annonce 1,20 à 3,87 m³/min et le PM 45 n’a pas de valeur dans ce rang. Le maximum documente la capacité au point retenu. Le minimum sert à comparer la modulation. Le cycle de marche du groupe et la tenue continue restent indéterminés.",
		"verifiedFacts": [
			"Configuration de pression documentée : 13 bar.",
			"Montage sans réservoir de stockage intégré explicitement documenté.",
			"Plage de capacité mesurée au point de 13 bar : 1 310 L/min à 4 540 L/min."
		],
		"limitations": [
			"Le minimum décrit la modulation. Le maximum est le seul point FAD retenu pour cette variante.",
			"Une seule configuration de pression est retenue par modèle. Les autres lignes de pression ne sont pas assemblées en une courbe mesurée.",
			"La cuve optionnelle Tank + Dryer est distincte du montage Base Mounted retenu.",
			"Le FAD retenu est le minimum de la plage VSD à cette pression. Le maximum de la plage n’est pas utilisé comme débit garanti.",
			"Aucune interpolation de FAD, aucun essai physique CompatAir ; disponibilité et raccordement local à confirmer.",
			"Cycle de service non documenté : une compatibilité continue ne peut pas être conclue à partir de ce seul profil.",
			"Le plafond CompatAir correspond à la pression de travail de la version retenue. Il ne décrit ni la soupape ni le maximum de toutes les versions de la famille."
		]
	},
	"evidence": [
		{
			"id": "october4-dalgakiran-catalog-p20",
			"sourceUrl": "https://www.dalgakiran.com/Files/compressor-catalogue.pdf#page=20",
			"sourceLabel": "Dalgakiran, catalogue constructeur, page PDF 20",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-10-04",
			"confidence": "B",
			"notes": "SHA-256 aabb3138e3f934f46cf268df131ac7aa179a19ac716715bf2661475fef36438b de la réponse HTTP originale. Données constructeur ; aucun essai physique CompatAir."
		},
		{
			"id": "october4-dalgakiran-catalog-p17",
			"sourceUrl": "https://www.dalgakiran.com/Files/compressor-catalogue.pdf#page=17",
			"sourceLabel": "Dalgakiran, catalogue constructeur, page PDF 17",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-10-04",
			"confidence": "B",
			"notes": "SHA-256 aabb3138e3f934f46cf268df131ac7aa179a19ac716715bf2661475fef36438b de la réponse HTTP originale. Données constructeur ; aucun essai physique CompatAir."
		},
		{
			"id": "review-december3-2026-dalgakiran-inversys-plus-pm-37",
			"sourceUrl": "https://www.dalgakiran.com/Files/compressor-catalogue.pdf#page=20",
			"sourceLabel": "Dalgakiran INVERSYS PLUS PM 37, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet aabb3138e3f934f46cf268df131ac7aa179a19ac716715bf2661475fef36438b. Dalgakiran, tableau de capacité p. 20. Le INVERSYS PLUS PM 37 est donné pour 1 310 L/min à 4 540 L/min au rang 13 bar, selon l’essai de FAD déclaré par le catalogue suivant ISO 1217, annexe E. À 13 bar, le PM 30 annonce 1,20 à 3,87 m³/min et le PM 45 n’a pas de valeur dans ce rang. Le maximum documente la capacité au point retenu. Le minimum sert à comparer la modulation. Le cycle de marche du groupe et la tenue continue restent indéterminés."
		}
	],
	"fieldSources": {
		"maxPressureBasis": [
			"october4-dalgakiran-catalog-p20"
		],
		"model": [
			"october4-dalgakiran-catalog-p20"
		],
		"maxPressureBar": [
			"october4-dalgakiran-catalog-p20"
		],
		"tankLiters": [
			"october4-dalgakiran-catalog-p20"
		],
		"fadCurve": [
			"review-december3-2026-dalgakiran-inversys-plus-pm-37"
		],
		"powerKw": [
			"october4-dalgakiran-catalog-p20"
		],
		"oilType": [
			"october4-dalgakiran-catalog-p17"
		]
	},
	"notes": [
		"Portée de la source : FAD-pressure-qualified.",
		"Originaux archivés en privé avec date, HTTP, URL finale, octets et SHA-256 ; seules les pages et cellules nécessaires sont versionnées."
	]
};

export default product;
