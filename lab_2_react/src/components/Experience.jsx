function Experience({ theme }) {
  const isDark = theme === 'dark';

  return (
    <section
      id="experience"
      className={
        isDark
          ? 'md:col-span-2 bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-md transition-all duration-200 hover:border-teal-500 hover:shadow-lg'
          : 'md:col-span-2 bg-white border border-slate-200 rounded-xl p-6 shadow-md transition-all duration-200 hover:border-teal-400 hover:shadow-lg'
      }
    >
      <h2
        className={
          isDark
            ? 'text-xl font-bold text-white tracking-wide pb-2 mb-4 border-b-2 border-teal-500'
            : 'text-xl font-bold text-slate-900 tracking-wide pb-2 mb-4 border-b-2 border-teal-600'
        }
      >
        Досвід
      </h2>
      <h3
        className={
          isDark
            ? 'text-lg font-semibold text-slate-100 mb-1'
            : 'text-lg font-semibold text-slate-800 mb-1'
        }
      >
        Навчальна та самостійна практика
      </h3>
      <p className={isDark ? 'text-sm text-slate-300 mb-3' : 'text-sm text-slate-600 mb-3'}>
        2025 – 2026
      </p>
      <ul
        className={
          isDark
            ? 'list-disc pl-5 space-y-2 text-slate-300 leading-relaxed'
            : 'list-disc pl-5 space-y-2 text-slate-700 leading-relaxed'
        }
      >
        <li>Написання скриптів та програм на Python (обробка даних, робота з файлами, ООП).</li>
        <li>Розробка консольних і базових десктопних застосунків на C#.</li>
        <li>Робота з базами даних у MySQL (створення таблиць, додавання, зміна та пошук записів).</li>
        <li>Ведення проєктів із використанням Git та GitHub.</li>
      </ul>
    </section>
  );
}

export default Experience;
