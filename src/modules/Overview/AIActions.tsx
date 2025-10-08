import { TriangleAlert, Eye, Bot, ChevronDown } from "lucide-react";
import { OVERVIEW_AI_ACTION } from "../../Constant/overview";

export default function AIActions() {
  return (
    <div className="flex flex-col gap-4 w-full">
      {OVERVIEW_AI_ACTION.map((action) => (
        <div
          key={action.id}
          className="border border-red-500 p-4 rounded-lg w-full hover:shadow-lg transition-shadow"
        >
          <div className="flex items-center gap-2 w-full">
            <action.icon className="text-black" size={16} />
            <TriangleAlert className="text-red-500" size={16} />
            <h3 className="text-base font-semibold text-black text-left">
              {action.title}
            </h3>
            <span className="text-[10px] font-semibold text-blue-600 bg-blue-100 px-2 py-0.5 rounded-xl items-center">
              {action.tag}
            </span>
          </div>
          <span className="text-gray-700 text-sm flex items-center ml-6 mt-2 text-left">
            {action.description}
          </span>
          <div className="flex justify-between items-center border-t mt-6 pt-4">
            <button className="flex items-center gap-2 font-semibold text-gray-600 text-sm">
              <Eye size={14} /> View Details <ChevronDown size={14} />
            </button>
            <button className="flex items-center gap-2 bg-blue-600 font-semibold p-2 rounded-md text-white text-sm">
              <Bot size={14} /> Trigger AI Action
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
