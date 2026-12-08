import { site } from './data/site';
import './legal.css';

const email = site.email;

function DurakPage({ title, children }) {
  return <main className="legal-page" lang="ru"><div className="legal-container">
    <a className="back-link" href="/">← CodeAFM</a>
    <header className="legal-header">
      <img src="/icons/durak.png" alt="Дурак онлайн: карты" className="legal-app-icon" width="74" height="74" />
      <div><p className="eyebrow">Дурак онлайн: карты · CodeAFM</p><h1>{title}</h1></div>
    </header>
    {children}
    <footer className="legal-footer">© {new Date().getFullYear()} CodeAFM.</footer>
  </div></main>;
}

export function DurakSupport() {
  return <DurakPage title="Поддержка">
    <p className="updated">«Дурак онлайн: карты» — помощь и связь · <a href="#en">In English</a></p>
    <section><h2>Связаться с разработчиком</h2>
      <p>Нашли ошибку или нужна помощь? Напишите CodeAFM. Укажите модель устройства, версию системы и игры, ваш код друга из профиля и что произошло (если это была онлайн-партия — примерное время).</p>
      <a className="legal-button" href={`mailto:${email}?subject=Durak%20Support`}>Написать на {email}</a>
      <p>Не отправляйте пароли, коды подтверждения и платёжные данные.</p>
    </section>
    <section><h2>Как играть</h2>
      <p>Классический подкидной дурак на 36 карт. Козырь — масть последней карты колоды. Отбивайтесь старшей картой той же масти или козырем, подкидывайте карты того же достоинства, что уже лежат на столе. Не можете отбиться — берите карты. Проигрывает тот, у кого последним остались карты. Онлайн играют вдвоём, втроём или вчетвером, есть игра с ботом без интернета.</p>
    </section>
    <section><h2>Частые вопросы</h2>
      <div className="faq-item"><h3>Как войти</h3><p>Нажмите «Войти через Google» или «Войти через Apple». Монеты, колоды, рейтинг и друзья хранятся в аккаунте и доступны на любом устройстве.</p></div>
      <div className="faq-item"><h3>Монеты</h3><p>Монеты игровые: их дают в подарок новичку, ежедневным бонусом, за просмотр видео и за победы. Их нельзя купить за деньги и нельзя вывести. Монеты нужны для ставок за столом и покупки колод и столов.</p></div>
      <div className="faq-item"><h3>Соперник пропал во время онлайн-партии</h3><p>На ход даётся время. Если игрок не ходит, ход делается за него, а при долгом отсутствии он проигрывает. Ставки рассчитываются автоматически.</p></div>
      <div className="faq-item"><h3>Друзья и чат</h3><p>Добавьте друга по его коду в разделе «Друзья». С друзьями можно переписываться, звать их за стол и дарить монеты.</p></div>
      <div className="faq-item"><h3>Как удалить аккаунт</h3><p>Профиль → Настройки → «Удалить аккаунт». Профиль, монеты и статистика удаляются без возможности восстановления.</p></div>
    </section>
    <section><h2>Данные</h2><p>По вопросам о данных напишите на адрес выше.</p>
      <a className="legal-secondary-link" href="/durak/privacy">Политика конфиденциальности</a>
    </section>

    <section id="en" lang="en"><h2>Support — in English</h2>
      <p>Need help with Durak Online: Cards, the classic Russian card game? Email CodeAFM with your device model, OS and app version, your friend code and what happened. Never send passwords, verification codes or payment details.</p>
      <a className="legal-button" href={`mailto:${email}?subject=Durak%20Support`}>Email {email}</a>
      <div className="faq-item"><h3>Coins</h3><p>Coins are virtual. They are given as a welcome gift, a daily bonus, for watching videos and for wins. They cannot be bought or withdrawn.</p></div>
      <div className="faq-item"><h3>Delete your account</h3><p>Profile → Settings → Delete account. Your profile, coins and statistics are removed permanently.</p></div>
      <a className="legal-secondary-link" href="/durak/privacy#en">Privacy policy</a>
    </section>
  </DurakPage>;
}

