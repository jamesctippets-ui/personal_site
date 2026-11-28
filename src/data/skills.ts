// Skills grouped by category. Shown on the home page and the resume.

export interface SkillGroup {
  category: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    category: 'Cloud & Identity',
    items: ['Microsoft 365', 'Entra ID', 'Exchange Online', 'Intune', 'SharePoint', 'Teams', 'Defender', 'On-prem Active Directory', 'Group Policy'],
  },
  {
    category: 'Security & Network',
    items: ['FortiGate', 'VPN', 'CrowdStrike EDR', 'BitLocker', 'OPNsense', 'Wazuh', 'WireGuard', 'UniFi', 'Meraki', 'TCP/IP'],
  },
  {
    category: 'Platforms & ITSM',
    items: ['ServiceNow', 'Citrix', 'Workday', 'Datto RMM', 'ScreenConnect', 'Proxmox', 'Windows Server', 'Linux', 'macOS'],
  },
  { category: 'Healthcare Systems', items: ['Epic (incl. MyChart)', 'Athena'] },
  {
    category: 'Automation & Dev',
    items: ['PowerShell', 'Python', 'SQL', 'JavaScript', 'React', 'Supabase (PostgreSQL)', 'Firebase', 'REST APIs', 'Git'],
  },
  {
    category: 'Hardware',
    items: ['PC/Mobile Repair', 'Diagnostics', 'Data Center Components', 'Device Imaging & Decommission'],
  },
];
