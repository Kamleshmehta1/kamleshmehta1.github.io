export interface NavLinkItem {
  id: string;
  label: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { id: 'projects', label: 'Work' },
  { id: 'lab', label: 'Lab' },
  { id: 'experience', label: 'Experience' },
  { id: 'opensource', label: 'Open Source' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];
