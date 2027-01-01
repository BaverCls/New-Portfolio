import { useEffect, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react';
import { profile } from '../data/profile';
import { useI18n } from '../i18n/useI18n';
import { limits, rules } from '../lib/contact-rules';
import { openDialog, releasePage } from '../lib/dialog';
import Icon from './Icon';

const noErrors = { name: false, email: false, message: false, consent: false };

function Field({ id, label, error, invalid, children }) {
  return <div className="field"><label htmlFor={`f-${id}`}>{label}</label>{children}<p className="err" id={`e-${id}`} hidden={!invalid}>{error}</p></div>;
}

export default function ContactDialog({ ref }) {
  const { language, t } = useI18n();
  const { form: text } = t;
  const dialog = useRef(null), form = useRef(null), done = useRef(null), notice = useRef(null), noticeLink = useRef(null);
  const start = useRef(''), openedAt = useRef(0), formHeight = useRef(0);
  const [errors, setErrors] = useState(noErrors);
  const [length, setLength] = useState(0);
  const [untouched, setUntouched] = useState(false); // the message is still only the chosen idea
  const [reading, setReading] = useState(false); // the privacy notice replaces the form in the same window
  const [status, setStatus] = useState('idle'); // idle, sending, sent, failed, tooMany
  const [sentTo, setSentTo] = useState('');
  const [mailto, setMailto] = useState('');

  useImperativeHandle(ref, () => ({
    // The chosen idea becomes the first sentence, unless something has been typed already.
    open(sentence = '') {
      const box = form.current.elements.message;
      if (!box.value.trim() || box.value === start.current) { start.current = box.value = sentence; setLength(sentence.length); setUntouched(Boolean(sentence)); }
      openedAt.current ||= performance.now(); // reopening keeps the first time
      openDialog(dialog.current);
    },
  }), []);

  // Lay the form out once while the page is idle, so its first opening is as quick as the next ones.
  useEffect(() => {
    const warmUp = () => {
      const box = dialog.current;
      if (!box || box.open) return;
      box.style.cssText = 'display: block; visibility: hidden; transition: none'; box.getBoundingClientRect(); box.style.cssText = '';
    };
    if (window.requestIdleCallback) { const id = window.requestIdleCallback(warmUp); return () => window.cancelIdleCallback(id); }
    const id = setTimeout(warmUp, 900);
    return () => clearTimeout(id);
  }, []);

  // The window shrinks smoothly from the form to the confirmation; the tick is drawn with CSS.
  useLayoutEffect(() => {
    if (status !== 'sent') return;
    const box = dialog.current, from = formHeight.current, to = box.offsetHeight;
    if (from && from !== to && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) box.animate([{ height: `${from}px`, overflow: 'hidden' }, { height: `${to}px`, overflow: 'hidden' }], { duration: 480, easing: 'cubic-bezier(.2, .8, .2, 1)' });
    done.current.focus({ preventScroll: true });
  }, [status]);

  const wasReading = useRef(false);
  useEffect(() => {
    if (!dialog.current.open) { wasReading.current = reading; return; }
    dialog.current.scrollTop = 0;
    if (reading) notice.current.focus({ preventScroll: true }); else if (wasReading.current) noticeLink.current.focus();
    wasReading.current = reading;
  }, [reading]);

  function change(event) {
    const { name, value, checked } = event.target;
    if (errors[name]) setErrors(now => ({ ...now, [name]: !rules[name](name === 'consent' ? checked : value) }));
    if (name === 'message') { setLength(value.length); setUntouched(Boolean(start.current) && value.trim() === start.current.trim()); }
  }

  function closed() {
    releasePage();
    setReading(false);
    if (status !== 'sent') return;
    setTimeout(() => {
      if (dialog.current?.open) return;
      form.current.reset(); start.current = ''; setLength(0); setUntouched(false); setErrors(noErrors); setStatus('idle');
    }, 300);
  }

  async function submit(event) {
    event.preventDefault();
    if (status === 'sending') return;
    const fields = event.currentTarget.elements;
    const values = { name: fields.name.value, email: fields.email.value, message: fields.message.value, consent: fields.consent.checked };
    const wrong = Object.fromEntries(Object.keys(values).map(id => [id, !rules[id](values[id])]));
    setErrors(wrong);
    const first = Object.keys(wrong).find(id => wrong[id]);
    if (first) { fields[first].focus(); return; }
    setStatus('sending');
    let result = 'failed';
    try {
      const response = await fetch('/api/contact/', {
        method: 'POST', headers: { 'content-type': 'application/json' }, signal: AbortSignal.timeout(15000),
        body: JSON.stringify({ ...values, language, trap: fields.trap.value, elapsed: Math.round(performance.now() - openedAt.current) }),
      });
      // Only the function's own answer counts as sent.
      if (response.ok && (await response.json()).sent === true) result = 'sent';
      else if (response.status === 429) result = 'tooMany';
    } catch { /* No connection or no answer in time: the text stays and e-mail is offered. */ }
    if (result === 'sent') setSentTo(values.email.trim());
    else setMailto(`mailto:${profile.email}?subject=${encodeURIComponent(values.name.trim())}&body=${encodeURIComponent(values.message)}`);
    formHeight.current = dialog.current.offsetHeight;
    setStatus(result);
  }

  const failed = status === 'failed' || status === 'tooMany';
  const describe = (id, extra = '') => ({ id: `f-${id}`, name: id, 'aria-invalid': errors[id] || undefined, 'aria-describedby': `e-${id}${extra}` });

  return <dialog ref={dialog} aria-labelledby="c-title" onClose={closed} onClick={event => { if (event.target === event.currentTarget) dialog.current.close(); }}>
    <div className="sheet">
      <button type="button" className="x" aria-label={text.close} onClick={() => dialog.current.close()}><Icon name="close" /></button>
      <form ref={form} noValidate hidden={status === 'sent' || reading} onSubmit={submit} onChange={change}>
        <h2 id="c-title">{text.title}</h2>
        <div className="intro"><p>{text.intro}</p><p>{text.orEmail} <a href={`mailto:${profile.email}`}>{profile.email}</a></p></div>
        <div className="who">
        <Field id="name" label={text.name} error={text.nameError} invalid={errors.name}><input {...describe('name')} autoComplete="name" maxLength={limits.name} /></Field>
        <Field id="email" label={text.email} error={text.emailError} invalid={errors.email}><input {...describe('email')} type="email" autoComplete="email" maxLength={limits.email} /></Field>
        </div>
        <Field id="message" label={text.message} error={text.messageError} invalid={errors.message}>
          <textarea {...describe('message', ' hint count')} rows="5" maxLength={limits.message} /><div className="under"><p id="hint">{untouched && text.starterHint}</p><span className="count" id="count">{length} / {limits.message}</span></div>
        </Field>
        <div className="trap" aria-hidden="true"><label htmlFor="f-trap">{text.trap}</label><input id="f-trap" name="trap" tabIndex={-1} autoComplete="off" /></div>
        <div className="consent">
          <label><input type="checkbox" {...describe('consent')} required /><span>{text.consent} <small>{text.consentRisk}</small></span></label>
          <p className="err" id="e-consent" hidden={!errors.consent}>{text.consentError}</p>
        </div>
        <div role="status">{failed && <div className="failed"><p>{text[status]}</p><a href={mailto}>{text.byEmail}</a></div>}</div>
        <div className="send"><button className="btn primary" type="submit" disabled={status === 'sending'}>{status === 'sending' ? text.sending : text.send}</button><p>{text.privacyLead} <button type="button" ref={noticeLink} onClick={() => setReading(true)}>{text.privacyLink}</button></p></div>
      </form>
      <div ref={notice} className="notice" hidden={!reading} tabIndex={-1}>
        <h2>{text.notice.title}</h2>
        {text.notice.sections.map(([title, body], i) => <section key={title}><h3>{title}</h3><p>{body}{i === text.notice.sections.length - 1 && <> <a href={`mailto:${profile.email}`}>{profile.email}</a></>}</p></section>)}
        <button type="button" className="btn primary" onClick={() => setReading(false)}>{text.backToForm}</button>
      </div>
      <div ref={done} className="done" hidden={status !== 'sent'} tabIndex={-1} role="status">
        {status === 'sent' && <svg className="tick" viewBox="0 0 72 72" aria-hidden="true"><circle className="disc" cx="36" cy="36" r="34" /><circle className="ring" cx="36" cy="36" r="34" pathLength="1" /><path d="M22 37.5 32 47.5 51 27" pathLength="1" /></svg>}
        <h2>{text.sentTitle}</h2><p>{text.sent} <strong>{sentTo}</strong></p>
        <button type="button" className="btn primary" onClick={() => dialog.current.close()}>{text.close}</button>
      </div>
    </div>
  </dialog>;
}
