import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
  "id": "derouilleur-a-aiguilles-taylor-pneumatic-t-6356-mini-needle-scaler-t-6356",
  "slug": "derouilleur-a-aiguilles-taylor-pneumatic-t-6356-mini-needle-scaler-t-6356",
  "categoryId": "derouilleur-a-aiguilles",
  "category": "derouilleur-a-aiguilles",
  "label": "Taylor Pneumatic T-6356 Mini Needle Scaler (réf. T-6356)",
  "brand": "Taylor Pneumatic",
  "model": "T-6356 Mini Needle Scaler",
  "mpn": "T-6356",
  "demandModel": "variable-volume",
  "workingPressureBar": {},
  "demandExplanation": "Le tableau de cette fiche ne donne aucun débit d’air.",
  "confidence": "B",
  "image": {
    "src": "/images/products/derouilleur-a-aiguilles-taylor-pneumatic-t-6356-mini-needle-scaler-t-6356.svg",
    "alt": "Repères techniques : Taylor Pneumatic T-6356 Mini Needle Scaler (réf. T-6356)",
    "sourceUrl": "https://taylorpneumatic.com/products/t-6356-mini-needle-scaler",
    "sourceLabel": "Carte technique CompatAir, données déclarées par le fabricant"
  },
  "variant": {
    "familyId": "taylor-pneumatic-t-6356-mini-needle-scaler",
    "label": "Référence T-6356",
    "distinguishingAttributes": {
      "reference": "T-6356",
      "Blows per Minute": "4200",
      "Needle Capacity": "12 x 3mm"
    }
  },
  "editorial": {
    "overview": "Le T-6356 utilise 12 aiguilles de 3 mm à 4 200 coups/min, avec une course de 1 pouce. Le T-6356SL reprend ces valeurs avec un verrou de sûreté sur son levier. Cette différence est utile lorsque la sélection exige ce verrou.",
    "verifiedFacts": [
      "Le T-6356 utilise 12 aiguilles de 3 mm à 4 200 coups/min, avec une course de 1 pouce.",
      "Le T-6356SL reprend ces valeurs avec un verrou de sûreté sur son levier. Cette différence est utile lorsque la sélection exige ce verrou.",
      "Le tableau de cette fiche ne donne aucun débit d’air."
    ],
    "limitations": [
      "La documentation ne suffit pas à dimensionner le débit à la pression de l’outil."
    ]
  },
  "specifications": [
    {
      "label": "Blows per Minute",
      "value": "4200",
      "evidenceIds": [
        "october4-tools-taylor-product-030-p1"
      ]
    },
    {
      "label": "Needle Capacity",
      "value": "12 x 3mm",
      "evidenceIds": [
        "october4-tools-taylor-product-030-p1"
      ]
    },
    {
      "label": "Length",
      "value": "12.3\"",
      "evidenceIds": [
        "october4-tools-taylor-product-030-p1"
      ]
    },
    {
      "label": "Weight",
      "value": "2.5 lbs.",
      "evidenceIds": [
        "october4-tools-taylor-product-030-p1"
      ]
    },
    {
      "label": "Air Pressure",
      "value": "90 PSI MAX",
      "evidenceIds": [
        "october4-tools-taylor-product-030-p1"
      ]
    },
    {
      "label": "Piston Stroke",
      "value": "1\"",
      "evidenceIds": [
        "october4-tools-taylor-product-030-p1"
      ]
    },
    {
      "label": "Conditions de consommation",
      "value": "Le tableau de cette fiche ne donne aucun débit d’air.",
      "evidenceIds": [
        "review-december3-2026-derouilleur-a-aiguilles-taylor-pneumatic-t-6356-mini-needle-scaler-t-6356"
      ]
    }
  ],
  "evidence": [
    {
      "id": "october4-tools-taylor-product-030-p1",
      "sourceUrl": "https://taylorpneumatic.com/products/t-6356-mini-needle-scaler",
      "sourceLabel": "Taylor Pneumatic : T-6356 Mini Needle Scaler",
      "sourceType": "manufacturer",
      "sourceRole": "primary",
      "retrievedAt": "2026-10-04",
      "confidence": "B",
      "notes": "Déclaration fabricant, réponse primaire SHA-256 924ac5b820d60bfb0f21cd46f3b499bc17115ba52e93f0c0f0faa8fd20c42ada. Aucun essai physique CompatAir."
    },
    {
      "id": "review-december3-2026-derouilleur-a-aiguilles-taylor-pneumatic-t-6356-mini-needle-scaler-t-6356",
      "sourceUrl": "https://taylorpneumatic.com/products/t-6356-mini-needle-scaler",
      "sourceLabel": "Taylor Pneumatic T-6356 Mini Needle Scaler, document relu le 3 décembre 2026",
      "sourceType": "manufacturer",
      "sourceRole": "primary",
      "retrievedAt": "2026-12-03",
      "confidence": "B",
      "notes": "SHA-256 du corps complet 7011781de6d90a53344348f66dd854015552571f432320e9a2e21ac7c43a4a6b. Fiches constructeur Taylor Pneumatic de la référence et de sa voisine. Le T-6356 utilise 12 aiguilles de 3 mm à 4 200 coups/min, avec une course de 1 pouce. Le T-6356SL reprend ces valeurs avec un verrou de sûreté sur son levier. Cette différence est utile lorsque la sélection exige ce verrou. Le tableau de cette fiche ne donne aucun débit d’air."
    }
  ],
  "fieldSources": {
    "mpn": [
      "october4-tools-taylor-product-030-p1"
    ],
    "workingPressureBar": [
      "october4-tools-taylor-product-030-p1"
    ],
    "demandExplanation": [
      "review-december3-2026-derouilleur-a-aiguilles-taylor-pneumatic-t-6356-mini-needle-scaler-t-6356"
    ]
  },
  "notes": [
    "Le tableau de cette fiche ne donne aucun débit d’air."
  ]
};

export default product;
