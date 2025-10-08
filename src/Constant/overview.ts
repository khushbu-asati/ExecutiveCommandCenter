import { Bot, Shield } from "lucide-react";

export const OVERVIEW_CARDS = [
  {
    id: 1,
    title: "Total Emails Sent / Received Today",
    value: "89",
    prev: "15,672",
    increasedBy: "10",
  },
  {
    id: 2,
    title: "Teams Messages Exchanged Today",
    value: "2,847",
    prev: "1,200",
    increasedBy: "8",
  },
  {
    id: 3,
    title: "Active SharePoint Documents",
    value: "4,567",
    prev: "2,500",
    increasedBy: "5",
  },
  {
    id: 4,
    title: "Files Accessed from Internal Servers",
    value: "12,934",
    prev: "7,800",
    increasedBy: "12",
  },
  {
    id: 5,
    title: "Top Collaborators",
    value: "342",
    prev: "280",
    increasedBy: "15",
  },
  {
    id: 6,
    title: "Employee Productivity Score",
    value: "94%",
    prev: "82%",
    increasedBy: "7",
  },
  {
    id: 7,
    title: "Sentimental Score",
    value: "91%",
    prev: "78%",
    increasedBy: "9",
  },
  {
    id: 8,
    title: "Response Rate",
    value: "96.8%",
    prev: "91%",
    increasedBy: "3",
  },
];

export const OVERVIEW_AI_ACTION = [
  {
    id: 1,
    title: "High-Priority Emails Require Response",
    tag: "Email Intelligence",
    description:
      "8 critical emails from executives and clients need immediate attention",
    icon: Bot,
  },
  {
    id: 2,
    title: "Security Alert: Unusual File Access",
    tag: "Security Intelligence",
    description: "3 suspicious file access patterns detected requiring review",
    icon: Shield,
  },
  {
    id: 3,
    title: "Strategic Investment Opportunity",
    tag: "Strategic Intelligence",
    description:
      "AI identified high-potential acquisition target with 92% strategic fit",
    icon: Bot,
  },
  {
    id: 4,
    title: "Market Expansion Opportunity",
    tag: "Growth Intelligence",
    description:
      "European market analysis shows $8M revenue potential with67% success probability",
    icon: Bot,
  },
];

export const OVERVIEW_CHART = [
    { id: 1, title: "Executive Performance Trends", src: "/images/ExecutivePerformanceTrends.webp" },
    { id: 2, title: "Weekly Activity Distribution", src: "/images/WeeklyActivityDistribution.webp" },
    { id: 3, title: "Productivity Score", src: "/images/ProductivityScore.webp" },
    { id: 4, title: "Communication Efficiency", src: "/images/CommunicationEfficiency.webp" },
    { id: 5, title: "Team Collaboration", src: "/images/TeamCollaboration.webp" },
]