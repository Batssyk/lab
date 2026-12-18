import { useEffect, useState } from 'react';

const VARIANT_NUMBER = 1;

function Reviews({ theme }) {
  const isDark = theme === 'dark';
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchComments() {
      try {
        setLoading(true);
        setError('');
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${VARIANT_NUMBER}/comments`,
          { signal: controller.signal }
        );
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const data = await response.json();
        setComments(data);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(`Не вдалося завантажити відгуки (${err.message}).`);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchComments();

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <section
      id="reviews"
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
        Відгуки роботодавців
      </h2>

      {loading && (
        <p className={isDark ? 'text-sm text-slate-300' : 'text-sm text-slate-600'}>
          Завантаження відгуків...
        </p>
      )}

      {error && (
        <p className={isDark ? 'text-sm font-medium text-red-300' : 'text-sm font-medium text-red-700'}>
          {error}
        </p>
      )}

      {!loading && !error && (
        <div className="flex flex-col gap-3">
          {comments.map((comment) => (
            <article
              key={comment.id}
              className={
                isDark
                  ? 'bg-slate-800 border border-slate-700 border-l-4 border-l-teal-400 rounded-lg p-4'
                  : 'bg-slate-50 border border-slate-200 border-l-4 border-l-teal-600 rounded-lg p-4'
              }
            >
              <h3 className={isDark ? 'text-base font-semibold text-white mb-1' : 'text-base font-semibold text-slate-900 mb-1'}>
                {comment.name}
              </h3>
              <p className={isDark ? 'text-xs font-medium text-teal-300 mb-2 break-all' : 'text-xs font-medium text-teal-700 mb-2 break-all'}>
                {comment.email}
              </p>
              <p className={isDark ? 'text-sm text-slate-300 leading-relaxed' : 'text-sm text-slate-700 leading-relaxed'}>
                {comment.body}
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default Reviews;
