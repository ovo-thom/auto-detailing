"use client";

import { serviceOptions } from "@/lib/contactData";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Arrow from "@/components/ui/Arrow";
import {
  CheckCircleIcon,
  ExclamationCircleIcon,
} from "@heroicons/react/24/outline";

const initialForm = {
  name: "",
  phone: "",
  email: "",
  vehicle: "",
  service: "Je souhaite être conseillé",
  message: "",
  consent: false,
  extraInfo: "",
};

const sendError =
  "L’envoi n’a pas abouti. Réessayez dans un instant, ou contactez-moi par téléphone ou WhatsApp.";

export default function ContactForm() {
  const [formData, setFormData] = useState(initialForm);
  const [phoneError, setPhoneError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");

  const isSending = status === "sending";

  // Laisse le temps de lire la confirmation, puis la retire.
  useEffect(() => {
    if (status !== "success") return;

    const timer = setTimeout(() => setStatus("idle"), 8000);

    return () => clearTimeout(timer);
  }, [status]);

  // Le client recommence à écrire : les anciens messages ne le concernent plus.
  const clearMessages = () => {
    if (status === "success") setStatus("idle");
    setSubmitError("");
  };

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSending) return;

    setSubmitError("");

    if (formData.phone.replace(/\D/g, "").length < 9) {
      setPhoneError("Veuillez entrer un numéro de téléphone valide.");
      setStatus("idle");
      return;
    }

    setPhoneError("");
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(`Réponse ${response.status}`);
      }

      setFormData(initialForm);
      setStatus("success");
    } catch (error) {
      console.error(error);
      setSubmitError(sendError);
      setStatus("idle");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      onChange={clearMessages}
      className="rounded-[2rem] border border-black/10 bg-white p-6 shadow-soft md:p-10"
    >
      {/* Champ piège anti-robots, invisible pour les visiteurs */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Ne pas remplir
          <input
            name="extraInfo"
            onChange={(e) =>
              setFormData({
                ...formData,
                extraInfo: e.target.value,
              })
            }
            value={formData.extraInfo}
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <label className="text-sm font-bold">
          Nom complet
          <input
            name="name"
            onChange={(e) =>
              setFormData({
                ...formData,
                name: e.target.value,
              })
            }
            required
            value={formData.name}
            placeholder="Votre nom"
            className="mt-2 w-full rounded-xl border border-black/10 bg-surface px-4 py-3.5 font-normal outline-none transition focus:border-aqua"
          />
        </label>

        <label className="text-sm font-bold">
          Téléphone
          <input
            name="phone"
            onChange={(e) =>
              setFormData({
                ...formData,
                phone: e.target.value,
              })
            }
            type="tel"
            value={formData.phone}
            required
            placeholder="+32 ..."
            className="mt-2 w-full rounded-xl border border-black/10 bg-surface px-4 py-3.5 font-normal outline-none focus:border-aqua"
          />
          {phoneError && (
            <p className="mt-2 text-xs font-normal text-red-600">
              {phoneError}
            </p>
          )}
        </label>

        <label className="text-sm font-bold">
          E-mail
          <input
            name="email"
            onChange={(e) =>
              setFormData({
                ...formData,
                email: e.target.value,
              })
            }
            required
            type="email"
            value={formData.email}
            placeholder="vous@email.be"
            className="mt-2 w-full rounded-xl border border-black/10 bg-surface px-4 py-3.5 font-normal outline-none focus:border-aqua"
          />
        </label>

        <label className="text-sm font-bold">
          Véhicule
          <input
            name="vehicle"
            onChange={(e) =>
              setFormData({
                ...formData,
                vehicle: e.target.value,
              })
            }
            required
            placeholder="Marque, modèle, année"
            value={formData.vehicle}
            className="mt-2 w-full rounded-xl border border-black/10 bg-surface px-4 py-3.5 font-normal outline-none focus:border-aqua"
          />
        </label>

        <label className="text-sm font-bold md:col-span-2">
          Prestation souhaitée
          <select
            name="service"
            onChange={(e) =>
              setFormData({
                ...formData,
                service: e.target.value,
              })
            }
            value={formData.service}
            className="mt-2 w-full rounded-xl border border-black/10 bg-surface px-4 py-3.5 font-normal outline-none focus:border-aqua"
          >
            {serviceOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>

        <label className="text-sm font-bold md:col-span-2">
          État du véhicule et attentes
          <textarea
            name="message"
            onChange={(e) =>
              setFormData({
                ...formData,
                message: e.target.value,
              })
            }
            rows={5}
            maxLength={5000}
            required
            value={formData.message}
            placeholder="Décrivez brièvement l’état de l’habitacle et vos besoins (taches, poils d’animaux, sellerie…)."
            className="mt-2 w-full resize-none rounded-xl border border-black/10 bg-surface px-4 py-3.5 font-normal outline-none focus:border-aqua"
          />
        </label>
      </div>

      <label className="mt-5 flex gap-3 text-xs leading-5 text-black/60">
        <input
          name="consent"
          onChange={(e) =>
            setFormData({
              ...formData,
              consent: e.target.checked,
            })
          }
          checked={formData.consent}
          type="checkbox"
          required
          className="accent-aqua"
        />
        <span>
          J’accepte que mes informations soient utilisées pour répondre à ma
          demande (
          <Link
            href="/mentions-legales#confidentialite"
            target="_blank"
            className="font-semibold text-aqua-dark underline"
          >
            en savoir plus
          </Link>
          ).
        </span>
      </label>

      <button
        className="btn-primary mt-7 w-full disabled:pointer-events-none disabled:opacity-70"
        type="submit"
        disabled={isSending}
      >
        {isSending ? (
          <>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4 animate-spin"
              fill="none"
            >
              <circle
                cx="12"
                cy="12"
                r="9"
                stroke="currentColor"
                strokeOpacity=".3"
                strokeWidth="3"
              />
              <path
                d="M21 12a9 9 0 0 0-9-9"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
            Envoi en cours…
          </>
        ) : (
          <>
            Envoyer ma demande <Arrow />
          </>
        )}
      </button>

      <div aria-live="polite">
        <AnimatePresence>
          {status === "success" && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="mt-4 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm leading-6 text-emerald-900"
            >
              <CheckCircleIcon
                aria-hidden="true"
                className="h-6 w-6 shrink-0 text-emerald-600"
              />
              <span>
                <b>Demande envoyée, merci !</b> Je vous réponds au plus vite,
                par téléphone ou par e-mail.
              </span>
            </motion.p>
          )}
        </AnimatePresence>

        {submitError && (
          <p className="mt-4 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-800">
            <ExclamationCircleIcon
              aria-hidden="true"
              className="h-6 w-6 shrink-0 text-red-600"
            />
            <span>{submitError}</span>
          </p>
        )}
      </div>
    </form>
  );
}
