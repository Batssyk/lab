import { useEffect, useState } from 'react';

const MODAL_DELAY_MS = 60000;

function ContactForm({ theme }) {
  const isDark = theme === 'dark';
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, MODAL_DELAY_MS);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  const inputClass = isDark
    ? 'w-full px-3 py-2 rounded-lg border border-slate-700 bg-slate-800 text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400'
    : 'w-full px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500';

  const labelClass = isDark
    ? 'block text-sm font-semibold text-slate-200 mb-1'
    : 'block text-sm font-semibold text-slate-800 mb-1';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          setIsOpen(false);
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="react-modal-title"
        className={
          isDark
            ? 'w-full max-w-md rounded-xl bg-slate-900 text-slate-100 border border-slate-700 p-6 shadow-2xl'
            : 'w-full max-w-md rounded-xl bg-white text-slate-900 border border-slate-200 p-6 shadow-2xl'
        }
      >
        <div
          className={
            isDark
              ? 'flex items-center justify-between pb-3 mb-4 border-b-2 border-teal-500'
              : 'flex items-center justify-between pb-3 mb-4 border-b-2 border-teal-600'
          }
        >
          <h2 id="react-modal-title" className={isDark ? 'text-xl font-bold text-white' : 'text-xl font-bold text-slate-900'}>
            Зворотний зв’язок
          </h2>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Закрити"
            className={
              isDark
                ? 'text-2xl leading-none text-slate-400 hover:text-white cursor-pointer px-1'
                : 'text-2xl leading-none text-slate-500 hover:text-slate-900 cursor-pointer px-1'
            }
          >
            &times;
          </button>
        </div>

        <form action="https://formspree.io/f/xpprjpyv" method="POST" className="space-y-3">
          <div>
            <label htmlFor="rf-name" className={labelClass}>Ім’я</label>
            <input
              id="rf-name"
              type="text"
              name="name"
              placeholder="Введіть ваше ім’я"
              className={inputClass}
              required
            />
          </div>

          <div>
            <label htmlFor="rf-email" className={labelClass}>Email</label>
            <input
              id="rf-email"
              type="email"
              name="email"
              placeholder="example@gmail.com"
              className={inputClass}
              required
            />
          </div>

          <div>
            <label htmlFor="rf-phone" className={labelClass}>Номер телефону</label>
            <input
              id="rf-phone"
              type="tel"
              name="phone"
              placeholder="+380 XX XXX XX XX"
              className={inputClass}
              required
            />
          </div>

          <div>
            <label htmlFor="rf-message" className={labelClass}>Повідомлення</label>
            <textarea
              id="rf-message"
              name="message"
              rows={4}
              placeholder="Напишіть ваше повідомлення"
              className={inputClass}
              required
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
            <button
              type="submit"
              className="flex-1 px-4 py-2.5 rounded-lg bg-teal-700 text-white text-sm font-semibold cursor-pointer transition-colors duration-200 hover:bg-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-400"
            >
              Надіслати
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className={
                isDark
                  ? 'flex-1 px-4 py-2.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 text-sm font-semibold cursor-pointer transition-colors duration-200 hover:bg-slate-700'
                  : 'flex-1 px-4 py-2.5 rounded-lg bg-slate-200 border border-slate-300 text-slate-800 text-sm font-semibold cursor-pointer transition-colors duration-200 hover:bg-slate-300'
              }
            >
              Закрити
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ContactForm;
