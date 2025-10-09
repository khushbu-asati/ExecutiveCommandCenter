import {
  TriangleAlert,
  Eye,
  Bot,
  ChevronDown,
  EyeOff,
  ChevronUp,
} from "lucide-react";
import { OVERVIEW_AI_ACTION } from "../../Constant/overview";
import { useState } from "react";
import TypingText from "../../SharedComponents/TypingText";
import Loader from "../../SharedComponents/Loader";

export default function AIActions() {
  const [aiActionDetails, setAiActionDetails] = useState(
    [] as { index: number; description: string; showHide: boolean }[]
  );
  const [loading, setLoading] = useState({ index: -1, state: false });

  const handleAIActionClick = (index: number, description: string) => {
    setLoading({ index, state: true });

    setTimeout(() => {
      const isAlreadyAdded = aiActionDetails.some(
        (action) => action.index === index
      );
      if (!isAlreadyAdded) {
        setAiActionDetails([
          ...aiActionDetails,
          {
            index,
            description: description || "No additional details provided.",
            showHide: true,
          },
        ]);
      }
      setLoading({ index: -1, state: false });
    }, 2000);
  };

  const ShowHideAIResponse = (index: number) => {
    const isVisible = aiActionDetails.find(
      (detail) => detail.index === index
    )?.showHide;
    setAiActionDetails(
      aiActionDetails.map((detail) =>
        detail.index === index ? { ...detail, showHide: !isVisible } : detail
      )
    );
  };

  return (
    <div className="flex flex-col gap-4 w-full">
      {OVERVIEW_AI_ACTION.map((action, index) => (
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
            <button
              className="flex items-center gap-2 font-semibold text-gray-600 text-sm"
              onClick={() => ShowHideAIResponse(index)}
            >
              {aiActionDetails.find((detail) => detail.index === index)
                ?.showHide ? (
                <>
                  <EyeOff size={14} /> Hide Details <ChevronUp size={14} />
                </>
              ) : (
                <>
                  <Eye size={14} /> View Details <ChevronDown size={14} />
                </>
              )}
            </button>
            <button
              className={`flex items-center gap-2 justify-center bg-blue-600 min-w-[146px] min-h-9 font-semibold p-2 rounded-md text-white text-sm ${loading.state && loading.index !== -1 && "cursor-not-allowed"}`}
              onClick={() => handleAIActionClick(index, action.AI_response)}
              disabled={loading.state && loading.index !== -1}
            >
              {loading.state && loading.index === index ? (
                <Loader />
              ) : (
                <>
                  <Bot size={14} /> Trigger AI Action
                </>
              )}
            </button>
          </div>
          {aiActionDetails.map(
            (detail) =>
              detail.index === index &&
              detail.showHide && (
                <div
                  key={detail.index}
                  className="mt-4 p-4 bg-gray-100 rounded text-left"
                  style={{ whiteSpace: "pre-wrap" }}
                >
                  <TypingText text={detail.description} />
                </div>
              )
          )}
        </div>
      ))}
    </div>
  );
}

