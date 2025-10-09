import TypingText from "./TypingText";
import Loader from "./Loader";

export default function AIResponseAndLoading({
  loading = false,
  aiResponse = "",
}: {
  loading: boolean;
  aiResponse: string;
}) {
  return (
    <div
      className={`flex border p-10 rounded-lg hover:shadow-lg transition-shadow ${loading ? "justify-center items-center" : "justify-start items-start text-left whitespace-pre-wrap"}`}
    >
      {loading ? (
        <Loader className="h-8 w-8" />
      ) : aiResponse !== "" ? (
        <TypingText text={aiResponse} />
      ) : null}
    </div>
  );
}
