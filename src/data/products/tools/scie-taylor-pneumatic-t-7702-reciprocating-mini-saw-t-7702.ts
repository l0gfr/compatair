import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
  "id": "scie-taylor-pneumatic-t-7702-reciprocating-mini-saw-t-7702",
  "slug": "scie-taylor-pneumatic-t-7702-reciprocating-mini-saw-t-7702",
  "categoryId": "scie",
  "category": "scie",
  "label": "Taylor Pneumatic T-7702 Reciprocating Mini Saw (réf. T-7702)",
  "brand": "Taylor Pneumatic",
  "model": "T-7702 Reciprocating Mini Saw",
  "mpn": "T-7702",
  "demandModel": "variable-volume",
  "workingPressureBar": {},
  "demandExplanation": "La fiche donne 5 cfm en charge et un plafond de service de 90 psi. La pression de mesure du débit reste inconnue.",
  "confidence": "B",
  "image": {
    "src": "/images/products/scie-taylor-pneumatic-t-7702-reciprocating-mini-saw-t-7702.svg",
    "alt": "Repères techniques : Taylor Pneumatic T-7702 Reciprocating Mini Saw (réf. T-7702)",
    "sourceUrl": "https://taylorpneumatic.com/products/t-7702-reciprocating-mini-saw",
    "sourceLabel": "Carte technique CompatAir, données déclarées par le fabricant"
  },
  "variant": {
    "familyId": "taylor-pneumatic-t-7702-reciprocating-mini-saw",
    "label": "Référence T-7702",
    "distinguishingAttributes": {
      "reference": "T-7702",
      "Strokes per Min.": "10,000",
      "Stroke Length": "1/4\""
    }
  },
  "editorial": {
    "overview": "La mini-scie T-7702 a une course de 1/4 pouce et 10 000 courses/min. Sa table indique 5 cfm en charge. La T-9702 partage le débit de tableau mais a une course de 7/16 pouce et une cadence annoncée de 5 000. La course et l’encombrement orientent le choix de travail.",
    "verifiedFacts": [
      "La mini-scie T-7702 a une course de 1/4 pouce et 10 000 courses/min. Sa table indique 5 cfm en charge.",
      "La T-9702 partage le débit de tableau mais a une course de 7/16 pouce et une cadence annoncée de 5 000. La course et l’encombrement orientent le choix de travail.",
      "La fiche donne 5 cfm en charge et un plafond de service de 90 psi. La pression de mesure du débit reste inconnue."
    ],
    "limitations": [
      "La documentation ne suffit pas à dimensionner le débit à la pression de l’outil."
    ]
  },
  "specifications": [
    {
      "label": "Strokes per Min.",
      "value": "10,000",
      "evidenceIds": [
        "october4-tools-taylor-product-103-p1"
      ]
    },
    {
      "label": "Stroke Length",
      "value": "1/4\"",
      "evidenceIds": [
        "october4-tools-taylor-product-103-p1"
      ]
    },
    {
      "label": "CFM @ Load",
      "value": "5",
      "evidenceIds": [
        "october4-tools-taylor-product-103-p1"
      ]
    },
    {
      "label": "Weight",
      "value": "1-3/8 lbs.",
      "evidenceIds": [
        "october4-tools-taylor-product-103-p1"
      ]
    },
    {
      "label": "Length",
      "value": "7-1/8\"",
      "evidenceIds": [
        "october4-tools-taylor-product-103-p1"
      ]
    },
    {
      "label": "Air Pressure",
      "value": "90 PSI MAX",
      "evidenceIds": [
        "october4-tools-taylor-product-103-p1"
      ]
    },
    {
      "label": "Conditions de consommation",
      "value": "La fiche donne 5 cfm en charge et un plafond de service de 90 psi. La pression de mesure du débit reste inconnue.",
      "evidenceIds": [
        "review-december3-2026-scie-taylor-pneumatic-t-7702-reciprocating-mini-saw-t-7702"
      ]
    }
  ],
  "evidence": [
    {
      "id": "october4-tools-taylor-product-103-p1",
      "sourceUrl": "https://taylorpneumatic.com/products/t-7702-reciprocating-mini-saw",
      "sourceLabel": "Taylor Pneumatic : T-7702 Reciprocating Mini Saw",
      "sourceType": "manufacturer",
      "sourceRole": "primary",
      "retrievedAt": "2026-10-04",
      "confidence": "B",
      "notes": "Déclaration fabricant, réponse primaire SHA-256 88907746081264ddf318e8903524f050cc82e14fb446347fe496e1608ac1ff93. Aucun essai physique CompatAir."
    },
    {
      "id": "review-december3-2026-scie-taylor-pneumatic-t-7702-reciprocating-mini-saw-t-7702",
      "sourceUrl": "https://taylorpneumatic.com/products/t-7702-reciprocating-mini-saw",
      "sourceLabel": "Taylor Pneumatic T-7702 Reciprocating Mini Saw, document relu le 3 décembre 2026",
      "sourceType": "manufacturer",
      "sourceRole": "primary",
      "retrievedAt": "2026-12-03",
      "confidence": "B",
      "notes": "SHA-256 du corps complet f5c55510be5b51789327b1d8a229400b831527b06995b711110539e3e1fb79b7. Fiches constructeur Taylor Pneumatic de la référence et de sa voisine. La mini-scie T-7702 a une course de 1/4 pouce et 10 000 courses/min. Sa table indique 5 cfm en charge. La T-9702 partage le débit de tableau mais a une course de 7/16 pouce et une cadence annoncée de 5 000. La course et l’encombrement orientent le choix de travail. La fiche donne 5 cfm en charge et un plafond de service de 90 psi. La pression de mesure du débit reste inconnue."
    }
  ],
  "fieldSources": {
    "mpn": [
      "october4-tools-taylor-product-103-p1"
    ],
    "workingPressureBar": [
      "october4-tools-taylor-product-103-p1"
    ],
    "demandExplanation": [
      "review-december3-2026-scie-taylor-pneumatic-t-7702-reciprocating-mini-saw-t-7702"
    ]
  },
  "notes": [
    "La fiche donne 5 cfm en charge et un plafond de service de 90 psi. La pression de mesure du débit reste inconnue."
  ]
};

export default product;
