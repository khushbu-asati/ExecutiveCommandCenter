import { ChartColumn, Mail, FileText, Video, TrendingUp } from "lucide-react";
import MeetingSummary from "../modules/MeetingSummary";
import Analytics from "../modules/Analytics";
import DocumentSummary from "../modules/DocumentSummary";
import EmailSummary from "../modules/EmailSummary";
import Overview from "../modules/Overview";

export const TABS_LIST = [
  { label: "Overview", icon: ChartColumn, description: Overview },
  { label: "Email Summary", icon: Mail, description: EmailSummary },
  { label: "Document Summary", icon: FileText, description: DocumentSummary },
  { label: "Meeting Summary", icon: Video, description: MeetingSummary },
  { label: "Analytics", icon: TrendingUp, description: Analytics },
];
