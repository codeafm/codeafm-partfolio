import { site } from './data/site';
import './legal.css';

const email = site.email;

function BusBuddiesPage({ title, children }) {
  return <main className="legal-page" lang="en"><div className="legal-container">
    <a className="back-link" href="/">← Back to CodeAFM</a>
    <header className="legal-header">
      <img src="/icons/busbuddies.png" alt="Bus Buddies: Station Rush" className="legal-app-icon" width="74" height="74" />
      <div><p className="eyebrow">Bus Buddies: Station Rush · CodeAFM</p><h1>{title}</h1></div>
    </header>
    {children}
    <footer className="legal-footer">© {new Date().getFullYear()} CodeAFM.</footer>
  </div></main>;
}

export function BusBuddiesSupport() {
  return <BusBuddiesPage title="Support">
    <p className="updated">Bus Buddies: Station Rush — help and contact · <a href="#ru">На русском</a></p>
    <section><h2>Contact the developer</h2>
      <p>Need help with Bus Buddies, or want to report a problem? Email CodeAFM. Include your device model, operating system, app version, level number and a description of what happened.</p>
      <a className="legal-button" href={`mailto:${email}?subject=Bus%20Buddies%20Support`}>Email {email}</a>
      <p>If useful, attach a screenshot with personal information hidden. Never send passwords, verification codes or payment details.</p>
    </section>
    <section><h2>How to play</h2>
      <p>Tap a bus and it drives off along its arrow if nothing is in the way. It parks in a free bay at the stop, and passengers of the same color board it. A full bus leaves and frees the bay. Clear the whole queue to finish the level; if every bay is taken and nobody can board, the level is lost.</p>
    </section>
    <section><h2>Frequently asked questions</h2>
      <div className="faq-item"><h3>The game does not start</h3><p>Close and reopen the app, restart the device, check for updates and make sure there is free storage.</p></div>
      <div className="faq-item"><h3>An ad or a reward is not available</h3><p>Ads need an internet connection and an available advertisement. A reward is granted after the ad service confirms the view. If a reward did not arrive, tell us the level, the approximate time and what you saw.</p></div>
      <div className="faq-item"><h3>Notifications</h3><p>Reminders are scheduled on the device itself and can be turned off in the device settings.</p></div>
      <div className="faq-item"><h3>Progress, sound and vibration</h3><p>Progress, coins and settings are stored on the device; there is no sync between devices. Deleting the game or clearing its data removes them. Sound, music and vibration are switched in the game settings (the pause button).</p></div>
    </section>
    <section><h2>Data requests</h2><p>For questions about Bus Buddies data, or to delete your support correspondence, write to the address above. No CodeAFM account is needed to play.</p>
      <a className="legal-secondary-link" href="/bus-buddies/privacy">Bus Buddies privacy policy</a>
    </section>

    <section id="ru" lang="ru"><h2>Поддержка — на русском</h2>
      <p>Нашли ошибку или нужна помощь с Bus Buddies? Напишите CodeAFM. Укажите модель устройства, версию системы, версию игры, номер уровня и что произошло. Не отправляйте пароли, коды подтверждения и платёжные данные.</p>
      <a className="legal-button" href={`mailto:${email}?subject=Bus%20Buddies%20Support`}>Написать на {email}</a>
      <div className="faq-item"><h3>Как играть</h3><p>Нажмите на автобус, и он поедет по стрелке, если путь свободен. Он встанет на свободное место у остановки, и в него сядут пассажиры его цвета. Полный автобус уезжает и освобождает место. Чтобы пройти уровень, посадите всю очередь.</p></div>
      <div className="faq-item"><h3>Реклама или награда недоступна</h3><p>Для рекламы нужен интернет и доступное объявление. Награда начисляется после того, как рекламный сервис подтвердит просмотр. Если награда не пришла, сообщите нам уровень, примерное время и что вы видели.</p></div>
      <div className="faq-item"><h3>Прогресс, уведомления, звук и вибрация</h3><p>Прогресс, монеты и настройки хранятся на устройстве, синхронизации между устройствами нет. Напоминания планируются на самом устройстве и выключаются в его настройках. Звук, музыка и вибрация переключаются в настройках игры (кнопка паузы).</p></div>
      <a className="legal-secondary-link" href="/bus-buddies/privacy#ru">Политика конфиденциальности Bus Buddies</a>
    </section>
  </BusBuddiesPage>;
}

