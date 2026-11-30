// Identity and contact details shown in the header, hero, footer and resume.
// Everything marked TODO is placeholder text to replace with real details.

export interface SocialLink {
  label: string;
  href: string;
}

export interface Profile {
  name: string;
  title: string;
  location: string;
  /** One or two sentences for the hero section. */
  tagline: string;
  /** Longer "About" copy; each string is a paragraph. */
  about: string[];
  /** Leave empty to hide the email link. */
  email: string;
  links: SocialLink[];
  /**
   * Path (relative to /public) of a downloadable resume PDF, e.g. "resume.pdf".
   * Leave empty until the file exists; the download button is hidden while empty.
   */
  resumePdf: string;
  /** Freelance consulting offer. Set `open: false` to hide it everywhere. */
  consulting: {
    open: boolean;
    blurb: string;
    focus: string[];
    /** How pricing and replies work, one short line each. Empty hides it. */
    terms: string[];
  };
}

export const profile: Profile = {
  name: 'James Tippets',
  title: 'Microsoft 365, Identity & Infrastructure Support',
  location: 'Middletown, Virginia',
  tagline:
    'Healthcare IT professional working across Microsoft 365, Entra ID, Active Directory, firewalls and endpoint security, and building software with AI on the side.',
  about: [
    "I have five years of IT experience supporting healthcare organizations. I'm a Service Desk Analyst at Valley Health in Winchester, Virginia, where I'm a top performer on an 11-person team and close 14% of all tickets. Before that I resolved 2,500+ tickets for healthcare clients at Miles IT, administering Microsoft 365, Entra ID, Intune and FortiGate firewalls in HIPAA-regulated environments.",
    "I care about fixing the root cause instead of applying a band-aid, and about explaining technical problems clearly. In my free time I'm the IT consultant for the Fort Mill History Museum, and I build things with Claude: a certification study app, a personal AI assistant, a couple of games, and a security-focused home lab.",
    "I'm open to IT consulting inquiries, with a focus on hardware and repair, Microsoft 365 management, and AI consulting.",
  ],
  email: 'James.C.Tippets@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/jamesctippets-ui' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/james-tippets-5075442bb/' },
  ],
  resumePdf: 'James_Tippets_Resume.pdf',
  consulting: {
    open: true,
    blurb:
      'Available for freelance IT consulting for small businesses, nonprofits and individuals. Get in touch with a short description of what you need.',
    focus: [
      'Hardware & repair: diagnostics, upgrades, data recovery and device setup',
      'Microsoft 365 management: Exchange, Teams, SharePoint, Intune and licensing',
      'AI consulting: practical Claude/AI workflows, automation and assistants',
    ],
    terms: [
      'Start with a free 15-minute call. You get a fixed quote before any work begins.',
      'I reply to inquiries within two business days.',
    ],
  },
};
