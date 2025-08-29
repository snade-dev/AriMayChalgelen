export const Traitements = ({ traitements }: { traitements: string[] }) => {
  return (
    <div className="  pl-6">
      <h2 className=" text-xl  font-bold text-gray-700">
        Vos traitements medicaux
      </h2>

      <ul>

        {traitements.map((traitement) => (
          <li key={traitement} className=" ml-3 text-gray-500 list-disc">
            {traitement}
          </li>
        ))}

      </ul>
    </div>
  );
};
