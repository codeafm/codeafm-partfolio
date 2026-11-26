import { site } from './data/site';
import './legal.css';

const email = site.email;

function ShadowCatPage({ title, children }) {
  return <main className="legal-page" lang="en"><div className="legal-container">
    <a className="back-link" href="/">← Back to CodeAFM</a>
    <header className="legal-header">
      <img src="/icons/shadowcat.png" alt="Shadow Cat" className="legal-app-icon" width="74" height="74" />
      <div><p className="eyebrow">Shadow Cat · CodeAFM</p><h1>{title}</h1></div>
    </header>
    {children}
    <footer className="legal-footer">© {new Date().getFullYear()} CodeAFM.</footer>
  </div></main>;
}

export function ShadowCatSupport() {
  return <ShadowCatPage title="Support">
    <p className="updated">Shadow Cat — help and contact · <a href="#ru">На русском</a></p>
    <section><h2>Contact the developer</h2>
      <p>Need help with Shadow Cat, or want to report a problem? Email CodeAFM. Include your device model, iOS version, app version, the room and level number and a description of what happened.</p>
      <a className="legal-button" href={`mailto:${email}?subject=Shadow%20Cat%20Support`}>Email {email}</a>
      <p>If useful, attach a screenshot with personal information hidden. Never send passwords, verification codes or payment details.</p>
    </section>
    <section><h2>How to play</h2>
      <p>Cinder, a little black kitten, is afraid of the light and only walks in the shadows. Tap a toy to turn it, drag it onto a marked spot on the floor and join the shadows into one dark path from the kitten’s hiding place to his house. The farther a toy is from the lamp, the longer its shadow. In some rooms the lamp moves too: drag it to another brass ring, swipe it or tap it. Then press Run.</p>
    </section>
    <section><h2>Frequently asked questions</h2>
      <div className="faq-item"><h3>The game does not start</h3><p>Close and reopen the app, restart the device, check for updates and make sure there is free storage.</p></div>
      <div className="faq-item"><h3>I am stuck on a level</h3><p>Tap the light bulb for a hint: it makes one correct move. The first hint on each level is free; the next ones are offered for a short video. If no video is available, the hint is given anyway. The undo button takes back your last move.</p></div>
      <div className="faq-item"><h3>An ad or a hint does not appear</h3><p>Ads need an internet connection and an available advertisement. The game itself works offline. If something went wrong after a video, tell us the room, the level and the approximate time.</p></div>
      <div className="faq-item"><h3>Progress, sound and vibration</h3><p>Progress, stars, the kitten’s outfits and settings are stored on the device; there is no sync between devices. Deleting the game removes them. Sound, music, vibration, language and graphics quality are in the game settings.</p></div>
    </section>
    <section><h2>Data requests</h2><p>For questions about Shadow Cat data, or to delete your support correspondence, write to the address above. No account is needed to play.</p>
      <a className="legal-secondary-link" href="/shadow-cat/privacy">Shadow Cat privacy policy</a>
    </section>

    <section id="ru" lang="ru"><h2>Поддержка — на русском</h2>
      <p>Нашли ошибку или нужна помощь с «Теневым Котом»? Напишите CodeAFM. Укажите модель устройства, версию iOS, версию игры, комнату и номер уровня и что произошло. Не отправляйте пароли, коды подтверждения и платёжные данные.</p>
      <a className="legal-button" href={`mailto:${email}?subject=Shadow%20Cat%20Support`}>Написать на {email}</a>
      <div className="faq-item"><h3>Как играть</h3><p>Маленький чёрный котёнок Уголёк боится света и ходит только по тени. Нажмите на игрушку, чтобы повернуть её, перенесите её на отмеченное место и сложите тени в одну дорожку от укрытия до домика. Чем дальше игрушка от лампы, тем длиннее тень. В некоторых комнатах двигается и лампа: потяните её к другому латунному кружку, смахните или нажмите на неё. Потом нажмите «Бежать».</p></div>
      <div className="faq-item"><h3>Не получается пройти уровень</h3><p>Нажмите на лампочку — подсказка сделает один верный ход. Первая подсказка на уровне бесплатная, следующие — за короткий ролик. Если ролика нет, подсказка даётся всё равно. Кнопка со стрелкой отменяет последний ход.</p></div>
      <div className="faq-item"><h3>Реклама, прогресс и настройки</h3><p>Для рекламы нужен интернет, сама игра работает и без него. Прогресс, звёзды, наряды котёнка и настройки хранятся на устройстве, синхронизации нет; удаление игры их стирает. Звук, музыка, вибрация, язык и качество графики — в настройках игры.</p></div>
      <a className="legal-secondary-link" href="/shadow-cat/privacy#ru">Политика конфиденциальности «Теневого Кота»</a>
    </section>
  </ShadowCatPage>;
}

