import { site } from './data/site';
import './legal.css';

const email = site.email;
const links = {
  yandex: 'https://yandex.ru/legal/confidential/',
  unity: 'https://unity.com/legal/game-player-and-app-user-privacy-policy',
  firebase: 'https://firebase.google.com/support/privacy',
  google: 'https://policies.google.com/privacy',
};

function Page({ title, lang, other, children }) {
  const en = lang === 'en';
  return <main className="legal-page" lang={lang}><div className="legal-container">
    <a className="back-link" href="/">{en ? '← CodeAFM website' : '← На сайт CodeAFM'}</a>
    <header className="legal-header">
      <img src="/icons/tidywhiskers.png" alt="Tidy Whiskers" className="legal-app-icon" width="74" height="74" />
      <div><p className="eyebrow">Tidy Whiskers · CodeAFM</p><h1>{title}</h1></div>
    </header>
    <a className="legal-secondary-link" href={other}>{en ? 'Русский' : 'English'}</a>
    {children}
    <footer className="legal-footer">© {new Date().getFullYear()} CodeAFM.</footer>
  </div></main>;
}

export function TidySupport() {
  return <Page title="Поддержка" lang="ru" other="/tidy-whiskers/support/en">
    <p className="updated">Tidy Whiskers — помощь и связь с разработчиком</p>
    <section><h2>Связаться с разработчиком</h2>
      <p>Нашли ошибку или нужна помощь? Напишите нам. Укажите модель телефона, версию системы, версию игры, номер уровня и что произошло.</p>
      <a className="legal-button" href={`mailto:${email}?subject=Tidy%20Whiskers%20Support`}>Написать на {email}</a>
      <p>Можно приложить скриншот. Никогда не отправляйте пароли, коды подтверждения и платёжные данные.</p>
    </section>
    <section><h2>Как играть</h2>
      <p>Нажмите на вещь, и она полетит в свою корзину. Если нужной корзины пока нет, вещь подождёт на полке. Следите, чтобы полка не заполнилась. Комнату можно двигать пальцем и приближать двумя пальцами.</p>
    </section>
    <section><h2>Частые вопросы</h2>
      <div className="faq-item"><h3>Нужен ли интернет?</h3><p>Да, для игры нужно подключение к интернету.</p></div>
      <div className="faq-item"><h3>Как сохранить прогресс?</h3><p>Откройте настройки в игре и нажмите «Сохранить прогресс». Войти можно через Google, а на iPhone также через Apple. Без входа прогресс хранится только на этом телефоне и пропадёт вместе с игрой.</p></div>
      <div className="faq-item"><h3>Как удалить аккаунт?</h3><p>В окне аккаунта в игре нажмите «Удалить аккаунт» и подтвердите вход. Будут удалены сохранение в облаке, строка в рейтинге и сам аккаунт игры. Если войти не получается, напишите нам.</p></div>
      <div className="faq-item"><h3>Не пришла награда за рекламу</h3><p>Награда даётся после полного просмотра ролика. Если ролик досмотрен, а награды нет, напишите нам номер уровня и примерное время.</p></div>
      <div className="faq-item"><h3>Как сменить язык или выключить уведомления?</h3><p>И то и другое находится в настройках игры.</p></div>
    </section>
    <section><h2>Ваши данные</h2><a className="legal-secondary-link" href="/tidy-whiskers/privacy">Политика конфиденциальности Tidy Whiskers</a></section>
  </Page>;
}

