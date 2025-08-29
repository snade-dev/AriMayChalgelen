
type recommendationType = {
    id: number,
    categorie: string,
    conseil: string
  }

export const HealthTipCard = ({Tip}: {Tip: recommendationType}) => {
  return (
    <div className="w-[280px] border rounded-xl p-4 bg-white  transition shadow-xl">
      <div className="flex justify-between items-center mb-3">
        <span className="text-sm text-gray-800 font-semibold dark:text-gray-600">
          Conseil N° {Tip.id}
        </span>
     
      </div>

     
      <p className="text-sm text-gray-500 dark:text-gray-600 mb-2">
        {Tip.categorie}
      </p>

      <p className="text-lg  text-gray-600">
        {Tip.conseil}
      </p> 
    </div>
  )
}