// Content for the /resume page. Skills come from skills.ts and contact
// details from profile.ts, so they are not repeated here.

export interface Role {
  title: string;
  organization: string;
  location?: string;
  /** Free text, e.g. "Jan 2024". Omit for an ongoing side role. */
  start?: string;
  /** Free text; use "Present" for a current role. */
  end: string;
  highlights: string[];
}

export interface Education {
  credential: string;
  institution: string;
  year: string;
  details?: string;
}

export interface Certification {
  name: string;
  issuer?: string;
  year?: string;
  url?: string;
  /** Still studying for it. Shown with an "in progress" note and left out of "Certified" lists. */
  inProgress?: boolean;
}

export interface Resume {
  summary: string;
  experience: Role[];
  education: Education[];
  certifications: Certification[];
}

export const resume: Resume = {
  summary:
    'IT professional with five years of progressive experience supporting healthcare organizations in HIPAA-regulated environments, spanning Microsoft 365 and Entra ID administration, on-premises Active Directory, firewall and endpoint security, and high-volume service desk operations. Delivered 2,500+ ticket resolutions for enterprise clients, supported identity and data migration projects, and currently a top performer on an 11-person service desk team, closing 14% of all tickets. Combines hands-on technical depth with clear communication, rigorous documentation, and a commitment to permanent fixes over workarounds.',
  experience: [
    {
      title: 'Service Desk Analyst',
      organization: 'Valley Health',
      location: 'Winchester, VA',
      start: 'Sep 2026',
      end: 'Present',
      highlights: [
        'Top performer on a team of 11: account for 14% of all ticket closures, with first-call resolution averaging just under 3 minutes across 20–30 calls per day.',
        'Triage calls, email and ServiceNow tickets from internal users, remediating immediate issues within a 15-minute target across Citrix, Epic, Workday (employment verification) and on-premises Active Directory.',
        'Escalate complex issues to the appropriate specialist queue (150+ across the organization) with detailed documentation and interim workarounds that preserve clinical continuity.',
        'Coordinate with third-party vendors to maintain secure access to internal systems, protecting patient medical information in a security-first, HIPAA-regulated environment.',
        'Support patients through the MyChart help line, restoring account access and guiding portal use.',
      ],
    },
    {
      title: 'IT Consultant (part-time)',
      organization: 'Fort Mill History Museum',
      end: 'Present',
      highlights: [
        'Provision and configure devices for the Executive Director.',
        'Provide anytime help by text for staff questions and quick fixes.',
        'Set up and manage the museum’s printers, and handle data transfers between devices.',
      ],
    },
    {
      title: 'IT Support Consultant',
      organization: 'Miles IT',
      location: 'Remote',
      start: 'Jan 2025',
      end: 'Sep 2026',
      highlights: [
        'Resolved 2,500+ tickets for enterprise healthcare clients (500+ users), earning 250+ dedicated positive feedback ratings.',
        'Administered Microsoft 365 (Exchange Online, Entra ID, Intune, SharePoint, Teams, Defender) across multiple medical organizations; automated mailbox, permission and bulk configuration changes with PowerShell.',
        'Configured and supported FortiGate firewalls and VPNs; managed CrowdStrike EDR, BitLocker and Intune MDM endpoint security.',
        'Supported AD-to-Entra ID and SharePoint migrations and led secure device decommissioning for a client shutdown; authored SOPs and mentored new technicians.',
      ],
    },
    {
      title: 'Project Technical Support',
      organization: 'Maverik',
      start: 'Dec 2023',
      end: 'Dec 2024',
      highlights: [
        'Supported 400+ retail locations via ServiceNow; led technical execution of the Kum & Go rebrand and administered MySQL, POS and back-office systems.',
      ],
    },
    {
      title: 'Desktop Support Technician',
      organization: 'Intermountain Healthcare',
      start: 'Aug 2023',
      end: 'Dec 2023',
      highlights: ['Provided on-site hospital IT and data center hardware support; conducted HIPAA-aligned inventory audits.'],
    },
    {
      title: 'Lead Electronics / IT Technician',
      organization: 'Fixit Mobile Bad Apple',
      start: 'Aug 2021',
      end: 'Aug 2023',
      highlights: ['Supervised repair operations, team workflow and client communication in a high-volume environment.'],
    },
  ],
  education: [],
  certifications: [
    { name: 'Microsoft Azure Fundamentals (AZ-900)' },
    { name: 'CompTIA Network+' },
    { name: 'CompTIA A+' },
    { name: 'Microsoft 365 Certified: AI Services Administrator Associate (AB-650)', inProgress: true },
    { name: 'Claude Certified Associate – Foundations (CCAO-F)', inProgress: true },
  ],
};
