import { useI18n } from '../i18n/useI18n';
import { contactLinks } from '../data/profile';
import ContactSteps from "./ContactSteps";

export default function ContactSection() {
  const { t } = useI18n();
  return (
    <section id="contact" className="relative grid md:grid-cols-2 gap-12 items-center pt-20 border-t border-white/[0.06]">
      <div className="flex flex-col gap-5">
        <p className="text-xl italic text-neutral-500 border-l border-[#A30000]/70 pl-4 leading-relaxed">
          “{t.contact.quote}”
        </p>
        <h2 className="text-3xl font-extrabold text-white leading-snug">
          {t.contact.heading}
        </h2>
        <div className="flex flex-wrap gap-3">
          {contactLinks.map(link => <a key={link.label} href={link.url} target={link.url.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer" className="inline-flex items-center px-5 py-3 border border-[#A30000]/55 rounded-lg font-medium text-sm text-white/80 hover:bg-[#A30000]/20 transition-colors">{link.label} ↗</a>)}
        </div>
      </div>
      
      <ContactSteps />
    </section>
  );
}
