import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
	"id": "cle-a-chocs-npk-nw-1600ha-2r-25370",
	"slug": "cle-a-chocs-npk-nw-1600ha-2r-25370",
	"categoryId": "cle-a-chocs",
	"category": "cle-a-chocs",
	"label": "NPK NW-1600HA(2R) (réf. 25370)",
	"brand": "NPK",
	"model": "NW-1600HA(2R)",
	"mpn": "25370",
	"demandModel": "variable-volume",
	"workingPressureBar": {
		"typical": 6
	},
	"confidence": "B",
	"image": {
		"src": "/images/products/cle-a-chocs-npk-nw-1600ha-2r-25370.webp",
		"alt": "Repères techniques : NPK NW-1600HA(2R) (réf. 25370)",
		"sourceUrl": "https://www.npk-en.com/app/download/10804376570/NPK_air_tool_catologue_apr2026.pdf?t=1777353985",
		"sourceLabel": "Carte technique CompatAir, établie à partir du document constructeur"
	},
	"variant": {
		"familyId": "npk-nw-1600ha-2r",
		"label": "Code constructeur 25370",
		"distinguishingAttributes": {
			"codeCatalogue": "25370",
			"reference": "25370"
		}
	},
	"editorial": {
		"overview": "Code NPK 25370, carré de 12,7 mm et vitesse à vide de 5 000 tr/min. L’enclume allongée porte l’outil à 245 mm, contre 195 mm pour le NW-1600HA(R) de code 25362. Le NW-1600SA(R) plus compact mesure 165 mm et tourne à 6 500 tr/min.",
		"verifiedFacts": [
			"Code NPK 25370, carré de 12,7 mm et vitesse à vide de 5 000 tr/min.",
			"L’enclume allongée porte l’outil à 245 mm, contre 195 mm pour le NW-1600HA(R) de code 25362. Le NW-1600SA(R) plus compact mesure 165 mm et tourne à 6 500 tr/min.",
			"La ligne donne une moyenne de 0,15 m³/min (5,3 ft³/min). La consigne de service de la gamme est 0,6 MPa à l’outil."
		],
		"limitations": [
			"La consigne de 0,6 MPa et la consommation moyenne proviennent de rubriques différentes. Le besoin en charge reste à mesurer."
		]
	},
	"specifications": [
		{
			"label": "Localisation du tableau",
			"value": "Page PDF 6",
			"evidenceIds": [
				"documented-20260930-npk-2026"
			]
		},
		{
			"label": "Code NPK",
			"value": "25370",
			"evidenceIds": [
				"documented-20260930-npk-2026"
			]
		},
		{
			"label": "Consommation moyenne originale",
			"value": "0.15 m³/min ; 5.3 ft³/min",
			"evidenceIds": [
				"documented-20260930-npk-2026"
			]
		},
		{
			"label": "Condition de pression au poste",
			"value": "0,6 MPa, consigne à l’outil. Pression d’essai de la moyenne absente du tableau.",
			"evidenceIds": [
				"review-december3-2026-cle-a-chocs-npk-nw-1600ha-2r-25370"
			]
		},
		{
			"label": "Longueur avec enclume longue",
			"value": "245 mm",
			"evidenceIds": [
				"review-december3-2026-cle-a-chocs-npk-nw-1600ha-2r-25370"
			]
		}
	],
	"evidence": [
		{
			"id": "documented-20260930-npk-2026",
			"sourceUrl": "https://www.npk-en.com/app/download/10804376570/NPK_air_tool_catologue_apr2026.pdf?t=1777353985",
			"sourceLabel": "NPK, catalogue avril 2026 : npk-2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-09-30",
			"confidence": "B",
			"notes": "Document constructeur consulté le 2026-09-30. SHA-256 bd5e6718ea1d625e053449706fd6e72b801cd772ef6c74826614889dfb8ca90c. La transcription et les pages PDF sont versionnées dans le lot documentaire. Le lieu d’hébergement ne constitue pas une validation indépendante."
		},
		{
			"id": "review-december3-2026-cle-a-chocs-npk-nw-1600ha-2r-25370",
			"sourceUrl": "https://www.npk-en.com/app/download/10804376570/NPK_air_tool_catologue_apr2026.pdf?t=1777353985",
			"sourceLabel": "NPK NW-1600HA(2R), document relu le 3 décembre 2026",
			"sourceType": "manual",
			"sourceRole": "primary",
			"retrievedAt": "2026-12-03",
			"confidence": "B",
			"notes": "SHA-256 du corps complet bd5e6718ea1d625e053449706fd6e72b801cd772ef6c74826614889dfb8ca90c. Catalogue NPK, tableau de la page PDF 6 et guide du choix des clés. Code NPK 25370, carré de 12,7 mm et vitesse à vide de 5 000 tr/min. L’enclume allongée porte l’outil à 245 mm, contre 195 mm pour le NW-1600HA(R) de code 25362. Le NW-1600SA(R) plus compact mesure 165 mm et tourne à 6 500 tr/min. La ligne donne une moyenne de 0,15 m³/min (5,3 ft³/min). La consigne de service de la gamme est 0,6 MPa à l’outil. La version longue répond à un accès en retrait. La pression de mesure de la moyenne reste inconnue."
		}
	],
	"fieldSources": {
		"mpn": [
			"documented-20260930-npk-2026"
		],
		"workingPressureBar": [
			"review-december3-2026-cle-a-chocs-npk-nw-1600ha-2r-25370"
		],
		"demandExplanation": [
			"review-december3-2026-cle-a-chocs-npk-nw-1600ha-2r-25370"
		]
	},
	"notes": [
		"Consommation moyenne documentaire. Le débit en charge et ses conditions restent à établir."
	],
	"demandExplanation": "Consommation moyenne documentaire. Le débit en charge et ses conditions restent à établir."
};

export default product;
