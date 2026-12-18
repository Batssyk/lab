const VARIANT_NUMBER = 1;
const MODAL_DELAY_MS = 60000;

function saveAndRenderSystemInfo() {
    const systemInfo = {
        userAgent: navigator.userAgent,
        platform: navigator.platform || 'Невідомо',
        vendor: navigator.vendor || 'Невідомо',
        appName: navigator.appName || 'Невідомо',
        appVersion: navigator.appVersion || 'Невідомо',
        language: navigator.language || 'Невідомо',
        languages: navigator.languages ? navigator.languages.join(', ') : 'Невідомо',
        cookieEnabled: navigator.cookieEnabled ? 'Так' : 'Ні',
        onLine: navigator.onLine ? 'Онлайн' : 'Офлайн',
        hardwareConcurrency: navigator.hardwareConcurrency ? String(navigator.hardwareConcurrency) : 'Невідомо',
        screenResolution: `${screen.width} × ${screen.height}`,
        colorDepth: `${screen.colorDepth} біт`,
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'Невідомо'
    };

    localStorage.setItem('systemInfo', JSON.stringify(systemInfo));

    const listEl = document.getElementById('system-info-list');
    if (!listEl) {
        return;
    }

    listEl.textContent = '';

    const labels = {
        userAgent: 'User-Agent',
        platform: 'Платформа (ОС)',
        vendor: 'Розробник браузера',
        appName: 'Назва браузера',
        appVersion: 'Версія браузера',
        language: 'Мова',
        languages: 'Мови системи',
        cookieEnabled: 'Cookie увімкнено',
        onLine: 'Стан мережі',
        hardwareConcurrency: 'Потоки CPU',
        screenResolution: 'Роздільна здатність екрана',
        colorDepth: 'Глибина кольору',
        timeZone: 'Часовий пояс'
    };

    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        const rawValue = localStorage.getItem(key);

        if (key === 'systemInfo') {
            try {
                const parsed = JSON.parse(rawValue);
                Object.entries(parsed).forEach(([field, value]) => {
                    const li = document.createElement('li');
                    const strong = document.createElement('strong');
                    strong.textContent = `${labels[field] || field}: `;
                    li.appendChild(strong);
                    li.appendChild(document.createTextNode(String(value)));
                    listEl.appendChild(li);
                });
                continue;
            } catch {
            }
        }

        const li = document.createElement('li');
        const strong = document.createElement('strong');
        strong.textContent = `${key}: `;
        li.appendChild(strong);
        li.appendChild(document.createTextNode(String(rawValue)));
        listEl.appendChild(li);
    }
}

async function loadComments() {
    const container = document.getElementById('comments-container');
    if (!container) {
        return;
    }

    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${VARIANT_NUMBER}/comments`);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        const comments = await response.json();

        container.textContent = '';

        comments.forEach((comment) => {
            const card = document.createElement('article');
            card.className = 'comment-item';

            const title = document.createElement('h3');
            title.className = 'comment-title';
            title.textContent = comment.name;

            const email = document.createElement('p');
            email.className = 'comment-email';
            email.textContent = comment.email;

            const body = document.createElement('p');
            body.className = 'comment-body';
            body.textContent = comment.body;

            card.appendChild(title);
            card.appendChild(email);
            card.appendChild(body);
            container.appendChild(card);
        });
    } catch (error) {
        container.textContent = '';
        const errEl = document.createElement('p');
        errEl.className = 'error-text';
        errEl.textContent = `Не вдалося завантажити відгуки (${error.message}).`;
        container.appendChild(errEl);
    }
}

function initFeedbackModal() {
    const modal = document.getElementById('feedback-modal');
    const closeBtn = document.getElementById('close-modal');
    const cancelBtn = document.getElementById('cancel-modal');

    if (!modal) {
        return;
    }

    const openModal = () => {
        modal.hidden = false;
    };

    const closeModal = () => {
        modal.hidden = true;
    };

    setTimeout(openModal, MODAL_DELAY_MS);

    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }
    if (cancelBtn) {
        cancelBtn.addEventListener('click', closeModal);
    }

    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !modal.hidden) {
            closeModal();
        }
    });
}

function applyTheme(isDark) {
    document.body.classList.toggle('dark-mode', isDark);
    const toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
        toggleBtn.textContent = isDark ? 'Денна тема' : 'Нічна тема';
    }
}

function initThemeSwitcher() {
    const currentHour = new Date().getHours();
    const isDayTime = currentHour >= 7 && currentHour < 21;
    applyTheme(!isDayTime);

    const toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            const isCurrentlyDark = document.body.classList.contains('dark-mode');
            applyTheme(!isCurrentlyDark);
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    saveAndRenderSystemInfo();
    loadComments();
    initFeedbackModal();
    initThemeSwitcher();
});
