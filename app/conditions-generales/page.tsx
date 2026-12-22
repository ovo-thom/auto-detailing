import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import { LegalBody, LegalSection, LegalValue } from "@/components/ui/Legal";
import { legalInfo as legal } from "@/lib/legal";
import { pageMetadata } from "@/lib/metadata";
import { siteInfo } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Conditions générales de prestation",
  description:
    "Devis, rendez-vous, préparation du véhicule, paiement et réclamations : les règles des prestations de nettoyage intérieur Flow Detailing.",
  path: "/conditions-generales",
});

export default function ConditionsGenerales() {
  return (
    <>
      <PageHero
        eyebrow="Informations légales"
        title="Conditions"
        accent="générales."
        text="Les règles simples qui encadrent chaque prestation, pour que tout soit clair avant de confier votre véhicule."
      />

      <LegalBody updated={legal.lastUpdated}>
        <p className="rounded-2xl bg-surface p-5 text-sm leading-7 text-black/70">
          Prestataire : {legal.owner}, {legal.legalForm}, {legal.address}.
          Numéro d&apos;entreprise : {legal.companyNumber}. Toutes les
          informations sont détaillées dans les{" "}
          <Link
            href="/mentions-legales"
            className="font-semibold text-aqua-dark hover:underline"
          >
            mentions légales
          </Link>
          .
        </p>

        <LegalSection title="1. Objet">
          <p>
            Ces conditions s&apos;appliquent aux prestations de nettoyage
            intérieur réalisées par {siteInfo.name}. En prenant rendez-vous, le
            client les accepte.
          </p>
        </LegalSection>

        <LegalSection title="2. Prix et devis">
          <p>
            Les tarifs affichés sur le site sont des prix de départ, en euros.
            Ils peuvent varier selon la taille et l&apos;état du véhicule. Le
            prix définitif est toujours confirmé au client avant le début de la
            prestation.
          </p>
          <p>
            {siteInfo.name} relève du régime de franchise des petites
            entreprises : TVA non applicable.
          </p>
        </LegalSection>

        <LegalSection title="3. Rendez-vous et annulation">
          <p>
            Les prestations ont lieu sur rendez-vous, à l&apos;adresse
            communiquée lors de la réservation.
          </p>
          <p>
            Pour annuler ou déplacer un rendez-vous, merci de prévenir au moins{" "}
            <LegalValue
              value={legal.cancellationNotice}
              missing="délai de prévenance"
            />{" "}
            à l&apos;avance. L&apos;annulation est gratuite.
          </p>
        </LegalSection>

        <LegalSection title="4. Droit de rétractation">
          <p>
            Lorsque le rendez-vous est pris à distance, le client dispose en
            principe de 14 jours pour se rétracter. En demandant que la
            prestation soit réalisée avant la fin de ce délai, il reconnaît
            perdre ce droit une fois la prestation entièrement exécutée. Si elle
            est interrompue à sa demande, seul le travail déjà réalisé est dû.
          </p>
        </LegalSection>

        <LegalSection title="5. Préparation du véhicule">
          <p>
            Le client retire ses effets personnels et objets de valeur avant la
            prestation. {siteInfo.name} ne peut être tenu responsable des objets
            laissés dans le véhicule.
          </p>
          <p>
            Les dégâts déjà présents (usure, déchirures, pièces fragiles ou
            défectueuses) sont signalés avant de commencer et ne relèvent pas de
            la responsabilité de {siteInfo.name}.
          </p>
        </LegalSection>

        <LegalSection title="6. Véhicules non pris en charge">
          <p>
            {siteInfo.name} peut refuser ou interrompre une prestation si
            l&apos;état du véhicule présente un risque pour la santé ou la
            sécurité : moisissures importantes, déchets dangereux, nuisibles… Le
            client en est informé, et aucun travail non réalisé ne lui est
            facturé.
          </p>
        </LegalSection>

        <LegalSection title="7. Résultat">
          <p>
            Chaque véhicule est traité avec soin et avec des produits adaptés.
            Certaines taches anciennes, odeurs incrustées ou marques
            d&apos;usure peuvent toutefois ne pas disparaître complètement. Le
            résultat dépend de l&apos;état initial et de la nature des
            matériaux.
          </p>
          <p>
            Après une injection-extraction, les textiles peuvent rester humides
            quelques heures.
          </p>
        </LegalSection>

        <LegalSection title="8. Récupération du véhicule">
          <p>
            Le véhicule est récupéré le jour même, à l&apos;heure convenue lors
            de la prise de rendez-vous. En cas d&apos;imprévu, le client
            prévient dès que possible pour fixer un autre moment.
          </p>
        </LegalSection>

        <LegalSection title="9. Paiement">
          <p>
            Le paiement s&apos;effectue à la remise du véhicule, par{" "}
            <LegalValue
              value={legal.paymentMethods}
              missing="moyens de paiement"
            />
            .
          </p>
        </LegalSection>

        <LegalSection title="10. Réclamations">
          <p>
            Toute remarque sur la prestation est à signaler lors de la remise du
            véhicule, afin de pouvoir la constater ensemble et y remédier si
            nécessaire. Vous pouvez aussi écrire à{" "}
            <a href={siteInfo.emailHref}>{siteInfo.email}</a>.
          </p>
        </LegalSection>

        <LegalSection title="11. Photos">
          <p>
            Des photos peuvent être prises avant et après la prestation,
            notamment pour constater l&apos;état du véhicule. Avec l&apos;accord
            du client, certaines peuvent être publiées sur le site ou les
            réseaux sociaux de {siteInfo.name}. La plaque d&apos;immatriculation
            et les objets personnels n&apos;y apparaissent jamais.
          </p>
          <p>
            Le client peut refuser la publication, ou demander le retrait
            d&apos;une photo à tout moment.
          </p>
        </LegalSection>

        <LegalSection title="12. Données personnelles">
          <p>
            Le traitement de vos informations est expliqué dans la{" "}
            <Link href="/mentions-legales#confidentialite">
              politique de confidentialité
            </Link>
            .
          </p>
        </LegalSection>

        <LegalSection title="13. Droit applicable et litiges">
          <p>
            Ces conditions sont soumises au droit belge. En cas de désaccord,
            une solution à l&apos;amiable est toujours recherchée en premier. Le
            client peut aussi s&apos;adresser gratuitement au{" "}
            <a
              href="https://mediationconsommateur.be"
              target="_blank"
              rel="noopener noreferrer"
            >
              Service de médiation pour le consommateur
            </a>
            . À défaut, les tribunaux de l&apos;arrondissement judiciaire de
            Liège sont compétents, sans préjudice des droits que la loi accorde
            au consommateur.
          </p>
        </LegalSection>
      </LegalBody>
    </>
  );
}
