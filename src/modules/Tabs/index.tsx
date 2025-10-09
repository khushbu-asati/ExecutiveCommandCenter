import { useState } from "react";
import { TABS_LIST } from "../../Constant/tabs";

export default function TabsRoot() {
  const [selected, setSelected] = useState(0);

  const SelectedTabContent = TABS_LIST[selected].description;

  return (
    <div className="p-1">
      <div className="p-5 border-2 bg-white rounded inset-shadow-sm">
        <div className="flex flex-row gap-2 bg-neutral-100 rounded-lg overflow-x-auto flex-nowrap scrollbar-thin scrollbar-thumb-zinc-300">
          {TABS_LIST.map((tab, idx) => (
            <button
              key={tab.label}
              onClick={() => setSelected(idx)}
              className={`flex text-sm items-center gap-2 px-4 py-2 rounded-lg border-2 
              ${
                selected === idx
                  ? "border-blue-600 text-blue-600 bg-white"
                  : "border-transparent text-zinc-600 hover:bg-zinc-100"
              }
              transition-colors duration-150 font-medium w-fit`}
            >
              <tab.icon size={15} className="min-w-[15px]" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
        <div className="mt-4 text-zinc-500 text-sm min-h-[24px]">
          {SelectedTabContent ? <SelectedTabContent /> : null}
        </div>
      </div>
    </div>
  );
}