export function TidySupportEn() {
  return <Page title="Support" lang="en" other="/tidy-whiskers/support">
    <p className="updated">Tidy Whiskers: help and contact with the developer</p>
    <section><h2>Contact the developer</h2>
      <p>Found a bug or need help? Write to us. Please include your phone model, system version, game version, level number and what happened.</p>
      <a className="legal-button" href={`mailto:${email}?subject=Tidy%20Whiskers%20Support`}>Write to {email}</a>
      <p>You can attach a screenshot. Never send passwords, confirmation codes or payment details.</p>
    </section>
    <section><h2>How to play</h2>
      <p>Tap a thing and it flies into its bin. If there is no bin for it yet, it waits on the shelf. Don’t let the shelf fill up. You can move the room with one finger and zoom in with two.</p>
    </section>
    <section><h2>Questions</h2>
      <div className="faq-item"><h3>Do I need the internet?</h3><p>Yes, the game needs an internet connection.</p></div>
      <div className="faq-item"><h3>How do I save my progress?</h3><p>Open the game settings and tap “Save progress”. You can sign in with Google, and on iPhone also with Apple. Without signing in, progress is kept only on this phone and is lost if you delete the game.</p></div>
      <div className="faq-item"><h3>How do I delete my account?</h3><p>In the account window of the game tap “Delete account” and confirm by signing in. This deletes the cloud save, your row in the ranking and the game account itself. If you can’t sign in, write to us.</p></div>
      <div className="faq-item"><h3>I didn’t get the reward for an ad</h3><p>The reward is given after the whole video. If you watched it to the end and got nothing, send us the level number and the approximate time.</p></div>
      <div className="faq-item"><h3>How do I change the language or turn off notifications?</h3><p>Both are in the game settings.</p></div>
    </section>
    <section><h2>Your data</h2><a className="legal-secondary-link" href="/tidy-whiskers/privacy/en">Tidy Whiskers Privacy Policy</a></section>
  </Page>;
}

