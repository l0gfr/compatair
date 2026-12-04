import type { ToolProfileInput } from '../../../domain/catalog';

const product: ToolProfileInput = {
  "id": "burineur-taylor-pneumatic-t-2-chipping-hammer-t-2",
  "slug": "burineur-taylor-pneumatic-t-2-chipping-hammer-t-2",
  "categoryId": "burineur",
  "category": "burineur",
  "label": "Taylor Pneumatic T-#2 Chipping Hammer (réf. T-#2)",
  "brand": "Taylor Pneumatic",
  "model": "T-#2 Chipping Hammer",
  "mpn": "T-#2",
  "demandModel": "variable-volume",
  "workingPressureBar": {},
  "demandExplanation": "La table met 25 dans la colonne de consommation en charge. L’unité et la pression d’essai ne sont pas indiquées.",
  "confidence": "B",
  "image": {
    "src": "/images/products/burineur-taylor-pneumatic-t-2-chipping-hammer-t-2.svg",
    "alt": "Repères techniques : Taylor Pneumatic T-#2 Chipping Hammer (réf. T-#2)",
    "sourceUrl": "https://taylorpneumatic.com/products/t-2-chipping-hammer",
    "sourceLabel": "Carte technique CompatAir, données déclarées par le fabricant"
  },
  "variant": {
    "familyId": "taylor-pneumatic-t-2-chipping-hammer",
    "label": "Référence T-#2",
    "distinguishingAttributes": {
      "reference": "T-#2",
      "Shank Diameter": ".680 ronde pour le T-#2 standard, .580 hexagonale pour le T-#2H.",
      "Bore & Stroke": "1-1/8\" x 2\""
    }
  },
  "editorial": {
    "overview": "Le T-#2 a une course de 2 pouces et 2 150 coups/min. Le T-#3 a une course de 3 pouces et 1 900 coups/min. Le burin .680 rond est la configuration standard T-#2. Le T-#2H utilise une queue .580 hexagonale, qui limite la rotation du burin.",
    "verifiedFacts": [
      "Le T-#2 a une course de 2 pouces et 2 150 coups/min. Le T-#3 a une course de 3 pouces et 1 900 coups/min.",
      "Le burin .680 rond est la configuration standard T-#2. Le T-#2H utilise une queue .580 hexagonale, qui limite la rotation du burin.",
      "La table met 25 dans la colonne de consommation en charge. L’unité et la pression d’essai ne sont pas indiquées."
    ],
    "limitations": [
      "La documentation ne suffit pas à dimensionner le débit à la pression de l’outil."
    ]
  },
  "specifications": [
    {
      "label": "Queues de burin selon variante",
      "value": ".680 ronde pour le T-#2 standard, .580 hexagonale pour le T-#2H.",
      "evidenceIds": [
        "review-december3-2026-burineur-taylor-pneumatic-t-2-chipping-hammer-t-2"
      ]
    },
    {
      "label": "Bore & Stroke",
      "value": "1-1/8\" x 2\"",
      "evidenceIds": [
        "october4-tools-taylor-product-006-p1"
      ]
    },
    {
      "label": "Blows per Minute",
      "value": "2150",
      "evidenceIds": [
        "october4-tools-taylor-product-006-p1"
      ]
    },
    {
      "label": "Air Pressure",
      "value": "90 PSI MAX",
      "evidenceIds": [
        "october4-tools-taylor-product-006-p1"
      ]
    },
    {
      "label": "Length",
      "value": "15.5\"",
      "evidenceIds": [
        "october4-tools-taylor-product-006-p1"
      ]
    },
    {
      "label": "Weight",
      "value": "14.5 lbs.",
      "evidenceIds": [
        "october4-tools-taylor-product-006-p1"
      ]
    },
    {
      "label": "Conditions de consommation",
      "value": "La table met 25 dans la colonne de consommation en charge. L’unité et la pression d’essai ne sont pas indiquées.",
      "evidenceIds": [
        "review-december3-2026-burineur-taylor-pneumatic-t-2-chipping-hammer-t-2"
      ]
    }
  ],
  "evidence": [
    {
      "id": "october4-tools-taylor-product-006-p1",
      "sourceUrl": "https://taylorpneumatic.com/products/t-2-chipping-hammer",
      "sourceLabel": "Taylor Pneumatic : T-#2 Chipping Hammer",
      "sourceType": "manufacturer",
      "sourceRole": "primary",
      "retrievedAt": "2026-10-04",
      "confidence": "B",
      "notes": "Déclaration fabricant, réponse primaire SHA-256 52e861e916a1321cbcec9dfbaf220c00ebe2a079044b08083dee7ab83400f383. Aucun essai physique CompatAir."
    },
    {
      "id": "review-december3-2026-burineur-taylor-pneumatic-t-2-chipping-hammer-t-2",
      "sourceUrl": "https://taylorpneumatic.com/products/t-2-chipping-hammer",
      "sourceLabel": "Taylor Pneumatic T-#2 Chipping Hammer, document relu le 3 décembre 2026",
      "sourceType": "manufacturer",
      "sourceRole": "primary",
      "retrievedAt": "2026-12-03",
      "confidence": "B",
      "notes": "SHA-256 du corps complet 641c34f7a6c97a6824e1fe1900b6143361af37caa91ac44577e94e841a2c4160. Fiches constructeur Taylor Pneumatic de la référence et de sa voisine. Le T-#2 a une course de 2 pouces et 2 150 coups/min. Le T-#3 a une course de 3 pouces et 1 900 coups/min. Le burin .680 rond est la configuration standard T-#2. Le T-#2H utilise une queue .580 hexagonale, qui limite la rotation du burin. La table met 25 dans la colonne de consommation en charge. L’unité et la pression d’essai ne sont pas indiquées."
    }
  ],
  "fieldSources": {
    "mpn": [
      "october4-tools-taylor-product-006-p1"
    ],
    "workingPressureBar": [
      "october4-tools-taylor-product-006-p1"
    ],
    "demandExplanation": [
      "review-december3-2026-burineur-taylor-pneumatic-t-2-chipping-hammer-t-2"
    ]
  },
  "notes": [
    "La table met 25 dans la colonne de consommation en charge. L’unité et la pression d’essai ne sont pas indiquées."
  ]
};

export default product;
