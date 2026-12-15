# SEO : ce qui est en place et ce qui reste à faire hors du code

## En place dans le site

| Sujet | Où |
| --- | --- |
| Organisation, site, application web + applications iOS/Android (JSON-LD) | `src/lib/seo.ts`, `src/app/(main)/page.tsx` |
| Fil d'Ariane (BreadcrumbList) sur les pages intérieures | `breadcrumbSchema()` dans `src/lib/seo.ts` |
| FAQ (FAQPage), réponses présentes dans le HTML même repliées | `src/components/Faqs.tsx` |
| Une page par vidéo + VideoObject + sitemap vidéo | `src/app/(main)/tutoriels/[slug]`, `src/lib/tutorials.ts` |
| Sitemap images (captures d'écran de l'accueil) | `src/app/sitemap.ts` |
| `max-image-preview:large`, `max-video-preview`, `max-snippet` | `src/app/layout.tsx` |
| Tarifs et footer rendus côté serveur (lisibles sans JavaScript) | `src/components/Pricing.tsx`, `Footer.tsx` |
| Résumé pour les assistants IA | `/llms.txt` (`src/app/llms.txt/route.ts`) |
| Guides « durée de vie des EPI » et « gestion / contrôle des EPI » | `src/app/(main)/blog/` |
| Page SNAPEC enrichie + FAQ dédiée | `src/app/(main)/snapec/page.tsx` |
| Modèle de registre EPI à télécharger (Excel) | `public/modele-registre-epi.xlsx` |
| Fiche Google Business Profile dans `sameAs` | `googleBusinessProfileUrl` dans `src/lib/seo.ts` |

### À faire vivre dans le code

- **Chaque nouveau profil officiel** (fiche Google, LinkedIn, Facebook,
  Instagram…) : l'ajouter à `sameAs` dans `src/lib/seo.ts`.
- **Note des applications** : dès qu'il y a de vrais avis sur l'App Store /
  le Play Store, renseigner `appRating` dans `src/lib/seo.ts`. C'est la
  condition pour que Google affiche le résultat enrichi « application »
  (étoiles, prix). Ne jamais inventer ni laisser vieillir la note.
- **Chaque nouvelle vidéo** : l'ajouter dans `src/lib/tutorials.ts` avec un
  `slug`, une `publishedAt`, une `duration` et si possible une `transcript`.
- **Modèle de registre EPI** (`public/modele-registre-epi.xlsx`, en place
  et lié depuis les articles « registre EPI » et « import Excel ») : copie
  du modèle d'import de l'app (`public/modele-import-epi.xlsx` dans le dépôt
  `epitranquille`, généré par `docs/templates/build_import_template.py`).
  Le recopier ici à chaque modification du modèle de l'app, en gardant le
  même nom de fichier : l'adresse est référencée.
- **Un article par requête visée** : le blog est le meilleur levier pour
  « durée de vie EPI », « contrôle EPI », « registre EPI », « fiche de vie
  EPI », « EPI canyoning », « EPI spéléo »… Penser au champ `updated` quand
  un article est revu.

## 1. Google Search Console : fait

Propriété validée et sitemap envoyé. Reste à faire vivre :

