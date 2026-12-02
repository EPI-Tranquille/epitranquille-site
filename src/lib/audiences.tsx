/**
 * Publics d'EPI Tranquille : source unique pour la page /pour-qui (cartes
 * détaillées) et la section « Pour qui ? » de la home.
 */

type IconProps = React.ComponentPropsWithoutRef<'svg'>

export function OutlineIcon({ d, ...props }: IconProps & { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d={d}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export const audienceIcons = {
  instructor:
    'M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z',
  mountain: 'M2.25 20.25 9 7.5l4.5 8.25 2.25-3.75 6 8.25H2.25ZM9 7.5l1.5 2.75',
  club: 'M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z',
  institution:
    'M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0 0 12 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75Z',
  university:
    'M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5',
  rescue:
    'M12 3l7.5 3v5.25c0 4.5-3.15 8.4-7.5 9.75-4.35-1.35-7.5-5.25-7.5-9.75V6L12 3ZM12 8.25v6M9 11.25h6',
  park: 'M12 2.25 17.25 9.75h-3l4.5 6.75H5.25l4.5-6.75h-3L12 2.25ZM12 16.5v5.25',
  check: 'm4.5 12.75 6 6 9-13.5',
  arrow: 'M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3',
}

export type Audience = {
  id: string
  name: string
  icon: keyof typeof audienceIcons
  /** Libellé court pour la home et les liens rapides. */
  shortName: string
  tags: string[]
  pain: string
  benefit: string
}

export const audiences: Audience[] = [
  {
    id: 'moniteurs',
    shortName: 'Moniteur·rices et encadrant·es',
    name: 'Moniteur·rices et encadrant·es diplômé·es',
    icon: 'instructor',
    tags: [
      'BE, DEJEPS, DESJEPS, CQP',
      'Escalade',
      'Canyoning',
      'Spéléologie',
      'Via ferrata',
    ],
    pain: 'Vous tenez votre registre EPI sur un tableur, vous perdez du temps à recopier les numéros de série et date de fabrication ? Vous trouvez que gérer un registre EPI est une corvée ? À la fin de saison vous perdez du temps à tout contrôler ?',
    benefit:
      "Ajoutez vos EPI en quelques clics depuis notre base de données, scannez les numéros de série, accélérez le contrôle de vos EPI via l'application mobile et exportez votre registre en PDF en cas de contrôle sur le terrain.",
  },
  {
    id: 'guides',
    shortName: 'Guides de haute montagne',
    name: 'Guides de haute montagne',
    icon: 'mountain',
    tags: ['Alpinisme', 'Cascade de glace', 'Ski de randonnée'],
    pain: 'Piolets, broches à glace et crampons sont aussi des EPI !',
    benefit:
      "Nous avons pensé à tout, la base de données EPI Tranquille contient aussi le matos d'alpinisme. Vous pouvez même ajouter les DVA pour leur suivi.",
  },
  {
    id: 'clubs',
    shortName: 'Clubs et salles d’escalade',
    name: 'Clubs et salles d’escalade',
    icon: 'club',
    tags: ['Structures associatives', 'Salles commerciales'],
    pain: 'Plusieurs bénévoles ou salarié·es interviennent sur le parc EPI, le volume de matériel est important, et centraliser les contrôles devient vite compliqué. Le suivi des EPI est difficile à effectuer entre chaque sortie club ?',
    benefit:
      "Invitez plusieurs utilisateurs à gérer un même parc EPI, contrôlez par lot en quelques minutes, et démarrez rapidement grâce à l'import de votre registre Excel existant. Consignez les prêts et retours des EPI de votre club après chaque sortie : vous avez ainsi un historique précis de l'utilisation de chaque EPI.",
  },
  {
    id: 'collectivites',
    shortName: 'Collectivités et fédérations',
    name: 'Collectivités et fédérations',
    icon: 'institution',
    tags: [
      'Bases de loisirs',
      'Collectivités territoriales',
      'Fédérations sportives',
    ],
    pain: "Plusieurs sites, plusieurs équipes, des audits réguliers à préparer : il vous faut une vision d'ensemble fiable sur l'intégralité de votre parc EPI.",
    benefit:
      "Gérez plusieurs parcs EPI illimités, un nombre d'utilisateurs élargi et bénéficiez d'un support prioritaire par e-mail et téléphone avec la formule Entreprise.",
  },
  {
    id: 'universites',
    shortName: 'Universités, écoles et SUAPS',
    name: 'Universités, écoles et SUAPS',
    icon: 'university',
    tags: [
      'SUAPS',
      'UFR STAPS',
      'Grandes écoles',
      'Lycées et sections sportives',
    ],
    pain: "Le matériel passe chaque semaine entre les mains de dizaines d'étudiant·es, les enseignant·es et vacataires se succèdent, et l'établissement doit pouvoir justifier à tout moment du suivi de ses EPI.",
    benefit:
      "Partagez un même parc EPI entre toute l'équipe pédagogique, tracez les prêts aux étudiant·es, contrôlez par lot avant chaque cycle et présentez un registre PDF à jour lors d'un audit ou d'un accident.",
  },
  {
    id: 'secours',
    shortName: 'Organismes de secours',
    name: 'Organismes de secours',
    icon: 'rescue',
    tags: ['PGHM', 'CRS Montagne', 'SDIS', 'GRIMP / SMO'],
    pain: "Cordes, harnais, descendeurs et brancards sont soumis à rude épreuve en intervention, partagés entre équipes et unités : la moindre faille de traçabilité n'est pas une option.",
    benefit:
      "Une fiche de vie pour chaque EPI avec l'historique de ses contrôles et de ses utilisations, des alertes avant chaque échéance, et un parc EPI par unité ou par centre pour garder une vision claire, même en rotation d'équipe.",
  },
  {
    id: 'pah',
    shortName: 'Parcours acrobatiques (PAH) et via ferrata',
    name: 'PAH — Parcours Acrobatiques en Hauteur et Via Ferrata',
    icon: 'park',
    tags: ['Accrobranche', 'Parcs aventure', 'Location de kits via ferrata'],
    pain: 'Baudriers, longes, poulies... vous devez contrôler des EPI chaque jour. Le matériel est beaucoup sollicité.',
    benefit:
      "Le contrôle par lot et les alertes de contrôle périodique paramétrables vous permettent de garder une longueur d'avance sur vos échéances, sans y passer vos journées.",
  },
]
