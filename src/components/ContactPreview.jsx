import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Monitor, Smartphone } from 'lucide-react';
import { useRef } from 'react';
import { useI18n } from '../i18n/useI18n';
import './ContactPreview.css';

const MotionDiv = motion.div;
const entranceEase = [0.2, 0.7, 0.25, 1];
const visible = { opacity: 1, x: 0, y: 0, scale: 1 };
const laptopStart = { opacity: 0, y: 22, scale: 0.97 };
const phoneStart = { opacity: 0, x: 15, y: 18 };

export default function ContactPreview() {
  const { language, t } = useI18n();
  const stage = useRef(null);
  const seen = useInView(stage, { once: true, amount: 0.25 });
  const reducedMotion = useReducedMotion();
  const showDevices = reducedMotion || seen;

  return (
    <div className="min-w-0">
      <figure ref={stage} className="contact-preview" role="img" aria-label={t.contact.previewAlt}>
        <MotionDiv
          className="contact-preview__laptop"
          aria-hidden="true"
          initial={reducedMotion ? false : laptopStart}
          animate={showDevices ? visible : laptopStart}
          transition={{ duration: reducedMotion ? 0 : 0.8, ease: entranceEase }}
        >
          <div className="contact-preview__lid">
            <img src={`/images/contact/${language}-desktop.webp`} alt="" width="1440" height="740" loading="lazy" decoding="async" />
          </div>
          <div className="contact-preview__base" />
        </MotionDiv>
        <MotionDiv
          className="contact-preview__phone"
          aria-hidden="true"
          initial={reducedMotion ? false : phoneStart}
          animate={showDevices ? visible : phoneStart}
          transition={{ duration: reducedMotion ? 0 : 0.72, delay: reducedMotion ? 0 : 0.17, ease: entranceEase }}
        >
          <img src={`/images/contact/${language}-mobile.webp`} alt="" width="390" height="844" loading="lazy" decoding="async" />
        </MotionDiv>
      </figure>

      <ul className="grid gap-x-5 border-t border-white/10 sm:grid-cols-2">
        <li className="flex items-start gap-2.5 border-b border-white/10 py-3.5 sm:border-b-0">
          <Monitor className="mt-1 size-4 shrink-0 text-red-400" aria-hidden="true" />
          <div>
            <h3 className="font-semibold text-neutral-100">{t.contact.webTitle}</h3>
            <p className="mt-1 text-sm leading-relaxed text-neutral-400">{t.contact.webDescription}</p>
          </div>
        </li>
        <li className="flex items-start gap-2.5 py-3.5">
          <Smartphone className="mt-1 size-4 shrink-0 text-red-400" aria-hidden="true" />
          <div>
            <h3 className="font-semibold text-neutral-100">{t.contact.mobileTitle}</h3>
            <p className="mt-1 text-sm leading-relaxed text-neutral-400">{t.contact.mobileDescription}</p>
          </div>
        </li>
      </ul>
    </div>
  );
}
