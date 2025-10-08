import { Mail, User, Clock4 } from "lucide-react";
import TabDescriptionTitle from "../../SharedComponents/TabDescriptionTitle";
import SelectDoc from "../../SharedComponents/SelectDoc";
import {
  SELECT_MAIL_TITLE,
  MAIL_SUMMARY_LIST,
} from "../../Constant/mailDetails";

export default function EmailSummary() {
  return (
    <div>
      <TabDescriptionTitle
        Icon={Mail}
        tabTitle="Email Summary"
        iconClass="text-blue-600"
        iconBgClass="bg-blue-600"
        title="Teams Email Summary Agent"
        subtitle="email management"
        details="3 emails . 0 replied"
      />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 w-full">
        <div className="flex gap-5 flex-col justify-start items-start border p-6 pb-10 rounded-lg">
          <h4 className="text-lg font-bold text-black">Your Inbox</h4>
          <div className="flex gap-5 flex-col justify-start items-start w-full max-h-96 overflow-y-scroll">
            {MAIL_SUMMARY_LIST.map((item) => (
              <div
                key={item.id}
                className="border p-4 rounded-lg w-full hover:shadow-lg transition-shadow"
              >
                <div className="flex justify-between items-start">
                  <div className="flex flex-col items-start gap-2">
                    <div className="flex items-center gap-2">
                      <User size={18} />
                      <h3 className="font-semibold text-base text-black">
                        {item.title}
                      </h3>
                    </div>
                    <h3 className="font-semibold text-base text-black">
                      {item.subTitle}
                    </h3>
                    <span className="text-sm text-gray-600 text-left ellipsis-2">
                      {item.description}
                    </span>
                    <span className="flex gap-1 text-sm items-center">
                      <Clock4 size={14} />
                      {item.timeEdited}
                    </span>
                  </div>
                  <span
                    className={`text-xs font-semibold text-red-600 py-1 px-2 rounded-xl ${item.status === "high" ? "bg-red-100" : "bg-yellow-100"}`}
                  >
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <SelectDoc Icon={Mail} tabTitle={SELECT_MAIL_TITLE} />
      </div>
    </div>
  );
}
