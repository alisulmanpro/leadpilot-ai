export const features = [
  ["01 / DISCOVERY", "Find accounts worth contacting", "Build a lead list around your ideal customer, industry and company size."],
  ["02 / CONTEXT", "Know why each lead fits", "Keep the company details and your reason for reaching out beside every prospect."],
  ["03 / WRITING", "Draft outreach that sounds like you", "Use AI to draft a first message from real context, then edit it in your own voice."],
  ["04 / SEQUENCES", "Plan the follow-up", "Map the first email and follow-ups together, so each message has a purpose."],
  ["05 / REVIEW", "Decide what gets sent", "Keep messages in review until you’re happy with the recipient, context and copy."],
  ["06 / HANDOFF", "Keep your pipeline organized", "See which prospects still need research, a draft or a final review."],
] as const;

export const steps = [
  ["01", "Set your criteria", "Describe your ideal customer and choose the industries, regions and company sizes that fit."],
  ["02", "Build a shortlist", "Review suggested accounts and keep the ones you have a clear reason to contact."],
  ["03", "Review the outreach", "Check the drafts and sequence before any messages go out."],
] as const;

export const plans = [
  { name: "Starter", price: 29, intro: "For solo operators testing a focused outbound campaign.", benefits: ["1 workspace", "Lead discovery and lists", "AI-assisted first drafts"] },
  { name: "Growth", price: 79, intro: "For agencies running outbound across multiple clients.", benefits: ["3 workspaces", "Everything in Starter", "Multi-step sequences", "Shared review queue"], featured: true },
  { name: "Scale", price: 149, intro: "For B2B teams coordinating outreach across reps.", benefits: ["10 workspaces", "Everything in Growth", "Team review workflow", "Campaign export"] },
] as const;

export const faqs = [
  ["Who is LeadPilot AI for?", "It’s designed for B2B teams and agencies that want to research prospects and draft personalized outreach in one place."],
  ["Does it send messages automatically?", "The concept keeps drafts in a review queue. This portfolio demo does not send emails or run campaigns."],
  ["Can I bring my own leads?", "The concept supports bringing an existing list into a workspace. CSV import is not active in this frontend demo."],
  ["Is the pricing live?", "No. The plans and prices are illustrative. This is a concept demo and does not take payments."],
] as const;
