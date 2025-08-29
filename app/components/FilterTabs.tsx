const FilterTabs = ({type, setAType,ActiveType}: {type:string, setAType: (type: string) => void,ActiveType:string}) => {
  return (
    <button
      onClick={() => setAType(type)}
      className={` border-2 border-black rounded-2xl py-0.5 px-3.5 text-gray-500 cursor-pointer transition-all ${
        ActiveType === type ? " shadow-2xl bg-gray-700 text-white" : ""
      }`}
      key={type}
    >
      {type}
    </button>
  );
};
export default FilterTabs;
