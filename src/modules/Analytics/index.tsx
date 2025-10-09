import { ChartColumn, Bot, Activity } from "lucide-react";
import TabDescriptionTitle from "../../SharedComponents/TabDescriptionTitle";
import {
  ANALYTICS_CHATS,
  RECENT_ACTIVITIES,
  AI_INSIGHTS,
} from "../../Constant/analytics";

export default function Analytics() {
  return (
    <div>
      <TabDescriptionTitle
        Icon={ChartColumn}
        tabTitle="Advanced Analytics"
        iconClass="text-orange-600"
      />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 w-full mt-5">
        {ANALYTICS_CHATS.map((item) => (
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
      <div className="border mt-4 p-4 rounded-lg w-full hover:shadow-lg transition-shadow">
        <div className="flex flex-col items-start gap-4 w-full">
          <h3 className="font-bold text-base text-black text-left">
            Recent Activities & AI Insights
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 w-full">
            <div className="flex flex-col gap-4">
              <h4 className="font-semibold text-sm text-black text-left">
                Recent Activities
              </h4>
              <div className="flex flex-col gap-2">
                {RECENT_ACTIVITIES.map((item) => (
                  <div key={item.id} className="w-full">
                    <div className="flex justify-between items-center w-full gap-3 bg-gray-50 p-2 rounded">
                      <Activity className="text-blue-600" size={18} />
                      <div className="flex flex-col items-start w-full">
                        <h3 className="font-semibold text-sm text-black text-left">
                          {item.title}
                        </h3>
                        <span className="text-sm text-left">
                          {item.timeEdited} . {item.details}
                        </span>
                        <div className="flex w-full"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="font-semibold text-sm text-black text-left">
                AI Insights
              </h4>
              <div className="flex flex-col gap-2">
                {AI_INSIGHTS.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-2 bg-blue-100 text-blue-600 p-2 rounded"
                  >
                    <Bot className="text-blue-600" size={18} />
                    <h3 className="text-sm text-left">{item.title}</h3>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
