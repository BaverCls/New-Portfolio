export const profile = {
  name: 'Mustafa Baver Çalış',
  role: 'Full-Stack Developer',
  signature: 'Baver Çalış',
  location: 'İstanbul, Türkiye',
  email: 'mustafabavercalis@gmail.com',
  // Public file in public/cv/; it must not contain a phone number. The button is hidden while this is empty.
  cvUrl: '/cv/Mustafa-Baver-Calis-CV.pdf',
};

export interface ContactLink { label: string; url: string; }
export const contactLinks: ContactLink[] = [
  { label: 'GitHub', url: 'https://github.com/BaverCls' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/bavercalis/' },
  { label: 'Instagram', url: 'https://www.instagram.com/bavercls/' },
];