- après chaque nouvelle page importante (article, vidéo), « Inspection de
  l'URL » → « Demander une indexation », et vérifier le balisage dans le
  [test des résultats enrichis](https://search.google.com/test/rich-results) ;
- suivre les rapports **Améliorations** (fil d'Ariane, vidéos, FAQ,
  applications) et **Performances** (requêtes « snapec », « registre epi »,
  « durée de vie epi »…).

Si ce n'est pas encore fait, faire de même dans **Bing Webmaster Tools**
(import direct depuis Search Console) : Bing alimente ChatGPT Search et
Copilot.

## 2. Fiche Google Business Profile : en ligne, il manque des avis

- Fiche : <https://share.google/iJMflkMO2LzhIRyss>, déjà dans `sameAs`
  (`googleBusinessProfileUrl` dans `src/lib/seo.ts`).
- **Avis (prioritaire)** : la fiche n'en a pas encore assez. Envoyer le lien
  court « Demander des avis » (fourni dans la fiche) aux utilisateurs
  satisfaits : adhérent·es SNAPEC, clubs, salles, moniteur·ices déjà
  inscrit·es. L'ajouter dans les mails de bienvenue / de suivi et le
  proposer de vive voix après une formation. Répondre à chaque avis.
  Interdit par Google : offrir une contrepartie, ou filtrer pour ne
  solliciter que les avis positifs.
- **Entretien** : un post par nouvel article ou nouvelle vidéo ; tutoriels
  en vidéo (30 s à 2 min) ; photos réelles de contrôles d'EPI sur le
  terrain (elles comptent plus que les visuels marketing) ; mettre à jour
  services, produits et tarifs s'ils changent.
- Rappel des règles : nom `EPI Tranquille` exactement, sans mot-clé ajouté ;
  adresse masquée (établissement de service, zone desservie).

## 3. Apparaître sur « snapec », « gestion epi », « durée de vie epi »…

- **Liens entrants** : c'est le facteur le plus important. Demander :
  - au SNAPEC un lien vers `https://epitranquille.com/snapec` depuis sa page
    « Gestion de mes EPI » et sa page partenaires (avec le texte « registre
    EPI » ou « EPI Tranquille ») ;
  - au SNPSC, à la FFCAM, aux comités départementaux, aux salles et clubs
    utilisateurs une mention avec lien ;
  - des articles invités dans la presse spécialisée (Grimper, Vertical,
    sites de canyoning et de spéléo).
- **Une requête = une page** (ne pas créer deux pages sur le même sujet,
  elles se concurrenceraient) :

  | Requête | Page |
  | --- | --- |
  | « logiciel registre epi », « logiciel gestion epi » | accueil `/` |
  | « registre epi », « registre epi obligatoire » | `/blog/pourquoi-registre-epi-obligatoire` (guide de référence, URL d'origine conservée) |
  | « gestion epi », « gestion des epi », « contrôle epi » | `/blog/gestion-controle-epi` |
  | « modèle registre epi », « registre epi excel » | `/blog/import-excel-vers-registre-numerique` |
  | « durée de vie epi » | `/blog/duree-de-vie-epi` |
  | « snapec » | `/snapec` |

  Les liens internes vers ces pages utilisent la requête comme texte
  (« registre EPI », « gestion des EPI »…), notamment dans le pied de page.
- **YouTube** : titres et descriptions des vidéos avec les mots-clés
  (« registre EPI », « contrôle EPI ») et un lien vers la page
  `/tutoriels/...` correspondante en première ligne de description.
- **App Store / Play Store** : sous-titre et description courte avec
  « registre EPI », « contrôle EPI », « escalade », « canyoning ».

## 4. Résultats IA (AI Overviews, ChatGPT, Perplexity, Claude…)

- Le contenu important est maintenant dans le HTML (tarifs, FAQ, footer) :
  les robots IA n'exécutent généralement pas le JavaScript.
- `/llms.txt` résume l'offre ; le mettre à jour si les tarifs ou
  fonctionnalités changent (il est généré à partir des articles et vidéos,
  mais le bloc « L'essentiel » est écrit à la main).
- `robots.ts` autorise tous les robots, IA compris. Pour exclure un robot
  d'entraînement précis (ex. `GPTBot`, `Google-Extended`) sans perdre la
  visibilité dans les réponses, ajouter une règle `disallow` pour lui seul.
- Les assistants citent les sources qui donnent des réponses courtes,
  factuelles et datées : garder le format « En bref » en tête des guides
  et les FAQ à jour.
- Être cité ailleurs (SNAPEC, forums, Reddit, presse) pèse autant que le
  site lui-même dans les réponses IA.

## 5. Résultats enrichis : ce qui n'est pas applicable

- **Produit (Product / fiche marchand)** : réservé aux biens vendus ; un
  logiciel par abonnement doit utiliser `SoftwareApplication` (en place).
  Le déclarer en `Product` est contraire aux consignes de Google.
- **FAQ** : depuis 2023, Google n'affiche plus les FAQ enrichies que pour
  les sites gouvernementaux et de santé. Le balisage reste utile pour les
  moteurs IA et Bing.
- **Avis / étoiles sur l'organisation** : interdits pour les avis publiés
  par l'entreprise elle-même sur son site.
