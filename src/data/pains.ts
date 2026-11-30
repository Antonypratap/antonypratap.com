/**
 * The home page's "What's slowing your business down?" choices, written in the customer's words.
 * Each leads to the fix: a short answer, the service page, a related project and a way to talk.
 * Replace the wording with phrases real customers use as they come in.
 */
export const PAINS = [
  {
    id: 'retyping',
    pain: 'We type the same orders into different systems',
    answer: 'That is a systems integration problem.',
    detail:
      'Your website, inventory, accounting and other tools can share information automatically, so every order is entered once and every system stays in step.',
    service: 'business-systems-integration',
    project: 'freshroute-produce',
  },
  {
    id: 'manual',
    pain: 'My team spends hours checking, copying and chasing',
    answer: 'That work can be automated.',
    detail:
      'Repetitive checks, copying and follow-ups run on their own, and your team only steps in when something actually needs a decision.',
    service: 'business-process-automation',
    project: 'veyrafy',
  },
  {
    id: 'website',
    pain: "Our website doesn't bring in enquiries",
    answer: 'Your website should be your best salesperson.',
    detail:
      'Clear pages for what you offer, quote and contact forms that work on a phone, and the basics Google needs to show you to the right people.',
    service: 'digital-marketing-lead-generation',
    project: 'script-capital',
  },
  {
    id: 'leads',
    pain: 'We need more calls and quote requests',
    answer: "Let's bring in the right enquiries.",
    detail:
      'Google Ads on the searches that matter, a stronger Google Maps presence, more reviews, and tracking that shows which channel brings in paying customers.',
    service: 'digital-marketing-lead-generation',
    project: '',
  },
  {
    id: 'nofit',
    pain: 'No software fits the way we actually work',
    answer: 'Then the software should fit you.',
    detail:
      'A web or mobile app, portal or internal tool built around your process, connected to the systems you already use.',
    service: 'custom-software-development',
    project: 'opsfirst',
  },
  {
    id: 'unsure',
    pain: "Something's wrong, but I don't know where to start",
    answer: 'Start with a conversation.',
    detail:
      'Describe what is frustrating you. Together we find where the time and money are being lost, and what to fix first, before anything is built or bought.',
    service: 'technology-consulting',
    project: '',
  },
] as const;
