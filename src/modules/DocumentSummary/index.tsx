import { FileText, User } from "lucide-react";
import TabDescriptionTitle from "../../SharedComponents/TabDescriptionTitle";
import SelectDoc from "../../SharedComponents/SelectDoc";
import { DOCUMENT_SUMMARY_LIST, SELECT_DOCUMENT_TITLE } from "../../Constant/documentsDetails";

export default function DocumentSummary() {
  return (
    <div>
      <TabDescriptionTitle
        Icon={FileText}
        tabTitle="Document Summary"
        iconClass="text-purple-600"
        iconBgClass="bg-purple-600"
        title="Document Summary Agent"
        subtitle="document analysis"
        details="3 document available"
      />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 w-full">
        <div className="flex gap-5 flex-col justify-start items-start border p-6 pb-10 rounded-lg">
          <h4 className="text-lg font-bold text-black">Your Recent Meetings</h4>
          {DOCUMENT_SUMMARY_LIST.map((document) => (
            <div
              key={document.id}
              className="border p-4 rounded-lg w-full hover:shadow-lg transition-shadow"
            >
              <div className="flex justify-between items-center">
                <div className="flex flex-col items-start gap-2">
                  <div className="flex items-center gap-2">
                    <FileText className={document.color} size={18} />
                    <h3 className="font-semibold text-base text-black">
                      {document.title}
                    </h3>
                  </div>
                  <span className="text-sm text-gray-600">{document.size}</span>
                  <span className="flex gap-1 text-sm items-center">
                    <User size={14} />
                    {document.owner}
                  </span>
                </div>
                <span className="text-sm text-gray-600">
                  {document.timeEdited}
                </span>
              </div>
            </div>
          ))}
        </div>
        <SelectDoc
          Icon={FileText}
          tabTitle={SELECT_DOCUMENT_TITLE}
        />
      </div>
    </div>
  );
}