export function TidyPrivacy() {
  return <Page title="Политика конфиденциальности" lang="ru" other="/tidy-whiskers/privacy/en">
    <p className="updated">Дата вступления в силу: 28 декабря 2026 г.</p>
    <section><h2>1. Об этой политике</h2><p>CodeAFM разрабатывает мобильную игру Tidy Whiskers для Android и iOS (идентификатор приложения com.codeafm.roomCleaning, далее — «Игра»). Здесь описано, какие данные обрабатываются и зачем. Связь по вопросам конфиденциальности: <a href={`mailto:${email}`}>{email}</a>.</p></section>
    <section><h2>2. Коротко</h2><p>Играть можно без входа в аккаунт. Вход через Google или Apple нужен только для сохранения прогресса в облаке. Имя, аватар, страна и результат игрока видны другим в рейтинге. Игра бесплатная и показывает рекламу. Мы не продаём ваши данные.</p></section>
    <section><h2>3. Прогресс и рейтинг</h2>
      <p>Уровень, монеты, наклейки и настройки хранятся на вашем телефоне. После пяти убранных комнат Игра создаёт анонимную запись в Google Firebase и сохраняет в ней имя игрока, выбранный аватар, страну, уровень и число убранных вещей. Эти данные видят другие игроки.</p>
      <p>Имя сначала создаётся автоматически, его можно изменить. Не указывайте настоящее имя, если не хотите, чтобы его видели.</p>
    </section>
    <section><h2>4. Определение страны</h2><p>Страна нужна для рейтинга, выбора рекламной сети и правил показа рекламы. Чтобы её узнать, Игра обращается к сервису Cloudflare, а если он не ответил — к ipinfo.io. Эти сервисы видят ваш IP-адрес и сообщают код страны. Сам IP-адрес мы не сохраняем. Точное местоположение Игра не запрашивает.</p></section>
    <section><h2>5. Вход и сохранение в облаке</h2>
      <p>Вход необязателен. Если вы входите через Google, служба Firebase Authentication получает идентификатор вашего аккаунта Google, адрес электронной почты, имя и ссылку на фото профиля. При входе с Apple она получает идентификатор, который Apple создаёт для наших приложений: имя и почту мы не запрашиваем. Пароль мы не видим и не получаем.</p>
      <p>После входа прогресс хранится в базе Google Cloud Firestore. Мы используем эти данные, чтобы восстановить прогресс, и не рассылаем письма на вашу почту.</p>
    </section>
    <section><h2>6. Реклама</h2>
      <p>Игра показывает рекламу между уровнями и ролики за награду, которые запускаются только по вашему выбору. Рекламу предоставляют Unity Ads, а в России также Яндекс Мобильная реклама.</p>
      <p>Эти сервисы могут получать рекламный идентификатор устройства, модель, версию системы, язык, оператора связи, тип подключения, IP-адрес, приблизительное местоположение по IP-адресу, сведения о показах и нажатиях на рекламу, а также технические сведения о сбоях, в том числе через встроенный в SDK Яндекса сервис AppMetrica. Они обрабатывают эти данные по своим правилам и могут использовать для подбора рекламы. В странах Европейской экономической зоны, Великобритании и Швейцарии Игра сообщает рекламным сервисам, что согласия на персональную рекламу нет.</p>
      <a className="legal-secondary-link" href={links.unity}>Политика конфиденциальности Unity</a>
      <a className="legal-secondary-link" href={links.yandex}>Политика конфиденциальности Яндекса</a>
    </section>
    <section><h2>7. Аналитика</h2><p>Чтобы находить слишком сложные уровни и улучшать Игру, мы используем Google Firebase Analytics. Она получает события игры: начало и завершение уровня, получение и трату монет, помощь, показ рекламы, вход, открытие уведомлений. Вместе с ними передаются модель телефона, версия системы, страна, идентификатор установки и рекламный идентификатор, если он доступен.</p>
      <a className="legal-secondary-link" href={links.firebase}>Конфиденциальность и безопасность в Firebase</a>
      <a className="legal-secondary-link" href={links.google}>Политика конфиденциальности Google</a>
    </section>
    <section><h2>8. Уведомления</h2><p>Если вы разрешите уведомления, телефон получит токен Firebase Cloud Messaging для доставки новостей Игры. Напоминания, например о подарке дня, создаются на самом телефоне. Уведомления можно выключить в настройках Игры или телефона.</p></section>
    <section><h2>9. Особенности iOS</h2><p>Перед показом рекламы iOS спрашивает, разрешаете ли вы отслеживание. Игра работает одинаково при любом ответе. Без разрешения рекламный идентификатор iPhone (IDFA) не передаётся. Изменить решение можно в разделе «Настройки → Конфиденциальность и безопасность → Отслеживание».</p></section>
    <section><h2>10. Хранение и передача</h2><p>Данные рейтинга, аккаунта и сохранения хранятся, пока вы их не удалите или не попросите удалить. Данные аналитики хранятся не дольше 14 месяцев. Сроки хранения рекламных данных определяют рекламные сервисы. Данные получают только названные выше сервисы (Google, Apple, Unity, ООО «Яндекс», Cloudflare, ipinfo.io) по защищённому соединению. Их серверы могут находиться за пределами вашей страны.</p></section>
    <section><h2>11. Как удалить данные</h2>
      <p>Если вы вошли в аккаунт, откройте окно аккаунта в Игре и нажмите «Удалить аккаунт»: удалятся аккаунт, сохранение в облаке и строка в рейтинге. Если вы играли без входа, напишите нам имя игрока из рейтинга, и мы удалим его запись. Одно лишь удаление Игры с телефона облачные данные не удаляет.</p>
      <p>Рекламный идентификатор на Android можно сбросить или удалить в настройках рекламы Google.</p>
    </section>
    <section><h2>12. Дети</h2><p>Игра рассчитана на широкую аудиторию и не предназначена специально для детей младше 13 лет. Мы сознательно не собираем личные данные детей. Если ребёнок передал нам такие данные, напишите нам, и мы их удалим.</p></section>
    <section><h2>13. Изменения и контакты</h2><p>Новая версия политики публикуется на этой странице с новой датой. Когда вы пишете нам, мы используем ваш адрес и сообщение только для ответа.</p>
      <a className="legal-button" href={`mailto:${email}?subject=Tidy%20Whiskers%20Privacy`}>Написать на {email}</a>
      <a className="legal-secondary-link" href="/tidy-whiskers/support">Поддержка Tidy Whiskers</a>
    </section>
  </Page>;
}

