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
    AI_response: `
🧠 AI Suggested Action

Based on priority scoring and sentiment analysis, 8 high-importance emails were detected — 5 from internal executives and 3 from key clients. These messages express urgent requests for approvals, meeting feedback, and project deliverables.

Recommended Actions:
1. Respond within the next 2 hours to maintain executive communication efficiency.
2. Use AI draft assistance to generate concise replies addressing key concerns.
3. Mark non-urgent follow-up threads for tomorrow’s review.

AI Summary of Priority Emails:
- 🧩 CEO Approval Request: Pending decision on Q4 strategic proposal.
- 💼 Client Escalation: Follow-up on delayed project deliverable (Client: VisionTech).
- 📅 Meeting Summary Feedback: Executive board requires final sign-off on minutes.
- 💰 Finance Update: CFO shared revised budget requiring acknowledgment.
- 🧠 R&D Inquiry: Urgent clarification needed on upcoming AI module release.

AI Confidence Level: 94%
Estimated Time to Resolve: ~25 minutes with AI-assisted replies.
`,
  },
  {
    id: 2,
    title: "Security Alert: Unusual File Access",
    tag: "Security Intelligence",
    description: "3 suspicious file access patterns detected requiring review",
    icon: Shield,
    AI_response: `
🛡️ AI Security Insight

AI detected 3 suspicious file access patterns that require immediate review. These anomalies indicate unusual user behavior and potential unauthorized activity within internal servers.

Summary of Detected Patterns:
1. User "alex.m" accessed 14 confidential project documents outside standard working hours (02:15 AM - 02:47 AM).
2. Multiple rapid file downloads from the "Finance Reports" directory by "guest-temp" account within 3 minutes.
3. File "strategic_plan_2025.xlsx" accessed from an unrecognized IP address (Singapore region).

Recommended Actions:
- Temporarily suspend suspicious accounts until verified.
- Run an access audit to confirm data integrity.
- Enable 2FA verification for affected users.
- Notify the security operations team for further investigation.

AI Risk Level: ⚠️ High
Confidence Score: 91%
Estimated Time to Review: ~20 minutes
`,
  },
  {
    id: 3,
    title: "Strategic Investment Opportunity",
    tag: "Strategic Intelligence",
    description:
      "AI identified high-potential acquisition target with 92% strategic fit",
    icon: Bot,
    AI_response: `
💼 AI Strategic Insight

AI has identified a high-potential acquisition target demonstrating a 92% strategic fit with your current business objectives and long-term roadmap.

Summary of Analysis:
1. Target Company: "NovaTech Analytics Pvt. Ltd."
2. Core Strength: Advanced AI-driven data visualization platform with enterprise adoption.
3. Market Position: Holds 8% share in the mid-tier analytics market, growing at 23% annually.
4. Strategic Overlap: 76% alignment with your existing technology stack and target customer base.
5. Financial Health: Stable revenue growth with 18% YoY profit margin.

Recommended Actions:
- Initiate preliminary due diligence and valuation assessment.
- Schedule an executive strategy meeting to evaluate integration potential.
- Use AI forecasting module to simulate post-acquisition synergies.
- Engage legal and finance teams for compliance review.

AI Confidence Level: 92%
Expected ROI Growth (Post Acquisition): 11% within first fiscal year
`,
  },
  {
    id: 4,
    title: "Market Expansion Opportunity",
    tag: "Growth Intelligence",
    description:
      "European market analysis shows $8M revenue potential with67% success probability",
    icon: Bot,
    AI_response: `
🌍 AI Growth Insight

AI-driven market analysis indicates a promising expansion opportunity in the European region, projecting approximately $8M in potential annual revenue with a 67% success probability.

Summary of Market Findings:
1. Target Regions: Germany, Netherlands, and France show the highest product demand index (avg. 82%).
2. Competitor Overview: Only 3 direct competitors operating at scale; pricing advantage margin ~12%.
3. Customer Behavior: Increased digital adoption and preference for automation solutions in mid-market enterprises.
4. Operational Feasibility: Low entry barrier with existing partnership infrastructure supporting quick rollout.
5. Risk Assessment: Moderate — primary concerns include regulatory compliance and localization requirements.

Recommended Actions:
- Initiate phased entry beginning with Germany in Q1 2026.
- Allocate regional marketing budget of $500K for initial campaign.
- Partner with local distributors for faster onboarding and market penetration.
- Conduct AI-driven sentiment analysis for product positioning in local languages.

AI Confidence Level: 67%
Projected Annual Revenue Potential: $8 Million
Estimated Launch Timeline: 3–4 months
`,
  },
];

export const OVERVIEW_CHART = [
  {
    id: 1,
    title: "Executive Performance Trends",
    src: "/images/ExecutivePerformanceTrends.webp",
  },
  {
    id: 2,
    title: "Weekly Activity Distribution",
    src: "/images/WeeklyActivityDistribution.webp",
  },
  { id: 3, title: "Productivity Score", src: "/images/ProductivityScore.webp" },
  {
    id: 4,
    title: "Communication Efficiency",
    src: "/images/CommunicationEfficiency.webp",
  },
  { id: 5, title: "Team Collaboration", src: "/images/TeamCollaboration.webp" },
];
