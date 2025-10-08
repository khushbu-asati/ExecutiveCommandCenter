import { TrendingUp } from "lucide-react";
import { OVERVIEW_CARDS } from "../../Constant/overview";

export default function OverviewCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 w-full mt-5">
      {OVERVIEW_CARDS.map((card) => (
        <div
          key={card.id}
          className="border p-4 rounded-lg w-full hover:shadow-lg transition-shadow"
        >
          <div className="flex flex-col items-start gap-2 w-full">
            <h3 className="text-sm text-black text-left">{card.title}</h3>
            <span className="text-2xl font-bold text-black">{card.value}</span>
            <span className="text-xs text-gray-500 flex items-center gap-2">
              vs prev = {card.prev}{" "}
              <span className="text-green-800 flex items-center gap-1">
                <TrendingUp size={14} />({card.increasedBy}%)
              </span>
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
