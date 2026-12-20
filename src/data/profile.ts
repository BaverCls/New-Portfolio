export const profile = {
  name: 'Mustafa Baver Çalış',
  role: 'Full-Stack Developer',
  initials: 'MB',
  signature: { name: 'Baver Çalış', monogram: 'BÇ' },
  location: 'İstanbul, Türkiye',
  experienceLabel: '3+',
  projectCountLabel: '20+',
  email: 'mustafabavercalis@gmail.com',
};

export interface ContactLink { label: string; url: string; }
export const contactLinks: ContactLink[] = [
  { label: 'GitHub', url: 'https://github.com/BaverCls' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/bavercalis/' },
  { label: 'Instagram', url: 'https://www.instagram.com/bavercls/' },
];
