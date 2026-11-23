import { ArrowUpRight, Check, ChevronUp, Copy, Mail } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import { useI18n } from '../i18n/useI18n';
import { profile } from '../data/profile';
import ContactPreview from './ContactPreview';

const recipient = encodeURIComponent(profile.email);
const webmailLinks = [
  { label: 'Gmail', url: `https://mail.google.com/mail/?view=cm&fs=1&to=${recipient}` },
  { label: 'Outlook', url: `https://outlook.live.com/mail/0/deeplink/compose?to=${recipient}` },
];

export default function ContactSection() {
  const { t } = useI18n();
  const address = useRef(null);
  const emailOptions = useRef(null);
  const emailButton = useRef(null);
  const emailOptionsId = useId();
  const [isEmailOpen, setIsEmailOpen] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState('');

  useEffect(() => {
    if (!isEmailOpen) return;
    function handleOutsidePointer(event) {
      if (!emailOptions.current?.contains(event.target)) setIsEmailOpen(false);
    }
    document.addEventListener('pointerdown', handleOutsidePointer);
    return () => document.removeEventListener('pointerdown', handleOutsidePointer);
  }, [isEmailOpen]);

  useEffect(() => {
    if (!copyFeedback) return;
    const timer = window.setTimeout(() => setCopyFeedback(''), 2400);
    return () => window.clearTimeout(timer);
  }, [copyFeedback]);

  function closeEmailOptions() {
    emailButton.current?.focus();
    setIsEmailOpen(false);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyFeedback('copied');
    } catch {
      const selection = window.getSelection();
      if (!selection || !address.current) return;
      const range = document.createRange();
      range.selectNodeContents(address.current);
      selection.removeAllRanges();
      selection.addRange(range);
      setCopyFeedback('selected');
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="grid items-center gap-10 border-t border-white/10 pt-12 sm:pt-16 lg:grid-cols-[minmax(0,0.84fr)_minmax(0,1.16fr)] lg:gap-14 lg:pt-20">
      <div className="min-w-0">
        <h2 id="contact-title" className="max-w-[11ch] text-balance text-[clamp(2.45rem,5.5vw,4.6rem)] leading-[1.02] font-bold tracking-[-0.07em] text-white">
          {t.contact.heading}
        </h2>
        <p className="mt-5 max-w-[34ch] text-base leading-relaxed text-neutral-400 sm:text-lg">
          {t.contact.description}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1">
          <div
            ref={emailOptions}
            className="relative"
            onBlur={event => {
              if (!event.currentTarget.contains(event.relatedTarget)) setIsEmailOpen(false);
            }}
            onKeyDown={event => {
              if (isEmailOpen && event.key === 'Escape') closeEmailOptions();
            }}
          >
            <button
              ref={emailButton}
              type="button"
              aria-expanded={isEmailOpen}
              aria-controls={emailOptionsId}
              onClick={() => setIsEmailOpen(open => !open)}
              className="portfolio-contact-action inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-lg border px-4 py-2.5 text-sm font-semibold text-white transition-colors"
            >
              <Mail className="size-[17px]" aria-hidden="true" />
              {t.contact.sendEmail}
              <ChevronUp className="size-4" aria-hidden="true" />
            </button>
            <ul
              id={emailOptionsId}
              hidden={!isEmailOpen}
              className="portfolio-email-options absolute bottom-full left-0 z-20 mb-2 w-max min-w-52 rounded-xl border border-white/15 bg-[#151317] p-1.5 text-sm text-neutral-200 shadow-xl shadow-black/50"
            >
              {webmailLinks.map(({ label, url }) => (
                <li key={label}>
                  <a href={url} target="_blank" rel="noopener noreferrer" onClick={closeEmailOptions}>
                    {label}
                    <ArrowUpRight className="size-3.5 text-neutral-400" aria-hidden="true" />
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${profile.email}`} onClick={closeEmailOptions}>
                  {t.contact.openMailApp}
                </a>
              </li>
            </ul>
          </div>
          <button type="button" aria-label={t.contact.copyEmail} onClick={copyEmail} className="inline-flex min-h-11 min-w-0 items-center gap-2 rounded-lg px-1 text-left text-sm text-neutral-400 transition-colors hover:text-white">
            {copyFeedback === 'copied' ? <Check className="size-3.5 shrink-0 text-emerald-400" aria-hidden="true" /> : <Copy className="size-3.5 shrink-0" aria-hidden="true" />}
            <span ref={address} className="select-text wrap-anywhere">{profile.email}</span>
          </button>
          <span className="sr-only" role="status">
            {copyFeedback === 'copied' ? t.contact.emailCopied : copyFeedback === 'selected' ? t.contact.emailSelected : ''}
          </span>
        </div>
      </div>
      <ContactPreview />
    </section>
  );
}
