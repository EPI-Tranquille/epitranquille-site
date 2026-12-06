import { Container } from '@/components/Container'
import { type Metadata } from 'next'

import { pageMetadata } from '@/lib/seo'
import Link from 'next/link'

export const metadata: Metadata = pageMetadata({
  title: 'Politique de confidentialité',
  description:
    'Politique de confidentialité d’EPI Tranquille : données collectées, finalités, durée de conservation et vos droits (RGPD).',
  path: '/politique-confidentialite',
})

export default function PolitiqueConfidentialite() {
  return (
    <section
      // id="secondary-features"
      // aria-label="Features for building a portfolio"
      className="pt-12 pb-20 sm:pt-16 sm:pb-32"
    >
      <Container>
        <h1 className="text-center text-3xl font-medium tracking-tight text-gray-900">
          Politique de confidentialité
        </h1>
        <div className="custom-typography">
          <p className="text-center text-sm">En vigueur au 06/12/2026</p>
          <p>
            Chez EPI Tranquille nous sommes soucieux des droits des individus,
            notamment au regard des traitements automatisés et dans une volonté
            de transparence avec ses clients, nous avons mis en place une
            politique reprenant l’ensemble de ces traitements, des finalités
            poursuivies par ces derniers ainsi que des moyens d’actions à la
            disposition des individus afin qu’ils puissent au mieux exercer
            leurs droits.&nbsp;
          </p>

          <p>
            La présente politique d’utilisation des données personnelles est
            faite conformément aux dispositions de la Loi n°78-17 du 6 janvier
            1978 (dite « Loi informatique et libertés » ou « LIL ») et du
            Règlement Général sur la protection des Données Personnelles (« RGDP
            ») n°2016/679.
          </p>
          <p></p>
          <p>
            Pour toute information complémentaire sur la protection des données
            personnelles, nous vous invitons à consulter le site :{' '}
            <a
              target="_blank"
              rel="noopener noreferrer nofollow"
              href="https://www.cnil.fr/"
            >
              https://www.cnil.fr/
            </a>
          </p>
          <h2>Services concernés</h2>
          <p>
            La politique de confidentialité s’applique à l’ensemble des services
            fournis par EPI Tranquille à savoir :
          </p>
          <ul>
            <li>
              le site disponible à l’url <Link href="/">epitranquille.com</Link>
              , ci-après le “Site”
            </li>
            <li>
              l’application web disponible à l’url{' '}
              <a
                target="_blank"
                rel="noopener noreferrer nofollow"
                href="http://app.epitranquille.com"
              >
                app.epitranquille.com
              </a>{' '}
              et l’application mobile “EPI Tranquille” disponible sur le Play
              Store et l’Apple Store, ci-après l’ “Application”
            </li>
          </ul>
          <p>ci-après les “Services”.</p>
          <p></p>
          <p>
            Sauf mention explicite contraire, les sections ci-dessous
            s’appliquent au Site et à l’Application.
          </p>
          <h2>Identité de l’organisme responsable du traitement des données</h2>
          <p>
            La société Samuel Girardin, domiciliée 11 rue fondère 13004
            Marseille et immatriculée au RNE sous le numéro 822551941
            représentée par Samuel Girardin, ci-après, “Le Responsable”.
          </p>
          <p></p>
          <p>
            En cas de questions sur l’utilisation de vos données personnelles
            sur notre Site ou notre Application, vous pouvez nous contacter par
            e-mail à l’adresse :{' '}
            <a
              target="_blank"
              rel="noopener noreferrer nofollow"
              href="mailto:data@epitranquille.com"
            >
              data@epitranquille.com
            </a>
          </p>
          <h2>Personnes concernées</h2>
          <p>
            Les personnes concernées par les traitements sont les utilisateurs
            des différents services (Site et Application) que ces derniers aient
            créé un compte sur l’Application ou non. Elles sont désignées
            ci-après les “Utilisateurs”.
          </p>
          <h2>Collecte et protection des données</h2>
          <p>
            Une donnée à caractère personnel désigne toute information
            concernant une personne physique identifiée ou identifiable
            (personne concernée) ; est réputée identifiable une personne qui
            peut être identifiée, directement ou indirectement, notamment par
            référence à un nom, un numéro d'identification ou à un ou plusieurs
            éléments spécifiques, propres à son identité physique,
            physiologique, génétique, psychique, économique, culturelle ou
            sociale.
          </p>
          <p>
            Le Responsable assure aux Utilisateurs une collecte et un traitement
            des données personnelles dans le respect de la vie privée
            conformément à la loi n°78-17 du 6 janvier 1978 relative à
            l'informatique, aux fichiers aux libertés et dans le respect de la
            règlementation applicable en matière de traitement des données à
            caractère personnel conformément au règlement (UE) 2016/679 du
            Parlement européen et du Conseil du 27 avril 2016 (ci-après,
            ensemble, la "Règlementation applicable en matière de protection des
            Données à caractère personnel").
          </p>
          <p>
            Les informations personnelles pouvant être recueillies sur le Site
            ou l’Application sont utilisées pour le fonctionnement ou
            l’amélioration des services, ou pour des besoins de promotions ou de
            communication avec les Utilisateurs uniquement.
          </p>
          <h3>Site</h3>
          <p>
            Les données personnelles collectées sur le Site sont les suivantes :
          </p>
          <ul>
            <li>
              adresse e-mail (lors de l’inscription à la newsletter OU la
              communication sur le lancement)
            </li>
          </ul>
          <h3>Application</h3>
          <p>
            Les données personnelles collectées via l’Application (version web
            ou mobile) sont les suivantes :
          </p>
          <p>Lors de l’inscription :</p>
          <ul>
            <li>nom et prénom ;</li>
            <li>adresse e-mail ;</li>
            <li>numéro de téléphone (facultatif) ;</li>
            <li>
              statut d'utilisateur (particulier, pro, association, collectivité,
              structure privée) ;
            </li>
            <li>adhésion active au SNAPEC, SNPSC ou à la FFCAM ;</li>
            <li>
              données financières : dans le cadre du paiement des abonnements
              payants proposés sur l’Application.
            </li>
          </ul>
          <h2>Finalités des données collectées par le Site</h2>
          <p>
            Les données personnelles collectées auprès des Utilisateurs ont pour
            objectif la mise à disposition des services du Site, leur
            amélioration et le maintien d'un environnement sécurisé. Plus
            précisément, les utilisations sont les suivantes :
          </p>
          <p></p>
          <ul>
            <li>gestion du fonctionnement et optimisation du Site ;</li>
            <li>mise en oeuvre d'une assistance pour les Utilisateurs ;</li>
            <li>
              prévention et détection des fraudes, malwares (logiciels
              malveillants) et gestion des incidents de sécurité ;
            </li>
            <li>
              envoi de newsletter d’information pour les Utilisateurs qui se
              sont inscrits à la newsletter ;
            </li>
            <li>analyse statistique.</li>
          </ul>
          <h2>Finalités des données collectées par l’Application</h2>
          <p>
            Les données personnelles collectées auprès des Utilisateurs ont pour
            objectif la mise à disposition des services de l’Application, leur
            amélioration et le maintien d'un environnement sécurisé. La base
            légale des traitements est&nbsp; l’exécution du contrat entre
            l’utilisateur et l’Application. Plus précisément, les utilisations
            sont les suivantes :
          </p>
          <ul>
            <li>
              accès et utilisation de l’Application par les Utilisateurs ;
            </li>
            <li>
              gestion du fonctionnement et optimisation de l’Application ;
            </li>
            <li>mise en œuvre d'une assistance pour les Utilisateurs ;</li>
            <li>
              vérification, identification et authentification des données
              transmises par les Utilisateurs ;
            </li>
            <li>
              activation d’un abonnement pour un utilisateur adhérent d’un
              organisme partenaire ;
            </li>
            <li>
              prévention et détection des fraudes, malwares (logiciels
              malveillants) et gestion des incidents de sécurité ;
            </li>
            <li>gestion des éventuels litiges avec les Utilisateurs ;</li>
            <li>
              envoi d'informations sur les nouvelles fonctionnalités de
              l’Application en fonction des préférences des Utilisateurs ;
            </li>
            <li>
              envoi de mails de notifications pour la gestion des parcs EPI des
              Utilisateurs de l’Application en fonction de leur préférences ;
            </li>
            <li>
              organisation des conditions d'utilisation des services de paiement
              (Stripe, RevenueCat) ;
            </li>
            <li>analyse statistique ;</li>
            <li>
              gestion d’une liste d’opposition au traitement de données
              personnelles.
            </li>
          </ul>
          <h2>Politique de conservation des données</h2>
          <p>
            L’Application et le Site conservent vos données pour la durée
            nécessaire pour vous fournir ses services ou son assistance.
          </p>
          <p>
            Dans un objectif de transparence complète nous avons essayé de
            fournir ici les durées de conservation des données selon leur
            finalité :
          </p>
          <table>
            <thead>
              <tr>
                <th>Finalités des données pour le Site</th>
                <th>Durée de conservation des données</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>gestion du fonctionnement et optimisation du Site</td>
                <td></td>
              </tr>
              <tr>
                <td>mise en oeuvre d'une assistance pour les Utilisateurs</td>
                <td></td>
              </tr>
              <tr>
                <td>
                  prévention et détection des fraudes, malwares (logiciels
                  malveillants) et gestion des incidents de sécurité
                </td>
                <td></td>
              </tr>
              <tr>
                <td>
                  envoi de newsletter d’information pour les Utilisateurs qui se
                  sont inscrits à la newsletter
                </td>
                <td></td>
              </tr>
              <tr>
                <td>analyse statistique</td>
                <td></td>
              </tr>
            </tbody>
          </table>
          <table>
            <thead>
              <tr>
                <th>Finalités des données pour l’Application</th>
                <th>Durée de conservation des données</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  accès et utilisation de l’Application par les Utilisateurs
                </td>
                <td></td>
              </tr>
              <tr>
                <td>
                  gestion du fonctionnement et optimisation de l’Application
                </td>
                <td></td>
              </tr>
              <tr>
                <td>
                  suivi des erreurs et des performances de l’Application
                  (Sentry)
                </td>
                <td>30 jours</td>
              </tr>
              <tr>
                <td>mesure d&apos;audience (PostHog)</td>
                <td>1 an</td>
              </tr>
              <tr>
                <td>
                  source d&apos;arrivée enregistrée avec le compte à
                  l&apos;inscription
                </td>
                <td>durée de vie du compte</td>
              </tr>
              <tr>
                <td>mise en œuvre d'une assistance pour les Utilisateurs</td>
                <td></td>
              </tr>
              <tr>
                <td>
                  vérification, identification et authentification des données
                  transmises par les Utilisateurs
                </td>
                <td></td>
              </tr>
              <tr>
                <td>
                  activation d’un abonnement pour un utilisateur adhérent d’un
                  organisme partenaire
                </td>
                <td></td>
              </tr>
              <tr>
                <td>
                  prévention et détection des fraudes, malwares (logiciels
                  malveillants) et gestion des incidents de sécurité
                </td>
                <td></td>
              </tr>
              <tr>
                <td>gestion des éventuels litiges avec les Utilisateurs</td>
                <td></td>
              </tr>
              <tr>
                <td>
                  envoi d'informations sur les nouvelles fonctionnalités de
                  l’Application en fonction des préférences des Utilisateurs
                </td>
                <td></td>
              </tr>
              <tr>
                <td>
                  envoi de mails de notifications pour la gestion des parcs EPI
                  des Utilisateurs de l’Application en fonction de leur
                  préférences
                </td>
                <td></td>
              </tr>
              <tr>
                <td>
                  organisation des conditions d'utilisation des services de
                  paiement (Stripe, RevenueCat)
                </td>
                <td></td>
              </tr>
              <tr>
                <td>analyse statistique</td>
                <td></td>
              </tr>
              <tr>
                <td>
                  gestion d’une liste d’opposition au traitement de données
                  personnelles
                </td>
                <td></td>
              </tr>
            </tbody>
          </table>
          <p>
            Dans la mesure raisonnablement nécessaire ou requise pour satisfaire
            aux obligations légales ou réglementaires, régler des litiges,
            empêcher les fraudes et abus ou appliquer nos modalités et
            conditions, nous pouvons également conserver certaines de vos
            informations si nécessaire, même après que vous ayez fermé votre
            compte ou que nous n'ayons plus besoin pour vous fournir nos
            services.
          </p>
          <p></p>
          <h2>Partage des données personnelles avec des tiers</h2>
          <p>
            Les données personnelles utilisées dans l’Application peuvent être
            partagées avec des sociétés tierces, dans les cas suivants :
          </p>
          <ul>
            <li>
              quand l'utilisateur utilise les services de paiement pour la
              souscription d’un abonnement à l’Application, pour la mise en
              oeuvre de ces services, la Plateforme est en relation avec des
              sociétés bancaires et financières tierces avec lesquelles elle a
              passé des contrats. Ces sociétés tierces sont les suivantes :
              Apple pour les abonnements mobile souscrits via l’Apple Store,
              Google pour les abonnements mobile souscrits via le Play Store et
              Stripe pour les abonnements mobile souscrits via l’application
              web. Citons également RevenueCat qui est utilisé dans les trois
              cas précédents ;
            </li>
            <li>
              quand l’Application recourt aux services de prestataires pour
              fournir l'assistance utilisateurs, les services de paiement, les
              envois de mail, le suivi des erreurs (Sentry, voir ci-dessous) et
              la mesure d&apos;audience (PostHog, voir ci-dessous).
              Ces prestataires disposent d'un accès limité aux données de
              l'utilisateur, dans le cadre de l'exécution de ces prestations, et
              ont l'obligation contractuelle de les utiliser en conformité avec
              les dispositions de la réglementation applicable en matière
              protection des données à caractère personnel ;
            </li>
            <li>
              quand l'utilisateur invite un membre sur son parc EPI, les données
              du parc sont partagées ainsi que le nom, le prénom et l’adresse
              e-mail de l’utilisateur ;
            </li>
            <li>
              si la loi l'exige, le Responsable peut effectuer la transmission
              de données pour donner suite aux réclamations présentées contre la
              Plateforme et se conformer aux procédures administratives et
              judiciaires.
            </li>
            <li>
              si les Services sont impliqués dans une opération de fusion,
              acquisition, cession d'actifs ou procédure de redressement
              judiciaire, elle pourra être amenée à céder ou partager tout ou
              partie de ses actifs, y compris les données à caractère personnel.
              Dans ce cas, les utilisateurs seraient informés, avant que les
              données à caractère personnel ne soient transférées à une tierce
              partie.
            </li>
          </ul>
          <h2>Suivi des erreurs et des performances (Sentry)</h2>
          <p>
            Pour détecter et corriger rapidement les erreurs et les lenteurs de
            l’Application (web et mobile), nous utilisons le service Sentry,
            édité par Functional Software, Inc. Ce traitement repose sur notre
            intérêt légitime à fournir un service fiable et sécurisé (article
            6.1.f du RGPD).
          </p>
          <p>Lorsqu’une erreur survient, Sentry reçoit :</p>
          <ul>
            <li>
              une description technique de l’erreur (message, écran ou page
              concernée, version de l’Application, navigateur ou modèle de
              téléphone, système d’exploitation) ;
            </li>
            <li>
              l’identifiant interne de votre compte, sans votre nom, votre
              adresse e-mail ni votre adresse IP ;
            </li>
            <li>
              une reconstitution des actions effectuées dans les secondes qui
              précèdent l’erreur, dans laquelle tous les textes, saisies et
              images sont masqués : elle montre le parcours, pas vos données.
              Aucune session n’est enregistrée en dehors d’une erreur ;
            </li>
            <li>
              des mesures de durée (temps de chargement des pages et des écrans,
              temps de réponse du serveur), sur une partie des utilisations.
            </li>
          </ul>
          <p>
            Lorsque vous nous envoyez un retour depuis le formulaire « Effectuer
            un retour » de l’application web, votre nom, votre adresse e-mail,
            votre message et, si vous en ajoutez une, votre capture d’écran sont
            transmis à Sentry afin que nous puissions vous répondre.
          </p>
          <p>
            Ces données sont hébergées dans l’Union européenne (région
            européenne de Sentry, en Allemagne) et conservées 30 jours.
            Functional Software, Inc. étant une société américaine, un accès
            depuis les États-Unis reste possible pour les besoins du service ;
            il est encadré par un accord de traitement des données incluant les
            clauses contractuelles types de la Commission européenne, et par
            l’adhésion de Functional Software, Inc. au Data Privacy Framework
            UE–États-Unis.
          </p>
          <h2>Mesure d&apos;audience (PostHog)</h2>
          <p>
            Pour savoir comment nos utilisateurs découvrent EPI Tranquille et
            améliorer le Site et l’Application, nous utilisons le service
            PostHog, édité par PostHog, Inc. Les données sont hébergées dans
            l’Union européenne (région européenne de PostHog, à Francfort) et
            conservées un an au plus.
          </p>
          <p>
            Sur le Site et l’application web, <strong>avec votre accord</strong>{' '}
            donné dans la bannière (voir la{' '}
            <Link href="/politique-cookies">politique de cookies</Link>), PostHog
            reçoit les pages consultées (dans l’application web, le nom de
            l’écran seulement, sans nom de parc ni identifiant
            d’équipement), la source de la visite (site d’origine, paramètres
            de campagne des liens), les clics sur les boutons d’inscription, de
            téléchargement et de contact, le type de navigateur et
            d’appareil, et des mesures de vitesse d’affichage. Une fois
            connecté à l’application web, ces données sont rattachées à
            l’identifiant interne de votre compte.
          </p>
          <p>
            Depuis nos serveurs, et sans rien déposer sur votre appareil,
            l’Application (web et mobile) envoie aussi à PostHog quelques étapes
            clés de son utilisation : création et activation du compte, création
            d’un parc, import d’un registre, paliers du nombre d’EPI (1, 10, 50,
            200), contrôles enregistrés, prêts, invitations et évolution de
            l’abonnement. Ces événements portent l’identifiant interne de votre
            compte, son type (professionnel, club, particulier) et, à
            l’inscription, la source d’arrivée décrite ci-dessous ; jamais votre
            nom, votre adresse e-mail ni le contenu de votre registre. Ce
            traitement repose sur notre intérêt légitime à comprendre et
            améliorer l’Application (article 6.1.f du RGPD) ; vous pouvez vous y
            opposer en écrivant à{' '}
            <a href="mailto:data@epitranquille.com">data@epitranquille.com</a>.
          </p>
          <p>
            Lors d’une inscription sur l’application web, la source
            d’arrivée est enregistrée avec le compte : les paramètres de
            campagne présents dans l’adresse de la page d’inscription (par
            exemple « instagram » ou « flyer ») et le nom du site d’où vous
            venez, jamais l’adresse complète de la page.
          </p>
          <p>
            PostHog, Inc. étant une société américaine, un accès depuis les
            États-Unis reste possible pour les besoins du service ; il est
            encadré par un accord de traitement des données incluant les
            clauses contractuelles types de la Commission européenne.
          </p>
          <h2>Protection des données</h2>
          <p>
            Le Responsable met en oeuvre des mesures organisationnelles,
            techniques, logicielles et physiques en matière de sécurité du
            numérique pour protéger les données personnelles contre les
            altérations, destructions et accès non autorisés. Toutefois, il est
            à signaler qu'Internet n'est pas un environnement complètement
            sécurisé et que les Services ne peuvent pas garantir à 100% la
            sécurité de la transmission ou du stockage des informations sur
            Internet.
          </p>
          <h2>Politique en matière de cookies</h2>
          <p>
            Veuillez consulter notre politique en matière de cookies{' '}
            <Link href="/politique-cookies">ici</Link>.
          </p>
          <h2>
            Droit d’accès, de rectification et de déréférencement de vos données
          </h2>
          <p>
            En application de la réglementation applicable aux données à
            caractère personnel, les utilisateurs disposent des droits suivants
            :
          </p>
          <ul>
            <li>
              le droit d’accès : ils peuvent exercer leur droit d'accès, pour
              connaître les données personnelles les concernant, en écrivant à
              l'adresse électronique ci-dessous mentionnée. Dans ce cas, avant
              la mise en œuvre de ce droit, le Responsable peut demander une
              preuve de l'identité de l'utilisateur afin d'en vérifier
              l'exactitude ;
            </li>
            <li>
              le droit de rectification : si les données à caractère personnel
              détenues par la Plateforme sont inexactes, ils peuvent demander la
              mise à jour des informations ;
            </li>
            <li>
              le droit de suppression des données : les utilisateurs peuvent
              demander la suppression de leurs données à caractère personnel,
              conformément aux lois applicables en matière de protection des
              données ;
            </li>
            <li>
              le droit à la limitation du traitement : les utilisateurs peuvent
              demander au Responsable de limiter le traitement des données
              personnelles conformément aux hypothèses prévues par le RGPD ;
            </li>
            <li>
              le droit de s’opposer au traitement des données : les utilisateurs
              peuvent s’opposer à ce que leurs données soient traitées
              conformément aux hypothèses prévues par le RGPD ;
            </li>
            <li>
              le droit à la portabilité : ils peuvent réclamer que la Plateforme
              leur remette les données personnelles qu'ils ont fournies pour les
              transmettre à une nouvelle Plateforme.
            </li>
          </ul>
          <p></p>
          <p>
            Vous pouvez exercer ce droit en nous contactant par email à
            l’adresse :{' '}
            <a
              target="_blank"
              rel="noopener noreferrer nofollow"
              href="mailto:data@epitranquille.com"
            >
              data@epitranquille.com
            </a>
            .
          </p>
          <p></p>
          <p>
            Toute demande doit être accompagnée de la photocopie d’un titre
            d’identité en cours de validité signé et faire mention de l’adresse
            à laquelle l'éditeur pourra contacter le demandeur. La réponse sera
            adressée dans le mois suivant la réception de la demande. Ce délai
            d'un mois peut être prolongé de deux mois si la complexité de la
            demande et/ou le nombre de demandes l'exigent.
          </p>
          <p></p>
          <p>
            De plus, et depuis la loi n°2016-1321 du 7 octobre 2016, les
            personnes qui le souhaitent, ont la possibilité d’organiser le sort
            de leurs données après leur décès. Pour plus d’information sur le
            sujet, vous pouvez consulter le site Internet de la CNIL :{' '}
            <a
              target="_blank"
              rel="noopener noreferrer nofollow"
              href="https://www.cnil.fr/"
            >
              https://www.cnil.fr/
            </a>
            .
          </p>
          <p></p>
          <p>
            Les utilisateurs peuvent aussi introduire une réclamation auprès de
            la CNIL sur le site de la CNIL :{' '}
            <a
              target="_blank"
              rel="noopener noreferrer nofollow"
              href="https://www.cnil.fr"
            >
              https://www.cnil.fr
            </a>
            .
          </p>
          <p></p>
          <p>
            Nous vous recommandons de nous contacter dans un premier temps avant
            de déposer une réclamation auprès de la CNIL, car nous sommes à
            votre entière disposition pour régler votre problème.
          </p>
          <h2>Évolution de cette politique</h2>
          <p>
            Le Responsable se réserve le droit d'apporter toute modification à
            la présente politique de confidentialité à tout moment. Si une
            modification est apportée à la présente, le Responsable s'engage à
            publier la nouvelle version sur son Site. Le Responsable informera
            également les utilisateurs de la modification par messagerie
            électronique, dans un délai minimum de 15 jours avant la date
            d'effet.
          </p>
          <p></p>
          <p>
            Si l'utilisateur n'est pas d'accord avec les termes de la nouvelle
            politique de confidentialité, il a la possibilité de supprimer son
            compte.
          </p>
          <p>
            Ce document a été rédigé sur la base d’un modèle disponible sur le
            site Rocket Lawyer.
          </p>
        </div>
      </Container>
    </section>
  )
}