export function BusBuddiesPrivacy() {
  return <BusBuddiesPage title="Privacy Policy">
    <p className="updated">Last updated: November 15, 2026 · <a href="#ru">На русском</a></p>
    <section><h2>1. About this policy</h2><p>CodeAFM develops the game Bus Buddies: Station Rush for iOS and Android (on Android it is published in RuStore as «Пробка на парковке: Автобусы и Пассажиры»). This policy describes game progress, analytics, notifications, advertising and support requests. Contact: <a href={`mailto:${email}`}>{email}</a>.</p></section>
    <section><h2>2. Progress and settings</h2><p>Completed levels, coins, boosters and settings are stored on your device. No registration is required; there is no account and no cloud sync. Deleting the game or clearing its data may remove this information; backups depend on your system settings.</p></section>
    <section><h2>3. Analytics</h2><p>The Android version uses Google Firebase Analytics to understand which levels are too hard and where errors happen. The service receives an installation identifier, device model, system version, language, approximate country and game events (for example a completed level or an ad view). The iOS version does not include Firebase. We never send your name, phone number or email address to analytics.</p>
      <a className="legal-secondary-link" href="https://firebase.google.com/support/privacy">Privacy and security in Firebase</a>
    </section>
    <section><h2>4. Notifications</h2><p>With your permission the game shows reminders. They are scheduled on the device itself; the game does not use a push server and does not collect a notification token. You can turn them off in the device settings.</p></section>
    <section><h2>5. Advertising</h2>
      <p>The game shows ads through Yandex Mobile Ads (including AppMetrica components); ads from partner networks such as Unity Ads may be delivered through it. There is a banner on the level screen, full-screen ads between levels, and rewarded video that starts only when you choose it. The ad services process data to deliver and measure ads, for diagnostics and for fraud prevention.</p>
      <p>Depending on the platform, your settings and permissions, this may include device and installation identifiers, the advertising identifier, device and system information, IP address, approximate network-based location, ad interactions and diagnostic data. The game does not ask for permission to track you across other companies' apps.</p>
      <a className="legal-secondary-link" href="https://yandex.com/legal/confidential/">Yandex privacy policy, including AppMetrica</a>
      <a className="legal-secondary-link" href="https://unity.com/legal/privacy-policy">Unity privacy policy</a>
    </section>
    <section><h2>6. Support requests</h2><p>When you write to us we receive your email address, your message and any attachments. We use them to reply, investigate the problem and handle data requests. Please send only what is needed for your question.</p></section>
    <section><h2>7. Transfers and processing abroad</h2><p>Google (Firebase), Yandex, Unity and email providers process data in their own systems, including outside your country. Data may be disclosed where the law requires it or to protect the service. See the policies of these services for details.</p></section>
    <section><h2>8. Storage and deletion</h2><p>Progress stays on the device until you delete it. Support correspondence is kept while it is needed to resolve the request or as required by law. Write to us to delete the correspondence or to learn which data CodeAFM processes. Analytics and advertising services keep and delete data under their own rules; deleting the game does not automatically remove their records.</p></section>
    <section><h2>9. Your choices and rights</h2><p>Ad tracking and notifications are controlled in the device settings. On iOS: Settings → Privacy &amp; Security → Tracking.</p><p>Depending on your country you may request access to your data, its correction or deletion, restrict or object to processing, or withdraw consent. For data processed by CodeAFM, write to us; for data held by the services, use the links above.</p></section>
    <section><h2>10. Children</h2><p>The game is not directed at children as a service that collects personal data, and CodeAFM does not knowingly collect such data from children. If you are a parent or guardian and believe a child has provided personal data that should be deleted, write to us. Do not include sensitive details about the child in the first message.</p></section>
    <section><h2>11. Changes and contact</h2><p>We update this page when the game or its services change. The date at the top marks the current version.</p>
      <a className="legal-button" href={`mailto:${email}?subject=Bus%20Buddies%20Privacy`}>Email {email}</a>
      <a className="legal-secondary-link" href="/bus-buddies/support">Bus Buddies support</a>
    </section>

    <section id="ru" lang="ru"><h2>Политика конфиденциальности — на русском</h2>
      <p>CodeAFM разрабатывает игру Bus Buddies: Остановка для iOS и Android (в RuStore — «Пробка на парковке: Автобусы и Пассажиры»). Связь: <a href={`mailto:${email}`}>{email}</a>.</p>
      <div className="faq-item"><h3>Прогресс и настройки</h3><p>Пройденные уровни, монеты, бустеры и настройки хранятся на вашем устройстве. Регистрация не нужна, аккаунта и облачной синхронизации нет. Удаление игры или очистка её данных может удалить эту информацию.</p></div>
      <div className="faq-item"><h3>Аналитика</h3><p>Версия для Android использует Google Firebase Analytics, чтобы понимать, какие уровни слишком сложные и где возникают ошибки: идентификатор установки, модель устройства, версия системы, язык, приблизительная страна и игровые события. В версии для iOS Firebase нет. Мы не передаём в аналитику имя, телефон или адрес электронной почты.</p></div>
      <div className="faq-item"><h3>Уведомления</h3><p>С вашего разрешения игра показывает напоминания. Они планируются на самом устройстве; сервер уведомлений не используется, токен уведомлений не собирается. Выключаются в настройках устройства.</p></div>
      <div className="faq-item"><h3>Реклама</h3><p>В игре показывается реклама Yandex Mobile Ads (включая компоненты AppMetrica); через неё может показываться реклама партнёрских сетей, например Unity Ads. Это баннер на экране уровня, полноэкранная реклама между уровнями и видео с наградой, которое запускается только по вашему выбору. В зависимости от платформы, настроек и разрешений рекламные сервисы могут обрабатывать идентификаторы устройства и установки, рекламный идентификатор, сведения об устройстве и системе, IP-адрес, приблизительное местоположение по сети, взаимодействия с рекламой и диагностические данные. Игра не запрашивает разрешение на отслеживание между приложениями других компаний.</p></div>
      <div className="faq-item"><h3>Поддержка, хранение и ваши права</h3><p>Когда вы пишете нам, мы получаем ваш адрес электронной почты, сообщение и вложения и используем их, чтобы ответить и разобраться с проблемой. Переписка хранится, пока она нужна для решения вопроса или по требованию закона. Вы можете запросить доступ к данным, их исправление или удаление — напишите нам. Сервисы аналитики и рекламы хранят и удаляют данные по своим правилам. Рекламное отслеживание и уведомления настраиваются в настройках устройства.</p></div>
      <div className="faq-item"><h3>Дети</h3><p>CodeAFM сознательно не собирает персональные данные детей. Если вы родитель или опекун и считаете, что ребёнок передал такие данные, напишите нам.</p></div>
      <a className="legal-button" href={`mailto:${email}?subject=Bus%20Buddies%20Privacy`}>Написать на {email}</a>
      <a className="legal-secondary-link" href="/bus-buddies/support#ru">Поддержка Bus Buddies</a>
    </section>
  </BusBuddiesPage>;
}
