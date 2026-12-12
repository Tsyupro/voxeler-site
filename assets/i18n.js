(() => {
  "use strict";

  const STORAGE_KEY = "voxel_lang";
  const SUPPORTED = ["uk", "en", "es"];
  const FALLBACK_LANG = "uk";

  const TRANSLATIONS = {
    uk: {
      meta: {
        title: "Voxel Launcher — безкоштовний лаунчер Minecraft для Windows",
        description: "Voxel Launcher — безкоштовний лаунчер Minecraft для Windows 10/11. Інстанції, Fabric, Forge, NeoForge, моди, локальні сервери, друзі та скіни. Завантаж інсталятор або portable.",
        ogLocale: "uk_UA",
        ogTitle: "Voxel Launcher — Minecraft, який просто працює",
        ogDescription: "Інстанції, моди, локальні сервери, друзі та скіни в одному лаунчері. Безкоштовно для Windows 10/11.",
        ogImageAlt: "Voxel Launcher — темний лаунчер Minecraft із фіолетовим кубом",
        twitterDescription: "Інстанції, моди, локальні сервери, друзі та скіни в одному лаунчері для Windows.",
        ldDescription: "Безкоштовний лаунчер Minecraft для Windows з інстанціями, модами, локальними серверами, друзями та скінами."
      },
      common: {
        skipLink: "Перейти до вмісту",
        brandHomeAria: "Voxel Launcher — на початок",
        navAria: "Основна навігація",
        mobileNavAria: "Мобільна навігація",
        footerNavAria: "Навігація у футері",
        langSwitchAria: "Вибір мови",
        langLabel: "Мова",
        githubAria: "Voxel Launcher на GitHub",
        menuOpen: "Відкрити меню",
        menuClose: "Закрити меню",
        download: "Завантажити",
        downloadWin: "Завантажити для Windows"
      },
      nav: {
        features: "Можливості",
        interface: "Інтерфейс",
        download: "Завантаження",
        faq: "FAQ"
      },
      hero: {
        badgeLeft: "Безкоштовний лаунчер",
        titleHtml: 'Minecraft,<br>який <span class="grad">просто працює</span>.',
        lead: "Voxel Launcher сам докачає версію, Java та бібліотеки. Ти створюєш інстанцію, додаєш моди й натискаєш «Грати».",
        ctaPrimary: "Завантажити для Windows",
        ctaSecondary: "Подивитися інтерфейс",
        point1: "Офлайн-акаунти",
        point3: "Оновлення в лаунчері",
        sizeNoteFallback: "Інсталятор і portable",
        noAds: "без реклами",
        mockupAria: "Стилізований мокап головного вікна Voxel Launcher з інстанціями та кнопкою запуску гри",
        winOnline: "Гра готова",
        winNavHome: "Головна",
        winNavInstances: "Інстанції",
        winNavStore: "Мод-стор",
        winNavServers: "Сервери",
        winNavGallery: "Галерея",
        winNavSkins: "Скіни",
        winNavSettings: "Налаштування",
        winGameFolder: "Тека гри",
        winGreeting: "Привіт, Steve",
        winModsEnabled: "47 модів увімкнено",
        winPlay: "Грати",
        winQuickLaunch: "Швидкий запуск",
        floatTopTitle: "Готово до запуску",
        floatTopSub: "Java та бібліотеки на місці",
        floatBotPrefix: "Оновлення",
        floatBotSub: "Завантажується в лаунчері"
      },
      compat: {
        aria: "Підтримувані лоадери та джерела контенту",
        label: "Працює з"
      },
      features: {
        eyebrow: "Все в одному",
        titleHtml: "Менше налаштувань.<br>Більше гри.",
        subtitle: "Від першої інстанції до власного сервера — Voxel бере рутину на себе.",
        f1Title: "Інстанції під контролем",
        f1BodyHtml: "Окремі <code>mods/</code>, <code>saves/</code> і <code>config/</code> для кожної збірки. Спільні бібліотеки, assets і Java не дублюються.",
        f2Title: "Усе докачається саме",
        f2BodyHtml: "Лаунчер перевіряє <code>version.json</code>, клієнтський jar, бібліотеки й assets. Чого бракує — тягне з Mojang, Fabric, Forge або Adoptium.",
        f3Title: "Моди з Modrinth і CurseForge",
        f3BodyHtml: "Пошук, категорії, сторінки проєктів і рекурсивне встановлення залежностей. Ресурспаки й шейдери — там само.",
        f4Title: "Свій сервер за один клік",
        f4BodyHtml: "Paper, Purpur, Fabric або Forge: jar, <code>eula.txt</code>, <code>server.properties</code>, консоль, RAM/CPU і логи — у лаунчері.",
        f5Title: "Друзі, LAN і голос",
        f5BodyHtml: "5-значний ID, статус онлайн, чат, голосове лобі та Host-a-World через UPnP — без сторонніх програм.",
        f6Title: "Скіни та плащі",
        f6BodyHtml: "3D-перегляд персонажа, зміна скіна й плаща та 2D-прев'ю — в одній вкладці «Скіни та акаунт».",
        f7Title: "Порядок у збірках",
        f7BodyHtml: "Конфлікт-сканер модів, аналізатор крашів, бекапи світів, галерея скріншотів і експорт/імпорт <code>.mrpack</code>.",
        f8Title: "Твій вигляд і оновлення",
        f8BodyHtml: "Акценти, OLED, зимова тема, погодний фон і Discord Rich Presence. Оновлення — прямо з GitHub Releases."
      },
      showcase: {
        eyebrow: "Інтерфейс",
        title: "Усе під рукою",
        subtitle: "Темна тема, зрозуміла навігація й жодного зайвого кліку. Перемикай вкладки, щоб подивитися основні екрани.",
        tablistAria: "Розділи інтерфейсу",
        tabInstances: "Інстанції",
        tabStore: "Мод-стор",
        tabServers: "Сервери",
        instancesAria: "Мокап екрана інстанцій: картки збірок Skybound, Create, Vanilla+, ATM10 та інших",
        instancesSearch: "Пошук інстанцій…",
        instancesNewBtn: "+ Нова інстанція",
        mods47: "Minecraft 1.21.1 · 47 модів",
        mods112: "Minecraft 1.20.1 · 112 модів",
        mods0: "Minecraft 1.21.1 · 0 модів",
        mods286: "Minecraft 1.21.1 · 286 модів",
        mods98: "Minecraft 1.20.1 · 98 модів",
        createInstanceTitle: "Створити інстанцію",
        createInstanceDesc: "Обери версію та лоадер",
        storeAria: "Мокап мод-стору: пошук, категорії та картки модів з кнопкою встановлення",
        storeSearch: "Пошук модів, ресурспаків і шейдерів…",
        storeTabMods: "Моди",
        storeTabResourcepacks: "Ресурспаки",
        storeTabShaders: "Шейдери",
        chipAll: "Усі",
        chipOpt: "Оптимізація",
        chipTech: "Технології",
        chipAdv: "Пригоди",
        chipDecor: "Декор",
        chipMagic: "Магія",
        dlSodium: "jellysquid3 · 42.1M завантажень",
        dlCreate: "simibubi · 28.7M завантажень",
        dlJei: "mezz · 31.4M завантажень",
        dlIris: "coderbot · 18.9M завантажень",
        dlFabricApi: "modmuss50 · 56.2M завантажень",
        dlAppleSkin: "squeek502 · 12.3M завантажень",
        dlXaero: "xaero96 · 21.8M завантажень",
        dlGecko: "Tslat · 19.4M завантажень",
        installBtn: "Встановити",
        serversAria: "Мокап екрана серверів: локальні сервери, статус, навантаження та консоль",
        serversTitle: "Локальні сервери",
        serversNewBtn: "+ Створити сервер",
        srv1Name: "Друзі · Paper",
        srv1Meta: "Minecraft 1.21.1 · 4 ГБ · порт 25565",
        srv1Ram: "1.8 ГБ",
        srv2Name: "Тест · Fabric",
        srv2Meta: "Minecraft 1.20.1 · 2 ГБ · порт 25566",
        srv3Name: "Творчий · Purpur",
        srv3Meta: "Minecraft 1.21.1 · 2 ГБ · порт 25567",
        srv3Ram: "1.2 ГБ",
        srvStop: "Зупинити",
        srvStart: "Запустити",
        srvTipTitle: "Друзі поруч?",
        srvTipDesc: "Поділись 5-значним ID або запусти гру в LAN — без білого IP.",
        consoleTitle: "Консоль · Друзі",
        consoleStatus: "онлайн",
        consoleInput: "Введіть команду…",
        mockupNote: "Це стилізовані мокапи, а не скріншоти. Реальний інтерфейс може відрізнятися."
      },
      download: {
        eyebrow: "Завантаження",
        title: "Завантаж і грай",
        subtitle: "Обидві версії містять однаковий лаунчер. Обери звичайне встановлення або portable без інсталяції.",
        recommended: "Рекомендовано",
        noInstall: "Без встановлення",
        installerTitle: "Інсталятор",
        installerDesc: "Звичайне встановлення для Windows. Ярлик у меню «Пуск», оновлення й видалення через систему.",
        installerBtn: "Завантажити інсталятор",
        copyInstallerAria: "Скопіювати SHA-256 інсталятора",
        portableTitle: "Portable",
        portableDescHtml: "Один <code>.exe</code>-файл. Запускай із будь-якої папки або флешки — без інсталяції та записів у реєстрі.",
        portableBtn: "Завантажити portable",
        copyPortableAria: "Скопіювати SHA-256 portable-версії",
        copyTitle: "Скопіювати",
        copiedLabel: "Скопійовано",
        noteDirect: "Пряме завантаження з GitHub Releases",
        noteReleases: "Відкриється сторінка GitHub Releases",
        reqTitle: "Системні вимоги",
        req1: "Windows 10 або 11 (x64)",
        req3: "4 ГБ RAM і більше — рекомендовано",
        req4: "Близько 1 ГБ на першу версію Minecraft",
        req5: "Інтернет для першого запуску та оновлень",
        smartScreenDesc: "Файли не підписані комерційним сертифікатом, тому Windows може показати попередження. Завантажуй лише з офіційного релізу та звіряй SHA-256.",
        smartScreenHintHtml: "У вікні попередження: <strong>Докладніше → Виконати все одно</strong>.",
        releaseStripText: "Усі версії, контрольні суми та історія змін — на GitHub.",
        releaseStripLinkHtml: 'Перейти до релізів <span aria-hidden="true">→</span>'
      },
      steps: {
        eyebrow: "Перший запуск",
        title: "Три кроки до гри",
        subtitle: "Без ручного пошуку Java, бібліотек і потрібної версії.",
        s1Title: "Завантаж лаунчер",
        s1Desc: "Обери інсталятор або portable. Запусти файл: інсталятор встановиться, portable відкриється одразу.",
        s2Title: "Створи інстанцію",
        s2Desc: "Вкажи назву, версію Minecraft і лоадер. Решту файлів Voxel докачає сам.",
        s3Title: "Натисни «Грати»",
        s3Desc: "Додавай моди, ресурспаки й шейдери. Запускай гру та збирай друзів у LAN."
      },
      faq: {
        eyebrow: "FAQ",
        title: "Часті питання",
        subtitle: "Коротко про акаунти, Java, файли та оновлення.",
        q1: "Чи Voxel Launcher безкоштовний?",
        a1Html: "Так. Лаунчер безкоштовний, без реклами та платних функцій. Він не продає гру й не надає акаунтів — для запуску використовується офлайн-профіль.",
        q2: "Чи потрібен акаунт Microsoft?",
        a2Html: "Ні. Лаунчер працює з офлайн-акаунтами: достатньо ніка. Вхід через Microsoft не підтримується, тому сервери з обов'язковим онлайн-входом можуть бути недоступні.",
        q3: "Чи треба встановлювати Java окремо?",
        a3Html: "Ні. Voxel сам знаходить сумісну Java або завантажує Temurin JRE у теку лаунчера. Для старих версій Minecraft використовується Java 8, для нових — актуальна версія.",
        q4: "Куди встановлюються файли гри?",
        a4Html: "За замовчуванням у <code>%APPDATA%\\Voxeler\\</code>. Цю теку можна змінити в Налаштуваннях. Кожна інстанція має власні <code>mods/</code>, <code>saves/</code> і <code>config/</code>, а бібліотеки, assets і Java спільні.",
        q5: "Скільки потрібно завантажити при першому запуску?",
        a5Html: "Залежить від версії Minecraft, лоадера та збірки. Базові файли гри можуть займати кілька сотень мегабайтів, моди й ресурспаки — окремо. Лаунчер докачує лише те, чого бракує.",
        q6: "Як оновлюється лаунчер?",
        a6Html: "Voxel перевіряє GitHub Releases і пропонує оновлення в один клік. Також можна перевірити вручну в Налаштуваннях. Інстанції, світи та налаштування залишаються на місці.",
        q7: "Windows попереджає про небезпеку. Що робити?",
        a7Html: "Файли не підписані комерційним сертифікатом, тому SmartScreen може показати попередження. Завантажуй лише з офіційного GitHub-релізу, звіряй SHA-256 і переходь у <strong>Докладніше → Виконати все одно</strong>.",
        q8: "Як видалити лаунчер?",
        a8Html: "Інсталятор видаляється через «Параметри → Програми». Portable — просто видали <code>.exe</code>-файл. Теку з інстанціями <code>%APPDATA%\\Voxeler\\</code> видаляй окремо, якщо вона більше не потрібна."
      },
      cta: {
        eyebrow: "Готовий?",
        title: "Твоя наступна збірка вже чекає.",
        subtitle: "Завантаж Voxel Launcher і збери Minecraft під себе — без ручного налаштування Java та бібліотек."
      },
      footer: {
        tagline: "Minecraft, який просто працює.",
        soon: "скоро",
        copyrightHtml: '© <span data-year>2026</span> Voxel Launcher. Зроблено в Україні.',
        disclaimer: "Незалежний проєкт. Не пов’язаний із Mojang Studios чи Microsoft. Minecraft — торгова марка Mojang Studios."
      },
      err404: {
        brandAria: "Voxel Launcher — на головну",
        heading: "Ця сторінка загубилась у блоках",
        desc: "Можливо, посилання застаріле. Повернися на головну — там лаунчер, можливості та завантаження.",
        homeBtn: "На головну"
      }
    },

    en: {
      meta: {
        title: "Voxel Launcher — Free Minecraft Launcher for Windows",
        description: "Voxel Launcher — free Minecraft launcher for Windows 10/11. Instances, Fabric, Forge, NeoForge, mods, local servers, friends, and skins. Download installer or portable.",
        ogLocale: "en_US",
        ogTitle: "Voxel Launcher — Minecraft that just works",
        ogDescription: "Instances, mods, local servers, friends, and skins in one launcher. Free for Windows 10/11.",
        ogImageAlt: "Voxel Launcher — dark Minecraft launcher with a purple cube",
        twitterDescription: "Instances, mods, local servers, friends, and skins in one launcher for Windows.",
        ldDescription: "Free Minecraft launcher for Windows with instances, mods, local servers, friends, and skins."
      },
      common: {
        skipLink: "Skip to content",
        brandHomeAria: "Voxel Launcher — back to top",
        navAria: "Primary navigation",
        mobileNavAria: "Mobile navigation",
        footerNavAria: "Footer navigation",
        langSwitchAria: "Language selector",
        langLabel: "Language",
        githubAria: "Voxel Launcher on GitHub",
        menuOpen: "Open menu",
        menuClose: "Close menu",
        download: "Download",
        downloadWin: "Download for Windows"
      },
      nav: {
        features: "Features",
        interface: "Interface",
        download: "Download",
        faq: "FAQ"
      },
      hero: {
        badgeLeft: "Free launcher",
        titleHtml: 'Minecraft<br>that <span class="grad">just works</span>.',
        lead: "Voxel Launcher automatically downloads the game version, Java, and libraries. You create an instance, add mods, and hit Play.",
        ctaPrimary: "Download for Windows",
        ctaSecondary: "Explore interface",
        point1: "Offline accounts",
        point3: "In-launcher updates",
        sizeNoteFallback: "Installer & portable",
        noAds: "no ads",
        mockupAria: "Stylized mockup of the Voxel Launcher main window with instances and the Play button",
        winOnline: "Game ready",
        winNavHome: "Home",
        winNavInstances: "Instances",
        winNavStore: "Mod Store",
        winNavServers: "Servers",
        winNavGallery: "Gallery",
        winNavSkins: "Skins",
        winNavSettings: "Settings",
        winGameFolder: "Game folder",
        winGreeting: "Hi, Steve",
        winModsEnabled: "47 mods enabled",
        winPlay: "Play",
        winQuickLaunch: "Quick launch",
        floatTopTitle: "Ready to launch",
        floatTopSub: "Java & libraries in place",
        floatBotPrefix: "Update",
        floatBotSub: "Downloads inside launcher"
      },
      compat: {
        aria: "Supported mod loaders and content sources",
        label: "Works with"
      },
      features: {
        eyebrow: "All in one",
        titleHtml: "Less setup.<br>More playing.",
        subtitle: "From your first instance to your own server — Voxel handles the routine.",
        f1Title: "Instances under control",
        f1BodyHtml: "Separate <code>mods/</code>, <code>saves/</code>, and <code>config/</code> for every pack. Shared libraries, assets, and Java are never duplicated.",
        f2Title: "Automatic downloads",
        f2BodyHtml: "The launcher verifies <code>version.json</code>, the client jar, libraries, and assets. Anything missing is fetched from Mojang, Fabric, Forge, or Adoptium.",
        f3Title: "Mods from Modrinth & CurseForge",
        f3BodyHtml: "Search, categories, project pages, and recursive dependency installation. Resource packs and shaders are right there too.",
        f4Title: "Your own server in one click",
        f4BodyHtml: "Paper, Purpur, Fabric, or Forge: jar, <code>eula.txt</code>, <code>server.properties</code>, console, RAM/CPU, and logs — all inside the launcher.",
        f5Title: "Friends, LAN & voice",
        f5BodyHtml: "5-digit ID, online status, chat, voice lobby, and Host-a-World via UPnP — without any third-party tools.",
        f6Title: "Skins & capes",
        f6BodyHtml: "3D character viewer, skin and cape switching, and 2D preview — all in the “Skins & Account” tab.",
        f7Title: "Clean modpacks",
        f7BodyHtml: "Mod conflict scanner, crash analyzer, world backups, screenshot gallery, and <code>.mrpack</code> import/export.",
        f8Title: "Custom look & updates",
        f8BodyHtml: "Accent colors, OLED, winter theme, weather backdrop, and Discord Rich Presence. Updates come straight from GitHub Releases."
      },
      showcase: {
        eyebrow: "Interface",
        title: "Everything at hand",
        subtitle: "Dark theme, clear navigation, and zero extra clicks. Switch tabs to preview the main screens.",
        tablistAria: "Interface sections",
        tabInstances: "Instances",
        tabStore: "Mod Store",
        tabServers: "Servers",
        instancesAria: "Instances screen mockup: modpack cards for Skybound, Create, Vanilla+, ATM10, and more",
        instancesSearch: "Search instances…",
        instancesNewBtn: "+ New instance",
        mods47: "Minecraft 1.21.1 · 47 mods",
        mods112: "Minecraft 1.20.1 · 112 mods",
        mods0: "Minecraft 1.21.1 · 0 mods",
        mods286: "Minecraft 1.21.1 · 286 mods",
        mods98: "Minecraft 1.20.1 · 98 mods",
        createInstanceTitle: "Create instance",
        createInstanceDesc: "Choose version and loader",
        storeAria: "Mod Store mockup: search, categories, and mod cards with install button",
        storeSearch: "Search mods, resource packs, and shaders…",
        storeTabMods: "Mods",
        storeTabResourcepacks: "Resource Packs",
        storeTabShaders: "Shaders",
        chipAll: "All",
        chipOpt: "Optimization",
        chipTech: "Tech",
        chipAdv: "Adventure",
        chipDecor: "Decor",
        chipMagic: "Magic",
        dlSodium: "jellysquid3 · 42.1M downloads",
        dlCreate: "simibubi · 28.7M downloads",
        dlJei: "mezz · 31.4M downloads",
        dlIris: "coderbot · 18.9M downloads",
        dlFabricApi: "modmuss50 · 56.2M downloads",
        dlAppleSkin: "squeek502 · 12.3M downloads",
        dlXaero: "xaero96 · 21.8M downloads",
        dlGecko: "Tslat · 19.4M downloads",
        installBtn: "Install",
        serversAria: "Servers screen mockup: local servers, status, load, and console",
        serversTitle: "Local servers",
        serversNewBtn: "+ Create server",
        srv1Name: "Friends · Paper",
        srv1Meta: "Minecraft 1.21.1 · 4 GB · port 25565",
        srv1Ram: "1.8 GB",
        srv2Name: "Test · Fabric",
        srv2Meta: "Minecraft 1.20.1 · 2 GB · port 25566",
        srv3Name: "Creative · Purpur",
        srv3Meta: "Minecraft 1.21.1 · 2 GB · port 25567",
        srv3Ram: "1.2 GB",
        srvStop: "Stop",
        srvStart: "Start",
        srvTipTitle: "Friends nearby?",
        srvTipDesc: "Share a 5-digit ID or start a LAN game — no public IP required.",
        consoleTitle: "Console · Friends",
        consoleStatus: "online",
        consoleInput: "Enter command…",
        mockupNote: "These are stylized mockups, not screenshots. The actual interface may vary."
      },
      download: {
        eyebrow: "Download",
        title: "Download and play",
        subtitle: "Both versions include the exact same launcher. Choose a standard setup or portable with no installation.",
        recommended: "Recommended",
        noInstall: "No installation",
        installerTitle: "Installer",
        installerDesc: "Standard Windows setup. Start Menu shortcut, updates, and system uninstall support.",
        installerBtn: "Download installer",
        copyInstallerAria: "Copy installer SHA-256",
        portableTitle: "Portable",
        portableDescHtml: "A single <code>.exe</code> file. Run from any folder or USB drive — no installation or registry entries.",
        portableBtn: "Download portable",
        copyPortableAria: "Copy portable SHA-256",
        copyTitle: "Copy",
        copiedLabel: "Copied",
        noteDirect: "Direct download from GitHub Releases",
        noteReleases: "Opens GitHub Releases page",
        reqTitle: "System requirements",
        req1: "Windows 10 or 11 (x64)",
        req3: "4 GB RAM or more — recommended",
        req4: "Around 1 GB for the first Minecraft version",
        req5: "Internet connection for first launch and updates",
        smartScreenDesc: "The files are not signed with a commercial certificate, so Windows may show a warning. Only download from the official release and verify SHA-256.",
        smartScreenHintHtml: "In the warning dialog: <strong>More info → Run anyway</strong>.",
        releaseStripText: "All versions, checksums, and changelog — on GitHub.",
        releaseStripLinkHtml: 'View releases <span aria-hidden="true">→</span>'
      },
      steps: {
        eyebrow: "First launch",
        title: "Three steps to play",
        subtitle: "No manual hunting for Java, libraries, or game versions.",
        s1Title: "Download the launcher",
        s1Desc: "Pick the installer or portable build. Run the file: the installer sets everything up, while portable launches right away.",
        s2Title: "Create an instance",
        s2Desc: "Choose a name, Minecraft version, and loader. Voxel fetches the remaining files automatically.",
        s3Title: "Click Play",
        s3Desc: "Add mods, resource packs, and shaders. Launch the game and invite friends over LAN."
      },
      faq: {
        eyebrow: "FAQ",
        title: "Frequently asked questions",
        subtitle: "Quick answers on accounts, Java, files, and updates.",
        q1: "Is Voxel Launcher free?",
        a1Html: "Yes. The launcher is free, with no ads or paid features. It does not sell the game or provide accounts — it runs with an offline profile.",
        q2: "Do I need a Microsoft account?",
        a2Html: "No. The launcher works with offline accounts: just pick a username. Microsoft sign-in is not supported, so servers requiring online-mode authentication may be unavailable.",
        q3: "Do I need to install Java separately?",
        a3Html: "No. Voxel detects a compatible Java installation or downloads Temurin JRE into the launcher folder. Older Minecraft versions use Java 8, while newer ones use a modern release.",
        q4: "Where are game files stored?",
        a4Html: "By default in <code>%APPDATA%\\Voxeler\\</code>. You can change this folder in Settings. Each instance keeps its own <code>mods/</code>, <code>saves/</code>, and <code>config/</code>, while libraries, assets, and Java are shared.",
        q5: "How much data is downloaded on first launch?",
        a5Html: "It depends on the Minecraft version, loader, and modpack. Base game files take a few hundred megabytes, with mods and resource packs separate. The launcher only downloads what is missing.",
        q6: "How does the launcher update?",
        a6Html: "Voxel checks GitHub Releases and offers one-click updates. You can also check manually in Settings. Your instances, worlds, and preferences stay intact.",
        q7: "Windows shows a security warning. What should I do?",
        a7Html: "The binaries are not signed with a commercial certificate, so SmartScreen may display a prompt. Always download from the official GitHub release, verify SHA-256, and click <strong>More info → Run anyway</strong>.",
        q8: "How do I uninstall the launcher?",
        a8Html: "Uninstall the installer version via Windows “Settings → Apps”. For portable, simply delete the <code>.exe</code> file. Remove <code>%APPDATA%\\Voxeler\\</code> separately if you no longer need your instances."
      },
      cta: {
        eyebrow: "Ready?",
        title: "Your next modpack is waiting.",
        subtitle: "Download Voxel Launcher and tailor Minecraft your way — without configuring Java or libraries by hand."
      },
      footer: {
        tagline: "Minecraft that just works.",
        soon: "soon",
        copyrightHtml: '© <span data-year>2026</span> Voxel Launcher. Made in Ukraine.',
        disclaimer: "Independent project. Not affiliated with Mojang Studios or Microsoft. Minecraft is a trademark of Mojang Studios."
      },
      err404: {
        brandAria: "Voxel Launcher — home",
        heading: "This page got lost in the blocks",
        desc: "The link might be outdated. Head back home for the launcher, features, and downloads.",
        homeBtn: "Back to home"
      }
    },

    es: {
      meta: {
        title: "Voxel Launcher — Launcher gratuito de Minecraft para Windows",
        description: "Voxel Launcher — launcher gratuito de Minecraft para Windows 10/11. Instancias, Fabric, Forge, NeoForge, mods, servidores locales, amigos y skins. Descarga el instalador o portable.",
        ogLocale: "es_ES",
        ogTitle: "Voxel Launcher — Minecraft que simplemente funciona",
        ogDescription: "Instancias, mods, servidores locales, amigos y skins en un solo launcher. Gratis para Windows 10/11.",
        ogImageAlt: "Voxel Launcher — launcher oscuro de Minecraft con un cubo morado",
        twitterDescription: "Instancias, mods, servidores locales, amigos y skins en un solo launcher para Windows.",
        ldDescription: "Launcher gratuito de Minecraft para Windows con instancias, mods, servidores locales, amigos y skins."
      },
      common: {
        skipLink: "Ir al contenido",
        brandHomeAria: "Voxel Launcher — ir al inicio",
        navAria: "Navegación principal",
        mobileNavAria: "Navegación móvil",
        footerNavAria: "Navegación del pie",
        langSwitchAria: "Selector de idioma",
        langLabel: "Idioma",
        githubAria: "Voxel Launcher en GitHub",
        menuOpen: "Abrir menú",
        menuClose: "Cerrar menú",
        download: "Descargar",
        downloadWin: "Descargar para Windows"
      },
      nav: {
        features: "Funciones",
        interface: "Interfaz",
        download: "Descarga",
        faq: "Preguntas"
      },
      hero: {
        badgeLeft: "Launcher gratuito",
        titleHtml: 'Minecraft<br>que <span class="grad">simplemente funciona</span>.',
        lead: "Voxel Launcher descarga automáticamente la versión, Java y las bibliotecas. Tú creas una instancia, añades mods y pulsas Jugar.",
        ctaPrimary: "Descargar para Windows",
        ctaSecondary: "Ver la interfaz",
        point1: "Cuentas sin conexión",
        point3: "Actualizaciones integradas",
        sizeNoteFallback: "Instalador y portable",
        noAds: "sin anuncios",
        mockupAria: "Maqueta estilizada de la ventana principal de Voxel Launcher con instancias y el botón de jugar",
        winOnline: "Juego listo",
        winNavHome: "Inicio",
        winNavInstances: "Instancias",
        winNavStore: "Tienda de mods",
        winNavServers: "Servidores",
        winNavGallery: "Galería",
        winNavSkins: "Skins",
        winNavSettings: "Ajustes",
        winGameFolder: "Carpeta del juego",
        winGreeting: "Hola, Steve",
        winModsEnabled: "47 mods activos",
        winPlay: "Jugar",
        winQuickLaunch: "Inicio rápido",
        floatTopTitle: "Listo para iniciar",
        floatTopSub: "Java y bibliotecas listas",
        floatBotPrefix: "Actualización",
        floatBotSub: "Se descarga en el launcher"
      },
      compat: {
        aria: "Cargadores de mods y fuentes de contenido compatibles",
        label: "Compatible con"
      },
      features: {
        eyebrow: "Todo en uno",
        titleHtml: "Menos ajustes.<br>Más juego.",
        subtitle: "Desde tu primera instancia hasta tu propio servidor, Voxel se encarga de la rutina.",
        f1Title: "Instancias bajo control",
        f1BodyHtml: "Carpetas <code>mods/</code>, <code>saves/</code> y <code>config/</code> independientes para cada paquete. Las bibliotecas, assets y Java compartidos no se duplican.",
        f2Title: "Descarga automática",
        f2BodyHtml: "El launcher verifica <code>version.json</code>, el jar del cliente, las bibliotecas y los assets. Lo que falta se descarga desde Mojang, Fabric, Forge o Adoptium.",
        f3Title: "Mods de Modrinth y CurseForge",
        f3BodyHtml: "Búsqueda, categorías, páginas de proyectos e instalación recursiva de dependencias. Los paquetes de recursos y shaders también están ahí.",
        f4Title: "Tu propio servidor en un clic",
        f4BodyHtml: "Paper, Purpur, Fabric o Forge: jar, <code>eula.txt</code>, <code>server.properties</code>, consola, RAM/CPU y registros dentro del launcher.",
        f5Title: "Amigos, LAN y voz",
        f5BodyHtml: "ID de 5 dígitos, estado en línea, chat, sala de voz y Host-a-World mediante UPnP, sin programas externos.",
        f6Title: "Skins y capas",
        f6BodyHtml: "Visor 3D del personaje, cambio de skin y capa y vista previa 2D en la pestaña «Skins y cuenta».",
        f7Title: "Paquetes ordenados",
        f7BodyHtml: "Escáner de conflictos de mods, analizador de fallos, copias de seguridad de mundos, galería de capturas e importación/exportación <code>.mrpack</code>.",
        f8Title: "Tu estilo y actualizaciones",
        f8BodyHtml: "Colores de acento, modo OLED, tema invernal, fondo climático y Discord Rich Presence. Actualizaciones directas desde GitHub Releases."
      },
      showcase: {
        eyebrow: "Interfaz",
        title: "Todo a mano",
        subtitle: "Tema oscuro, navegación clara y sin clics innecesarios. Cambia de pestaña para ver las pantallas principales.",
        tablistAria: "Secciones de la interfaz",
        tabInstances: "Instancias",
        tabStore: "Tienda de mods",
        tabServers: "Servidores",
        instancesAria: "Maqueta de la pantalla de instancias: tarjetas de Skybound, Create, Vanilla+, ATM10 y más",
        instancesSearch: "Buscar instancias…",
        instancesNewBtn: "+ Nueva instancia",
        mods47: "Minecraft 1.21.1 · 47 mods",
        mods112: "Minecraft 1.20.1 · 112 mods",
        mods0: "Minecraft 1.21.1 · 0 mods",
        mods286: "Minecraft 1.21.1 · 286 mods",
        mods98: "Minecraft 1.20.1 · 98 mods",
        createInstanceTitle: "Crear instancia",
        createInstanceDesc: "Elige versión y cargador",
        storeAria: "Maqueta de la tienda de mods: búsqueda, categorías y tarjetas con botón de instalación",
        storeSearch: "Buscar mods, paquetes de recursos y shaders…",
        storeTabMods: "Mods",
        storeTabResourcepacks: "Recursos",
        storeTabShaders: "Shaders",
        chipAll: "Todos",
        chipOpt: "Optimización",
        chipTech: "Tecnología",
        chipAdv: "Aventura",
        chipDecor: "Decoración",
        chipMagic: "Magia",
        dlSodium: "jellysquid3 · 42.1M descargas",
        dlCreate: "simibubi · 28.7M descargas",
        dlJei: "mezz · 31.4M descargas",
        dlIris: "coderbot · 18.9M descargas",
        dlFabricApi: "modmuss50 · 56.2M descargas",
        dlAppleSkin: "squeek502 · 12.3M descargas",
        dlXaero: "xaero96 · 21.8M descargas",
        dlGecko: "Tslat · 19.4M descargas",
        installBtn: "Instalar",
        serversAria: "Maqueta de la pantalla de servidores: servidores locales, estado, carga y consola",
        serversTitle: "Servidores locales",
        serversNewBtn: "+ Crear servidor",
        srv1Name: "Amigos · Paper",
        srv1Meta: "Minecraft 1.21.1 · 4 GB · puerto 25565",
        srv1Ram: "1.8 GB",
        srv2Name: "Pruebas · Fabric",
        srv2Meta: "Minecraft 1.20.1 · 2 GB · puerto 25566",
        srv3Name: "Creativo · Purpur",
        srv3Meta: "Minecraft 1.21.1 · 2 GB · puerto 25567",
        srv3Ram: "1.2 GB",
        srvStop: "Detener",
        srvStart: "Iniciar",
        srvTipTitle: "¿Amigos cerca?",
        srvTipDesc: "Comparte un ID de 5 dígitos o abre una partida LAN, sin IP pública.",
        consoleTitle: "Consola · Amigos",
        consoleStatus: "en línea",
        consoleInput: "Escribe un comando…",
        mockupNote: "Son maquetas estilizadas, no capturas reales. La interfaz final puede variar."
      },
      download: {
        eyebrow: "Descarga",
        title: "Descarga y juega",
        subtitle: "Ambas versiones incluyen exactamente el mismo launcher. Elige instalación estándar o portable sin instalar.",
        recommended: "Recomendado",
        noInstall: "Sin instalación",
        installerTitle: "Instalador",
        installerDesc: "Instalación estándar para Windows. Acceso directo en Inicio, actualizaciones y desinstalación del sistema.",
        installerBtn: "Descargar instalador",
        copyInstallerAria: "Copiar SHA-256 del instalador",
        portableTitle: "Portable",
        portableDescHtml: "Un único archivo <code>.exe</code>. Ejecútalo desde cualquier carpeta o USB, sin instalación ni entradas en el registro.",
        portableBtn: "Descargar portable",
        copyPortableAria: "Copiar SHA-256 de la versión portable",
        copyTitle: "Copiar",
        copiedLabel: "Copiado",
        noteDirect: "Descarga directa desde GitHub Releases",
        noteReleases: "Se abrirá la página de GitHub Releases",
        reqTitle: "Requisitos del sistema",
        req1: "Windows 10 u 11 (x64)",
        req3: "4 GB de RAM o más — recomendado",
        req4: "Alrededor de 1 GB para la primera versión de Minecraft",
        req5: "Internet para el primer inicio y actualizaciones",
        smartScreenDesc: "Los archivos no están firmados con un certificado comercial, por lo que Windows puede mostrar una advertencia. Descarga solo desde el lanzamiento oficial y verifica el SHA-256.",
        smartScreenHintHtml: "En el aviso: <strong>Más información → Ejecutar de todas formas</strong>.",
        releaseStripText: "Todas las versiones, sumas de verificación e historial de cambios en GitHub.",
        releaseStripLinkHtml: 'Ir a lanzamientos <span aria-hidden="true">→</span>'
      },
      steps: {
        eyebrow: "Primer inicio",
        title: "Tres pasos para jugar",
        subtitle: "Sin buscar Java, bibliotecas ni versiones manualmente.",
        s1Title: "Descarga el launcher",
        s1Desc: "Elige el instalador o la versión portable. Ejecuta el archivo: el instalador se instala y el portable se abre al instante.",
        s2Title: "Crea una instancia",
        s2Desc: "Indica el nombre, la versión de Minecraft y el cargador. Voxel descargará el resto automáticamente.",
        s3Title: "Pulsa Jugar",
        s3Desc: "Añade mods, paquetes de recursos y shaders. Inicia el juego y reúne a tus amigos por LAN."
      },
      faq: {
        eyebrow: "Preguntas",
        title: "Preguntas frecuentes",
        subtitle: "Respuestas rápidas sobre cuentas, Java, archivos y actualizaciones.",
        q1: "¿Voxel Launcher es gratuito?",
        a1Html: "Sí. El launcher es gratuito, sin anuncios ni funciones de pago. No vende el juego ni proporciona cuentas: funciona con un perfil sin conexión.",
        q2: "¿Necesito una cuenta de Microsoft?",
        a2Html: "No. El launcher funciona con cuentas sin conexión: basta un nombre de usuario. No admite inicio de sesión con Microsoft, por lo que los servidores con verificación en línea obligatoria pueden no estar disponibles.",
        q3: "¿Tengo que instalar Java por separado?",
        a3Html: "No. Voxel detecta una versión compatible de Java o descarga Temurin JRE en la carpeta del launcher. Las versiones antiguas de Minecraft usan Java 8 y las nuevas usan una versión actual.",
        q4: "¿Dónde se guardan los archivos del juego?",
        a4Html: "Por defecto en <code>%APPDATA%\\Voxeler\\</code>. Puedes cambiar esta carpeta en Ajustes. Cada instancia tiene sus propias carpetas <code>mods/</code>, <code>saves/</code> y <code>config/</code>, mientras que las bibliotecas, assets y Java se comparten.",
        q5: "¿Cuánto se descarga en el primer inicio?",
        a5Html: "Depende de la versión de Minecraft, el cargador y el modpack. Los archivos base ocupan unos pocos cientos de megabytes, aparte de los mods y recursos. El launcher solo descarga lo que falta.",
        q6: "¿Cómo se actualiza el launcher?",
        a6Html: "Voxel comprueba GitHub Releases y ofrece actualizaciones en un clic. También puedes buscarlas manualmente en Ajustes. Tus instancias, mundos y preferencias permanecen intactos.",
        q7: "Windows muestra una advertencia de seguridad. ¿Qué hago?",
        a7Html: "Los archivos no están firmados con un certificado comercial, por lo que SmartScreen puede mostrar un aviso. Descarga solo desde el lanzamiento oficial de GitHub, verifica el SHA-256 y pulsa <strong>Más información → Ejecutar de todas formas</strong>.",
        q8: "¿Cómo desinstalo el launcher?",
        a8Html: "El instalador se elimina desde «Configuración → Aplicaciones» de Windows. Para la versión portable, basta con borrar el archivo <code>.exe</code>. Si ya no necesitas tus instancias, elimina <code>%APPDATA%\\Voxeler\\</code> por separado."
      },
      cta: {
        eyebrow: "¿Listo?",
        title: "Tu próximo modpack te espera.",
        subtitle: "Descarga Voxel Launcher y personaliza Minecraft a tu manera, sin configurar Java ni bibliotecas manualmente."
      },
      footer: {
        tagline: "Minecraft que simplemente funciona.",
        soon: "pronto",
        copyrightHtml: '© <span data-year>2026</span> Voxel Launcher. Hecho en Ucrania.',
        disclaimer: "Proyecto independiente. No afiliado a Mojang Studios ni a Microsoft. Minecraft es una marca comercial de Mojang Studios."
      },
      err404: {
        brandAria: "Voxel Launcher — inicio",
        heading: "Esta página se perdió entre bloques",
        desc: "Puede que el enlace esté desactualizado. Vuelve al inicio para ver el launcher, funciones y descargas.",
        homeBtn: "Volver al inicio"
      }
    }
  };

  const resolveByPath = (obj, path) => {
    if (!obj || !path) return undefined;
    return path.split(".").reduce((acc, key) => (acc && typeof acc === "object" ? acc[key] : undefined), obj);
  };

  const normalizeLang = (raw) => {
    if (typeof raw !== "string") return null;
    const base = raw.trim().toLowerCase().split(/[-_]/)[0];
    return SUPPORTED.includes(base) ? base : null;
  };

  const detectLanguage = () => {
    try {
      const saved = normalizeLang(window.localStorage.getItem(STORAGE_KEY));
      if (saved) return saved;
    } catch {
      // Ignore storage access errors.
    }

    const candidates = Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : [navigator.language || navigator.userLanguage || ""];

    for (const candidate of candidates) {
      const matched = normalizeLang(candidate);
      if (matched) return matched;
    }
    return FALLBACK_LANG;
  };

  let currentLang = detectLanguage();

  const t = (key, lang = currentLang) => {
    const value = resolveByPath(TRANSLATIONS[lang], key);
    if (value !== undefined) return value;
    return resolveByPath(TRANSLATIONS[FALLBACK_LANG], key);
  };

  const setMetaContent = (selector, value) => {
    if (!value) return;
    const el = document.querySelector(selector);
    if (el) el.setAttribute("content", value);
  };

  const updateStructuredData = (lang) => {
    const ldScript = document.querySelector('script[type="application/ld+json"]');
    if (!ldScript) return;
    try {
      const parsed = JSON.parse(ldScript.textContent || "{}");
      parsed.inLanguage = lang;
      const desc = t("meta.ldDescription", lang);
      if (desc) parsed.description = desc;
      ldScript.textContent = JSON.stringify(parsed, null, 2);
    } catch {
      // Ignore malformed JSON-LD.
    }
  };

  const syncButtons = (lang) => {
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      const active = btn.getAttribute("data-lang-btn") === lang;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  };

  const applyTranslations = (lang) => {
    const is404 = document.body?.dataset.page === "404";

    document.documentElement.lang = lang;

    if (is404) {
      document.title = "404 — Voxel Launcher";
    } else {
      const title = t("meta.title", lang);
      if (title) document.title = title;
      setMetaContent('meta[name="description"]', t("meta.description", lang));
      setMetaContent('meta[property="og:locale"]', t("meta.ogLocale", lang));
      setMetaContent('meta[property="og:title"]', t("meta.ogTitle", lang));
      setMetaContent('meta[property="og:description"]', t("meta.ogDescription", lang));
      setMetaContent('meta[property="og:image:alt"]', t("meta.ogImageAlt", lang));
      setMetaContent('meta[name="twitter:title"]', t("meta.ogTitle", lang));
      setMetaContent('meta[name="twitter:description"]', t("meta.twitterDescription", lang));
      updateStructuredData(lang);
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = t(key, lang);
      if (typeof val === "string") el.textContent = val;
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      const val = t(key, lang);
      if (typeof val === "string") el.innerHTML = val;
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      const val = t(key, lang);
      if (typeof val === "string") el.setAttribute("aria-label", val);
    });

    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
      const key = el.getAttribute("data-i18n-title");
      const val = t(key, lang);
      if (typeof val === "string") el.setAttribute("title", val);
    });

    document.querySelectorAll("[data-year]").forEach((el) => {
      el.textContent = String(new Date().getFullYear());
    });

    syncButtons(lang);
  };

  const setLanguage = (nextLang, { persist = true } = {}) => {
    const normalized = normalizeLang(nextLang) || FALLBACK_LANG;
    currentLang = normalized;

    if (persist) {
      try {
        window.localStorage.setItem(STORAGE_KEY, normalized);
      } catch {
        // Ignore storage errors.
      }
    }

    applyTranslations(normalized);
    document.documentElement.classList.remove("i18n-pending");
    document.dispatchEvent(new CustomEvent("voxel:langchange", { detail: { lang: normalized } }));
  };

  const init = () => {
    document.addEventListener("click", (event) => {
      const target = event.target instanceof Element
        ? event.target.closest("[data-lang-btn]")
        : null;
      if (!target) return;
      const nextLang = target.getAttribute("data-lang-btn");
      if (nextLang && nextLang !== currentLang) {
        setLanguage(nextLang, { persist: true });
      }
    });

    setLanguage(currentLang, { persist: false });
  };

  window.VoxelI18n = {
    SUPPORTED,
    STORAGE_KEY,
    getLanguage: () => currentLang,
    setLanguage,
    t
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
