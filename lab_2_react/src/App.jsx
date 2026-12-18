import { useEffect, useState } from 'react';
import Header from './components/Header';
import Education from './components/Education';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import ContactForm from './components/ContactForm';

function App() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const currentHour = new Date().getHours();
    if (currentHour >= 7 && currentHour < 21) {
      setTheme('light');
    } else {
      setTheme('dark');
    }
  }, []);

  useEffect(() => {
    document.body.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const isDark = theme === 'dark';

  return (
    <div
      className={
        isDark
          ? 'dark min-h-screen flex flex-col bg-slate-950 text-slate-100 font-sans antialiased transition-colors duration-200'
          : 'min-h-screen flex flex-col bg-slate-100 text-slate-800 font-sans antialiased transition-colors duration-200'
      }
    >
      <Header theme={theme} onToggleTheme={handleToggleTheme} />
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 md:grid-cols-3 gap-5 content-start">
        <Education theme={theme} />
        <Experience theme={theme} />
        <Skills theme={theme} />
        <Reviews theme={theme} />
      </main>
      <Footer theme={theme} />
      <ContactForm theme={theme} />
    </div>
  );
}

export default App;
