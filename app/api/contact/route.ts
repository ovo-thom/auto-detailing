import { NextResponse } from "next/server";
import { EmailTemplate } from "@/components/emails/EmailTemplate";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const isFilled = (value: unknown, maxLength: number): value is string =>
  typeof value === "string" &&
  value.trim().length > 0 &&
  value.length <= maxLength;

const isValidRequest = (data: Record<string, unknown>) =>
  isFilled(data.name, 200) &&
  isFilled(data.phone, 50) &&
  data.phone.replace(/\D/g, "").length >= 9 &&
  isFilled(data.email, 254) &&
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) &&
  isFilled(data.vehicle, 200) &&
  isFilled(data.service, 200) &&
  isFilled(data.message, 5000) &&
  data.consent === true;

export async function POST(request: Request) {
  try {
    const data = await request.json();

    // Champ piège rempli : on simule un succès pour ne pas alerter le robot.
    if (data.extraInfo) {
      return NextResponse.json({ success: true, message: "Demande envoyée" });
    }

    if (!isValidRequest(data)) {
      return NextResponse.json(
        { success: false, message: "Demande invalide" },
        { status: 400 },
      );
    }

    const { name, phone, email, vehicle, service, message } = data;

    const contactEmail = process.env.CONTACT_EMAIL;
    const contactFromEmail = process.env.CONTACT_FROM_EMAIL;

    if (!contactEmail || !contactFromEmail) {
      console.error("CONTACT_EMAIL ou CONTACT_FROM_EMAIL manquant");

      return NextResponse.json(
        {
          success: false,
          message: "Impossible d'envoyer la demande",
        },
        {
          status: 500,
        },
      );
    }

    const { data: emailData, error } = await resend.emails.send({
      from: `Flow Detailing <${contactFromEmail}>`,
      to: [contactEmail],
      replyTo: email,
      subject: `Nouvelle demande de ${name}`,
      react: EmailTemplate({
        name,
        phone,
        email,
        vehicle,
        service,
        message,
      }),
    });

    if (error) {
      console.error(error);

      return NextResponse.json(
        {
          success: false,
          message: "Impossible d'envoyer la demande",
        },
        {
          status: 500,
        },
      );
    }

    console.log("E-mail envoyé :", emailData);

    return NextResponse.json(
      {
        success: true,
        message: "Demande envoyée",
      },
      {
        status: 200,
      },
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Une erreur est survenue",
      },
      {
        status: 500,
      },
    );
  }
}
