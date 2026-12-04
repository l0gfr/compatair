import type { CompressorInput } from '../../../domain/catalog';

const product: CompressorInput = {
  "id": "fs-curtis-eco-pure-vsd-132w",
  "slug": "fs-curtis-eco-pure-vsd-132w",
  "brand": "FS-Curtis",
  "model": "ECO-Pure VSD 132W",
  "distributorSkus": [],
  "identifierAliases": [],
  "variant": {
    "familyId": "fs-curtis-eco-pure-vsd-132w",
    "label": "ECO-Pure VSD 132W",
    "distinguishingAttributes": {
      "équipement": "ECO-Pure VSD 132W",
      "pressionDeConfiguration": "6,895 bar",
      "cuve": "Non documentée"
    }
  },
  "maxPressureBar": 6.895,
  "fadCurve": [
    {
      "pressureBar": 6.895,
      "litersPerMinute": 22823.376
    }
  ],
  "oilType": "oil-free",
  "confidence": "B",
  "status": "unknown",
  "image": {
    "src": "/images/products/fs-curtis-eco-pure-vsd-132w.svg",
    "alt": "Repères techniques : FS-Curtis ECO-Pure VSD 132W",
    "sourceUrl": "https://us.fscurtis.com/wp-content/uploads/2026/08/ep-vsd-132w-100psi-cagi-data-sheet.pdf",
    "sourceLabel": "Carte technique CompatAir, données déclarées par le constructeur"
  },
  "editorial": {
    "overview": "ECO-Pure VSD 132W, compresseur sans huile à deux étages refroidi à eau. À 100 psig, la table de vitesse variable donne 436,2 à 806,0 acfm aux conditions d’entrée, selon ISO 1217, annexe E. Au débit maximal, la puissance électrique du groupe est 149,5 kW. La variante 132A, refroidie à air, affiche les mêmes débits et 153,4 kW à ce point.",
    "verifiedFacts": [
      "Pression de la configuration documentée : 6,895 bar.",
      "FAD sous pression identifié séparément des valeurs d’aspiration : 22 823,376 L/min déclarés à 6,895 bar, maximum de la plage FAD publiée, sans qualification du régime moteur.",
      "ECO-Pure VSD 132W, compresseur sans huile à deux étages refroidi à eau.",
      "À 100 psig, la table de vitesse variable donne 436,2 à 806,0 acfm aux conditions d’entrée, selon ISO 1217, annexe E.",
      "Au débit maximal, la puissance électrique du groupe est 149,5 kW. La variante 132A, refroidie à air, affiche les mêmes débits et 153,4 kW à ce point."
    ],
    "limitations": [
      "La capacité retenue est le maximum de la table à vitesse variable. Le débit minimal de régulation reste distinct ; la fiche ne démontre aucune performance entre les points publiés.",
      "La fiche indique ACFM aux conditions d’entrée, mesuré au raccord de sortie selon ISO 1217. La conversion d’unité conserve ces conditions ; il ne s’agit pas d’un volume standardisé universel.",
      "Fiche déclarative constructeur au format CAGI : aucune vérification indépendante de cette référence n’est affirmée par CompatAir.",
      "Aucune interpolation de FAD, aucun essai physique CompatAir ; disponibilité et raccordement local à confirmer.",
      "Cycle de service non documenté : une compatibilité continue ne peut pas être conclue à partir de ce seul profil.",
      "La fréquence électrique de cette configuration n’est pas documentée.",
      "Cuve non documentée : l’autonomie et le volume de stockage ne peuvent pas être conclus à partir de ce profil.",
      "La source documente ce point de pression. Elle ne prouve pas le maximum matériel ; au-delà, le verdict doit rester données insuffisantes."
    ]
  },
  "specifications": [
    {
      "label": "Configuration constructeur",
      "value": "ECO-Pure VSD 132W",
      "evidenceIds": [
        "review-december3-2026-fs-curtis-eco-pure-vsd-132w"
      ]
    },
    {
      "label": "Pression de la configuration retenue",
      "value": "6,895 bar (100 psig publiés)",
      "evidenceIds": [
        "review-december3-2026-fs-curtis-eco-pure-vsd-132w",
        "october7-nist-conversions-p1"
      ]
    },
    {
      "label": "Cuve de stockage",
      "value": "Non documentée en litres",
      "evidenceIds": [
        "review-december3-2026-fs-curtis-eco-pure-vsd-132w"
      ]
    },
    {
      "label": "FAD maximal déclaré à 6,895 bar",
      "value": "22 823,376 L/min (806 cfm publiés)",
      "evidenceIds": [
        "review-december3-2026-fs-curtis-eco-pure-vsd-132w",
        "october7-nist-conversions-p1"
      ]
    },
    {
      "label": "Puissance nominale du moteur, unité publiée",
      "value": "4 Drive Motor Nominal Rating 175 hp",
      "evidenceIds": [
        "review-december3-2026-fs-curtis-eco-pure-vsd-132w"
      ]
    },
    {
      "label": "FAD minimal déclaré à 6,895 bar",
      "value": "12 351,807 L/min ; minimum de régulation, distinct de la capacité maximale",
      "evidenceIds": [
        "review-december3-2026-fs-curtis-eco-pure-vsd-132w",
        "october7-nist-conversions-p1"
      ]
    },
    {
      "label": "Fréquence de la configuration retenue",
      "value": "Non documentée",
      "evidenceIds": [
        "review-december3-2026-fs-curtis-eco-pure-vsd-132w"
      ]
    },
    {
      "label": "Puissance électrique du groupe à la capacité maximale",
      "value": "149,5 kW à 806,0 acfm et 100 psig",
      "evidenceIds": [
        "review-december3-2026-fs-curtis-eco-pure-vsd-132w"
      ]
    },
    {
      "label": "Puissance électrique du groupe à débit nul",
      "value": "80,9 kW",
      "evidenceIds": [
        "review-december3-2026-fs-curtis-eco-pure-vsd-132w"
      ]
    }
  ],
  "evidence": [
    {
      "id": "october7-fsc-ep-vsd-132w-p1",
      "sourceUrl": "https://us.fscurtis.com/wp-content/uploads/2026/01/ep-vsd-132w-100psi-cagi-data-sheet.pdf#page=1",
      "sourceLabel": "FS-Curtis, fiche technique constructeur au format CAGI, page PDF 1",
      "sourceType": "manufacturer",
      "sourceRole": "primary",
      "retrievedAt": "2026-10-07",
      "confidence": "B",
      "notes": "SHA-256 c0dd8228dae0e4703b6899b8d444094de4c0cedb128e9acd6ac4ca2276743c02 de la réponse HTTP originale. Données déclarées ; aucun essai physique CompatAir."
    },
    {
      "id": "october7-nist-conversions-p1",
      "sourceUrl": "https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b8",
      "sourceLabel": "NIST, facteurs de conversion officiels, document constructeur",
      "sourceType": "manual",
      "sourceRole": "primary",
      "retrievedAt": "2026-10-07",
      "confidence": "B",
      "notes": "SHA-256 99092c3ae6a5030fdb6901f601cb87d99c07d62f31a164a4a0b6786847c5cc6c de la réponse HTTP originale. Données déclarées ; aucun essai physique CompatAir."
    },
    {
      "id": "review-december3-2026-fs-curtis-eco-pure-vsd-132w",
      "sourceUrl": "https://us.fscurtis.com/wp-content/uploads/2026/08/ep-vsd-132w-100psi-cagi-data-sheet.pdf",
      "sourceLabel": "FS-Curtis ECO-Pure VSD 132W, document relu le 3 décembre 2026",
      "sourceType": "manual",
      "sourceRole": "primary",
      "retrievedAt": "2026-12-03",
      "confidence": "B",
      "notes": "SHA-256 du corps complet c0dd8228dae0e4703b6899b8d444094de4c0cedb128e9acd6ac4ca2276743c02. Fiches constructeur au format CAGI, page 1, datées du 28 novembre 2025. Les octets de la fiche du modèle correspondent à la transcription historique. ECO-Pure VSD 132W, compresseur sans huile à deux étages refroidi à eau. À 100 psig, la table de vitesse variable donne 436,2 à 806,0 acfm aux conditions d’entrée, selon ISO 1217, annexe E. Au débit maximal, la puissance électrique du groupe est 149,5 kW. La variante 132A, refroidie à air, affiche les mêmes débits et 153,4 kW à ce point. Le moteur nominal annonce 175 hp. Le débit nul du groupe est mesuré séparément à 80,9 kW. Le choix dépend du refroidissement et de la puissance absorbée. Le taux de marche du groupe et la pression maximale matérielle restent indéterminés."
    }
  ],
  "fieldSources": {
    "model": [
      "review-december3-2026-fs-curtis-eco-pure-vsd-132w"
    ],
    "maxPressureBar": [
      "review-december3-2026-fs-curtis-eco-pure-vsd-132w",
      "october7-nist-conversions-p1"
    ],
    "maxPressureBasis": [
      "review-december3-2026-fs-curtis-eco-pure-vsd-132w"
    ],
    "fadCurve": [
      "review-december3-2026-fs-curtis-eco-pure-vsd-132w",
      "october7-nist-conversions-p1"
    ],
    "oilType": [
      "review-december3-2026-fs-curtis-eco-pure-vsd-132w"
    ]
  },
  "notes": [
    "Portée de la source : FAD-pressure-qualified.",
    "Originaux archivés en privé avec date, HTTP, URL finale, octets et SHA-256 ; seules les pages et cellules nécessaires sont versionnées.",
    "Les caractéristiques décrivent la configuration constructeur indiquée dans cette fiche ; les autres équipements ou alimentations doivent être vérifiés séparément."
  ],
  "maxPressureBasis": "selected-working-pressure-ceiling"
};

export default product;
