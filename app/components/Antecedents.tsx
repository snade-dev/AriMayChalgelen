export const Antecedents = ({ antecedents }: { antecedents: string[] }) => {
  return (
    <div className="  pl-6">
      <h2 className=" text-xl  font-bold text-gray-700">
        Vos Antecedents medicaux
      </h2>

      <ul>
        {antecedents.map((antecedent) => (
          <li key={antecedent} className=" ml-3 text-gray-500 list-disc">
            {antecedent}
          </li>
        ))}
      </ul>
    </div>
  );
};
