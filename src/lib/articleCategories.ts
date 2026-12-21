// Kept apart from articles.ts, which reads the file system, so that client
// components can import the theme labels.

/** Thèmes du guide, dans l'ordre des filtres de la page /guide. */
export const articleCategories = {
  reglementation: 'Réglementation',
  controles: 'Contrôles et entretien',
  modeles: 'Modèles et outils',
  actualites: 'Actualités',
} as const

export type ArticleCategory = keyof typeof articleCategories
