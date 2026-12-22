"use client";

import { serviceOptions } from "@/lib/contactData";
import Link from "next/link";
import { useState } from "react";
import Arrow from "@/components/ui/Arrow";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    vehicle: "",
    service: "Je souhaite être conseillé",
    message: "",
    consent: false,
    extraInfo: "",
  });

  const [error, setError] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    const phoneDigits = formData.phone.replace(/\D/g, "");

    if (phoneDigits.length < 9) {
      setError("Veuillez entrer un numéro de téléphone valide.");
      setIsSuccess(false);
      return;
    }

    setError("");
    setIsSuccess(false);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      console.log(data);

      if (!response.ok) {
        setError("Une erreur est survenue lors de l’envoi.");
        setIsSuccess(false);
        return;
      }

      setIsSuccess(true);
    } catch (error) {
      console.error(error);

      setError("Une erreur est survenue lors de l’envoi.");
      setIsSuccess(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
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
          {error && (
            <p className="mt-2 text-xs font-normal text-red-500">{error}</p>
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

      <button className="btn-primary mt-7 w-full" type="submit">
        Envoyer ma demande <Arrow />
      </button>

      {isSuccess && (
        <p className="mt-3 text-center text-sm font-normal text-green-500">
          Votre demande a bien été envoyée. Je vous répondrai dès que possible.
        </p>
      )}
    </form>
  );
}
