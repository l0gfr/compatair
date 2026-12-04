import type { CompressorInput } from '../../../domain/catalog';

const product: CompressorInput = {
  "id": "ekomak-dmd-40-cr",
  "slug": "ekomak-dmd-40-cr",
  "brand": "Ekomak",
  "model": "DMD 40 CR",
  "variant": {
    "familyId": "ekomak-dmd-40-cr",
    "label": "DMD 40 CR",
    "distinguishingAttributes": {
      "équipement": "DMD 40 CR",
      "pressionDeConfiguration": "10 bar",
      "cuve": "270 L"
    }
  },
  "tankLiters": 270,
  "maxPressureBar": 10,
  "maxPressureBasis": "selected-working-pressure-ceiling",
  "fadCurve": [
    {
      "pressureBar": 10,
      "litersPerMinute": 380
    }
  ],
  "powerKw": 3,
  "oilType": "oil",
  "confidence": "B",
  "status": "unknown",
  "image": {
    "src": "/images/products/ekomak-dmd-40-cr.svg",
    "alt": "Repères techniques : Ekomak DMD 40 CR",
    "sourceUrl": "https://www.ekomak.com/content/dam/brands/ekomak/products-bp-structure/oil-injected-screw-compressor/fixed-speed/dmd-30-400/Ekomak%20DMD%2030-75%20Sales%20Leaflet%206999970220%20EN%20LR.pdf",
    "sourceLabel": "Carte technique CompatAir, données déclarées par le constructeur"
  },
  "specifications": [
    {
      "label": "Configuration constructeur",
      "value": "DMD 40 CR",
      "evidenceIds": [
        "october4c-ekomak-dmd-leaflet-1-p3"
      ]
    },
    {
      "label": "Pression de la configuration retenue",
      "value": "10 bar",
      "evidenceIds": [
        "october4c-ekomak-dmd-leaflet-1-p3"
      ]
    },
    {
      "label": "Cuve de stockage",
      "value": "270 L",
      "evidenceIds": [
        "october4c-ekomak-dmd-leaflet-1-p3"
      ]
    },
    {
      "label": "Air livré à 10 bar",
      "value": "380 L/min",
      "evidenceIds": [
        "october4c-ekomak-dmd-leaflet-1-p3"
      ]
    },
    {
      "label": "Puissance publiée",
      "value": "3 kW",
      "evidenceIds": [
        "october4c-ekomak-dmd-leaflet-1-p3"
      ]
    },
    {
      "label": "Cycle de service de l’élément à vis",
      "value": "100 % pour l’élément. Taux du groupe à confirmer.",
      "evidenceIds": [
        "review-december3-2026-ekomak-dmd-40-cr"
      ]
    },
    {
      "label": "Fréquence de la configuration retenue",
      "value": "Non documentée",
      "evidenceIds": [
        "october4c-ekomak-dmd-leaflet-1-p3"
      ]
    }
  ],
  "editorial": {
    "overview": "Ekomak, brochure constructeur p. 3. Le DMD 40 CR se distingue par la cuve de 270 L et annonce 0,38 m³/min dans la colonne 10 bar. Le 40 C et le 40 CRD ont le même débit de tableau avec d’autres montages. Le CRD ajoute un sécheur et la masse indiquée passe de 170 à 195 kg. Le choix dépend de l’équipement d’air demandé. Le cycle de 100 % est indiqué pour l’élément à vis et reste hors du calcul de service continu du groupe.",
    "verifiedFacts": [
      "Pression de la configuration documentée : 10 bar.",
      "Cuve de stockage documentée : 270 L.",
      "Capacité de la version CR dans la colonne 10 bar : 0,38 m³/min."
    ],
    "limitations": [
      "Le taux de marche du groupe reste indéterminé.",
      "Configuration C, CR ou CRD conservée conformément à la référence constructeur ; fréquence électrique non documentée.",
      "Aucune interpolation de FAD, aucun essai physique CompatAir ; disponibilité et raccordement local à confirmer.",
      "Le plafond CompatAir correspond à la pression de la configuration retenue, sans qualification de la soupape ni des autres versions."
    ]
  },
  "evidence": [
    {
      "id": "october4c-ekomak-dmd-leaflet-1-p3",
      "sourceUrl": "https://www.ekomak.com/content/dam/brands/ekomak/products-bp-structure/oil-injected-screw-compressor/fixed-speed/dmd-30-400/Ekomak%20DMD%2030-75%20Sales%20Leaflet%206999970220%20EN%20LR.pdf#page=3",
      "sourceLabel": "Ekomak, fiche constructeur officielle, page PDF 3",
      "sourceType": "manufacturer",
      "sourceRole": "primary",
      "retrievedAt": "2026-10-04",
      "confidence": "B",
      "notes": "SHA-256 fd54c02e168a7e0a604263b5b075e20280c649b5647ec0210fed527225764387 de la réponse HTTP originale. Données déclarées ; aucun essai physique CompatAir."
    },
    {
      "id": "october4c-ekomak-dmd-leaflet-1-p1",
      "sourceUrl": "https://www.ekomak.com/content/dam/brands/ekomak/products-bp-structure/oil-injected-screw-compressor/fixed-speed/dmd-30-400/Ekomak%20DMD%2030-75%20Sales%20Leaflet%206999970220%20EN%20LR.pdf#page=1",
      "sourceLabel": "Ekomak, fiche constructeur officielle, page PDF 1",
      "sourceType": "manufacturer",
      "sourceRole": "primary",
      "retrievedAt": "2026-10-04",
      "confidence": "B",
      "notes": "SHA-256 fd54c02e168a7e0a604263b5b075e20280c649b5647ec0210fed527225764387 de la réponse HTTP originale. Données déclarées ; aucun essai physique CompatAir."
    },
    {
      "id": "review-december3-2026-ekomak-dmd-40-cr",
      "sourceUrl": "https://www.ekomak.com/content/dam/brands/ekomak/products-bp-structure/oil-injected-screw-compressor/fixed-speed/dmd-30-400/Ekomak%20DMD%2030-75%20Sales%20Leaflet%206999970220%20EN%20LR.pdf#page=3",
      "sourceLabel": "Ekomak DMD 40 CR, document relu le 3 décembre 2026",
      "sourceType": "manual",
      "sourceRole": "primary",
      "retrievedAt": "2026-12-03",
      "confidence": "B",
      "notes": "SHA-256 du corps complet fd54c02e168a7e0a604263b5b075e20280c649b5647ec0210fed527225764387. Ekomak, brochure constructeur p. 3. Le DMD 40 CR se distingue par la cuve de 270 L et annonce 0,38 m³/min dans la colonne 10 bar. Le 40 C et le 40 CRD ont le même débit de tableau avec d’autres montages. Le CRD ajoute un sécheur et la masse indiquée passe de 170 à 195 kg. Le choix dépend de l’équipement d’air demandé. Le cycle de 100 % est indiqué pour l’élément à vis et reste hors du calcul de service continu du groupe."
    }
  ],
  "fieldSources": {
    "maxPressureBasis": [
      "october4c-ekomak-dmd-leaflet-1-p3"
    ],
    "model": [
      "october4c-ekomak-dmd-leaflet-1-p3"
    ],
    "maxPressureBar": [
      "october4c-ekomak-dmd-leaflet-1-p3"
    ],
    "tankLiters": [
      "october4c-ekomak-dmd-leaflet-1-p3"
    ],
    "fadCurve": [
      "october4c-ekomak-dmd-leaflet-1-p3"
    ],
    "powerKw": [
      "october4c-ekomak-dmd-leaflet-1-p3"
    ],
    "oilType": [
      "october4c-ekomak-dmd-leaflet-1-p1"
    ]
  },
  "notes": [
    "Portée de la source : FAD-pressure-qualified.",
    "Originaux archivés en privé avec date, HTTP, URL finale, octets et SHA-256 ; seules les pages et cellules nécessaires sont versionnées.",
    "Les caractéristiques décrivent la configuration constructeur indiquée dans cette fiche ; les autres équipements ou alimentations doivent être vérifiés séparément."
  ]
};
export default product;
