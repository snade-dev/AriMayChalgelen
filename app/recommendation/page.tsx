"use client";

import { useState } from "react";
import FilterTabs from "../components/FilterTabs";
import { getRecommendation } from "../hook/getRecommendation";
import { Headland_One } from "next/font/google";
import { HealthTipCard } from "../components/HealthTipCard";
import Titre from "../components/Titre";

type recommendationType = {
  id: number,
  categorie: string,
  conseil: string
}

export default function page() {
    const recommendation: recommendationType[] = getRecommendation()
    const [ActiveType, setAType] = useState("Tous");

    const categories = ["Tous", ...Array.from(
      new Set(recommendation.map((r) => r.categorie))
    )];
    

    const recommendationFiltrer = recommendation.filter((recommendation) => {
      if (ActiveType === "Tous") {    
          return true;
      }
      return recommendation.categorie === ActiveType
    })
  return (
    <div>
      <Titre titre="Vos Recommendation sur Mesures" />
      <div className=" mt-3 flex gap-2 p-3">
        {
          categories.map((categorie) => (
            <FilterTabs key={categorie} type={categorie} ActiveType={ActiveType} setAType={setAType} />
          )) 
        }
        
      </div>
      <div className=" flex gap-3 flex-wrap ml-3">
        {
          recommendationFiltrer.map((recommendation) => (
            <HealthTipCard Tip={recommendation} key={recommendation.id} />
          ))
        }
      </div>

    </div>
  );
}
