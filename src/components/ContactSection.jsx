import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/profile';
import { useI18n } from '../i18n/useI18n';
import { createDrawing } from '../lib/drawing';
import { useContact } from './contact';

export default function ContactSection() {
  const { contact } = useI18n().t;
  const write = useContact();
  const [idea, setIdea] = useState('web');
  const svg = useRef(null);
  const drawing = useRef(null);

  useEffect(() => {
    drawing.current = createDrawing(svg.current, 'web');
    return () => drawing.current.stop();
  }, []);

  return <section className="call" id="contact">
    <h2>{contact.heading}</h2>
    <div className="callgrid">
      <div className="ask">
        <p>{contact.description}</p>
        <fieldset className="ideas">
          <legend>{contact.ideasLabel}</legend>
          {Object.entries(contact.ideas).map(([id, { label }]) => <label key={id}>
            <input type="radio" name="idea" value={id} checked={idea === id} onChange={() => { setIdea(id); drawing.current?.show(id); }} /><span>{label}</span>
          </label>)}
        </fieldset>
        <div className="go">
          <button type="button" className="btn" onClick={() => write(contact.ideas[idea].start)}>{contact.write}</button>
          <a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
      </div>
      <svg ref={svg} className="draw" viewBox="0 0 720 500" aria-hidden="true" />
    </div>
  </section>;
}
