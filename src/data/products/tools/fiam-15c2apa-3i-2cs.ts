import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "fiam-15c2apa-3i-2cs",
	"slug": "fiam-15c2apa-3i-2cs",
	"brand": "Fiam",
	"model": "15C2APA-3I-2CS",
	"mpn": "112507008",
	"categoryId": "visseuse",
	"category": "visseuse",
	"label": "Fiam 15C2APA-3I-2CS",
	"demandModel": "variable-volume",
	"workingPressureBar": {
		"typical": 6.3
	},
	"confidence": "B",
	"image": {
		"src": "/images/products/fiam-15c2apa-3i-2cs.webp",
		"alt": "Repères techniques Fiam 15C2APA-3I-2CS, référence 112507008",
		"sourceUrl": "https://www.fiamgroup.com/en/products/handheld-air-screwdrivers/15c2apa-3i-2cs/",
		"sourceLabel": "Carte technique CompatAir, valeurs déclarées par le fabricant ; pas une photographie du produit"
	},
	"editorial": {
		"overview": "Code Fiam 112507008, 0,6 à 2,2 Nm et 2 200 tr/min à vide. Le suffixe 2CS identifie le double signal pneumatique pour le contrôle du serrage, absent du 15C2APA3I de code 112514529. La voisine 15C3APA3I-2CS couvre 0,4 à 3,5 Nm à 1 400 tr/min.",
		"verifiedFacts": [
			"Code Fiam 112507008, 0,6 à 2,2 Nm et 2 200 tr/min à vide.",
			"Le suffixe 2CS identifie le double signal pneumatique pour le contrôle du serrage, absent du 15C2APA3I de code 112514529.",
			"La voisine 15C3APA3I-2CS couvre 0,4 à 3,5 Nm à 1 400 tr/min.",
			"Consommation du tableau : 6 L/s (360 L/min) à 6,3 bar."
		],
		"limitations": [
			"Le régime de consommation nécessaire au dimensionnement reste inconnu.",
			"Le verdict reste insuffisant pour un besoin d’air en charge."
		]
	},
	"specifications": [
		{
			"label": "Condition de pression",
			"value": "Pression de référence et de service recommandée : 6,3 bar (ISO 2787).",
			"evidenceIds": [
				"review-december3-2026-fiam-15c2apa-3i-2cs"
			]
		},
		{
			"label": "Condition de consommation",
			"value": "6 L/s (360 L/min) à 6,3 bar, régime non indiqué.",
			"evidenceIds": [
				"review-december3-2026-fiam-15c2apa-3i-2cs"
			]
		},
		{
			"label": "Couple de serrage indicatif",
			"value": "0.6÷2.2 Nm",
			"evidenceIds": [
				"fiam-112507008-20260926"
			]
		},
		{
			"label": "Vitesse à vide",
			"value": "2200 tr/min",
			"evidenceIds": [
				"fiam-112507008-20260926"
			]
		},
		{
			"label": "Masse publiée",
			"value": "0.76 kg",
			"evidenceIds": [
				"fiam-112507008-20260926"
			]
		},
		{
			"label": "Dimensions publiées",
			"value": "Ø 37 x L 190 x H 155 mm",
			"evidenceIds": [
				"fiam-112507008-20260926"
			]
		},
		{
			"label": "Entraînement",
			"value": "FEMALE HEXAGONAL DRIVE 1/4\"",
			"evidenceIds": [
				"fiam-112507008-20260926"
			]
		},
		{
			"label": "Démarrage",
			"value": "Push button",
			"evidenceIds": [
				"fiam-112507008-20260926"
			]
		}
	],
	"evidence": [
		{
			"id": "fiam-112507008-20260926",
			"sourceUrl": "https://www.fiamgroup.com/en/products/handheld-air-screwdrivers/15c2apa-3i-2cs/",
			"sourceLabel": "Fiam, fiche technique 15C2APA-3I-2CS, réf. 112507008",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "La fiche fabricant publie 6 L/s, soit 360 L/min après conversion × 60. Le régime de charge n’est pas précisé sur la fiche HTML."
		},
		{
			"id": "fiam-112507008-20260926-workingpressurebar-1",
			"sourceUrl": "https://www.fiamgroup.com/wp-content/uploads/2019/11/en-98.pdf#page=4",
			"sourceLabel": "Fiam, brochure technique en-98, p. 4",
			"sourceType": "manufacturer",
			"retrievedAt": "2026-09-26",
			"confidence": "A",
			"notes": "Pression de mesure et pression recommandée de la brochure directement liée à cette fiche produit."
		},
		{
			"id": "review-december3-2026-fiam-15c2apa-3i-2cs",
			"sourceUrl": "https://www.fiamgroup.com/wp-content/uploads/2019/11/en-98.pdf#page=4",
			"sourceLabel": "Fiam 15C2APA-3I-2CS, document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet 404a87000558613bd03106b8db96d71b2e231cecfa159123e5e6e54a598c834d. Fiam, fiche constructeur et PDF p. 4. Code Fiam 112507008, 0,6 à 2,2 Nm et 2 200 tr/min à vide. Le suffixe 2CS identifie le double signal pneumatique pour le contrôle du serrage, absent du 15C2APA3I de code 112514529. La voisine 15C3APA3I-2CS couvre 0,4 à 3,5 Nm à 1 400 tr/min. Le tableau donne 6 L/s (360 L/min) à la pression de référence 6,3 bar. Le régime de consommation nécessaire au dimensionnement reste inconnu."
		}
	],
	"fieldSources": {
		"mpn": [
			"fiam-112507008-20260926"
		],
		"workingPressureBar": [
			"review-december3-2026-fiam-15c2apa-3i-2cs"
		],
		"demandExplanation": [
			"review-december3-2026-fiam-15c2apa-3i-2cs"
		]
	},
	"notes": [
		"Le régime de consommation nécessaire au dimensionnement reste inconnu.",
		"Caractéristiques déclarées par le fabricant."
	],
	"demandExplanation": "Le régime de consommation nécessaire au dimensionnement reste inconnu."
};

export default product;
