import About from '../components/About';
import ContactSection from '../components/ContactSection';
import Hero from '../components/Hero';
import ProjectWall from '../components/ProjectWall';

export default function Home() {
  return <main id="main"><Hero /><ProjectWall /><About /><ContactSection /></main>;
}
