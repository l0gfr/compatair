import type { CompressorInput } from '../../../domain/catalog';

const product: CompressorInput = {
  "id": "ekomak-dmd-300",
  "slug": "ekomak-dmd-300",
  "brand": "Ekomak",
  "model": "DMD 300",
  "variant": {
    "familyId": "ekomak-dmd-300",
    "label": "DMD 300",
    "distinguishingAttributes": {
      "équipement": "DMD 300",
      "pressionDeConfiguration": "13 bar",
      "cuve": "Non documentée"
    }
  },
  "maxPressureBar": 13,
  "maxPressureBasis": "selected-working-pressure-ceiling",
  "fadCurve": [],
  "powerKw": 22,
  "oilType": "oil",
  "confidence": "B",
  "status": "unknown",
  "image": {
    "src": "/images/products/ekomak-dmd-300.svg",
    "alt": "Repères techniques : Ekomak DMD 300",
    "sourceUrl": "https://www.ekomak.com/content/dam/brands/ekomak/products-bp-structure/oil-injected-screw-compressor/ivr/eko-8-22-x-vst/eko-16-22-x-vst/leaflet/Ekomak%20DMD%20200-400%20EKO%2016-22X%20VST%20Sales%20Leaflet%20EN%206999970200.pdf",
    "sourceLabel": "Carte technique CompatAir, données déclarées par le constructeur"
  },
  "specifications": [
    {
      "label": "Configuration constructeur",
      "value": "DMD 300",
      "evidenceIds": [
        "october4c-ekomak-dmd-leaflet-2-p5"
      ]
    },
    {
      "label": "Pression de la configuration retenue",
      "value": "13 bar",
      "evidenceIds": [
        "october4c-ekomak-dmd-leaflet-2-p5"
      ]
    },
    {
      "label": "Cuve de stockage",
      "value": "Non documentée en litres",
      "evidenceIds": [
        "october4c-ekomak-dmd-leaflet-2-p5"
      ]
    },
    {
      "label": "FAD documentaire aux conditions de référence",
      "value": "167 m³/h. Pression d’essai absente du tableau.",
      "evidenceIds": [
        "review-december3-2026-ekomak-dmd-300"
      ]
    },
    {
      "label": "Puissance publiée",
      "value": "22 kW",
      "evidenceIds": [
        "october4c-ekomak-dmd-leaflet-2-p5"
      ]
    },
    {
      "label": "Cycle de service de l’élément à vis",
      "value": "100 % pour l’élément. Taux du groupe à confirmer.",
      "evidenceIds": [
        "review-december3-2026-ekomak-dmd-300"
      ]
    },
    {
      "label": "Fréquence de la configuration retenue",
      "value": "Non documentée",
      "evidenceIds": [
        "october4c-ekomak-dmd-leaflet-2-p5"
      ]
    }
  ],
  "editorial": {
    "overview": "Ekomak, brochure constructeur p. 5. Le DMD 300 est donné pour 167 m³/h sur le rang de pression maximale 13 bar et dans la colonne de débit aux conditions de référence. Les DMD 200 et DMD 400 ont leurs propres lignes et puissances nominales. Le tableau distingue également base, version avec sécheur et montage sur cuve. La pression de mesure associée au débit de ce rang n’est pas donnée séparément. Le cycle de 100 % est indiqué pour l’élément à vis et reste hors du calcul de service continu du groupe.",
    "verifiedFacts": [
      "Pression de la configuration documentée : 13 bar.",
      "FAD déclaré aux conditions de référence : 167 m³/h. Pression maximale de la version : 13 bar."
    ],
    "limitations": [
      "Le débit déclaré reste documentaire tant que sa pression de mesure n’est pas confirmée.",
      "Le taux de marche du groupe reste indéterminé.",
      "Modèle de base sélectionné ; options de cuve et de séchage non transformées en nouvelles références. Cuve et fréquence électrique non qualifiées.",
      "Aucune interpolation de FAD, aucun essai physique CompatAir ; disponibilité et raccordement local à confirmer.",
      "Cuve non documentée : l’autonomie et le volume de stockage ne peuvent pas être conclus à partir de ce profil.",
      "Le plafond CompatAir correspond à la pression de la configuration retenue, sans qualification de la soupape ni des autres versions."
    ]
  },
  "evidence": [
    {
      "id": "october4c-ekomak-dmd-leaflet-2-p5",
      "sourceUrl": "https://www.ekomak.com/content/dam/brands/ekomak/products-bp-structure/oil-injected-screw-compressor/ivr/eko-8-22-x-vst/eko-16-22-x-vst/leaflet/Ekomak%20DMD%20200-400%20EKO%2016-22X%20VST%20Sales%20Leaflet%20EN%206999970200.pdf#page=5",
      "sourceLabel": "Ekomak, fiche constructeur officielle, page PDF 5",
      "sourceType": "manufacturer",
      "sourceRole": "primary",
      "retrievedAt": "2026-10-04",
      "confidence": "B",
      "notes": "SHA-256 609ea406512a3dadefd878925a1b50486dc5b4dbe0f307b41f2a45cd726584b8 de la réponse HTTP originale. Données déclarées ; aucun essai physique CompatAir."
    },
    {
      "id": "october4c-ekomak-dmd-leaflet-2-p2",
      "sourceUrl": "https://www.ekomak.com/content/dam/brands/ekomak/products-bp-structure/oil-injected-screw-compressor/ivr/eko-8-22-x-vst/eko-16-22-x-vst/leaflet/Ekomak%20DMD%20200-400%20EKO%2016-22X%20VST%20Sales%20Leaflet%20EN%206999970200.pdf#page=2",
      "sourceLabel": "Ekomak, fiche constructeur officielle, page PDF 2",
      "sourceType": "manufacturer",
      "sourceRole": "primary",
      "retrievedAt": "2026-10-04",
      "confidence": "B",
      "notes": "SHA-256 609ea406512a3dadefd878925a1b50486dc5b4dbe0f307b41f2a45cd726584b8 de la réponse HTTP originale. Données déclarées ; aucun essai physique CompatAir."
    },
    {
      "id": "review-december3-2026-ekomak-dmd-300",
      "sourceUrl": "https://www.ekomak.com/content/dam/brands/ekomak/products-bp-structure/oil-injected-screw-compressor/ivr/eko-8-22-x-vst/eko-16-22-x-vst/leaflet/Ekomak%20DMD%20200-400%20EKO%2016-22X%20VST%20Sales%20Leaflet%20EN%206999970200.pdf#page=5",
      "sourceLabel": "Ekomak DMD 300, document relu le 3 décembre 2026",
      "sourceType": "manual",
      "sourceRole": "primary",
      "retrievedAt": "2026-12-03",
      "confidence": "B",
      "notes": "SHA-256 du corps complet 609ea406512a3dadefd878925a1b50486dc5b4dbe0f307b41f2a45cd726584b8. Ekomak, brochure constructeur p. 5. Le DMD 300 est donné pour 167 m³/h sur le rang de pression maximale 13 bar et dans la colonne de débit aux conditions de référence. Les DMD 200 et DMD 400 ont leurs propres lignes et puissances nominales. Le tableau distingue également base, version avec sécheur et montage sur cuve. La pression de mesure associée au débit de ce rang n’est pas donnée séparément. Le cycle de 100 % est indiqué pour l’élément à vis et reste hors du calcul de service continu du groupe."
    }
  ],
  "fieldSources": {
    "maxPressureBasis": [
      "october4c-ekomak-dmd-leaflet-2-p5"
    ],
    "model": [
      "october4c-ekomak-dmd-leaflet-2-p5"
    ],
    "maxPressureBar": [
      "october4c-ekomak-dmd-leaflet-2-p5"
    ],
    "fadCurve": [
      "review-december3-2026-ekomak-dmd-300"
    ],
    "powerKw": [
      "october4c-ekomak-dmd-leaflet-2-p5"
    ],
    "oilType": [
      "october4c-ekomak-dmd-leaflet-2-p2"
    ]
  },
  "notes": [
    "Portée de la source : FAD-pressure-qualified.",
    "Originaux archivés en privé avec date, HTTP, URL finale, octets et SHA-256 ; seules les pages et cellules nécessaires sont versionnées.",
    "Les caractéristiques décrivent la configuration constructeur indiquée dans cette fiche ; les autres équipements ou alimentations doivent être vérifiés séparément."
  ]
};
export default product;
