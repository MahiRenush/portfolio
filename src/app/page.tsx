import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Hero, Skills, Experience, Projects, Contact } from '@/components/sections';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}