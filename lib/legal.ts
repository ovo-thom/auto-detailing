// Informations légales de Flow Detailing.
// Chaque valeur à null s'affiche sur le site comme « À compléter ».
export const legalInfo = {
  lastUpdated: "22 décembre 2026",
  // Nom de l'exploitant : votre nom (indépendant) ou celui de la société.
  owner: "Thomas Thonnard" as string | null,
  // Forme juridique, par exemple « Indépendant en personne physique » ou « SRL ».
  legalForm: "Personne physique (indépendant)" as string | null,
  // Adresse officielle (siège ou domiciliation), exigée par la loi.
  address: "Rue Voie des Vaux 171/002, 4420 Saint-Nicolas, Belgique" as
    string | null,
  // Numéro d'entreprise BCE, par exemple « BE 0123.456.789 ».
  companyNumber: "1046.497.861" as string | null,
  // Mention TVA, par exemple le numéro de TVA ou
  // « Régime particulier de franchise des petites entreprises ».
  vatStatus:
    "Régime particulier de franchise des petites entreprises, TVA non applicable" as
      string | null,
  // Moyens de paiement acceptés, par exemple « espèces, virement, Payconiq ».
  paymentMethods:
    "virement bancaire (le QR code de la facture se scanne avec l'application de votre banque) ou espèces" as
      string | null,
  // Délai pour annuler ou déplacer un rendez-vous, par exemple « 24 heures ».
  cancellationNotice: "24 heures" as string | null,
  // Durée de conservation des demandes restées sans suite.
  dataRetention: "12 mois",
};
