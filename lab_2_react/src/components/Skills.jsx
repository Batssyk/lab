function Skills({ theme }) {
  const isDark = theme === 'dark';
  const itemClass = isDark
    ? 'bg-slate-800 text-teal-200 border border-slate-700 border-l-4 border-l-teal-400 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-transform duration-200 hover:translate-x-1'
    : 'bg-teal-50 text-teal-900 border border-teal-200 border-l-4 border-l-teal-700 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-transform duration-200 hover:translate-x-1';

  return (
    <section
      id="skills"
      className={
        isDark
          ? 'md:col-span-1 bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-md transition-all duration-200 hover:border-teal-500 hover:shadow-lg'
          : 'md:col-span-1 bg-white border border-slate-200 rounded-xl p-6 shadow-md transition-all duration-200 hover:border-teal-400 hover:shadow-lg'
      }
    >
      <h2
        className={
          isDark
            ? 'text-xl font-bold text-white tracking-wide pb-2 mb-4 border-b-2 border-teal-500'
            : 'text-xl font-bold text-slate-900 tracking-wide pb-2 mb-4 border-b-2 border-teal-600'
        }
      >
        Навички
      </h2>
      <ul className="flex flex-col gap-2.5">
        <li className={itemClass}>Мови програмування: Python, C#</li>
        <li className={itemClass}>Бази даних: MySQL</li>
        <li className={itemClass}>Git, GitHub</li>
        <li className={itemClass}>Англійська мова — рівень B1</li>
      </ul>
    </section>
  );
}

export default Skills;
