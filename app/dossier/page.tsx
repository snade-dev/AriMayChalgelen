import { Allergis } from "../components/Allergis";
import { Antecedents } from "../components/Antecedents";
import Titre from "../components/Titre";
import { Traitements } from "../components/Traitements";
import { getDossier } from "../hook/getDossier";

export default function page() {
    const dossier = getDossier()
  return (
    <div>
      <Titre titre="Votre Dossier" />
      <div className=" mt-3 flex gap-2 justify-between p-3">
        <Antecedents antecedents={dossier.antecedents}/>
        <Traitements traitements={dossier.traitements}/>
        <Allergis allergis={dossier.allergies}/>
      </div>

    </div>
  );
}
