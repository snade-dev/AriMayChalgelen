"use client";

import { Suspense, use, useState } from "react";
import { getRendezVous } from "../hook/getRendezVous";
import AppointmentCard from "../components/AppointmentCard";
import FilterTabs from "../components/FilterTabs";
import Titre from "../components/Titre";

type RendezVousType = {
  id: number;
  medecin: string;
  specialite: string;
  date: string;
  lieu: string;
  statut: string;
};

export default function page() {
  const filtreType = ["Tous", "passé", "à venir"];
  const [ActiveType, setAType] = useState("Tous");

  const rendezVous: RendezVousType[] = getRendezVous();
  const renderVousFiltrer = rendezVous.filter((rdv) => {
    if (ActiveType === "Tous") {    
        return true;
    }
    return rdv.statut === ActiveType
  })
  return (
    <div>
      <Titre titre="Vos rendez-vous" />

      <div className=" flex gap-3 align-top pl-3">
         <p>Filtrer:</p>
        {filtreType.map((type) => (
          <FilterTabs key={type} ActiveType={ActiveType} type={type} setAType={setAType}/>
        ))}
      </div>

      <div className=" w-full mt-8 px-4 flex gap-4 flex-wrap">
        <Suspense fallback={<div>Loading....</div>}>
          {renderVousFiltrer.map((rendezVous) => (
            <AppointmentCard rendezvous={rendezVous} key={rendezVous.id} />
          ))}
        </Suspense>
      </div>
    </div>
  );
}
