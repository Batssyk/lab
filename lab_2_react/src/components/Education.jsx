function Education({ theme }) {
  const isDark = theme === 'dark';

  return (
    <section
      id="education"
      className={
        isDark
          ? 'md:col-span-3 bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-md transition-all duration-200 hover:border-teal-500 hover:shadow-lg'
          : 'md:col-span-3 bg-white border border-slate-200 rounded-xl p-6 shadow-md transition-all duration-200 hover:border-teal-400 hover:shadow-lg'
      }
    >
      <h2
        className={
          isDark
            ? 'text-xl font-bold text-white tracking-wide pb-2 mb-4 border-b-2 border-teal-500'
            : 'text-xl font-bold text-slate-900 tracking-wide pb-2 mb-4 border-b-2 border-teal-600'
        }
      >
        Освіта
      </h2>
      <h3
        className={
          isDark
            ? 'text-lg font-semibold text-slate-100 mb-1'
            : 'text-lg font-semibold text-slate-800 mb-1'
        }
      >
        Національний університет «Львівська політехніка»
      </h3>
      <p className={isDark ? 'text-sm text-slate-300' : 'text-sm text-slate-600'}>
        Спеціальність: Кібербезпека (2025 – дотепер)
      </p>
    </section>
  );
}

export default Education;
