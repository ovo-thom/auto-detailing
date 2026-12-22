import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import { LegalBody, LegalSection, LegalValue } from "@/components/ui/Legal";
import { legalInfo as legal } from "@/lib/legal";
import { pageMetadata } from "@/lib/metadata";
import { siteInfo } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Mentions légales et confidentialité",
  description:
    "Identité de l'exploitant du site Flow Detailing et traitement des données personnelles envoyées par le formulaire de contact.",
  path: "/mentions-legales",
});

export default function MentionsLegales() {
  return (
    <>
      <PageHero
        eyebrow="Informations légales"
        title="Mentions légales"
        accent="& confidentialité."
        text="Qui se cache derrière ce site, et ce que deviennent les informations que vous me transmettez."
      />

      <LegalBody updated={legal.lastUpdated}>
        <LegalSection title="Éditeur du site">
          <ul>
            <li>Nom commercial : {siteInfo.name}</li>
            <li>
              Exploitant :{" "}
              <LegalValue value={legal.owner} missing="nom de l'exploitant" />
            </li>
            <li>
              Forme juridique :{" "}
              <LegalValue value={legal.legalForm} missing="forme juridique" />
            </li>
            <li>
              Adresse :{" "}
              <LegalValue value={legal.address} missing="adresse officielle" />
            </li>
            <li>
              Numéro d&apos;entreprise (BCE) :{" "}
              <LegalValue
                value={legal.companyNumber}
                missing="numéro d'entreprise"
              />
            </li>
            <li>
              TVA : <LegalValue value={legal.vatStatus} missing="mention TVA" />
            </li>
            <li>
              E-mail : <a href={siteInfo.emailHref}>{siteInfo.email}</a>
            </li>
            <li>
              Téléphone : <a href={siteInfo.phoneHref}>{siteInfo.phone}</a>
            </li>
          </ul>
        </LegalSection>

        <LegalSection title="Hébergement">
          <p>
            Le site est hébergé par Netlify, Inc., San Francisco, États-Unis (
            <a
              href="https://www.netlify.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              netlify.com
            </a>
            ).
          </p>
        </LegalSection>

        <LegalSection title="Propriété intellectuelle">
          <p>
            Les textes, photos et le logo de ce site appartiennent à{" "}
            {siteInfo.name}. Ils ne peuvent pas être réutilisés sans accord
            écrit préalable.
          </p>
        </LegalSection>

        <LegalSection id="confidentialite" title="Vos données personnelles">
          <p>
            Lorsque vous utilisez le formulaire de contact, je reçois votre nom,
            votre téléphone, votre e-mail, la description de votre véhicule et
            votre message.
          </p>
          <p>
            Ces informations servent uniquement à répondre à votre demande et à
            vous proposer un devis. Elles ne sont ni vendues, ni louées, ni
            utilisées pour de la publicité.
          </p>
          <p>
            Les photos de véhicules publiées sur le site ne montrent ni plaque
            d&apos;immatriculation ni objet personnel, et sont retirées sur
            simple demande.
          </p>
        </LegalSection>

        <LegalSection title="Qui y a accès">
          <p>
            Seul {siteInfo.name} consulte vos demandes. Pour fonctionner, le
            site s&apos;appuie sur quelques prestataires techniques :
          </p>
          <ul>
            <li>Resend, qui transmet le formulaire par e-mail ;</li>
            <li>OVHcloud, qui héberge la boîte mail professionnelle ;</li>
            <li>
              Netlify, qui héberge le site et peut enregistrer des données
              techniques de connexion, comme l&apos;adresse IP, pour des raisons
              de sécurité.
            </li>
          </ul>
          <p>
            Certains de ces prestataires sont établis hors de l&apos;Union
            européenne. Ces transferts sont encadrés par les garanties prévues
            par le RGPD.
          </p>
        </LegalSection>

        <LegalSection title="Durée de conservation">
          <p>
            Une demande restée sans suite est supprimée après{" "}
            {legal.dataRetention}. Si une prestation a lieu, les informations
            nécessaires à la facturation sont conservées le temps exigé par la
            loi.
          </p>
        </LegalSection>

        <LegalSection title="Vos droits">
          <p>
            Vous pouvez à tout moment demander à consulter, corriger ou
            supprimer vos données, ou vous opposer à leur utilisation, en
            écrivant à <a href={siteInfo.emailHref}>{siteInfo.email}</a>.
          </p>
          <p>
            En cas de désaccord, vous pouvez introduire une plainte auprès de
            l&apos;Autorité de protection des données (
            <a
              href="https://www.autoriteprotectiondonnees.be"
              target="_blank"
              rel="noopener noreferrer"
            >
              autoriteprotectiondonnees.be
            </a>
            ).
          </p>
        </LegalSection>

        <LegalSection title="Cookies">
          <p>
            Ce site n&apos;utilise ni cookies publicitaires ni outil de mesure
            d&apos;audience. Aucun consentement n&apos;est donc demandé.
          </p>
          <p>
            Les conditions de mes prestations sont détaillées dans les{" "}
            <Link href="/conditions-generales">conditions générales</Link>.
          </p>
        </LegalSection>
      </LegalBody>
    </>
  );
}