export function TidyPrivacyEn() {
  return <Page title="Privacy Policy" lang="en" other="/tidy-whiskers/privacy">
    <p className="updated">Effective date: December 28, 2026</p>
    <section><h2>1. About this policy</h2><p>CodeAFM develops the mobile game Tidy Whiskers for Android and iOS (app identifier com.codeafm.roomCleaning, the “Game”). This page explains what data is processed and why. Privacy contact: <a href={`mailto:${email}`}>{email}</a>.</p></section>
    <section><h2>2. In short</h2><p>You can play without an account. Signing in with Google or Apple is needed only to save progress in the cloud. Your player name, avatar, country and result are visible to others in the ranking. The Game is free and shows ads. We do not sell your data.</p></section>
    <section><h2>3. Progress and ranking</h2>
      <p>Your level, coins, stickers and settings are stored on your phone. After five cleaned rooms the Game creates an anonymous record in Google Firebase with your player name, chosen avatar, country, level and number of tidied things. Other players can see this data.</p>
      <p>The name is first created automatically and you can change it. Don’t use your real name if you don’t want others to see it.</p>
    </section>
    <section><h2>4. Finding your country</h2><p>The country is used for the ranking, for choosing the ad network and for ad rules. To find it, the Game contacts Cloudflare and, if it doesn’t answer, ipinfo.io. These services see your IP address and return a country code. We do not store the IP address. The Game does not ask for your precise location.</p></section>
    <section><h2>5. Sign-in and cloud save</h2>
      <p>Signing in is optional. If you sign in with Google, Firebase Authentication receives your Google account identifier, email address, name and a link to your profile photo. With Sign in with Apple it receives an identifier that Apple creates for our apps: we do not request your name or email. We never see or receive your password.</p>
      <p>After you sign in, your progress is stored in Google Cloud Firestore. We use this data to restore your progress and do not send newsletters to your email.</p>
    </section>
    <section><h2>6. Ads</h2>
      <p>The Game shows ads between levels and rewarded videos that start only if you choose them. Ads are provided by Unity Ads and, in Russia, also by Yandex Mobile Ads.</p>
      <p>These services may receive the device advertising identifier, device model, system version, language, mobile operator, connection type, IP address, approximate location based on the IP address, information about ad views and taps, and technical crash data, including through AppMetrica built into the Yandex SDK. They process this data under their own rules and may use it to select ads. In the European Economic Area, the United Kingdom and Switzerland the Game tells the ad services that there is no consent to personalized ads.</p>
      <a className="legal-secondary-link" href={links.unity}>Unity privacy policy</a>
      <a className="legal-secondary-link" href={links.yandex}>Yandex privacy policy</a>
    </section>
    <section><h2>7. Analytics</h2><p>To find levels that are too hard and improve the Game we use Google Firebase Analytics. It receives game events: level start and finish, coins earned and spent, help used, ads shown, sign-in and opened notifications. They are sent with the phone model, system version, country, installation identifier and the advertising identifier if it is available.</p>
      <a className="legal-secondary-link" href={links.firebase}>Privacy and security in Firebase</a>
      <a className="legal-secondary-link" href={links.google}>Google privacy policy</a>
    </section>
    <section><h2>8. Notifications</h2><p>If you allow notifications, your phone receives a Firebase Cloud Messaging token for delivering Game news. Reminders, for example about the daily gift, are created on the phone itself. You can turn notifications off in the Game or phone settings.</p></section>
    <section><h2>9. iOS</h2><p>Before ads are shown, iOS asks whether you allow tracking. The Game works the same whatever you answer. Without permission the iPhone advertising identifier (IDFA) is not shared. You can change this in Settings → Privacy &amp; Security → Tracking.</p></section>
    <section><h2>10. Storage and sharing</h2><p>Ranking, account and save data is kept until you delete it or ask us to. Analytics data is kept for no longer than 14 months. Ad services set their own storage periods. Data is received only by the services named above (Google, Apple, Unity, Yandex, Cloudflare, ipinfo.io) over a secure connection. Their servers may be outside your country.</p></section>
    <section><h2>11. How to delete your data</h2>
      <p>If you are signed in, open the account window in the Game and tap “Delete account”: the account, the cloud save and your row in the ranking are deleted. If you played without signing in, send us your player name from the ranking and we will delete the record. Deleting the Game from your phone does not delete cloud data by itself.</p>
      <p>On Android you can reset or delete the advertising identifier in Google ad settings.</p>
    </section>
    <section><h2>12. Children</h2><p>The Game is made for a general audience and is not directed at children under 13. We do not knowingly collect personal data from children. If a child has given us such data, write to us and we will delete it.</p></section>
    <section><h2>13. Changes and contact</h2><p>A new version of this policy is published on this page with a new date. When you write to us, we use your address and message only to reply.</p>
      <a className="legal-button" href={`mailto:${email}?subject=Tidy%20Whiskers%20Privacy`}>Write to {email}</a>
      <a className="legal-secondary-link" href="/tidy-whiskers/support/en">Tidy Whiskers support</a>
    </section>
  </Page>;
}
