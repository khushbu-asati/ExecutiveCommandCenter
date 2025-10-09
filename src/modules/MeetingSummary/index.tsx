import { Video, Clock4, Users } from "lucide-react";
import TabDescriptionTitle from "../../SharedComponents/TabDescriptionTitle";
import SelectDoc from "../../SharedComponents/SelectDoc";
import {
  MEETINGS_LIST,
  SELECT_MEETING_TITLE,
} from "../../Constant/meetingsDetails";
import AIResponseAndLoading from "../../SharedComponents/AIResponseAndLoading";
import { useState } from "react";

export default function MeetingSummary() {
  const [aiMeetingSummary, setAiMeetingSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(-1);

  const getMeetingSummaryFromAI = (index: number, aiReply: string) => {
    setCurrentIndex(index);
    setLoading(true);

    setTimeout(() => {
      if (currentIndex !== index) {
        setAiMeetingSummary(aiReply);
      }
      setLoading(false);
    }, 2000);
  };

  return (
    <div>
      <TabDescriptionTitle
        Icon={Video}
        tabTitle="Meeting Summary"
        iconClass="text-green-600"
        iconBgClass="bg-green-600"
        title="Teams Meeting Summary Agent"
        subtitle="meeting analysis"
        details="2 meetings available"
      />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 w-full">
        <div className="flex gap-5 flex-col justify-start items-start border p-6 pb-10 rounded-lg">
          <h4 className="text-lg font-bold text-black text-left">Your Recent Meetings</h4>
          {MEETINGS_LIST.map((meeting, index) => (
            <div
              key={meeting.id}
              className="border p-4 rounded-lg w-full hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => getMeetingSummaryFromAI(index, meeting.aiReply)}
            >
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Video className="text-green-600" size={18} />
                  <h3 className="font-semibold text-base text-black text-left">
                    {meeting.title}
                  </h3>
                </div>
                <p className="text-xs text-green-600 bg-green-100 py-1 px-2 rounded-xl">
                  {meeting.status}
                </p>
              </div>
              <div className="flex justify-between items-center mt-2">
                <div className="flex items-center gap-4">
                  <span className="flex gap-1 text-sm items-center">
                    <Clock4 size={14} />
                    {meeting.duration}
                  </span>
                  <span className="flex gap-1 text-sm items-center">
                    <Users size={14} />
                    {meeting.member} attendees
                  </span>
                </div>
                <span className="text-sm text-gray-600">{meeting.date}</span>
              </div>
            </div>
          ))}
        </div>
        {currentIndex !== -1 ? (
          <AIResponseAndLoading
            loading={loading}
            aiResponse={aiMeetingSummary}
          />
        ) : (
          <SelectDoc Icon={Video} tabTitle={SELECT_MEETING_TITLE} />
        )}
        {/* <SelectDoc Icon={Video} tabTitle={SELECT_MEETING_TITLE} /> */}
      </div>
    </div>
  );
}
