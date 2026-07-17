// Contenu du cours "Droit du Travail" (Madagascar) — reformulé pour révision.
// Chaque section a : id, titre, articles clés, définitions, contenu FR, résumé MG.

export const course = [
  {
    id: 'p1',
    kind: 'partie',
    title: 'Partie I — Introduction générale au droit du travail',
    chapters: [
      {
        id: 'p1c1',
        title: 'Ch.1 — Notion et définition',
        sections: [
          {
            id: 'p1c1s1',
            title: 'Notion du droit du travail',
            articles: [],
            definitions: [
              { term: 'Travail', fr: "Vient du latin « trepalium », un instrument de torture — l'idée de travail a longtemps été associée à la souffrance. Depuis le XIXe siècle, le mot prend le sens d'une tâche productive, moteur du développement économique." },
              { term: 'Droit du travail', fr: "Branche du droit social qui encadre les relations entre employeurs et travailleurs (droits et devoirs réciproques)." },
            ],
            content: [
              "Le droit du travail est une branche du droit social. Il organise la relation entre deux acteurs : l'employeur, qui a besoin de main-d'œuvre, et le travailleur, qui offre sa force de travail contre rémunération.",
            ],
            mg: "Ny lalàna momba ny asa dia sampana lalàna miompana amin'ny fifandraisan'ny mpampiasa (employeur) sy ny mpiasa (travailleur). Avy amin'ny teny latinina «trepalium» (fitaovam-panazerana) ny hoe «travail», midika fa nifandray tamin'ny fijaliana taloha ny hevitry ny asa; taty aoriana kosa (taonjato 19) dia nanjary midika hoe asa mahavokatra manampy amin'ny fampandrosoana ara-toekarena.",
          },
          {
            id: 'p1c1s2',
            title: 'Définitions clés',
            articles: [],
            definitions: [
              { term: 'Le travail (Godelier)', fr: "Ensemble des manières inventées par l'homme pour agir sur son environnement naturel et en tirer les moyens de son existence sociale." },
              { term: 'Droit du travail', fr: "Ensemble des règles applicables aux relations individuelles et collectives entre employeurs privés et salariés ; il protège le salarié tout en tenant compte de la protection de l'emploi." },
            ],
            content: [
              "Le droit du travail ne s'applique en principe qu'au secteur privé salarié. En sont exclus : les travailleurs indépendants et les agents publics (soumis au droit public).",
            ],
            mg: "Ny lalàna momba ny asa dia mihatra amin'ny mpiasa ao amin'ny sehatra tsy miankina (privé) ihany. Tsy tafiditra ao anatin'izany ny mpiasa mahaleo tena (indépendants) sy ny mpiasan'ny fanjakana (fonctionnaires), izay lalàn'ny fanjakana no mifehy azy.",
          },
        ],
      },
      {
        id: 'p1c2',
        title: 'Ch.2 — Historique à Madagascar',
        sections: [
          {
            id: 'p1c2s1',
            title: 'Naissance et évolution',
            articles: [],
            definitions: [
              { term: 'Fanompoana', fr: "Forme « contractuelle » de relation de travail apparue au XIXe siècle dans la société malgache." },
              { term: 'Fanandevozana', fr: "Forme « statutaire » (esclavage) de relation de travail apparue à la même période." },
            ],
            content: [
              "Au XVIIe siècle, la structure clanique traditionnelle n'exigeait aucune forme de relation de travail organisée. Au XIXe siècle, avec une société plus complexe, apparaissent le fanompoana et la fanandevozana.",
              "Deux grandes périodes : (1) de la colonisation à la Seconde Guerre mondiale, marquée par l'abolition de l'esclavage en 1848 (remplacé par un « succédané ») ; (2) de la Seconde Guerre mondiale à nos jours, à partir de la conférence de Brazzaville de 1944, avec des réformes sociales : liberté du travail, repos hebdomadaire, création d'un corps de contrôle.",
            ],
            mg: "Tamin'ny taonjato faha-17, tsy nisy fifandraisan'asa voarindra satria fototra fokonolona fotsiny ny fiaraha-monina. Tamin'ny taonjato faha-19 kosa niseho ny «fanompoana» (endrika fifanarahana) sy ny «fanandevozana» (endrika sata). Vanim-potoana roa lehibe: 1) hatramin'ny fanjanahantany ka hatramin'ny Ady Lehibe II, nofoanana ny fanandevozana tamin'ny 1848; 2) nanomboka tamin'ny 1944 (Fihaonana Brazzaville) dia nisy fanavaozana ara-tsosialy: fahalalahana miasa, fitsaharana isan-kerinandro.",
          },
        ],
      },
      {
        id: 'p1c3',
        title: 'Ch.3 — Sources du droit du travail',
        sections: [
          {
            id: 'p1c3s1',
            title: 'Sources internationales',
            articles: [],
            definitions: [
              { term: 'OIT', fr: "Organisation Internationale du Travail, créée par le traité de Versailles (1919), pour unifier les règles essentielles et promouvoir la justice sociale dans le monde." },
              { term: 'Traité international', fr: "Accord conclu entre deux ou plusieurs États souverains (bilatéral ou multilatéral)." },
            ],
            content: [
              "L'OIT tente d'unifier certaines règles considérées comme essentielles afin de promouvoir la justice sociale par l'amélioration des conditions de vie et de travail.",
            ],
            mg: "Ny OIT (Fikambanana Iraisam-pirenena momba ny Asa), naorina tamin'ny 1919 (Fifanarahan'i Versailles), dia mikendry ny hampitovy ireo fitsipika lehibe momba ny asa manerantany mba hampiroborobo ny rariny ara-tsosialy.",
          },
          {
            id: 'p1c3s2',
            title: 'Sources étatiques',
            articles: [],
            definitions: [
              { term: 'Constitution', fr: "Texte fondamental qui organise les institutions et pouvoirs de l'État et garantit les droits et libertés fondamentales." },
              { term: 'Loi', fr: "Règle de droit écrite, générale et permanente, adoptée par le Parlement selon la procédure législative." },
              { term: 'Jurisprudence', fr: "Ensemble des décisions de justice ; source du droit du travail seulement quand la loi est obscure, absente ou ancienne." },
            ],
            content: [
              "Trois sources étatiques : la Constitution (texte suprême), la loi (votée par le Parlement) et la jurisprudence (décisions des tribunaux, source d'appoint quand la loi est insuffisante).",
            ],
            mg: "Loharanon-dalàna avy amin'ny fanjakana: 1) Lalàm-panorenana (Constitution) — lalàna fototra; 2) Lalàna (Loi) voafidin'ny Parlemanta; 3) Fitsarana mitohy (Jurisprudence) — mihatra rehefa tsy mazava na tsy misy ny lalàna.",
          },
          {
            id: 'p1c3s3',
            title: 'Sources professionnelles',
            articles: [],
            definitions: [
              { term: 'Usages / pratiques', fr: "Règles internes à l'entreprise créant des droits et devoirs pour l'employeur." },
              { term: 'Convention collective', fr: "Accord sur les conditions de travail, expression du droit des salariés à la négociation collective." },
              { term: 'Règlement intérieur', fr: "Document écrit par le chef d'entreprise fixant des obligations d'hygiène, sécurité et discipline, dans les limites fixées par le Code du travail." },
            ],
            content: [
              "Trois sources professionnelles : les usages, les conventions collectives / accords d'établissement, et le règlement intérieur.",
            ],
            mg: "Loharanon-dalàna avy amin'ny sehatra matihanina: ny fomba fanao (usages), ny fifanarahana iombonana (convention collective), ary ny fitsipiky ny orinasa (règlement intérieur).",
          },
        ],
      },
    ],
  },
  {
    id: 'p2',
    kind: 'partie',
    title: 'Partie II — Les relations individuelles de travail (le contrat de travail)',
    chapters: [
      {
        id: 'p2c1',
        title: 'Ch.1 — Notion de contrat de travail',
        sections: [
          {
            id: 'p2c1s1',
            title: 'Définitions : contrat, employeur, travailleur',
            articles: ['Art.3 al.1 CT', 'Art.2 CT'],
            definitions: [
              { term: 'Contrat de travail', fr: "Contrat par lequel le salarié exécute une prestation de travail en contrepartie d'une rémunération, sous le lien de subordination de l'employeur. C'est un accord de volontés qui « tient lieu de loi » aux parties." },
              { term: 'Employeur', fr: "Toute personne physique ou morale, quel que soit son statut, secteur ou nationalité, qui, assumant les risques financiers, engage, rémunère et/ou dirige le personnel (Art.3 al.1 CT)." },
              { term: 'Travailleur', fr: "Toute personne qui s'engage à mettre son activité professionnelle, moyennant rémunération, sous la direction et l'autorité d'une autre personne (Art.2 CT)." },
            ],
            content: [
              "Trois acteurs à distinguer clairement dans tout cas pratique : le contrat lui-même, l'employeur (qui assume le risque économique) et le travailleur (qui est subordonné).",
            ],
            mg: "Ny fifanarahan'asa (contrat de travail) dia fifanarahana ahafahan'ny mpiasa manatanteraka asa ho an'ny mpampiasa, miaraka amin'ny karama, ary eo ambanin'ny fifehezan'ny mpampiasa. Ny mpampiasa (employeur) no mizaka ny loza ara-bola sady manangana/mandoa karama/mitantana ny mpiasa. Ny mpiasa (travailleur) kosa dia manolotra ny asany eo ambanin'ny fifehezan'olon-kafa.",
          },
          {
            id: 'p2c1s2',
            title: "Les 3 éléments constitutifs du contrat de travail",
            articles: [],
            definitions: [
              { term: 'Prestation de travail', fr: "Objet nécessaire du contrat — peu importe la nature (physique, manuelle, intellectuelle). Implique obligation de non-concurrence, secret professionnel, discrétion." },
              { term: 'Rémunération', fr: "Contrepartie de la prestation : salaire de base, avantages en nature, primes, majorations légales ou conventionnelles." },
              { term: 'Lien de subordination', fr: "Exécution du travail sous l'autorité d'un employeur qui donne des ordres, contrôle l'exécution et sanctionne les manquements (Cass. soc., 13 nov. 1996)." },
            ],
            content: [
              "C'est le critère central des cas pratiques : pour qualifier une relation de « contrat de travail », il faut retrouver les 3 éléments cumulatifs — prestation, rémunération, subordination. En l'absence de subordination, on est hors du droit du travail (ex : indépendant, prestataire).",
            ],
            mg: "Singa telo tsy maintsy hita hilazana hoe misy «contrat de travail»: 1) fanaovana asa (prestation), 2) fandoavana karama (rémunération), 3) fifehezana (lien de subordination — ny mpampiasa no manome baiko sy mifehy). Raha tsy misy ilay fifehezana dia tsy azo lazaina hoe mpiasa ara-dalàna (ohatra: mpanao asa tsy miankina).",
          },
        ],
      },
      {
        id: 'p2c2',
        title: 'Ch.2 — Formation du contrat de travail',
        sections: [
          {
            id: 'p2c2s1',
            title: 'Conditions de fond',
            articles: ['Art.17 CT', 'Art.150 CT'],
            definitions: [
              { term: 'Consentement', fr: "Doit être exempt de vices : erreur, dol ou violence." },
              { term: 'Capacité', fr: "Aptitude à contracter ; sont exclus les mineurs non émancipés et les majeurs protégés. Âge minimum d'admission à l'emploi à Madagascar : 15 ans (convention OIT n°138, ratifiée le 31/05/2000)." },
              { term: 'Objet et cause', fr: "Doivent être licites, non contraires à l'ordre public ou aux bonnes mœurs." },
            ],
            content: [
              "L'Art.17 CT renvoie aux règles de droit commun des contrats : consentement, capacité, objet certain, cause licite.",
              "L'Art.150 CT interdit l'emploi des enfants de moins de 15 ans, sauf autorisation de l'inspecteur du travail, et à condition que les travaux ne nuisent pas à leur santé/développement.",
            ],
            mg: "Ny fepetra fototra (conditions de fond) araka ny Art.17 CT: fanekena (consentement) tsy misy fahadisoana/fitaka/herisetra, fahaizana manao fifanarahana (capacité — tsy azo atao amin'ny zaza tsy ampy taona), ary tanjona sy antony ara-dalàna (objet et cause licite). Ny taona latsaka indrindra hiasana any Madagasikara dia 15 taona (Art.150 CT).",
          },
          {
            id: 'p2c2s2',
            title: 'Conditions de forme (contrats nécessitant un écrit)',
            articles: ['Art.345 CT', 'Art.51 CT', 'Art.58 CT'],
            definitions: [
              { term: "Contrat d'apprentissage", fr: "Le chef d'établissement s'engage à donner une formation professionnelle méthodique à un apprenti, qui s'oblige à suivre les instructions. Écrit exigé à peine de nullité (Art.345 CT)." },
              { term: "Engagement à l'essai", fr: "Permet à l'employeur d'évaluer le salarié et au salarié d'apprécier le poste ; accord écrit précisant poste, durée, salaire, catégorie (Art.51 CT)." },
              { term: 'Travailleur déplacé', fr: "Travailleur appelé à s'installer durablement hors de sa résidence habituelle pour accomplir le travail convenu (Art.58 CT)." },
            ],
            content: [
              "Le contrat de travail est en principe consensuel (pas de forme imposée). Exception : trois contrats nécessitent un écrit — apprentissage, essai, travailleur déplacé.",
            ],
            mg: "Amin'ny ankapobeny dia tsy takiana ho an-tsoratra ny fifanarahan'asa (consensuel). Misy antokony telo mila an-tsoratra kosa: ny fifanarahana fianarana asa (apprentissage), ny fitsapana (essai), ary ny mpiasa afindra toerana (travailleur déplacé).",
          },
        ],
      },
      {
        id: 'p2c3',
        title: "Ch.3 — Exécution du contrat : droits & obligations",
        sections: [
          {
            id: 'p2c3s1',
            title: 'Obligations et droits du travailleur',
            articles: [],
            definitions: [],
            content: [
              "Obligation principale : fournir la prestation de travail de façon personnelle, consciencieuse et loyale.",
              "Droit principal : des conditions de travail qui respectent sa santé, sécurité et intégrité physique.",
            ],
            mg: "Adidin'ny mpiasa: manatanteraka ny asa amim-pahatsoram-po sy tsy mivadika. Zon'ny mpiasa: mahazo fepetra fiasana manaja ny fahasalamana, filaminana ary ny maha izy azy.",
          },
          {
            id: 'p2c3s2',
            title: 'Durée du travail et temps de repos',
            articles: ['Art.109 CT', 'Art.118 CT', 'Art.114 CT', 'Art.115 CT', 'Art.130 CT', 'Art.131 CT', 'Art.133 CT'],
            definitions: [
              { term: 'Durée légale', fr: "173,33 heures par mois ou 40 heures par semaine (Art.109 CT)." },
              { term: 'Travail de nuit', fr: "Travail effectué entre 22h et 5h du matin (Art.118 CT)." },
              { term: 'Repos hebdomadaire', fr: "Obligatoire, minimum 24 heures consécutives, en principe le dimanche (Art.114 CT)." },
              { term: 'Congé payé', fr: "2,5 jours ouvrables par mois de travail effectif ; maximum 30 jours ouvrables/an ; acquis après 12 mois de service (Art.130 CT), cumulable jusqu'à 3 ans." },
            ],
            content: [
              "Trois modes de répartition journalière : 8h/jour sur 5 jours ; 6h40/jour sur 6 jours ; répartition inégale sur 6 jours (max 8h/jour).",
              "Jours fériés (Décret n°2025-005 du 07/01/2025) : 1er janvier, 8 mars, 29 mars, lundi de Pâques, 1er mai, Ascension, lundi de Pentecôte, 26 juin, 15 août, 1er novembre, 25 décembre.",
              "Allocation de congé (Art.131 CT) : au moins 1/12 des salaires des 12 mois précédents. Indemnité compensatrice (Art.133 CT) si rupture avant la prise du congé.",
            ],
            mg: "Faharetan'ny asa ara-dalàna: 173,33 ora isam-bolana na 40 ora isan-kerinandro (Art.109 CT). Ny fitsaharana isan-kerinandro dia farafahakeliny 24 ora misesy, amin'ny alahady matetika (Art.114 CT). Ny fialan-tsasatra karamaina (congé payé) dia 2,5 andro isam-bolana niasana, azo raisina rehefa 12 volana niasana (Art.130 CT), ary azo hatao 30 andro isan-taona farafahabetsany.",
          },
          {
            id: 'p2c3s3',
            title: 'Égalité et non-discrimination',
            articles: ['Art.6 CT'],
            definitions: [
              { term: 'Discrimination', fr: "Traitement défavorable injustifié pour une cause illicite. Toute forme, directe ou indirecte, est interdite (Art.6 et suivants CT)." },
            ],
            content: [],
            mg: "Voarara ny fanavakavahana (discrimination) na mivantana na tsy mivantana, araka ny Art.6 CT.",
          },
          {
            id: 'p2c3s4',
            title: 'Le salaire',
            articles: ['Art.85 CT', 'Art.91 CT', 'Art.93 CT', 'Art.94 al.3 CT', 'Art.95 CT'],
            definitions: [
              { term: 'Salaire de base', fr: "Salaire brut : au temps (selon temps de travail) ou au rendement (selon quantité produite)." },
              { term: 'Salaires accessoires', fr: "Avantages en nature, primes, indemnités, gratification, pourboire." },
              { term: 'SME', fr: "Salaire minimum d'embauche — plancher légal en dessous duquel il est interdit de descendre, assurant un minimum vital (Art.85 CT)." },
            ],
            content: [
              "Modalités de paiement (Art.91, 93 CT) : en monnaie ayant cours légal (MGA), pendant les heures de travail, au siège de l'établissement.",
              "Délais de paiement (Art.94 al.3 CT) : au plus tard le 8e jour si paiement à la journée/semaine, le 20e si à la quinzaine, 8 jours après l'échéance si mensuel. Tout retard entraîne une majoration au taux d'intérêt légal.",
              "La preuve du paiement incombe à l'employeur : bulletin de paie obligatoire, en malagasy et/ou en français (Art.95 CT).",
              "Retenues autorisées : IRSA, CNAPS, OSTIE, acomptes, retenues logement/vivres, avances spéciales notifiées à l'inspection du travail, saisies judiciaires.",
            ],
            mg: "Ny karama dia tsy maintsy aloa amin'ny vola manan-kery ara-dalàna (MGA), amin'ny ora fiasana, ao amin'ny toeram-piasana. Fe-potoana fandoavana (Art.94 al.3 CT): 8 andro raha isan'andro/herinandro, 20 andro raha isan-kerinandro roa, 8 andro aorian'ny fifaranan'ny volana raha isam-bolana. Ny mpampiasa no tompon'andraikitra hanaporofo fa naloa ny karama (bulletin de paie — Art.95 CT).",
          },
        ],
      },
      {
        id: 'p2c4',
        title: 'Ch.4 — Modification et suspension du contrat',
        sections: [
          {
            id: 'p2c4s1',
            title: 'Modification du contrat',
            articles: ['Art.30 CT'],
            definitions: [
              { term: 'Modification non substantielle', fr: "Porte sur des conditions de travail ; peut être imposée unilatéralement par l'employeur. Refus injustifié = rupture imputable au travailleur." },
              { term: 'Modification substantielle', fr: "Porte sur un élément essentiel (déclassement, baisse de rémunération) ; nécessite l'accord du salarié. Refus valable ⇒ cessation des relations contractuelles." },
            ],
            content: [
              "Art.30 CT : en cas de changement dans la situation juridique de l'employeur (succession, vente, fusion...), tous les contrats en cours subsistent avec le nouvel employeur — principe du maintien des contrats.",
            ],
            mg: "Fanovana tsy lehibe (non substantielle): azon'ny mpampiasa aterina irery, ka raha tsy manaiky ny mpiasa dia mety hivadika ho fialàna heverina ho azy. Fanovana lehibe (substantielle — ohatra fampidinana anjara asa, fampihenana karama): ilaina ny fankatoavan'ny mpiasa. Raha misy fiovan'ny mpampiasa (varotra, fitambarana orinasa), maharitra ny fifanarahan'asa amin'ny mpampiasa vaovao (Art.30 CT).",
          },
          {
            id: 'p2c4s2',
            title: 'Suspension liée à l\'employeur',
            articles: ['Art.31 CT'],
            definitions: [
              { term: 'Chômage technique', fr: "Interruption collective du travail due à des causes conjoncturelles (accident matériel, sinistre, pénurie de matières premières...) (Art.31 al.8)." },
              { term: 'Mise à pied', fr: "Sanction disciplinaire pour faute grave du salarié, limitée dans le temps (8 à 15 jours en l'absence de règles conventionnelles, selon la jurisprudence)." },
            ],
            content: [
              "Autres causes liées à l'employeur (Art.31 CT) : fermeture pour départ sous les drapeaux, grève licite (al.10), réquisition d'emploi (al.11).",
            ],
            mg: "Antony fampijanonana ny fifanarahana noho ny amin'ny mpampiasa (Art.31 CT): fanakatonana orinasa noho ny fitondrana miaramila, chômage technique (fahatapahan'asa vokatry ny olana ara-teknika/toe-karena), fitokonana ara-dalàna (grève licite), fangatahana hiasa noho ny filan'ny fanjakana (réquisition), ary mise à pied (sazy noho ny fahadisoana lehibe, 8-15 andro raha tsy misy fepetra hafa).",
          },
          {
            id: 'p2c4s3',
            title: 'Suspension liée au salarié',
            articles: ['Art.31 CT', 'Art.143 CT', 'Art.134 CT'],
            definitions: [
              { term: 'Maladie du travailleur', fr: "Suspension max 6 mois (al.3) ; certificat médical à fournir dans les 5 jours." },
              { term: 'Maladie de l\'enfant', fr: "Max 2 mois consécutifs (al.4)." },
              { term: 'Maladie du conjoint', fr: "Max 15 jours consécutifs (al.5)." },
              { term: 'Maternité', fr: "14 semaines consécutives dont 8 après l'accouchement, prolongeable de 4 semaines en cas de complications (Art.143)." },
              { term: 'Paternité', fr: "3 jours de congé payés comme jours de travail effectif (Art.134 CT)." },
              { term: 'Détention préventive', fr: "Suspension pendant la détention ; réintégration obligatoire en cas de non-lieu/relaxe/acquittement. Si détention > 14 mois, l'employeur peut rompre (al.12)." },
            ],
            content: [
              "Autres causes : obligation militaire (al.2), compétition sportive nationale/internationale (al.6), fonction élective/publique — max un mandat (al.7), mise en disponibilité (al.13).",
              "Pour toutes ces suspensions à durée maximale : passé le délai, l'employeur peut rompre le contrat mais doit régler tous les droits du travailleur, dont le préavis.",
            ],
            mg: "Antony fampijanonana noho ny amin'ny mpiasa: aretin'ny mpiasa (6 volana farafahabetsany), aretin-janany (2 volana), aretin'ny vady (15 andro), fiterahana/maternité (14 herinandro), paternité (3 andro karamaina), fitanana am-ponja mandram-pitsarana (raha mihoatra ny 14 volana dia azon'ny mpampiasa tapahina ny fifanarahana). Rehefa tapitra ny fe-potoana dia azon'ny mpampiasa tapahina ny fifanarahana fa tsy maintsy aloany daholo ny zon'ny mpiasa (préavis anisan'izany).",
          },
        ],
      },
      {
        id: 'p2c5',
        title: 'Ch.5 — Cessation du CDI',
        sections: [
          {
            id: 'p2c5s1',
            title: 'Les 4 causes de rupture du CDI',
            articles: ['Art.35 CT'],
            definitions: [],
            content: [
              "Art.35 CT : le CDI est rompu pour 4 causes — (1) licenciement (fait de l'employeur), (2) démission (fait du travailleur), (3) accord des volontés des parties, (4) force majeure (appréciée par la juridiction compétente).",
            ],
            mg: "Antony efatra hahatapahan'ny CDI (Art.35 CT): 1) fandroahana (licenciement — avy amin'ny mpampiasa), 2) fialàna (démission — avy amin'ny mpiasa), 3) fifanarahan'ny roa tonta, 4) hery tsy azo an-tsaina (force majeure).",
          },
          {
            id: 'p2c5s2',
            title: 'La démission',
            articles: ['Art.43 CT'],
            definitions: [
              { term: 'Démission', fr: "Acte unilatéral par lequel le salarié prend l'initiative de la rupture du CDI. Volonté claire, certaine et non équivoque exigée par la jurisprudence — sinon requalification en licenciement injustifié." },
            ],
            content: [
              "Conditions : réservée au CDI, motif à indiquer, aucune forme imposée (orale ou écrite) — Art.43 CT.",
              "Effets : rupture définitive, préavis dû (sauf faute lourde de l'employeur), aucune indemnité sauf l'indemnité compensatrice de congés payés.",
            ],
            mg: "Ny fialàna (démission) dia asa ataon'ny mpiasa irery ihany hampitsaharana ny CDI. Tsy misy endrika voafaritry ny lalàna (azo atao am-bava na an-tsoratra — Art.43 CT), fa tsy maintsy mazava tsy misy fisalasalana ny sitrapo hiala, raha tsy izany dia mety hovana ho «licenciement injustifié». Vokany: mitohy ny préavis (raha tsy misy fahadisoana lehibe ny mpampiasa), tsy misy fampiononana afa-tsy ny indemnité compensatrice de congés payés.",
          },
          {
            id: 'p2c5s3',
            title: 'Le licenciement pour motif personnel',
            articles: ['Art.42 al.5 CT', 'Art.39 al.2 CT', 'Art.156 CT'],
            definitions: [
              { term: 'Licenciement disciplinaire', fr: "Fondé sur une faute grave ou lourde du salarié." },
              { term: 'Licenciement non disciplinaire', fr: "Fondé sur un fait non fautif mais rendant la relation impossible ; doit reposer sur une cause réelle et sérieuse." },
            ],
            content: [
              "Procédure pour travailleur simple : (1) notification écrite précisant les motifs (Art.42 al.5) ; (2) convocation à un entretien préalable au moins 3 jours ouvrables à l'avance ; (3) entretien où l'employeur indique les motifs et recueille les explications du salarié.",
              "Procédure pour travailleur protégé (délégué du personnel, délégué syndical, etc.) : soumise à la décision de l'inspecteur du travail (délai de 60 jours ouvrables) — Art.156 CT.",
              "Sanctions : le non-respect des formalités rend le licenciement irrégulier « à la forme » (Art.39 al.2). En cas de faute lourde, l'employeur doit aussi saisir l'inspecteur du travail avant de suspendre le contrat (Art.221 al.4-6).",
            ],
            mg: "Fizotry ny fandroahana ho an'ny mpiasa tsotra: 1) filazana an-tsoratra ny antony (Art.42 al.5), 2) fiantsoana hidinika mialoha (farafahakeliny 3 andro asa mialoha), 3) resadresaka izay ambaran'ny mpampiasa ny antony ary omen'ny mpiasa ny fanazavany. Ho an'ny mpiasa voaaro (délégué...), ny mpiheve ny asa (inspecteur du travail) no manapaka (Art.156 CT). Raha tsy voarespectra ireo fombafomba ireo dia heverina ho tsy ara-dalàna «amin'ny endriny» ny fandroahana (Art.39 al.2).",
          },
          {
            id: 'p2c5s4',
            title: 'Le licenciement pour motif économique',
            articles: ['Art.44 CT', 'Art.45 CT'],
            definitions: [
              { term: 'Licenciement économique', fr: "Provoqué par des difficultés économiques, mutations technologiques ou motifs d'organisation entraînant suppression de poste (Art.44 CT). Peut être collectif ou individuel." },
            ],
            content: [
              "Procédure (Art.45 CT) : consultation du Comité d'Entreprise / délégués du personnel (motifs, situation financière, plan de redressement, liste du personnel concerné, priorité de réembauche), puis saisine de l'inspecteur du travail.",
            ],
            mg: "Ny fandroahana noho ny antony ara-toekarena (licenciement économique) dia vokatry ny olana ara-bola, fiovan-teknolojia, na antony ara-pandaminana mitarika famongorana toeran'asa (Art.44 CT). Tsy maintsy misy fanadihadiana amin'ny solontenan'ny mpiasa sy ny mpiheve ny asa alohan'ny hanatanterahana azy io (Art.45 CT).",
          },
          {
            id: 'p2c5s5',
            title: 'Cause réelle et sérieuse / licenciement abusif',
            articles: [],
            definitions: [
              { term: 'Cause réelle et sérieuse', fr: "Réelle : les faits invoqués sont précis et existants. Sérieuse : les faits sont suffisamment graves pour justifier la rupture." },
              { term: 'Licenciement abusif', fr: "Rupture sans cause réelle et sérieuse ⇒ ouvre droit à indemnités + dommages-intérêts au moins égaux aux rémunérations dues jusqu'au terme du contrat." },
              { term: 'Licenciement légitime', fr: "Fondé sur un motif valable et justifié par la loi (faute grave ou lourde du salarié)." },
            ],
            content: [
              "C'est LE point de discussion classique en cas pratique : qualifier si le licenciement repose sur une cause réelle ET sérieuse, sinon il est abusif.",
            ],
            mg: "Antony marina sy lehibe (cause réelle et sérieuse): marina = misy tokoa ny fahadisoana; lehibe = ampy ho fototry ny fandroahana. Raha tsy misy izany dia heverina ho «licenciement abusif» ka mahazo onitra sy indemnité ny mpiasa.",
          },
          {
            id: 'p2c5s6',
            title: 'Le préavis',
            articles: ['Décret 2007-009'],
            definitions: [
              { term: 'Préavis', fr: "Obligation pour le travailleur ou l'employeur d'aviser l'autre partie de sa décision de mettre fin au CDI (Décret 2007-009)." },
            ],
            content: [
              "Durée variable selon l'ancienneté et le groupe professionnel (voir tableau du décret) — de 1 jour (moins de 8 jours d'ancienneté, groupe 1) jusqu'à 6 mois (plus de 5 ans, groupe 5).",
              "Pendant le préavis : le travailleur a droit à un jour de liberté par semaine (globalisé ou fractionné) ; l'employeur doit délivrer une attestation d'emploi provisoire (Art.38 al.2 CT).",
            ],
            mg: "Ny préavis dia adidin'ny mpiasa na ny mpampiasa hampandre ny ankilany fa hijanona ny CDI. Miovaova araka ny taom-piasana sy ny sokajin'asa ny faharetany. Mandritra ny préavis, manana zo hiala andro iray isan-kerinandro ny mpiasa, ary tsy maintsy manome taratasy fanamarinana asa vonjimaika (attestation d'emploi provisoire) ny mpampiasa.",
          },
        ],
      },
      {
        id: 'p2c6',
        title: 'Ch.6 — CDD et engagement à l\'essai',
        sections: [
          {
            id: 'p2c6s1',
            title: 'Le contrat à durée déterminée (CDD)',
            articles: ['Art.23 CT', 'Art.24 CT', 'Art.25 CT', 'Art.62 CT', 'Art.66 CT'],
            definitions: [
              { term: 'CDD', fr: "Contrat caractérisé par un terme fixé à l'avance (date ou événement certain) — Art.23 CT." },
            ],
            content: [
              "Recours strictement limité (Art.24) : surcroît extraordinaire d'activité, travaux urgents de sécurité, remplacement temporaire (Art.62 — max 1 an), travail saisonnier (Art.66). Interdit de pourvoir durablement un emploi permanent.",
              "Forme : écrit obligatoire à peine de nullité — le défaut d'écrit ouvre droit à requalification en CDI (Art.23 al.3).",
              "Durée : minimum 1 mois, maximum 2 ans (Art.25 CT). Renouvelable 2 fois maximum, sans dépasser 6 ans au total.",
              "Requalification en CDI : si les conditions du CDD ne sont pas remplies, si aucune partie ne manifeste sa volonté de cesser après le terme, ou pour les journaliers occupés au même poste 6 mois consécutifs (≥20 jours/mois).",
              "Rupture anticipée injustifiée (ni force majeure, ni faute lourde) = présumée abusive → dommages-intérêts.",
            ],
            mg: "Ny CDD dia fifanarahana manam-petra-potoana (Art.23 CT), voafetra ny fampiasana azy io (Art.24): fitomboan'asa tampoka, asa maika mikasika ny filaminana, fisoloana vonjimaika (1 taona farafahabetsany), asa vanim-potoana. Tsy maintsy an-tsoratra izy io raha tsy izany dia azo ovana ho CDI (Art.23 al.3). 1 volana ka hatramin'ny 2 taona ny faharetany (Art.25), azo havaozina 2 heny farafahabetsany, tsy mihoatra 6 taona.",
          },
          {
            id: 'p2c6s2',
            title: "L'engagement à l'essai",
            articles: ['Art.52 CT', 'Art.53 CT', 'Art.54 CT', 'Art.55 CT', 'Art.56 CT', 'Art.57 CT'],
            definitions: [
              { term: "Période d'essai", fr: "Permet à l'employeur d'évaluer les compétences du salarié et au salarié d'apprécier le poste." },
            ],
            content: [
              "Forme : écrit obligatoire (poste, durée, salaire, catégorie) — à défaut, réputé CDI (Art.52 CT). Le salarié à l'essai bénéficie des mêmes conditions de travail que les confirmés (Art.54 CT).",
              "Durée max 6 mois, renouvelable une fois (Art.53 al.2) — variable selon le groupe professionnel (3 mois pour groupes 1-3, 4 mois groupe 4, 6 mois groupe 5).",
              "Rupture (Art.55 CT) : sans préavis ni indemnité, sauf clause contraire. L'inspecteur du travail peut constater les abus (Art.57).",
              "Suspension pour maladie (Art.56) : l'essai est prorogé de la durée équivalente à la suspension.",
            ],
            mg: "Ny fitsapana (essai) dia tsy maintsy an-tsoratra (toerana, faharetana, karama, sokajy), raha tsy izany dia heverina ho CDI (Art.52 CT). 6 volana farafahabetsany, azo havaozina indray mandeha (Art.53 al.2), miovaova araka ny sokajin'asa. Azo tapahina tsy misy préavis na indemnité (Art.55 CT), afa-tsy raha misy fifanarahana hafa.",
          },
        ],
      },
      {
        id: 'p2c7',
        title: 'Ch.7 — Effets de la cessation & litiges',
        sections: [
          {
            id: 'p2c7s1',
            title: 'Documents de fin de contrat',
            articles: ['Art.42 al.2 CT', 'Art.95 CT'],
            definitions: [
              { term: 'Certificat de travail', fr: "Document délivré obligatoirement par l'employeur à la fin du contrat, sans exception (même en cas de faute du salarié)." },
              { term: 'Solde de tout compte', fr: "Document inventoriant les sommes versées à la rupture ; établi en double exemplaire, remis sans délai (Art.42 al.2 CT)." },
            ],
            content: [
              "Le travailleur reste tenu, pendant le contrat, de ne pas concurrencer son employeur — mais cette obligation ne survit pas à la rupture (principe de la liberté du travail et d'entreprendre) : toute clause de non-concurrence post-contractuelle est nulle.",
            ],
            mg: "Rehefa mifarana ny fifanarahana, tsy maintsy manome «certificat de travail» ny mpampiasa (na inona na inona antony nampitsahatra), ary «solde de tout compte» (fitanisana ny vola aloa). Ny fandrarana tsy hifanandrina amin'ny mpampiasa (non-concurrence) dia tsy maharitra aorian'ny fifarahan'ny fifanarahana — foana raha misy izany fepetra izany.",
          },
          {
            id: 'p2c7s2',
            title: 'Litiges individuels',
            articles: ['Art.262 CT', 'Art.275 CT'],
            definitions: [
              { term: 'Procédure inspection du travail', fr: "Tout salarié/employeur peut demander à l'inspection du travail de régler le litige à l'amiable (Art.262 CT). Débouche sur PV de conciliation, conciliation partielle, non-conciliation ou carence." },
            ],
            content: [
              "Compétence juridictionnelle (Art.275 CT) : le demandeur choisit entre le tribunal de sa résidence à Madagascar ou celui du lieu de travail.",
            ],
            mg: "Azo atao ny mangataka amin'ny mpiheve ny asa (inspection du travail) hamaha ara-pihavanana ny olana (Art.262 CT). Raha tsy vita ara-pihavanana, ny fitsarana mahazo antoka amin'ny toeram-ponenan'ny mpiasa na amin'ny toeram-piasana no mizaka ny raharaha (Art.275 CT).",
          },
          {
            id: 'p2c7s3',
            title: 'Litiges collectifs : grève et lock-out',
            articles: ['Art.296 al.2 CT', 'Art.300 CT', 'Art.301 CT', 'Art.302 CT', 'Art.210 CT'],
            definitions: [
              { term: 'Grève', fr: "Arrêt complet, concerté et collectif du travail pour obtenir satisfaction de revendications professionnelles (Art.296 al.2 CT). Licite = suspend le contrat ; illicite = licenciement possible sans indemnité." },
              { term: 'Lock-out', fr: "Fermeture de tout ou partie de l'entreprise par l'employeur, à l'occasion d'une grève (Art.301 CT). Licite = suspend le contrat et dispense l'employeur du salaire ; illicite = l'employeur doit payer les salaires dus." },
            ],
            content: [
              "Procédure de règlement des conflits collectifs (Art.210 CT) : négociation (obligatoire, amiable) → médiation (tiers neutre) → arbitrage (décision contraignante d'un tiers).",
            ],
            mg: "Ny fitokonana (grève) dia fijanonan'asa iraisana sy voarindra hitakiana zavatra tsy voaray (Art.296 al.2 CT) — ara-dalàna raha manaraka ny fombafomba, tsy ara-dalàna raha tsy izany (azo esorina tsy misy indemnité ny mpitokona). Ny lock-out kosa dia fanakatonan'ny mpampiasa ny orinasa noho ny fitokonana. Fizotry ny famahana olana iombonana (Art.210 CT): fifampiraharahana → fanelanelanana → fitsarana am-panelanelanana (arbitrage).",
          },
        ],
      },
    ],
  },
];

// Aplatit toutes les sections pour recherche / navigation facile
export const allSections = course.flatMap((partie) =>
  partie.chapters.flatMap((ch) =>
    ch.sections.map((s) => ({ ...s, partieId: partie.id, partieTitle: partie.title, chapterId: ch.id, chapterTitle: ch.title }))
  )
);
