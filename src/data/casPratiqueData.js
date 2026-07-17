// Cas pratiques originaux (fictifs) pour s'entraîner à la méthodologie,
// inspirés des thèmes du cours mais avec des faits inventés.

export const casPratiques = [
  {
    id: 'cas1',
    titre: "Le licenciement de Rado",
    difficulte: 'Facile',
    theme: 'Licenciement pour motif personnel',
    faits: `Rado travaille depuis 4 ans comme comptable au sein de la société "Vary Sarobidy SA", sous contrat à durée indéterminée. Le 3 juin, son employeur lui remet en main propre une lettre lui annonçant son licenciement immédiat pour "faute grave", sans autre précision. Rado n'a jamais été convoqué à un entretien préalable et n'a reçu aucune convocation écrite. Il conteste les faits qui lui sont reprochés et estime que son licenciement est irrégulier.`,
    aide_probleme: "Pensez à la procédure de licenciement pour motif personnel : quelles étapes l'employeur doit-il respecter avant de licencier un travailleur simple ?",
    solution: {
      probleme: "Un licenciement prononcé sans notification écrite préalable des motifs, ni convocation à un entretien préalable, est-il régulier au regard du Code du travail ?",
      titre1: "Titre I — Les règles applicables à la procédure de licenciement pour motif personnel. Il convient de définir le licenciement pour motif personnel, puis de rappeler la procédure imposée par le Code du travail pour le travailleur simple : (1) notification écrite précisant les motifs (Art.42 al.5 CT), (2) convocation à un entretien préalable au moins 3 jours ouvrables à l'avance, (3) tenue effective de l'entretien où l'employeur expose ses motifs et recueille les explications du salarié. Le non-respect de ces formalités rend le licenciement irrégulier « à la forme » (Art.39 al.2 CT).",
      titre2: "Titre II — Application au cas de Rado. En l'espèce, l'employeur a remis directement une lettre de licenciement sans convocation préalable ni entretien. Aucune des étapes procédurales prévues par le Code du travail n'a été respectée. Le licenciement est donc irrégulier en la forme. De plus, la seule mention de « faute grave » sans énoncé précis des faits ne permet pas de caractériser une cause réelle et sérieuse. Solution : le licenciement de Rado est irrégulier et pourra être requalifié en licenciement abusif, ouvrant droit à indemnités et dommages-intérêts.",
    },
  },
  {
    id: 'cas2',
    titre: "Le CDD sans fin de Tiana",
    difficulte: 'Moyen',
    theme: 'Requalification du CDD en CDI',
    faits: `Tiana a été engagée par l'entreprise "Tsara Modes" en tant que couturière, dans le cadre d'un CDD de 6 mois pour "faire face à un surcroît de commandes". À l'échéance du contrat, aucune des parties n'a manifesté sa volonté de mettre fin à la relation de travail : Tiana a continué à se présenter au travail et l'employeur a continué à la payer normalement, sans signer de nouveau contrat. Cette situation dure depuis 8 mois lorsque l'employeur décide brusquement de "ne plus avoir besoin d'elle" et cesse de la faire venir, sans aucune formalité.`,
    aide_probleme: "Réfléchissez : que devient un CDD arrivé à son terme lorsque le travail continue sans nouveau contrat ? Quelle est la nature juridique de la rupture décidée ensuite par l'employeur ?",
    solution: {
      probleme: "La poursuite du travail au-delà du terme d'un CDD, sans manifestation de volonté des parties de cesser la relation, entraîne-t-elle la requalification du contrat, et quelles conséquences sur la rupture ultérieure décidée unilatéralement par l'employeur ?",
      titre1: "Titre I — Les règles de la requalification du CDD en CDI et de la rupture du CDI. Il faut d'abord définir le CDD (Art.23 CT) et rappeler les cas de requalification en CDI, notamment lorsque le CDD et le contrat d'essai arrivent à leur terme sans qu'aucune partie n'ait manifesté sa volonté de cesser la relation de travail. Une fois requalifiée en CDI, la rupture de la relation de travail doit respecter les causes de l'Art.35 CT et, si elle émane de l'employeur, la procédure de licenciement (notification écrite, convocation, entretien préalable).",
      titre2: "Titre II — Application au cas de Tiana. Le CDD initial de 6 mois est arrivé à échéance ; Tiana a continué à travailler et à être rémunérée pendant 2 mois supplémentaires sans qu'aucune partie n'exprime sa volonté d'y mettre fin. Le contrat doit donc être requalifié en CDI à compter du terme du CDD. Dès lors, la décision unilatérale et informelle de l'employeur de « ne plus la faire venir » s'analyse en un licenciement, prononcé sans respect d'aucune procédure. Solution : le contrat de Tiana doit être requalifié en CDI, et la rupture décidée par l'employeur constitue un licenciement abusif et irrégulier en la forme, ouvrant droit à indemnités.",
    },
  },
  {
    id: 'cas3',
    titre: "La maladie de Mamy",
    difficulte: 'Moyen',
    theme: 'Suspension du contrat pour maladie',
    faits: `Mamy, agent de maintenance en CDI depuis 3 ans, tombe gravement malade et est hospitalisé. Il transmet à son employeur un certificat médical établi par un médecin agréé, 4 jours après l'arrêt de son travail. Son absence se prolonge pendant 7 mois. L'employeur, estimant que "cela fait trop longtemps", décide de rompre le contrat de travail au bout de ces 7 mois, sans verser aucune somme à Mamy, considérant que ce dernier "a rompu lui-même le contrat en ne venant plus travailler".`,
    aide_probleme: "Distinguez : la maladie suspend-elle ou rompt-elle automatiquement le contrat ? Quelle est la durée maximale de cette suspension, et que doit faire l'employeur s'il veut rompre le contrat passé ce délai ?",
    solution: {
      probleme: "L'absence prolongée d'un salarié pour maladie, dûment justifiée, peut-elle être assimilée à une rupture du contrat imputable au salarié, et quelles obligations pèsent sur l'employeur lorsqu'il souhaite rompre le contrat après le délai légal de suspension ?",
      titre1: "Titre I — Les règles relatives à la suspension du contrat pour maladie. La maladie du travailleur, dûment constatée par certificat médical transmis dans les 5 jours de la cessation du travail, constitue une cause légitime de suspension du contrat (et non de rupture), dans la limite de 6 mois maximum (Art.31 al.3 CT). Passé ce délai, l'employeur peut rompre le contrat, mais doit alors régler tous les droits du travailleur, notamment le préavis.",
      titre2: "Titre II — Application au cas de Mamy. Mamy a transmis son certificat médical dans le délai de 5 jours, remplissant ainsi la condition de forme. Son absence, bien que prolongée, constitue une suspension du contrat et non une rupture de son fait : le contrat n'est donc pas rompu automatiquement par son absence. Cependant, la suspension ayant dépassé la durée maximale de 6 mois, l'employeur était en droit de rompre le contrat au terme de ce délai — mais à la condition de régler tous les droits de Mamy, notamment le préavis. Solution : la rupture n'est pas imputable à Mamy ; l'employeur devait respecter la procédure de rupture après suspension et verser les droits dus (préavis et autres indemnités), ce qu'il n'a pas fait — la rupture est donc irrégulière.",
    },
  },
  {
    id: 'cas4',
    titre: "Le préavis oublié de Voahangy",
    difficulte: 'Difficile',
    theme: 'Démission, préavis et solde de tout compte',
    faits: `Voahangy travaille depuis 2 ans et demi comme assistante commerciale (catégorie "Groupe 2") chez "Malagasy Trading". Un matin, excédée par une dispute avec son supérieur, elle quitte les lieux en criant "je ne reviens plus jamais !" et ne se présente plus au travail. Une semaine plus tard, elle se ravise et revient demander sa réintégration, expliquant qu'elle "n'avait pas vraiment voulu démissionner", et réclame également le paiement de son solde de tout compte et de ses congés payés non pris. L'employeur refuse tout paiement, estimant qu'elle a démissionné sans préavis et perdu tous ses droits.`,
    aide_probleme: "Interrogez-vous d'abord sur la qualification des faits : y a-t-il une démission au sens juridique ? Puis, sur les conséquences financières d'une démission (préavis, indemnités).",
    solution: {
      probleme: "Une déclaration verbale prononcée sous le coup de la colère, suivie d'un abandon de poste puis d'une demande de réintégration, caractérise-t-elle une démission valable au sens du Code du travail, et quels sont les droits financiers du salarié en cas de démission ?",
      titre1: "Titre I — Les règles relatives à la démission et à ses effets. La démission est un acte unilatéral du salarié ; la jurisprudence exige une volonté claire, certaine et non équivoque de démissionner, faute de quoi elle peut être requalifiée en licenciement injustifié. Sur la forme, l'Art.43 CT n'impose aucune forme particulière mais exige l'indication du motif. Sur les effets : la démission met fin définitivement au contrat, un préavis est dû (sauf faute lourde de l'employeur), et aucune indemnité n'est due sauf l'indemnité compensatrice de congés payés (droit acquis, distinct de la cause de rupture).",
      titre2: "Titre II — Application au cas de Voahangy. Une déclaration prononcée « sous le coup de la colère », immédiatement suivie d'un abandon de poste, peut caractériser une volonté de démissionner si elle est confirmée par le comportement ultérieur (absence prolongée d'une semaine). Toutefois, le fait qu'elle soit revenue exprimer qu'elle n'avait « pas vraiment voulu démissionner » introduit une ambiguïté sur le caractère non équivoque de sa volonté, ce qui pourrait permettre une discussion sur la qualification exacte de la rupture. En tout état de cause — que l'on retienne la démission ou une autre qualification — l'indemnité compensatrice de congés payés reste due, car il s'agit d'un droit acquis indépendant du motif de rupture. Solution : même en présence d'une démission caractérisée, l'employeur ne peut refuser le paiement de l'indemnité compensatrice de congés payés à Voahangy ; le reste de ses droits dépendra de la qualification retenue par le juge quant au caractère équivoque ou non de sa volonté de démissionner.",
    },
  },
];
