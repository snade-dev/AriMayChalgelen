export const Allergis = ({ allergis }: { allergis: string[] }) => {
  return (
    <div className="  pl-6">
      <h2 className=" text-xl  font-bold text-gray-700">
        Vos allergis medicaux
      </h2>

      <ul>
        {allergis.map((allergis) => (
          <li key={allergis} className=" ml-3 text-gray-500 list-disc">
            {allergis}
          </li>
        ))}
      </ul>
    </div>
  );
};
