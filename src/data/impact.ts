export interface ImpactStat {
  label: string;
  value: string;
  detail: string;
}

export interface DonationMilestone {
  date: string;
  recipient: string;
  summary: string;
}

export const STATS: ImpactStat[] = [
  {
    label: 'Computers Donated',
    value: '126+',
    detail: 'Refurbished desktops & laptops placed with families and orgs',
  },
  {
    label: 'Student-Run',
    value: 'P-CEP',
    detail: 'Operated by students out of Canton Room CV 26',
  },
  {
    label: 'E-Waste Diverted',
    value: '100%',
    detail: 'Donated hardware tested, wiped, and rebuilt for reuse',
  },
];

export const MILESTONES: DonationMilestone[] = [
  {
    date: 'Oct 2026',
    recipient: 'Westland Public Library',
    summary: 'Refurbished and delivered computer donations for community access.',
  },
  {
    date: 'Ongoing',
    recipient: 'Local Families & Nonprofits',
    summary: 'Accepting unused PCs, laptops, and peripherals in Canton Room CV 26.',
  },
];
