import { useEffect, useState } from 'react';

function Footer({ theme }) {
  const isDark = theme === 'dark';
  const [systemInfo, setSystemInfo] = useState([]);

  useEffect(() => {
    const info = {
      userAgent: navigator.userAgent,
      platform: navigator.platform || 'Невідомо',
      vendor: navigator.vendor || 'Невідомо',
      language: navigator.language || 'Невідомо',
      languages: navigator.languages ? navigator.languages.join(', ') : 'Невідомо',
      cookieEnabled: navigator.cookieEnabled ? 'Так' : 'Ні',
      onLine: navigator.onLine ? 'Онлайн' : 'Офлайн',
      hardwareConcurrency: navigator.hardwareConcurrency ? String(navigator.hardwareConcurrency) : 'Невідомо',
      screenResolution: `${screen.width} × ${screen.height}`,
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'Невідомо',
    };

    localStorage.setItem('systemInfo', JSON.stringify(info));

    const stored = JSON.parse(localStorage.getItem('systemInfo') || '{}');
    const labels = {
      userAgent: 'User-Agent',
      platform: 'Платформа (ОС)',
      vendor: 'Розробник браузера',
      language: 'Мова',
      languages: 'Мови системи',
      cookieEnabled: 'Cookie увімкнено',
      onLine: 'Стан мережі',
      hardwareConcurrency: 'Потоки CPU',
      screenResolution: 'Екран',
      timeZone: 'Часовий пояс',
    };

    const entries = Object.entries(stored).map(([key, value]) => ({
      key,
      label: labels[key] || key,
      value: String(value),
    }));

    setSystemInfo(entries);
  }, []);

  return (
    <footer
      id="contacts"
      className={
        isDark
          ? 'bg-slate-950 text-slate-200 border-t-4 border-teal-400 transition-colors duration-200'
          : 'bg-slate-900 text-slate-200 border-t-4 border-teal-500 transition-colors duration-200'
      }
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-7 pb-5">
        <h2 className="text-xl font-bold text-white tracking-wide pb-2 mb-4 border-b border-slate-700">
          Контакти
        </h2>
        <ul className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-7 text-sm">
          <li>Місто: Львів</li>
          <li>
            Email:{' '}
            <a
              href="mailto:serhii.batsyk@gmail.com"
              className="text-teal-300 transition-colors duration-200 hover:text-white hover:underline underline-offset-4 focus:outline-none focus:ring-2 focus:ring-teal-400 rounded-sm"
            >
              serhii.batsyk@gmail.com
            </a>
          </li>
          <li>
            GitHub:{' '}
            <a
              href="https://github.com/Batssyk"
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-300 transition-colors duration-200 hover:text-white hover:underline underline-offset-4 focus:outline-none focus:ring-2 focus:ring-teal-400 rounded-sm"
            >
              github.com/Batssyk
            </a>
          </li>
        </ul>

        <div className="mt-6 pt-4 border-t border-slate-800">
          <h3 className="text-sm font-semibold text-slate-200 mb-3">
            Інформація про браузер та ОС
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1.5 text-xs text-slate-300">
            {systemInfo.map((item) => (
              <li key={item.key} className="break-words">
                <span className="font-semibold text-teal-300">{item.label}: </span>
                <span>{item.value}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-5 pt-4 border-t border-slate-800 text-center text-xs italic text-slate-400">
          &copy; 2026 Бацик Сергій Петрович
        </p>
      </div>
    </footer>
  );
}

export default Footer;
