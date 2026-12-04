import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
  "id": "detoureuse-taylor-pneumatic-t-8705r-5-hp-router-t-8705r",
  "slug": "detoureuse-taylor-pneumatic-t-8705r-5-hp-router-t-8705r",
  "categoryId": "detoureuse",
  "category": "detoureuse",
  "label": "Taylor Pneumatic T-8705R .5 HP Router (réf. T-8705R)",
  "brand": "Taylor Pneumatic",
  "model": "T-8705R .5 HP Router",
  "mpn": "T-8705R",
  "demandModel": "variable-volume",
  "workingPressureBar": {},
  "demandExplanation": "La table indique une consommation moyenne de 8 sans préciser son unité ni la pression de mesure.",
  "confidence": "B",
  "image": {
    "src": "/images/products/detoureuse-taylor-pneumatic-t-8705r-5-hp-router-t-8705r.svg",
    "alt": "Repères techniques : Taylor Pneumatic T-8705R .5 HP Router (réf. T-8705R)",
    "sourceUrl": "https://taylorpneumatic.com/products/t-8705r",
    "sourceLabel": "Carte technique CompatAir, données déclarées par le fabricant"
  },
  "variant": {
    "familyId": "taylor-pneumatic-t-8705r-5-hp-router",
    "label": "Référence T-8705R",
    "distinguishingAttributes": {
      "reference": "T-8705R",
      "Horsepower": ".5 HP",
      "RPM": "22,000"
    }
  },
  "editorial": {
    "overview": "La T-8705R annonce 0,5 hp à 22 000 tr/min, une pince de 1/4 pouce et une base réglable. La T-9705R annonce 0,9 hp et 18 000 tr/min avec la même taille de pince. La vitesse admissible de la fraise et le besoin sous charge orientent le choix.",
    "verifiedFacts": [
      "La T-8705R annonce 0,5 hp à 22 000 tr/min, une pince de 1/4 pouce et une base réglable.",
      "La T-9705R annonce 0,9 hp et 18 000 tr/min avec la même taille de pince. La vitesse admissible de la fraise et le besoin sous charge orientent le choix.",
      "La table indique une consommation moyenne de 8 sans préciser son unité ni la pression de mesure."
    ],
    "limitations": [
      "La documentation ne suffit pas à dimensionner le débit à la pression de l’outil."
    ]
  },
  "specifications": [
    {
      "label": "Horsepower",
      "value": ".5 HP",
      "evidenceIds": [
        "october4-tools-taylor-product-178-p1"
      ]
    },
    {
      "label": "RPM",
      "value": "22,000",
      "evidenceIds": [
        "october4-tools-taylor-product-178-p1"
      ]
    },
    {
      "label": "Weight",
      "value": "1.85 lbs.",
      "evidenceIds": [
        "october4-tools-taylor-product-178-p1"
      ]
    },
    {
      "label": "Length",
      "value": "7.125\"",
      "evidenceIds": [
        "october4-tools-taylor-product-178-p1"
      ]
    },
    {
      "label": "Collet Size",
      "value": "1/4\"",
      "evidenceIds": [
        "october4-tools-taylor-product-178-p1"
      ]
    },
    {
      "label": "Air Pressure",
      "value": "90 PSI MAX",
      "evidenceIds": [
        "october4-tools-taylor-product-178-p1"
      ]
    },
    {
      "label": "Conditions de consommation",
      "value": "La table indique une consommation moyenne de 8 sans préciser son unité ni la pression de mesure.",
      "evidenceIds": [
        "review-december3-2026-detoureuse-taylor-pneumatic-t-8705r-5-hp-router-t-8705r"
      ]
    }
  ],
  "evidence": [
    {
      "id": "october4-tools-taylor-product-178-p1",
      "sourceUrl": "https://taylorpneumatic.com/products/t-8705r",
      "sourceLabel": "Taylor Pneumatic : T-8705R .5 HP Router",
      "sourceType": "manufacturer",
      "sourceRole": "primary",
      "retrievedAt": "2026-10-04",
      "confidence": "B",
      "notes": "Déclaration fabricant, réponse primaire SHA-256 42b3475ccef4bdc16c71fe1d2f672dcc94a66a84b2fcd80a434623aeaf7399b8. Aucun essai physique CompatAir."
    },
    {
      "id": "review-december3-2026-detoureuse-taylor-pneumatic-t-8705r-5-hp-router-t-8705r",
      "sourceUrl": "https://taylorpneumatic.com/products/t-8705r",
      "sourceLabel": "Taylor Pneumatic T-8705R .5 HP Router, document relu le 3 décembre 2026",
      "sourceType": "manufacturer",
      "sourceRole": "primary",
      "retrievedAt": "2026-12-03",
      "confidence": "B",
      "notes": "SHA-256 du corps complet 2d10ba47e008b031c6174fc8450343eca378580905011901899010a293c06aaa. Fiches constructeur Taylor Pneumatic de la référence et de sa voisine. La T-8705R annonce 0,5 hp à 22 000 tr/min, une pince de 1/4 pouce et une base réglable. La T-9705R annonce 0,9 hp et 18 000 tr/min avec la même taille de pince. La vitesse admissible de la fraise et le besoin sous charge orientent le choix. La table indique une consommation moyenne de 8 sans préciser son unité ni la pression de mesure."
    }
  ],
  "fieldSources": {
    "mpn": [
      "october4-tools-taylor-product-178-p1"
    ],
    "workingPressureBar": [
      "october4-tools-taylor-product-178-p1"
    ],
    "demandExplanation": [
      "review-december3-2026-detoureuse-taylor-pneumatic-t-8705r-5-hp-router-t-8705r"
    ]
  },
  "notes": [
    "La table indique une consommation moyenne de 8 sans préciser son unité ni la pression de mesure."
  ]
};

export default product;
