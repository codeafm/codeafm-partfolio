import { projects } from './data/projects.js';
import { servicesData } from './data/services.js';
import { site } from './data/site.js';

export const aliases = { '/privacy': '/bottle-sort/privacy', '/support': '/bottle-sort/support' };
const legalPages = [
  { path: '/last-tower/privacy', title: 'Последняя башня — Политика конфиденциальности | CodeAFM', description: 'Как Last Tower обрабатывает данные профиля, игровой прогресс, сетевые сессии, рекламу и обращения игроков. Контакты разработчика и запросы об удалении данных.', lang: 'ru' },
  { path: '/last-tower/support', title: 'Последняя башня — Поддержка игры | CodeAFM', description: 'Помощь с Last Tower на iPhone и Android: сетевые бои, герои, сохранение прогресса, реклама и связь с разработчиком.', lang: 'ru' },
  { path: '/pull-rescue/privacy', title: 'Pull & Rescue 3D — Политика конфиденциальности | CodeAFM', description: 'Политика конфиденциальности Pull & Rescue 3D для Android и iOS: сохранение прогресса, реклама, настройки конфиденциальности и обращения в поддержку.', lang: 'ru' },
  { path: '/pull-rescue/support', title: 'Pull & Rescue 3D — Поддержка игры | CodeAFM', description: 'Помощь с Pull & Rescue 3D: запуск игры, уровни, сохранение прогресса, звук, реклама и связь с разработчиком CodeAFM.', lang: 'ru' },
  { path: '/bottle-sort/privacy', title: 'Bottle Sort — Privacy Policy | CodeAFM', description: 'Privacy policy for Bottle Sort by CodeAFM. Learn how the app handles information, advertising, permissions and support requests.', lang: 'en' },
  { path: '/bottle-sort/support', title: 'Bottle Sort — Support | CodeAFM', description: 'Get help with Bottle Sort by CodeAFM. Find troubleshooting guidance and contact the developer about the puzzle game.', lang: 'en' },
  { path: '/crowd-clash/privacy', title: 'Crowd Clash — Privacy Policy | CodeAFM', description: 'Privacy policy for Crowd Clash by CodeAFM. Information about accounts, advertising, data handling and your privacy choices.', lang: 'en' },
  { path: '/crowd-clash/support', title: 'Crowd Clash — Support | CodeAFM', description: 'Contact CodeAFM for Crowd Clash support. Troubleshoot the game, report a problem or send feedback to the developer.', lang: 'en' },
  { path: '/bubble-pop/privacy', title: 'Bubble Pop — Privacy Policy | CodeAFM', description: 'Privacy policy for Bubble Pop by CodeAFM: local progress, Yandex and Unity advertising, support requests and your privacy choices.', lang: 'en' },
  { path: '/bubble-pop/support', title: 'Bubble Pop — Support | CodeAFM', description: 'Get help with Bubble Pop on iPhone and Android. Contact CodeAFM about gameplay, saved progress, advertisements and technical problems.', lang: 'en' },
  { path: '/panda-mahjong/privacy', title: 'Panda Mahjong — Privacy Policy | CodeAFM', description: 'Privacy policy for Panda Mahjong by CodeAFM: local progress, Unity and Yandex advertising, support requests and your privacy choices.', lang: 'en' },
  { path: '/panda-mahjong/support', title: 'Panda Mahjong — Support | CodeAFM', description: 'Get help with Panda Mahjong on iPhone, iPad and Android. Contact CodeAFM about gameplay, saved progress, advertisements and technical problems.', lang: 'en' },
  { path: '/bus-buddies/privacy', title: 'Bus Buddies: Station Rush — Privacy Policy | CodeAFM', description: 'Privacy policy for Bus Buddies: Station Rush by CodeAFM for iOS and Android: local progress, Firebase analytics on Android, local reminders, Yandex advertising and your privacy choices.', lang: 'en' },
  { path: '/bus-buddies/support', title: 'Bus Buddies: Station Rush — Support | CodeAFM', description: 'Get help with Bus Buddies: Station Rush on iPhone and Android. Contact CodeAFM about gameplay, saved progress, notifications, advertisements and technical problems.', lang: 'en' },
  { path: '/durak/privacy', title: 'Дурак онлайн: карты — Политика конфиденциальности | CodeAFM', description: 'Политика конфиденциальности игры «Дурак онлайн: карты» для iPhone и Android: вход через Google и Apple, профиль и монеты, друзья и чат, уведомления, Firebase Analytics, реклама Яндекса и удаление аккаунта.', lang: 'ru' },
  { path: '/durak/support', title: 'Дурак онлайн: карты — Поддержка | CodeAFM', description: 'Помощь с игрой «Дурак онлайн: карты»: правила подкидного дурака, вход, монеты, онлайн-партии, друзья и удаление аккаунта.', lang: 'ru' },
  { path: '/shadow-cat/privacy', title: 'Shadow Cat — Privacy Policy | CodeAFM', description: 'Privacy policy for Shadow Cat by CodeAFM for iPhone: progress stored on the device, Yandex advertising with AppMetrica, support requests and your privacy choices.', lang: 'en' },
  { path: '/shadow-cat/support', title: 'Shadow Cat — Support | CodeAFM', description: 'Get help with Shadow Cat, the cozy shadow puzzle, on iPhone. How to play, hints, saved progress, advertisements and contact with CodeAFM.', lang: 'en' },
  { path: '/merge-market/privacy', title: 'Merge Market — Политика конфиденциальности | CodeAFM', description: 'Политика конфиденциальности Merge Market для Android и iOS: прогресс на устройстве, аналитика Firebase, уведомления, реклама Яндекса и ваши права.', lang: 'ru' },
  { path: '/merge-market/support', title: 'Merge Market — Поддержка игры | CodeAFM', description: 'Помощь с Merge Market: запуск игры, прогресс, уведомления, реклама и связь с разработчиком CodeAFM.', lang: 'ru' },
  { path: '/ice-cream-sort/privacy', title: 'Ice Cream Sort — Политика конфиденциальности | CodeAFM', description: 'Политика конфиденциальности игры Ice Cream Sort для Android и iOS: рейтинг, вход через Google, Apple и Game Center, сохранение в облаке, реклама Яндекса и удаление данных.', lang: 'ru' },
  { path: '/ice-cream-sort/support', title: 'Ice Cream Sort — Поддержка игры | CodeAFM', description: 'Помощь с игрой Ice Cream Sort: как играть, сохранение прогресса, удаление аккаунта, награды за рекламу, уведомления и связь с разработчиком CodeAFM.', lang: 'ru' },
  { path: '/tidy-whiskers/privacy', title: 'Tidy Whiskers — Политика конфиденциальности | CodeAFM', description: 'Политика конфиденциальности игры Tidy Whiskers для Android и iOS: рейтинг, вход через Google и Apple, сохранение в облаке, реклама Unity и Яндекса, удаление данных.', lang: 'ru' },
  { path: '/tidy-whiskers/privacy/en', title: 'Tidy Whiskers — Privacy Policy | CodeAFM', description: 'Privacy policy of the Tidy Whiskers game for Android and iOS: ranking, sign-in with Google and Apple, cloud save, Unity and Yandex ads, and deleting your data.', lang: 'en' },
  { path: '/tidy-whiskers/support', title: 'Tidy Whiskers — Поддержка игры | CodeAFM', description: 'Помощь с игрой Tidy Whiskers: как играть, сохранение прогресса, удаление аккаунта, награды за рекламу, уведомления и связь с разработчиком CodeAFM.', lang: 'ru' },
  { path: '/tidy-whiskers/support/en', title: 'Tidy Whiskers — Game Support | CodeAFM', description: 'Help with the Tidy Whiskers game: how to play, saving progress, deleting your account, ad rewards, notifications and contacting the developer CodeAFM.', lang: 'en' },
  { path: '/slovo/privacy', title: 'Слово: сканворды — Политика конфиденциальности | CodeAFM', description: 'Политика конфиденциальности игры «Слово: сканворды» для Android и iOS: прогресс на устройстве, Firebase Analytics, уведомления, реклама Яндекса, ATT на iPhone.', lang: 'ru' },
  { path: '/slovo/support', title: 'Слово: сканворды — Поддержка игры | CodeAFM', description: 'Помощь с игрой «Слово: сканворды без интернета»: как играть, подсказки, прогресс на устройстве, уведомления и связь с разработчиком CodeAFM.', lang: 'ru' },
];
export const projectPath = project => `/projects/${project.id}`;
export function normalizePath(path = '/') {
  return path.split(/[?#]/)[0].replace(/\/+$/, '') || '/';
}
export const absoluteUrl = path => new URL(path, `${site.url}/`).href;

export function getPages() {
  return [
    { path: '/', title: 'CodeAFM — разработка сайтов и приложений Android и iOS', description: site.description, kind: 'home' },
    { path: '/projects', title: 'Каталог приложений, игр и сайтов CodeAFM', description: `Все ${projects.length} проекта CodeAFM: приложения, мобильные игры и сайты. Скриншоты, описание и ссылки на RuStore и работающие веб-проекты.`, kind: 'directory' },
    ...projects.map(project => ({ path: projectPath(project), title: `${project.title} — ${project.category === 'web' ? 'сайт' : `${project.category === 'games' ? 'игра' : 'приложение'} для ${project.platform?.includes('iOS') ? 'Android и iOS' : 'Android'}`} | CodeAFM`, description: project.description, project, kind: 'project' })),
    ...servicesData.map(service => ({ path: `/services/${service.id}`, title: service.seoTitle, description: service.description, service, kind: 'service' })),
    ...legalPages,
  ];
}
export function getPage(pathname) {
  const path = normalizePath(pathname);
  return getPages().find(page => page.path === (aliases[path] || path)) || {
    path, title: 'Страница не найдена | CodeAFM', description: 'Эта страница не найдена. Перейдите на главную CodeAFM или в каталог наших проектов.', noindex: true, kind: 'not-found',
  };
}
function breadcrumbs(page) {
  const items = [{ name: 'CodeAFM', item: absoluteUrl('/') }];
  if (page.project) items.push({ name: 'Проекты', item: absoluteUrl('/projects') });
  items.push({ name: page.project?.title || page.service?.title || (page.kind === 'directory' ? 'Проекты' : page.title.split(' | ')[0]), item: absoluteUrl(page.path) });
  return { '@type': 'BreadcrumbList', itemListElement: items.map((item, index) => ({ '@type': 'ListItem', position: index + 1, ...item })) };
}
export function structuredData(page) {
  if (page.noindex) return null;
  const organizationId = `${site.url}/#organization`;
  const websiteId = `${site.url}/#website`;
  const url = absoluteUrl(page.path);
  const graph = [
    { '@type': 'Organization', '@id': organizationId, name: site.name, url: absoluteUrl('/'), logo: { '@type': 'ImageObject', url: absoluteUrl(site.logo), width: 512, height: 512 }, email: site.email, sameAs: [site.developerUrl, site.telegram] },
    { '@type': 'WebSite', '@id': websiteId, name: site.name, url: absoluteUrl('/'), inLanguage: 'ru', publisher: { '@id': organizationId } },
    { '@type': page.kind === 'directory' ? 'CollectionPage' : 'WebPage', '@id': `${url}#webpage`, url, name: page.title, description: page.description, inLanguage: page.lang || 'ru', isPartOf: { '@id': websiteId } },
  ];
  if (page.path !== '/') graph.push(breadcrumbs(page));
  if (page.kind === 'directory') graph.push({ '@type': 'ItemList', name: 'Проекты CodeAFM', itemListElement: projects.map((project, index) => ({ '@type': 'ListItem', position: index + 1, name: project.title, url: absoluteUrl(projectPath(project)) })) });
  if (page.project?.storeUrl) {
    const project = page.project;
    graph.push({ '@type': 'SoftwareApplication', '@id': `${url}#application`, name: project.title, url, description: project.description, operatingSystem: project.platform || 'Android', applicationCategory: project.category === 'games' ? 'GameApplication' : 'MobileApplication', image: absoluteUrl(project.icon), screenshot: project.screenshots.map(absoluteUrl), downloadUrl: project.storeUrl, author: { '@id': organizationId }, mainEntityOfPage: { '@id': `${url}#webpage` } });
  }
  if (page.service) graph.push({ '@type': 'Service', '@id': `${url}#service`, name: page.service.title, serviceType: page.service.title, description: page.description, url, provider: { '@id': organizationId }, mainEntityOfPage: { '@id': `${url}#webpage` } });
  return { '@context': 'https://schema.org', '@graph': graph };
}
export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}
function tagsFor(page) {
  const image = absoluteUrl(site.image);
  return [
    ['name', 'description', page.description],
    ['name', 'robots', page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'],
    ['property', 'og:type', 'website'], ['property', 'og:site_name', site.name],
    ['property', 'og:title', page.title], ['property', 'og:description', page.description],
    ['property', 'og:url', absoluteUrl(page.path)], ['property', 'og:locale', page.lang === 'en' ? 'en_US' : 'ru_RU'],
    ['property', 'og:image', image], ['property', 'og:image:width', '1200'], ['property', 'og:image:height', '630'],
    ['property', 'og:image:alt', 'CodeAFM — разработка сайтов, приложений и игр'],
    ['name', 'twitter:card', 'summary_large_image'], ['name', 'twitter:title', page.title],
    ['name', 'twitter:description', page.description], ['name', 'twitter:image', image],
    ['name', 'twitter:image:alt', 'CodeAFM — разработка сайтов, приложений и игр'],
  ];
}
export function renderHead(page) {
  const data = structuredData(page);
  return [
    `<title>${escapeHtml(page.title)}</title>`,
    ...tagsFor(page).map(([key, name, content]) => `<meta ${key}="${name}" content="${escapeHtml(content)}" />`),
    ...(!page.noindex ? [`<link rel="canonical" href="${escapeHtml(absoluteUrl(page.path))}" />`] : []),
    ...(data ? [`<script type="application/ld+json" id="structured-data">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`] : []),
  ].join('\n    ');
}

// Development uses client rendering; production receives the same metadata in HTML.
export function applyMetadata(pathname) {
  const page = getPage(pathname);
  document.title = page.title;
  document.documentElement.lang = page.lang || 'ru';
  for (const [key, name, content] of tagsFor(page)) {
    let element = document.head.querySelector(`meta[${key}="${name}"]`);
    if (!element) { element = document.createElement('meta'); element.setAttribute(key, name); document.head.append(element); }
    element.content = content;
  }
  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (page.noindex) canonical?.remove();
  else {
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.append(canonical); }
    canonical.href = absoluteUrl(page.path);
  }
  document.getElementById('structured-data')?.remove();
  const data = structuredData(page);
  if (data) {
    const script = document.createElement('script');
    script.type = 'application/ld+json'; script.id = 'structured-data'; script.textContent = JSON.stringify(data); document.head.append(script);
  }
}
