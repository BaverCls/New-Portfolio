import { profile, contactLinks } from '../data/profile';
export default function Footer() {
  return <footer className="py-12 border-t border-white/5 px-6"><div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6"><p className="text-neutral-500 text-sm">© {new Date().getFullYear()} {profile.name}.</p><div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-neutral-500">{contactLinks.map(link => <a key={link.label} href={link.url} target={link.url.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer" className="inline-flex min-h-11 items-center hover:text-white transition-colors">{link.label}</a>)}</div></div></footer>;
}