export function DurakPrivacy() {
  return <DurakPage title="Политика конфиденциальности">
    <p className="updated">Обновлено: 8 декабря 2026 · <a href="#en">In English</a></p>
    <section><h2>1. О политике</h2><p>CodeAFM разрабатывает игру «Дурак онлайн: карты» (Duraka 36) для iPhone и Android. Здесь описано, какие данные обрабатываются в игре и зачем. Связь: <a href={`mailto:${email}`}>{email}</a>.</p></section>
    <section><h2>2. Аккаунт</h2><p>Для игры нужен вход через Google или Apple (сервис Firebase Authentication). Мы получаем идентификатор аккаунта, имя, адрес электронной почты и фото профиля, если сервис входа их передаёт. При входе через Apple можно скрыть свою почту.</p></section>
    <section><h2>3. Профиль и игра</h2><p>В Firebase хранятся: имя и аватар (если вы его загрузили), баланс игровых монет, статистика и рейтинг, страна (определяется по языку устройства, её можно изменить), код друга, купленные колоды и столы, а также данные онлайн-партий, пока они идут. Имя, аватар, рейтинг, статистика и страна видны другим игрокам в рейтинге и у друзей.</p></section>
    <section><h2>4. Друзья и чат</h2><p>Заявки в друзья, список друзей, сообщения чата, переводы монет и приглашения в игру хранятся в Firebase и видны только участникам переписки. Пожалуйста, не отправляйте в чате личные данные.</p></section>
    <section><h2>5. Уведомления</h2><p>Если вы разрешите уведомления, мы сохраним токен устройства (Firebase Cloud Messaging), чтобы сообщать о новых сообщениях, заявках, приглашениях и новостях игры. Уведомления можно отключить в настройках устройства.</p></section>
    <section><h2>6. Аналитика</h2><p>Firebase Analytics (Google) собирает обезличенную статистику использования: открытые экраны, начало и конец партий, награды и рекламные показы, версию игры, модель устройства и приблизительную страну. Это помогает исправлять ошибки и улучшать игру.</p></section>
    <section><h2>7. Реклама</h2>
      <p>В игре показывается реклама Yandex Mobile Ads (включая компоненты AppMetrica и партнёрские сети): баннер, полноэкранная реклама между партиями и видео с наградой, которое запускается только по вашему выбору. Рекламный сервис может обрабатывать идентификаторы устройства и установки, рекламный идентификатор (если вы разрешили отслеживание), сведения об устройстве, IP-адрес, приблизительное местоположение по сети, взаимодействия с рекламой и диагностические данные. На iPhone игра спрашивает разрешение на отслеживание; отказ не ограничивает игру.</p>
      <a className="legal-secondary-link" href="https://yandex.ru/legal/confidential/">Политика конфиденциальности Яндекса</a>
    </section>
    <section><h2>8. Передача и хранение</h2><p>Данные обрабатывают Google (Firebase) и Яндекс в своих системах, в том числе за пределами вашей страны. Данные хранятся, пока у вас есть аккаунт. Мы не продаём персональные данные.</p></section>
    <section><h2>9. Удаление и ваши права</h2><p>Аккаунт удаляется в игре: Профиль → Настройки → «Удалить аккаунт» — профиль, монеты и статистика удаляются. Вы также можете написать нам, чтобы получить доступ к данным, исправить или удалить их. Рекламное отслеживание на iPhone настраивается в разделе Настройки → Конфиденциальность и безопасность → Отслеживание.</p></section>
    <section><h2>10. Дети</h2><p>Игра не предназначена специально для детей, и мы сознательно не собираем их персональные данные. Если ребёнок передал данные, напишите нам — мы их удалим.</p></section>
    <section><h2>11. Изменения</h2><p>Мы обновляем эту страницу, когда меняется игра. Дата вверху — дата текущей версии.</p>
      <a className="legal-button" href={`mailto:${email}?subject=Durak%20Privacy`}>Написать на {email}</a>
      <a className="legal-secondary-link" href="/durak/support">Поддержка игры</a>
    </section>

    <section id="en" lang="en"><h2>Privacy policy — in English</h2>
      <p>CodeAFM develops Durak Online: Cards (Duraka 36) for iPhone and Android. Contact: <a href={`mailto:${email}`}>{email}</a>.</p>
      <div className="faq-item"><h3>Account and game data</h3><p>You sign in with Google or Apple via Firebase Authentication. We store your account ID, name, email and profile photo (if provided), avatar, virtual coin balance, statistics, rating, country, friend code, owned decks and tables, online match state, friend requests, friends, chat messages, coin gifts and game invites in Firebase. Your name, avatar, rating, statistics and country are visible to other players.</p></div>
      <div className="faq-item"><h3>Notifications and analytics</h3><p>With your permission we store a Firebase Cloud Messaging token to send notifications. Firebase Analytics collects usage statistics such as screens, matches, rewards and ad views, app version, device model and approximate country.</p></div>
      <div className="faq-item"><h3>Advertising</h3><p>Ads are served by Yandex Mobile Ads (including AppMetrica and partner networks): a banner, interstitials between matches and opt-in rewarded videos. The ad service may process device and installation identifiers, the advertising identifier if you allow tracking, device information, IP address, approximate network location, ad interactions and diagnostics. On iPhone the app asks for tracking permission; declining does not limit the game.</p></div>
      <div className="faq-item"><h3>Deletion and rights</h3><p>Delete your account in the game: Profile → Settings → Delete account. You may also email us to access, correct or delete your data. We do not sell personal data. The game is not directed at children.</p></div>
      <a className="legal-button" href={`mailto:${email}?subject=Durak%20Privacy`}>Email {email}</a>
    </section>
  </DurakPage>;
}
