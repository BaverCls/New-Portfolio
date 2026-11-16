export const profile = {
  name: 'Mustafa Baver Çalış',
  role: 'Full-Stack Developer',
  initials: 'MB',
  location: 'İstanbul, Türkiye',
  experienceLabel: '2+',
  projectCountLabel: '10+',
};

export interface ContactLink { label: string; url: string; }
// Only public links already present in the original portfolio. Add a verified mailto: here if desired.
export const contactLinks: ContactLink[] = [
  { label: 'GitHub', url: 'https://github.com/BaverCls' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/bavercalis/' },
  { label: 'Instagram', url: 'https://www.instagram.com/bavercls/' },
];
