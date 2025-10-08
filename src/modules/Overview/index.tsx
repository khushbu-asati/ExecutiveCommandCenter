import { OVERVIEW_AI_ACTION, OVERVIEW_CHART } from "../../Constant/overview";
import { USER_DETAILS } from "../../Constant/userDetails";
import OverviewCards from "./OverviewCards";
import AIActions from "./AIActions";

export default function Overview() {
  return (
    <div>
      <div className="flex items-center gap-3 w-full border my-6 p-4 rounded-lg border-blue-300 overviewUserCardBg">
        <div className="size-16 min-w-16 mt-1 gradientBg rounded-full flex justify-center items-center text-white text-2xl">
          {USER_DETAILS.name[0]}
        </div>
        <div className="flex flex-col gap-1 mt-2">
          <h2 className="text-black font-bold text-2xl text-left">
            Welcome back, {USER_DETAILS.name}!
          </h2>
          <span className="text-gray-600 text-sm text-left">
            You have full access to all organizational metrics and insights
          </span>
        </div>
      </div>
      <OverviewCards />
      <div className="flex justify-between items-center mb-4 mt-8">
        <h3 className="text-left font-bold text-lg text-black">
          AI-Powered Action Items ({OVERVIEW_AI_ACTION.length})
        </h3>
        <span>Executive . ceo</span>
      </div>
      <AIActions />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 w-full mt-5">
        {OVERVIEW_CHART.slice(0, 2).map((item) => (
          <div
            key={item.id}
            className="border p-4 rounded-lg w-full hover:shadow-lg transition-shadow"
          >
            <div className="flex justify-between items-center w-full">
              <div className="flex flex-col items-start gap-2 w-full">
                <h3 className="font-semibold text-base text-black">
                  {item.title}
                </h3>
                <div className="flex justify-center w-full">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="h-auto rounded-md"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full mt-5">
        {OVERVIEW_CHART.slice(2, 5).map((item) => (
          <div
            key={item.id}
            className="border p-4 rounded-lg w-full hover:shadow-lg transition-shadow"
          >
            <div className="flex justify-between items-center w-full">
              <div className="flex flex-col items-start gap-2 w-full">
                <h3 className="font-semibold text-base text-black">
                  {item.title}
                </h3>
                <div className="flex justify-center w-full">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="h-auto rounded-md"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
