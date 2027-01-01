import { useEffect, useImperativeHandle, useRef, useState } from 'react';
import { profile } from '../data/profile';
import { useI18n } from '../i18n/useI18n';
import { limits, rules } from '../lib/contact-rules';
import { openDialog, releasePage } from '../lib/dialog';
import Icon from './Icon';

const noErrors = { name: false, email: false, message: false };

function Field({ id, label, error, invalid, children }) {
  return <div className="field"><label htmlFor={`f-${id}`}>{label}</label>{children}<p className="err" id={`e-${id}`} hidden={!invalid}>{error}</p></div>;
}

export default function ContactDialog({ ref }) {
  const { language, t } = useI18n();
  const { form: text } = t;
  const dialog = useRef(null), form = useRef(null), done = useRef(null);
  const start = useRef(''), openedAt = useRef(0);
  const [errors, setErrors] = useState(noErrors);
  const [length, setLength] = useState(0);
  const [status, setStatus] = useState('idle'); // idle, sending, sent, failed, tooMany
  const [sentTo, setSentTo] = useState('');
  const [mailto, setMailto] = useState('');

  useImperativeHandle(ref, () => ({
    // The chosen idea becomes the first sentence, unless something has been typed already.
    open(sentence = '') {
      const box = form.current.elements.message;
      if (!box.value.trim() || box.value === start.current) { start.current = box.value = sentence; setLength(sentence.length); }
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

  useEffect(() => { if (status === 'sent') done.current.focus(); }, [status]);

  const valid = (id, value) => rules[id](id === 'message' && start.current && value.startsWith(start.current) ? value.slice(start.current.length) : value);

  function change(event) {
    const { name, value } = event.target;
    if (errors[name]) setErrors(now => ({ ...now, [name]: !valid(name, value) }));
    if (name === 'message') setLength(value.length);
  }

  function closed() {
    releasePage();
    if (status !== 'sent') return;
    setTimeout(() => {
      if (dialog.current?.open) return;
      form.current.reset(); start.current = ''; setLength(0); setErrors(noErrors); setStatus('idle');
    }, 300);
  }

  async function submit(event) {
    event.preventDefault();
    if (status === 'sending') return;
    const fields = event.currentTarget.elements;
    const values = { name: fields.name.value, email: fields.email.value, message: fields.message.value };
    const wrong = Object.fromEntries(Object.keys(values).map(id => [id, !valid(id, values[id])]));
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
    setStatus(result);
  }

  const failed = status === 'failed' || status === 'tooMany';
  const describe = (id, extra = '') => ({ id: `f-${id}`, name: id, 'aria-invalid': errors[id] || undefined, 'aria-describedby': `e-${id}${extra}` });

  return <dialog ref={dialog} aria-labelledby="c-title" onClose={closed} onClick={event => { if (event.target === event.currentTarget) dialog.current.close(); }}>
    <div className="sheet">
      <button type="button" className="x" aria-label={text.close} onClick={() => dialog.current.close()}><Icon name="close" /></button>
      <form ref={form} noValidate hidden={status === 'sent'} onSubmit={submit} onChange={change}>
        <h2 id="c-title">{text.title}</h2><p className="intro">{text.intro}</p>
        <Field id="name" label={text.name} error={text.nameError} invalid={errors.name}><input {...describe('name')} autoComplete="name" maxLength={limits.name} /></Field>
        <Field id="email" label={text.email} error={text.emailError} invalid={errors.email}><input {...describe('email')} type="email" autoComplete="email" maxLength={limits.email} /></Field>
        <Field id="message" label={text.message} error={text.messageError} invalid={errors.message}>
          <textarea {...describe('message', ' count')} rows="5" maxLength={limits.message} /><span className="count" id="count">{length} / {limits.message}</span>
        </Field>
        <div className="trap" aria-hidden="true"><label htmlFor="f-trap">{text.trap}</label><input id="f-trap" name="trap" tabIndex={-1} autoComplete="off" /></div>
        <div role="status">{failed && <div className="failed"><p>{text[status]}</p><a href={mailto}>{text.byEmail}</a></div>}</div>
        <div className="send"><button className="btn primary" type="submit" disabled={status === 'sending'}>{status === 'sending' ? text.sending : text.send}</button><p>{text.privacy}</p></div>
        <p className="alt">{text.orEmail} <a href={`mailto:${profile.email}`}>{profile.email}</a></p>
      </form>
      <div ref={done} className="done" hidden={status !== 'sent'} tabIndex={-1} role="status">
        <h2>{text.sentTitle}</h2><p>{text.sent} <strong>{sentTo}</strong></p>
        <button type="button" className="btn primary" onClick={() => dialog.current.close()}>{text.close}</button>
      </div>
    </div>
  </dialog>;
}
