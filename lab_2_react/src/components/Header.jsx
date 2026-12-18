function Header({ theme, onToggleTheme }) {
  const isDark = theme === 'dark';

  return (
    <header
      className={
        isDark
          ? 'bg-slate-950 text-white border-b-4 border-teal-400 shadow-lg transition-colors duration-200'
          : 'bg-slate-900 text-white border-b-4 border-teal-500 shadow-lg transition-colors duration-200'
      }
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-3">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">
              Бацик Сергій Петрович
            </h1>
            <p className="text-base sm:text-lg font-medium text-teal-300 tracking-wide">
              Студент спеціальності «Кібербезпека», м. Львів
            </p>
          </div>
          <button
            type="button"
            onClick={onToggleTheme}
            className="self-start sm:self-auto px-4 py-2 rounded-lg bg-slate-800 border border-slate-600 text-slate-100 text-sm font-medium whitespace-nowrap cursor-pointer transition-all duration-200 hover:bg-teal-700 hover:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-400"
          >
            {isDark ? 'Денна тема' : 'Нічна тема'}
          </button>
        </div>
        <p className="max-w-2xl text-slate-300 leading-relaxed mb-6">
          Цікавлюся інформаційною безпекою, вебтехнологіями та програмуванням.
          Прагну розвиватися в ІТ-сфері та отримувати практичний досвід у розробці.
        </p>
        <nav>
          <ul className="flex flex-col sm:flex-row sm:flex-wrap gap-2.5">
            <li>
              <a
                href="#education"
                className="block sm:inline-block text-center px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-100 text-sm font-medium tracking-wide transition-all duration-200 hover:bg-teal-700 hover:border-teal-600 hover:text-white hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-teal-400"
              >
                Освіта
              </a>
            </li>
            <li>
              <a
                href="#experience"
                className="block sm:inline-block text-center px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-100 text-sm font-medium tracking-wide transition-all duration-200 hover:bg-teal-700 hover:border-teal-600 hover:text-white hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-teal-400"
              >
                Досвід
              </a>
            </li>
            <li>
              <a
                href="#skills"
                className="block sm:inline-block text-center px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-100 text-sm font-medium tracking-wide transition-all duration-200 hover:bg-teal-700 hover:border-teal-600 hover:text-white hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-teal-400"
              >
                Навички
              </a>
            </li>
            <li>
              <a
                href="#reviews"
                className="block sm:inline-block text-center px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-100 text-sm font-medium tracking-wide transition-all duration-200 hover:bg-teal-700 hover:border-teal-600 hover:text-white hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-teal-400"
              >
                Відгуки
              </a>
            </li>
            <li>
              <a
                href="#contacts"
                className="block sm:inline-block text-center px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-100 text-sm font-medium tracking-wide transition-all duration-200 hover:bg-teal-700 hover:border-teal-600 hover:text-white hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-teal-400"
              >
                Контакти
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
