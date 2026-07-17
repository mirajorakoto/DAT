export const methodologie = {
  objectifs: [
    "Montrer une aptitude au raisonnement juridique.",
    "Le point de départ : trouver la question de droit posée par les faits.",
    "Le point d'arrivée : proposer une solution motivée à cette question de droit.",
  ],
  etapes: [
    {
      id: 'intro',
      titre: '1. Introduction',
      points: [
        "Résumé des faits — reformuler en 3-4 phrases les faits pertinents (juridiquement utiles seulement).",
        "Formuler le problème de droit — une question précise, jamais une reformulation vague des faits.",
        "Annoncer le plan — deux titres (I. / II.) qui répondent, étape par étape, à la question de droit.",
      ],
      mg: "Fizarana 1 (fampidirana): 1) famintinana ny votoaty (3-4 fehezanteny, izay tena ilaina ara-dalàna ihany), 2) famolavolana ny «problème de droit» — fanontaniana mazava, tsy famerenana tsotra ny votoaty, 3) fanambarana ny drafitra (I sy II).",
    },
    {
      id: 'titre1',
      titre: 'II. Titre I — Identification des règles de droit applicables',
      points: [
        "Définir les termes juridiques présents dans le cas.",
        "Invoquer la règle de droit : sélection réfléchie des textes (Code du travail, décrets) et de la jurisprudence pertinente.",
        "Ne pas encore appliquer aux faits — c'est une présentation générale et théorique de la règle.",
      ],
      mg: "Titre I: famaritana ireo teny ara-dalàna, ary fitanisana ny fitsipi-dalàna mifandraika (andininy, jurisprudence). Tsy mbola ampiharina amin'ny raharaha ny fitsipika eto — famelabelarana ara-teoria fotsiny.",
    },
    {
      id: 'titre2',
      titre: 'III. Titre II — Application des règles au cas et résolution',
      points: [
        "Appliquer concrètement chaque règle exposée en Titre I aux faits du cas.",
        "Développer un raisonnement rigoureux : si [fait] alors [conséquence juridique], en citant les articles.",
        "Conclure par une solution claire — la réponse juridique au problème posé.",
      ],
      mg: "Titre II: ampiharina amin'ny raharaha voafaritra ireo fitsipika notondroina teo aloha. Tokony hisy fanamarihana mazava: raha misy ilay zava-nitranga dia mitondra vokany ara-dalàna ilay izy, miaraka amin'ny fanondroana ny andininy. Farany, vaha-olana mazava (solution).",
    },
  ],
  conseils: [
    "Chaque affirmation doit être justifiée par un article ou un principe — jamais d'opinion sans fondement.",
    "Le dosage doit être équilibré entre théorie (Titre I) et pratique (Titre II).",
    "La solution doit répondre exactement à la question de droit posée en introduction.",
  ],
};
