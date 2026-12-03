import { Apps } from './components/Apps';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { ThemeProvider } from './theme/ThemeProvider';

export default function App() {
  return (
    <ThemeProvider>
      <a className="skip-link" href="#experience">
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Education />
        <Apps />
        <Contact />
      </main>
      <Footer />
    </ThemeProvider>
  );
}
