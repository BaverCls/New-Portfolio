import { useI18n } from '../i18n/useI18n';

export default function About() {
  const { about } = useI18n().t;
  return <section className="about" id="about">
    <div className="bio"><h2>{about.heading}</h2><div>{about.bio.map((text, i) => <p key={i}>{text}</p>)}</div></div>
    <ol className="steps">{about.timeline.map((step, i) => <li key={i}>
      <span className="when">{step.year.replace('-', '–')}</span><h3>{step.title}</h3><p className="sub">{step.subtitle}</p><p>{step.description}</p>
    </li>)}</ol>
    <dl className="skills">{about.skills.map((skill, i) => <div key={i}><dt>{skill.name}</dt><dd>{skill.detail}</dd></div>)}</dl>
  </section>;
}
