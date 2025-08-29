"use client";

import Image from "next/image";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Titre from "./components/Titre";
import { getRendezVous } from "./hook/getRendezVous";
import AppointmentCard from "./components/AppointmentCard";
import { HealthTipCard } from "./components/HealthTipCard";
import { getRecommendation } from "./hook/getRecommendation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { getDossier } from "./hook/getDossier";

type RendezVousType = {
  id: number;
  medecin: string;
  specialite: string;
  date: string;
  lieu: string;
  statut: string;
};

type recommendationType = {
  id: number;
  categorie: string;
  conseil: string;
};

export default function page() {
  const rendezVous: RendezVousType[] = getRendezVous();
  const recommendation: recommendationType[] = getRecommendation();
  const dossier = getDossier();

  const [Index, setIndex] = useState<number>(0);

  useEffect(() => {
    // choisir une recommandation au hasard
    const randomIndex = Math.floor(Math.random() * recommendation.length);
    setIndex(0);
  }, []);

  const dernierRdv = rendezVous.reduce((latest, current) => {
    return new Date(current.date) > new Date(latest.date) ? current : latest;
  });

  return (
    <div className="min-h-screen w-full bg-white relative ">
      {/* Concentric Squares - Light Pattern */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: `
        repeating-linear-gradient(0deg, transparent, transparent 5px, rgba(75, 85, 99, 0.06) 5px, rgba(75, 85, 99, 0.06) 6px, transparent 6px, transparent 15px),
        repeating-linear-gradient(90deg, transparent, transparent 5px, rgba(75, 85, 99, 0.06) 5px, rgba(75, 85, 99, 0.06) 6px, transparent 6px, transparent 15px),
        repeating-linear-gradient(0deg, transparent, transparent 10px, rgba(107, 114, 128, 0.04) 10px, rgba(107, 114, 128, 0.04) 11px, transparent 11px, transparent 30px),
        repeating-linear-gradient(90deg, transparent, transparent 10px, rgba(107, 114, 128, 0.04) 10px, rgba(107, 114, 128, 0.04) 11px, transparent 11px, transparent 30px)
      `,
        }}
      />
      {/* Your Content/Components */}

      <section className=" h-1/5 flex items-center justify-center md:justify-between mx-4">
        <div className="  mt-24 mb-24 md:mb-5">
          <h1 className=" text-5xl md:text-5xl lg:text-7xl text-center ">
            Bienvenue{" "}
            <span className="bg-gradient-to-r from-blue-500 via-indigo-500 to-green-500 text-transparent bg-clip-text font-bold">
              {dossier.nom}
            </span>
          </h1>
        </div>
        <div className=" hidden lg:block">
          <Image alt="" src={"/Hospital.svg"} width={450} height={450} />
        </div>
      </section>
      <section className=" pt-4 ">
        <Titre titre="rendez-Vous" />
        <div className=" ml-4 mt-3">
          <Link href="/rendez-vous">
            <AppointmentCard rendezvous={dernierRdv} />
          </Link>
        </div>
      </section>
      <section className=" pt-4 ">
        <Titre titre="Recommendation" />
        <div className="  mt-3 ml-4">
          <Link href={"/recommendation"}>
            <HealthTipCard Tip={recommendation[Index]} />
          </Link>
        </div>
      </section>
    </div>
  );
}
