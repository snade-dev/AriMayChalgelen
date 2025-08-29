"use client";

type RendezVousType = {
  id: number;
  medecin: string;
  specialite: string;
  date: string;
  lieu: string;
  statut: string;
};

const AppointmentCard = ({ rendezvous }: { rendezvous: RendezVousType }) => {
  const isPass = rendezvous.statut === "passé";

  return (
    <div className="w-[280px] border rounded-xl p-4 bg-white  transition shadow-xl">
      <div className="flex justify-between items-center mb-3">
        <span className="text-sm text-gray-500 dark:text-gray-600">
          Rendez-vous N° {rendezvous.id}
        </span>
        <span
          className={`text-xs font-semibold px-2 py-1 rounded ${
            isPass
              ? "bg-red-100 text-red-600 dark:bg-red-700 dark:text-red-100"
              : "bg-green-100 text-green-600 dark:bg-green-700 dark:text-green-100"
          }`}
        >
          {isPass ? "Passé" : "À venir"}
        </span>
      </div>

      <p className="text-lg font-semibold text-gray-800">
        {rendezvous.medecin}
      </p>
      <p className="text-sm text-gray-500 dark:text-gray-600 mb-2">
        {rendezvous.specialite}
      </p>
      <div className="space-y-1 text-sm">
        <p>
          📅 <span className="text-gray-600">{rendezvous.date}</span>
        </p>
        <p>
          📍 <span className="text-gray-600">{rendezvous.lieu}</span>
        </p>
      </div>
    </div>
  );
};

export default AppointmentCard;
