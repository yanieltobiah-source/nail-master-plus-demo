const chatPanel = document.querySelector('#chat-panel');
const chatLaunch = document.querySelector('.chat-launch');
const chatInput = document.querySelector('#chat-input');
const chatLog = document.querySelector('#chat-log');
const chatForm = document.querySelector('#chat-form');
const chatClose = document.querySelector('.chat-close');
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('#main-nav');

function setChatOpen(open) {
  chatPanel.hidden = !open;
  chatLaunch.setAttribute('aria-expanded', String(open));
  chatLaunch.querySelector('span:last-child').textContent = open ? 'Закрыть чат' : 'Задать вопрос';
  if (open) chatInput.focus();
}

chatLaunch.addEventListener('click', () => setChatOpen(chatPanel.hidden));
chatClose.addEventListener('click', () => setChatOpen(false));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !chatPanel.hidden) setChatOpen(false);
});

function getAnswer(question) {
  const q = question.toLocaleLowerCase('ru').replaceAll('ё', 'е');
  if (/цен|стоим|price|сколько|прайс/.test(q)) {
    return { text: 'По данным открытой страницы: комбинированный маникюр — 1 100 ₽, маникюр с покрытием — 2 000 ₽, комбинированный педикюр — 1 700 ₽, педикюр с покрытием — 2 400 ₽. Цены нужно подтвердить у студии перед визитом.', link: null };
  }
  if (/адрес|где|находит|метро|address|location/.test(q)) {
    return { text: 'Студия указана по адресу: Москва, Открытое шоссе, 14, 3 этаж, кабинет 3.3. Перед поездкой лучше проверить адрес и маршрут у студии.', link: null };
  }
  if (/врем|час|открыт|работа|график|когда|schedule|hour/.test(q)) {
    return { text: 'На открытой странице указано: ежедневно с 09:00 до 22:00. Расписание может меняться — уточните его при записи.', link: null };
  }
  if (/запис|свобод|врем|брон|book|appointment/.test(q)) {
    return { text: 'Расписание и доступные услуги можно посмотреть в онлайн-записи. Если ссылка не откроется, позвоните или напишите на электронную почту.', link: 'https://dikidi.net/g291806', label: 'Открыть онлайн-запись ↗', extra: 'tel:+79013644615', extraLabel: 'Позвонить в студию ↗' };
  }
  if (/телефон|позвон|номер|phone|контакт/.test(q)) {
    return { text: 'Телефон студии: +7 901 364-46-15. WhatsApp и Telegram могут быть недоступны в некоторых сетях России.', link: 'tel:+79013644615', label: 'Позвонить ↗', extra: 'mailto:nailmasterplus@mail.ru', extraLabel: 'Написать по e-mail ↗' };
  }
  if (/почт|email|e-mail|mail/.test(q)) {
    return { text: 'Электронная почта студии: nailmasterplus@mail.ru.', link: 'mailto:nailmasterplus@mail.ru', label: 'Написать по e-mail ↗' };
  }
  if (/whatsapp|вотсап|телеграм|telegram|мессенджер/.test(q)) {
    return { text: 'Доступность WhatsApp и Telegram в России зависит от сети и может быть ограничена. Надёжный запасной вариант — позвонить в студию или написать по электронной почте.', link: 'tel:+79013644615', label: 'Позвонить в студию ↗', extra: 'mailto:nailmasterplus@mail.ru', extraLabel: 'Написать по e-mail ↗' };
  }
  if (/отзыв|рейтинг|review/.test(q)) {
    return { text: 'Отзывы, показанные на этой странице, вымышлены и добавлены только для макета. Перед публикацией их нужно заменить на настоящие отзывы с разрешением бизнеса.' };
  }
  if (/маникюр|педикюр|услуг|гель|nail|service/.test(q)) {
    return { text: 'В макете показаны маникюр и педикюр. Например, комбинированный маникюр указан от 1 100 ₽, а педикюр с покрытием — от 2 400 ₽. Полный состав и актуальную стоимость подтвердите при записи.' };
  }
  return { text: 'Могу подсказать цены, адрес, часы работы и способ записи. Напишите, что именно вас интересует, или свяжитесь со студией напрямую: +7 901 364-46-15.' };
}

function addMessage(text, kind, answer = null) {
  const message = document.createElement('div');
  message.className = `message ${kind === 'user' ? 'user-message' : 'bot-message'}`;
  message.textContent = text;
  chatLog.append(message);
  if (answer?.link) {
    const link = document.createElement('a');
    link.href = answer.link;
    link.target = answer.link.startsWith('http') ? '_blank' : '';
    if (answer.link.startsWith('http')) link.rel = 'noopener';
    link.className = 'chat-answer-link';
    link.textContent = answer.label;
    message.append(document.createElement('br'), link);
  }
  if (answer?.extra) {
    const link = document.createElement('a');
    link.href = answer.extra;
    link.target = answer.extra.startsWith('http') ? '_blank' : '';
    if (answer.extra.startsWith('http')) link.rel = 'noopener';
    link.className = 'chat-answer-link';
    link.textContent = answer.extraLabel || 'Написать в Telegram ↗';
    message.append(document.createElement('br'), link);
  }
  chatLog.scrollTop = chatLog.scrollHeight;
}

function answerQuestion(question) {
  if (!question.trim()) return;
  addMessage(question.trim(), 'user');
  const answer = getAnswer(question);
  window.setTimeout(() => addMessage(answer.text, 'bot', answer), 220);
}

chatForm.addEventListener('submit', (event) => {
  event.preventDefault();
  answerQuestion(chatInput.value);
  chatInput.value = '';
});
chatLog.addEventListener('click', (event) => {
  const button = event.target.closest('[data-question]');
  if (button) answerQuestion(button.dataset.question);
});

menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  mainNav.classList.toggle('is-open', open);
});
mainNav.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    mainNav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Открыть меню');
  }
});

const revealTargets = document.querySelectorAll('.hero-copy, .hero-image, .quickline, .section-heading, .service-row, .studio-photo, .studio-copy, .review-warning, .review-card, .contact-inner, .contact-foot, .footer');
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  revealTargets.forEach((element, index) => {
    element.dataset.reveal = '';
    if (element.matches('.service-row, .review-card')) {
      element.style.setProperty('--reveal-delay', `${(index % 4) * 75}ms`);
    }
  });
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -24px 0px' });
    revealTargets.forEach((element) => revealObserver.observe(element));
  } else {
    revealTargets.forEach((element) => element.classList.add('is-visible'));
  }
}
