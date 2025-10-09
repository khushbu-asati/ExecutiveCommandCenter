import { FileText, User } from "lucide-react";
import TabDescriptionTitle from "../../SharedComponents/TabDescriptionTitle";
import SelectDoc from "../../SharedComponents/SelectDoc";
import {
  DOCUMENT_SUMMARY_LIST,
  SELECT_DOCUMENT_TITLE,
} from "../../Constant/documentsDetails";
import AIResponseAndLoading from "../../SharedComponents/AIResponseAndLoading";
import { useState } from "react";

export default function DocumentSummary() {
  const [aiDocumentSummary, setAiDocumentSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(-1);

  const getDocumentSummaryFromAI = (index: number, aiSummary: string) => {
    setCurrentIndex(index);
    setLoading(true);

    setTimeout(() => {
      if (currentIndex !== index) {
        setAiDocumentSummary(aiSummary);
      }
      setLoading(false);
    }, 2000);
  };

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
          <h4 className="text-lg font-bold text-black text-left">Your Recent Meetings</h4>
          {DOCUMENT_SUMMARY_LIST.map((document, index) => (
            <div
              key={document.id}
              className="border p-4 rounded-lg w-full hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() =>
                getDocumentSummaryFromAI(index, document.aiSummary)
              }
            >
              <div className="flex justify-between items-center">
                <div className="flex flex-col items-start gap-2">
                  <div className="flex items-center gap-2">
                    <FileText className={document.color} size={18} />
                    <h3 className="font-semibold text-base text-black text-left">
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
        {currentIndex !== -1 ? (
          <AIResponseAndLoading
            loading={loading}
            aiResponse={aiDocumentSummary}
          />
        ) : (
          <SelectDoc Icon={FileText} tabTitle={SELECT_DOCUMENT_TITLE} />
        )}
      </div>
    </div>
  );
}