export function ShadowCatPrivacy() {
  return <ShadowCatPage title="Privacy Policy">
    <p className="updated">Last updated: November 27, 2026 · <a href="#ru">На русском</a></p>
    <section><h2>1. About this policy</h2><p>CodeAFM develops the game Shadow Cat («Теневой Кот») for iPhone. This policy describes game progress, advertising and support requests in the iOS version. Contact: <a href={`mailto:${email}`}>{email}</a>.</p></section>
    <section><h2>2. Progress and settings</h2><p>Completed levels, stars, the kitten’s outfits and settings (sound, music, vibration, language, graphics quality) are stored on your device. No registration is required; there is no account and no cloud sync. CodeAFM does not run its own analytics in the game. Deleting the game removes this information; backups depend on your system settings.</p></section>
    <section><h2>3. Advertising</h2>
      <p>The game shows ads through Yandex Mobile Ads, which includes AppMetrica components: a full-screen ad between levels and a rewarded video that starts only when you choose it to get an extra hint. There are no banners, and ads from other networks are not mediated. The ad service processes data to deliver and measure ads, for diagnostics and for fraud prevention.</p>
      <p>This may include device and installation identifiers, the advertising identifier if your settings allow it, device and system information, IP address, approximate location derived from the network, ad interactions and diagnostic data. Precise location is not requested: location tracking for ads is switched off in the game. The game does not ask for permission to track you across other companies’ apps.</p>
      <a className="legal-secondary-link" href="https://yandex.com/legal/confidential/">Yandex privacy policy, including AppMetrica</a>
    </section>
    <section><h2>4. Support requests</h2><p>When you write to us we receive your email address, your message and any attachments. We use them to reply, investigate the problem and handle data requests. Please send only what is needed for your question.</p></section>
    <section><h2>5. Transfers and processing abroad</h2><p>Yandex and email providers process data in their own systems, including outside your country. Data may be disclosed where the law requires it or to protect the service. See the policies of these services for details.</p></section>
    <section><h2>6. Storage and deletion</h2><p>Progress stays on the device until you delete it. Support correspondence is kept while it is needed to resolve the request or as required by law. Write to us to delete the correspondence or to learn which data CodeAFM processes. The advertising service keeps and deletes data under its own rules; deleting the game does not automatically remove its records.</p></section>
    <section><h2>7. Your choices and rights</h2><p>Ad tracking is controlled in the device settings: Settings → Privacy &amp; Security → Tracking. Depending on your country you may request access to your data, its correction or deletion, restrict or object to processing, or withdraw consent. For data processed by CodeAFM, write to us; for data held by Yandex, use the link above.</p></section>
    <section><h2>8. Children</h2><p>CodeAFM does not knowingly collect personal data from children. If you are a parent or guardian and believe a child has provided personal data that should be deleted, write to us. Do not include sensitive details about the child in the first message.</p></section>
    <section><h2>9. Changes and contact</h2><p>We update this page when the game or its services change. The date at the top marks the current version.</p>
      <a className="legal-button" href={`mailto:${email}?subject=Shadow%20Cat%20Privacy`}>Email {email}</a>
      <a className="legal-secondary-link" href="/shadow-cat/support">Shadow Cat support</a>
    </section>

    <section id="ru" lang="ru"><h2>Политика конфиденциальности — на русском</h2>
      <p>CodeAFM разрабатывает игру «Теневой Кот» (Shadow Cat) для iPhone. Здесь описано, что происходит с прогрессом, рекламой и обращениями в поддержку в версии для iOS. Связь: <a href={`mailto:${email}`}>{email}</a>.</p>
      <div className="faq-item"><h3>Прогресс и настройки</h3><p>Пройденные уровни, звёзды, наряды котёнка и настройки хранятся на вашем устройстве. Регистрация не нужна, аккаунта и облачной синхронизации нет. Собственной аналитики CodeAFM в игре нет. Удаление игры стирает эти данные.</p></div>
      <div className="faq-item"><h3>Реклама</h3><p>В игре показывается реклама Yandex Mobile Ads (включая компоненты AppMetrica): полноэкранная реклама между уровнями и видео с наградой, которое запускается только по вашему выбору, чтобы получить дополнительную подсказку. Баннеров нет, реклама других сетей не подключена. Рекламный сервис может обрабатывать идентификаторы устройства и установки, рекламный идентификатор (если это разрешено в настройках), сведения об устройстве и системе, IP-адрес, приблизительное местоположение по сети, взаимодействия с рекламой и диагностические данные. Точное местоположение не запрашивается: определение местоположения для рекламы в игре выключено. Игра не запрашивает разрешение на отслеживание между приложениями других компаний.</p>
        <a className="legal-secondary-link" href="https://yandex.ru/legal/confidential/">Политика конфиденциальности Яндекса, включая AppMetrica</a></div>
      <div className="faq-item"><h3>Поддержка, хранение и ваши права</h3><p>Когда вы пишете нам, мы получаем ваш адрес электронной почты, сообщение и вложения и используем их, чтобы ответить и разобраться с проблемой. Переписка хранится, пока она нужна для решения вопроса или по требованию закона. Вы можете запросить доступ к данным, их исправление или удаление — напишите нам. Рекламный сервис хранит и удаляет данные по своим правилам. Рекламное отслеживание настраивается в настройках устройства: Настройки → Конфиденциальность и безопасность → Отслеживание.</p></div>
      <div className="faq-item"><h3>Дети</h3><p>CodeAFM сознательно не собирает персональные данные детей. Если вы родитель или опекун и считаете, что ребёнок передал такие данные, напишите нам.</p></div>
      <a className="legal-button" href={`mailto:${email}?subject=Shadow%20Cat%20Privacy`}>Написать на {email}</a>
      <a className="legal-secondary-link" href="/shadow-cat/support#ru">Поддержка «Теневого Кота»</a>
    </section>
  </ShadowCatPage>;
}
