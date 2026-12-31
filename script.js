// 1. Полный словарь переводов (EN / RU)
const translations = {
    en: {
        nav_about: "About",
        nav_workflow: "Approach",
        nav_terminal: "Terminal",
        nav_games: "Games Hub",
        hero_hi: "Hi, I'm",
        hero_orig: "Hello. This is my new website. There will be a lot of things here soon… In the meantime, you can play a variety of simple games and explore my code.",
        hero_extra: "Every project here is crafted from scratch with attention to performance, clean logic, and smooth browser animations. Feel free to test the games, explore the interactive terminal below, or reach out directly.",
        hero_more: "New here? Start with the Games Hub, then open the terminal and type 'help'. You can even switch the live background between floating particles and falling matrix code right from the terminal, track your personal high scores right on the game cards, or change the site's accent theme on the fly.",
        btn_games: "Play My Games",
        about_title: "About Me & Approach",
        who_title: "Who am I?",
        who_text: "I am an enthusiastic developer passionate about web technologies, game mechanics, and clean architecture. I enjoy turning simple concepts into responsive browser experiences without bloated frameworks or heavy dependencies.",
        how_title: "How I build",
        how_text: "Pure JavaScript, HTML5 Canvas, and modern CSS allow me to achieve instant loading times and crisp 60 FPS animations. Every line of code is written to be lightweight, modular, and easy to read and maintain.",
        what_title: "What's next?",
        what_text: "This digital hub is constantly growing. Right now you can play classic arcade games and visualizers built from scratch, and soon I will release new web utilities, AI experiments, and interactive browser demos.",
        stack_title: "Tech Stack & Skills",
        sk_1: "HTML5 / Canvas API",
        sk_2: "CSS3 / Glassmorphism",
        sk_3: "JavaScript (ES6+)",
        sk_4: "Game Physics & Loops",
        sk_5: "Git & Pages",
        sk_6: "Python Scripting",
        term_title: "Interactive Terminal",
        term_desc: "Try running commands directly in the simulated shell below to inspect system info, projects, or developer jokes. Use the quick chips in the header, press ↑/↓ for command history, Tab for autocomplete, '/' to jump here, or try commands like 'theme purple', 'fps', and 'guess'.",
        term_welcome: "Welcome to KenDeveloper interactive shell! Type 'help' to see available commands.",
        games_title: "Games Hub & Projects",
        games_intro: "A collection of lightweight browser games and interactive visual demos built with vanilla web technologies. Filter by category, bookmark favorites, save your personal high scores locally on each card, and click any project to launch.",
        flt_all: "All",
        flt_games: "Games",
        flt_visual: "Visuals",
        flt_fav: "Favorites",
        flt_wip: "WIP",
        flt_random: "Random",
        g_snake_t: "Snake Game",
        g_snake_d: "Classic arcade snake game built for the web. Eat, grow longer, and avoid colliding with the walls or your own tail as speed steadily increases with every point.",
        g_stack_t: "Stack Tower",
        g_stack_d: "Test your reaction speed and rhythm. Stack the moving blocks as high as possible with millimeter precision—any overhang gets sliced off as the pace picks up.",
        g_ttt_t: "Tic Tac Toe",
        g_ttt_d: "The timeless strategy game of X's and O's. Challenge a friend locally on one screen or sharpen your tactical thinking on a clean, responsive grid.",
        g_mine_t: "Minesweeper",
        g_mine_d: "Classic logic puzzle. Analyze numerical clues, place flags carefully to mark danger zones, and clear the entire board without detonating hidden mines.",
        g_matrix_t: "Matrix",
        g_matrix_d: "Hypnotic digital rain simulation inspired by classic cyberpunk aesthetics. Customize falling code streams, speed, and colors directly in your browser.",
        g_soon_t: "New Project",
        g_soon_d: "Something cool is currently in active development. Stay tuned for future updates, new interactive mechanics, and upcoming browser releases!",
        play_btn: "Play Game →",
        launch_btn: "Launch →",
        badge_wip: "WIP",
        soon_btn: "Coming soon, stay tuned…",
        source_code: "",
        stat_games: "browser games",
        stat_fw: "frameworks",
        stat_lang: "site languages",
        p_title: "My principles",
        p_text: "Simple beats clever. I prefer small, readable functions, honest naming and features that behave the same on every device. If something can be removed without losing value, I remove it.",
        e_title: "Learning by building",
        e_text: "Most of what I know came from building small projects and breaking them on purpose. Every game here taught me something new about timing, collision logic, rendering or user experience.",
        c_title: "Open to collaboration",
        c_text: "I like exchanging ideas with other developers and creators. If you have a concept for a game, a tool or a visual experiment, send me a message and let's see what we can build together.",
        gd_title: "Game design & feel",
        gd_text: "Even the simplest arcade game needs crisp controls, clear visual feedback, and fair pacing. I spend extra time tuning hitboxes, acceleration curves, and frame timing so every action feels immediate and rewarding.",
        os_title: "Open source & transparency",
        os_text: "All projects here are open for inspection. You can read the source code, see how the game loops or particle engines work under the hood, and borrow ideas for your own experiments.",
        tl_title: "Tools & workflow",
        tl_text: "I rely on browser DevTools profiling, modular vanilla JS, and localStorage state persistence to keep pages fast and self-contained—no heavy build pipelines, trackers, or unnecessary dependencies.",
        road_title: "Roadmap",
        road_desc: "A quick look at where this project is now, what is currently on the workbench, and where it is heading next.",
        r1_t: "Now: Games Hub",
        r1_d: "Playable classics built from scratch: Snake, Stack Tower, Tic Tac Toe, Minesweeper and a Matrix visualizer, all running smoothly right in your browser with zero installs.",
        r2_t: "Next: Web utilities",
        r2_d: "Small, fast and useful browser tools—generators, converters, and developer helpers—that need no installation and follow the same lightweight approach as the games.",
        r3_t: "Later: AI experiments & demos",
        r3_d: "Interactive demos and creative experiments with AI, procedural generation, plus new mechanics and extra polish for the existing games.",
        copy_email: "",
        visits_label: "Visits:",
        copyright: `© ${new Date().getFullYear()} KenDeveloper. All rights reserved.`,
        phrases: [
            "Hello. Welcome to KenDeveloper.",
            "Simple games, zero bloat.",
            "Press Ctrl+K to jump anywhere.",
            "Type 'help' in the terminal below.",
            "Pure JS, Canvas, and 60 FPS.",
            "Try Konami Code for Matrix mode.",
            "Small experiments, honest code.",
            "Play a round, check the source.",
            "New tools and demos coming soon.",
            "Built for speed in the browser."
        ]
    },
    ru: {
        nav_about: "Обо мне",
        nav_workflow: "Подход",
        nav_terminal: "Терминал",
        nav_games: "Игры",
        hero_hi: "Привет, я",
        hero_orig: "Привет. Это мой новый сайт. Скоро здесь появится много всего интересного… А пока вы можете поиграть в разные простые игры и изучить мой код.",
        hero_extra: "Каждый проект здесь создан с нуля с особым вниманием к производительности, чистой логике и плавной анимации. Оцените игры в каталоге, протестируйте интерактивный терминал ниже или напишите мне напрямую.",
        hero_more: "Впервые здесь? Начните с каталога игр, затем откройте терминал и введите 'help'. Живой фон можно переключать между летающими частицами и падающим кодом из «Матрицы» прямо через терминал, сохранять личные рекорды на карточках игр и менять цветовую тему сайта на лету.",
        btn_games: "Играть в игры",
        about_title: "Обо мне и подход к работе",
        who_title: "Кто я?",
        who_text: "Я разработчик, увлеченный веб-технологиями, игровыми механиками и чистой архитектурой. Мне нравится превращать простые идеи в отзывчивые браузерные проекты без громоздких фреймворков и лишних зависимостей.",
        how_title: "Как я создаю",
        how_text: "Чистый JavaScript, HTML5 Canvas и современный CSS позволяют добиваться мгновенной загрузки и плавных 60 FPS. Каждая строчка кода пишется легкой, модульной и понятной для чтения и поддержки.",
        what_title: "Что дальше?",
        what_text: "Этот цифровой хаб постоянно растет. Прямо сейчас вы можете запустить классические аркады и визуализаторы, написанные с нуля, а скоро здесь появятся новые веб-утилиты, ИИ-эксперименты и интерактивные демо.",
        stack_title: "Стек технологий и навыки",
        sk_1: "HTML5 / Canvas API",
        sk_2: "CSS3 / Жидкое стекло",
        sk_3: "JavaScript (ES6+)",
        sk_4: "Игровая физика и циклы",
        sk_5: "Git и Pages",
        sk_6: "Разработка на Python",
        term_title: "Интерактивный терминал",
        term_desc: "Попробуйте ввести команды в консоль ниже, чтобы посмотреть информацию о системе, проектах или шутки разработчиков. Используйте быстрые кнопки в шапке, ↑/↓ для истории, Tab для автодополнения, клавишу / для быстрого перехода, а также команды 'theme purple', 'fps' и 'guess'.",
        term_welcome: "Добро пожаловать в консоль KenDeveloper! Введите 'help' для списка команд.",
        games_title: "Игровой хаб и проекты",
        games_intro: "Коллекция легких браузерных игр и визуальных экспериментов на чистых веб-технологиях. Фильтруйте проекты по категориям, добавляйте в избранное, сохраняйте рекорды прямо на карточках и нажимайте на любую из них для запуска.",
        flt_all: "Все",
        flt_games: "Игры",
        flt_visual: "Визуал",
        flt_fav: "Избранное",
        flt_wip: "В разработке",
        flt_random: "Случайная",
        g_snake_t: "Змейка (Snake)",
        g_snake_d: "Классическая аркадная змейка для браузера. Собирайте еду, становитесь длиннее и не врезайтесь в стены или собственный хвост по мере того, как скорость плавно возрастает.",
        g_stack_t: "Башня (Stack Tower)",
        g_stack_d: "Проверьте свою реакцию и чувство ритма. Укладывайте движущиеся блоки друг на друга с миллиметровой точностью — всё, что выступает за край, отсекается, а темп постоянно растёт.",
        g_ttt_t: "Крестики-нолики",
        g_ttt_d: "Бессмертная классика стратегии. Сразитесь с другом на одном экране или проверьте свою тактику на минималистичном и отзывчивом игровом поле.",
        g_mine_t: "Сапёр (Minesweeper)",
        g_mine_d: "Классическая логическая головоломка. Анализируйте числовые подсказки, аккуратно расставляйте флажки на опасных клетках и очистите всё поле, не подорвавшись на минах.",
        g_matrix_t: "Матрица (Matrix)",
        g_matrix_d: "Гипнотическая симуляция цифрового дождя в духе классического киберпанка. Наблюдайте за потоками падающего кода и настраивайте их прямо в браузере.",
        g_soon_t: "Новый проект",
        g_soon_d: "Что-то интересное прямо сейчас находится в активной разработке. Оставайтесь на связи, скоро выйдут новые обновления, механики и браузерные релизы!",
        play_btn: "Играть →",
        launch_btn: "Запустить →",
        badge_wip: "В РАЗРАБОТКЕ",
        soon_btn: "Скоро выйдет, следите за новостями…",
        source_code: "",
        stat_games: "браузерных игр",
        stat_fw: "фреймворков",
        stat_lang: "языка сайта",
        p_title: "Мои принципы",
        p_text: "Простое лучше хитрого. Я за небольшие читаемые функции, честные названия и фичи, которые одинаково работают на любом устройстве. Если что-то можно убрать без потери ценности, я это убираю.",
        e_title: "Учусь на практике",
        e_text: "Большую часть знаний я получил, делая небольшие проекты и намеренно ломая их. Каждая игра здесь научила меня чему-то новому: таймингу, логике столкновений, отрисовке или пользовательскому опыту.",
        c_title: "Открыт к сотрудничеству",
        c_text: "Мне нравится обмениваться идеями с другими разработчиками и создателями. Если у вас есть концепт игры, инструмента или визуального эксперимента, напишите мне, и посмотрим, что можно сделать вместе.",
        gd_title: "Игровой дизайн и отклик",
        gd_text: "Даже самой простой аркаде нужны точное управление, понятный визуальный отклик и честный темп. Я уделяю особое внимание хитбоксам, кривым ускорения и таймингу кадров, чтобы каждое действие ощущалось мгновенно.",
        os_title: "Открытый код и прозрачность",
        os_text: "Все проекты здесь открыты для изучения. Вы можете заглянуть в исходники, посмотреть, как устроены игровые циклы или система частиц под капотом, и взять идеи для своих экспериментов.",
        tl_title: "Инструменты и процесс",
        tl_text: "Я опираюсь на профилирование в браузерных DevTools, модульный чистый JS и хранение состояния в localStorage, чтобы страницы оставались быстрыми и автономными — без тяжёлых сборщиков и трекеров.",
        road_title: "Дорожная карта",
        road_desc: "Короткий взгляд на то, где проект находится сейчас, что уже в работе и куда он движется дальше.",
        r1_t: "Сейчас: игровой хаб",
        r1_d: "Играбельная классика, написанная с нуля: Змейка, Башня, Крестики-нолики, Сапёр и визуализатор «Матрица». Всё работает прямо в браузере без установки.",
        r2_t: "Дальше: веб-утилиты",
        r2_d: "Небольшие, быстрые и полезные браузерные инструменты — генераторы, конвертеры и помощники для разработчиков, в том же лёгком подходе, что и игры.",
        r3_t: "Потом: ИИ-эксперименты и демо",
        r3_d: "Интерактивные демо и творческие эксперименты с ИИ, процедурной генерацией, а также новые механики и дополнительная полировка существующих игр.",
        copy_email: "",
        visits_label: "Посещений:",
        copyright: `© ${new Date().getFullYear()} KenDeveloper. Все права защищены.`,
        phrases: [
            "Привет. Добро пожаловать в KenDeveloper.",
            "Простые игры без лишнего груза.",
            "Жми Ctrl+K для быстрого перехода.",
            "Введи 'help' в терминале ниже.",
            "Чистый JS, Canvas и 60 FPS.",
            "Код Конами включает Матрицу.",
            "Небольшие опыты и честный код.",
            "Запускай игры или смотри исходники.",
            "Скоро появятся утилиты и демо.",
            "Сделано так, чтобы летало в браузере."
        ]
    }
};

const CONTACT_EMAIL = "";

let currentLang = localStorage.getItem("kendeveloper_lang") || "en";
const langBtn = document.getElementById("lang-toggle");
let mobileDrawerEl = null;

function syncTranslationsIn(rootNode, lang) {
    if (!rootNode) return;
    const dict = translations[lang];
    rootNode.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (dict[key]) el.textContent = dict[key];
    });
}

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("kendeveloper_lang", lang);
    if (langBtn) langBtn.textContent = lang === "en" ? "RU" : "EN";
    document.documentElement.lang = lang;

    syncTranslationsIn(document, lang);
    if (mobileDrawerEl) syncTranslationsIn(mobileDrawerEl, lang);
    renderGameRecords();
    syncFavoriteButtons();
    if (gamesSearchInput) gamesSearchInput.placeholder = lang === "ru" ? "Поиск по проектам..." : "Search projects...";
    const cmdBtn = document.getElementById("cmd-palette-btn");
    if (cmdBtn) cmdBtn.title = lang === "ru" ? "Палитра команд (Ctrl+K)" : "Command Palette (Ctrl+K)";
    const rndBtn = document.getElementById("random-game-btn");
    if (rndBtn) rndBtn.title = lang === "ru" ? "Запустить случайную игру" : "Launch a random game";
    const visCounter = document.querySelector(".visitor-counter");
    if (visCounter) visCounter.title = lang === "ru" ? "Всего посещений" : "Total visits";
    const langToggleBtn = document.getElementById("lang-toggle");
    if (langToggleBtn) langToggleBtn.title = lang === "ru" ? "Переключить язык" : "Switch Language";
    const rTitles = lang === "ru"
        ? { fire: "Огонь", rocket: "Ракета", heart: "Сердце", like: "Лайк", gem: "Кристалл" }
        : { fire: "Fire", rocket: "Rocket", heart: "Heart", like: "Like", gem: "Gem" };
    Object.entries(rTitles).forEach(([k, v]) => {
        const rb = document.querySelector(`.reaction-btn[data-reaction="${k}"]`);
        if (rb) rb.title = v;
    });
    phraseIndex = 0;
    charIndex = 0;
    isDeleting = false;
}

if (langBtn) {
    langBtn.addEventListener("click", () => {
        setLanguage(currentLang === "en" ? "ru" : "en");
    });
}

// 1.2 Мобильное бургер-меню
function setupAdaptiveUI() {
    const navRight = document.querySelector(".nav-right");
    const navLinks = document.querySelector(".nav-links");
    const headerContainer = document.querySelector("header .container") || document.querySelector("header");

    if (navRight && navLinks && headerContainer) {
        const burgerBtn = document.createElement("button");
        burgerBtn.id = "burger-toggle";
        burgerBtn.className = "burger-btn";
        burgerBtn.type = "button";
        burgerBtn.setAttribute("aria-label", "Menu");
        burgerBtn.innerHTML = "<span></span><span></span><span></span>";
        navRight.appendChild(burgerBtn);

        mobileDrawerEl = document.createElement("div");
        mobileDrawerEl.id = "mobile-drawer";
        mobileDrawerEl.className = "mobile-drawer";
        mobileDrawerEl.innerHTML = navLinks.innerHTML;
        headerContainer.appendChild(mobileDrawerEl);
        syncTranslationsIn(mobileDrawerEl, currentLang);

        burgerBtn.addEventListener("click", () => {
            burgerBtn.classList.toggle("open");
            mobileDrawerEl.classList.toggle("open");
        });

        mobileDrawerEl.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                burgerBtn.classList.remove("open");
                mobileDrawerEl.classList.remove("open");
            });
        });
    }
}

// 2. Печатная машинка
let phraseIndex = 0, charIndex = 0, isDeleting = false;
const typedTextElement = document.getElementById("typed-text");

function typeEffect() {
    if (!typedTextElement) return;
    const list = translations[currentLang].phrases;
    const currentPhrase = list[phraseIndex % list.length];
    
    typedTextElement.textContent = isDeleting 
        ? currentPhrase.substring(0, charIndex--) 
        : currentPhrase.substring(0, charIndex++);

    let speed = isDeleting ? 35 : 75;
    if (!isDeleting && charIndex > currentPhrase.length) {
        speed = 2000; isDeleting = true;
    } else if (isDeleting && charIndex < 0) {
        isDeleting = false; phraseIndex++; speed = 400;
    }
    setTimeout(typeEffect, speed);
}

// 3. Максимально оптимизированный фон: частицы или Matrix
const canvas = document.getElementById("particles-canvas");
const ctx = canvas.getContext("2d", { alpha: true });
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let W = window.innerWidth, H = window.innerHeight;
let canvasDpr = 1;
let particles = [];
const _savedBg = localStorage.getItem("kendeveloper_bg");
let bgMode = (_savedBg === "particles" || _savedBg === "grid") ? _savedBg : "matrix";
let accentRgb = "88, 166, 255";
const matrixChars = "01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲンABCDEFGHIJKLMNOPQRSTUVWXYZ";
const mouse = { x: null, y: null, down: false, radius: 150, radiusSq: 150 * 150 };
const MX = { size: 16, drops: null, speeds: null, last: 0, spriteNormal: null, spriteHot: null, cellW: 16, cellH: 20 };
const clickBursts = [];
const GRID = { phase: 0, cell: 52, pulses: [] };
const LINK_DIST = 142;
const LINK_DIST_SQ = LINK_DIST * LINK_DIST;
const INV_LINK_DIST = 1 / LINK_DIST;
const GRAB_DIST = 180;
const GRAB_DIST_SQ = GRAB_DIST * GRAB_DIST;
const INV_GRAB_DIST = 1 / GRAB_DIST;
const INV_MOUSE_RADIUS = 1 / mouse.radius;
const TWO_PI = Math.PI * 2;
let frameCounter = 0;
let rafId = null;
let isPageVisible = !document.hidden;
let currentFps = 60;
let fpsFrames = 0;
let fpsLastTime = performance.now();

const particleSprites = new Map();
let cursorGlowCanvas = null;
let cursorGlowColor = "";

const palette = () => [`rgb(${accentRgb})`, "#bc8cff", "#38bdf8", "#3fb950", "#f472b6"];

// Автоматический режим экономии для слабых ПК и телефонов
const LOW_POWER_DEVICE = (() => {
    const cores = navigator.hardwareConcurrency || 4;
    const mem = navigator.deviceMemory || 4;
    const coarse = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
    const saveData = navigator.connection && navigator.connection.saveData;
    return Boolean(saveData || cores <= 2 || mem <= 2 || (coarse && cores <= 4));
})();

let perfScale = LOW_POWER_DEVICE ? 0.65 : 1.0;
let autoThrottleActive = LOW_POWER_DEVICE;
let lowFpsSamples = 0;

function getBaseParticleCount() {
    const isMobile = W < 768;
    const isTablet = W >= 768 && W <= 1100;
    const divisor = isMobile ? 7600 : (isTablet ? 6200 : 5400);
    const minCount = isMobile ? 95 : (isTablet ? 140 : 175);
    const maxCount = isMobile ? 145 : (isTablet ? 210 : 265);
    const areaCount = Math.floor((W * H) / divisor);
    const base = Math.min(Math.max(areaCount, minCount), maxCount);
    return Math.max(45, Math.round(base * perfScale));
}

function getParticleSprite(color, size) {
    const quantSize = Math.round(size * 4) / 4;
    const key = `${color}|${quantSize}`;
    let cached = particleSprites.get(key);
    if (cached) return cached;

    const pad = 2;
    const half = Math.ceil(quantSize + pad);
    const dim = half * 2;

    const off = document.createElement("canvas");
    off.width = dim;
    off.height = dim;
    const octx = off.getContext("2d");

    const outerR = quantSize * 1.9;
    const g = octx.createRadialGradient(half, half, 0, half, half, outerR);
    g.addColorStop(0, color);
    g.addColorStop(0.55, color);
    g.addColorStop(1, "rgba(0, 0, 0, 0)");

    octx.globalAlpha = 0.22;
    octx.fillStyle = g;
    octx.beginPath();
    octx.arc(half, half, outerR, 0, TWO_PI);
    octx.fill();

    octx.globalAlpha = 1;
    octx.fillStyle = color;
    octx.beginPath();
    octx.arc(half, half, quantSize, 0, TWO_PI);
    octx.fill();

    cached = { canvas: off, half };
    particleSprites.set(key, cached);
    return cached;
}

function buildMatrixAtlas() {
    const cellW = MX.size;
    const cellH = Math.ceil(MX.size * 1.35);
    const len = matrixChars.length;

    const makeAtlas = (fillStyle, shadowColor, shadowBlur) => {
        const off = document.createElement("canvas");
        off.width = cellW * len;
        off.height = cellH;
        const octx = off.getContext("2d");
        octx.font = `600 ${MX.size}px 'Fira Code', monospace`;
        octx.textBaseline = "top";
        octx.fillStyle = fillStyle;
        octx.shadowColor = shadowColor;
        octx.shadowBlur = shadowBlur;
        for (let i = 0; i < len; i++) {
            octx.fillText(matrixChars.charAt(i), i * cellW, 0);
        }
        return off;
    };

    MX.cellW = cellW;
    MX.cellH = cellH;
    MX.spriteNormal = makeAtlas("#56d364", "rgba(63, 185, 80, 0.75)", 6);
    MX.spriteHot = makeAtlas("#ffffff", "rgba(180, 255, 200, 0.95)", 10);
}

function getCursorGlow(isDown) {
    const alpha = isDown ? 0.22 : 0.12;
    const key = `${accentRgb}|${alpha}`;
    if (cursorGlowCanvas && cursorGlowColor === key) return cursorGlowCanvas;

    const off = document.createElement("canvas");
    off.width = 360;
    off.height = 360;
    const octx = off.getContext("2d");
    const g = octx.createRadialGradient(180, 180, 0, 180, 180, 180);
    g.addColorStop(0, `rgba(${accentRgb}, ${alpha})`);
    g.addColorStop(0.55, "rgba(188, 140, 255, 0.05)");
    g.addColorStop(1, "rgba(0, 0, 0, 0)");
    octx.fillStyle = g;
    octx.fillRect(0, 0, 360, 360);

    cursorGlowCanvas = off;
    cursorGlowColor = key;
    return off;
}

function setBgMode(mode) {
    if (mode === "matrix" || mode === "grid") {
        bgMode = mode;
    } else {
        bgMode = "particles";
    }
    localStorage.setItem("kendeveloper_bg", bgMode);
    document.body.dataset.bg = bgMode;
    ctx.clearRect(0, 0, W, H);
    clickBursts.length = 0;
    if (bgMode === "matrix") {
        particles = [];
        GRID.pulses.length = 0;
        initMatrix();
    } else if (bgMode === "grid") {
        particles = [];
        MX.drops = null;
        MX.speeds = null;
        initGrid();
    } else {
        MX.drops = null;
        MX.speeds = null;
        GRID.pulses.length = 0;
        initParticles();
    }
    if (reduceMotion) requestAnimationFrame(tick);
}

window.addEventListener("mousemove", e => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
window.addEventListener("mouseout", () => { mouse.x = null; mouse.y = null; mouse.down = false; }, { passive: true });
window.addEventListener("mousedown", e => { if (!e.target.closest(".glass-wrapper")) mouse.down = true; }, { passive: true });
window.addEventListener("mouseup", () => { mouse.down = false; }, { passive: true });
window.addEventListener("touchmove", e => { const t = e.touches[0]; mouse.x = t.clientX; mouse.y = t.clientY; }, { passive: true });
window.addEventListener("touchend", () => { mouse.x = null; mouse.y = null; }, { passive: true });

window.addEventListener("click", e => {
    if (e.target.closest(".glass-wrapper")) return;

    if (bgMode === "matrix") {
        if (!MX.drops) return;
        const row = Math.floor(e.clientY / MX.size);
        const len = MX.drops.length;
        for (let i = 0; i < len; i++) {
            if (Math.abs(i * MX.size - e.clientX) < 110) {
                MX.drops[i] = row - ((Math.random() * 6) | 0);
                MX.speeds[i] = 1.4 + Math.random();
            }
        }
        return;
    }

    if (bgMode === "grid") {
        GRID.pulses.push({ x: e.clientX, y: e.clientY, r: 0, maxR: Math.max(W, H) * 0.7, alpha: 1 });
        if (GRID.pulses.length > 6) GRID.pulses.shift();
        return;
    }

    // Классический push как в particles.js: один клик = +4 плавно выплывающие частицы (без удержания и без шестиугольников)
    if (e.repeat) return;
    const cx = e.clientX;
    const cy = e.clientY;
    const maxParticles = getBaseParticleCount() + 36;
    for (let i = 0; i < 4; i++) {
        const angle = Math.random() * TWO_PI;
        const dist = 6 + Math.random() * 18;
        const np = new Particle(
            Math.min(Math.max(cx + Math.cos(angle) * dist, 8), W - 8),
            Math.min(Math.max(cy + Math.sin(angle) * dist, 8), H - 8),
            true
        );
        np.vx = Math.cos(angle) * (0.42 + Math.random() * 0.42);
        np.vy = Math.sin(angle) * (0.42 + Math.random() * 0.42);
        particles.push(np);
    }
    while (particles.length > maxParticles) {
        const idx = particles.findIndex(p => p.isSpawned);
        particles.splice(idx >= 0 ? idx : 0, 1);
    }
});

let resizeTimer;
function resizeCanvas() {
    const maxDpr = LOW_POWER_DEVICE ? 1.0 : (window.innerWidth < 768 ? 1.25 : 1.5);
    canvasDpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.round(W * canvasDpr);
    canvas.height = Math.round(H * canvasDpr);
    ctx.setTransform(canvasDpr, 0, 0, canvasDpr, 0, 0);
}
window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        resizeCanvas();
        if (bgMode === "matrix") initMatrix(); else if (bgMode === "grid") initGrid(); else initParticles();
    }, 120);
}, { passive: true });

document.addEventListener("visibilitychange", () => {
    isPageVisible = !document.hidden;
    if (isPageVisible && !reduceMotion && !rafId) {
        fpsLastTime = performance.now();
        fpsFrames = 0;
        rafId = requestAnimationFrame(tick);
    }
});

function initMatrix() {
    if (!MX.spriteNormal) buildMatrixAtlas();
    const columns = Math.floor(W / MX.size);
    MX.drops = new Float32Array(columns);
    MX.speeds = new Float32Array(columns);
    for (let i = 0; i < columns; i++) {
        MX.drops[i] = Math.floor(Math.random() * -40);
        MX.speeds[i] = 0.6 + Math.random() * 0.9;
    }
}

function stepMatrix(now) {
    if (now - MX.last < 50) return;
    MX.last = now;
    if (!MX.drops) initMatrix();

    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = "rgba(0, 0, 0, 0.085)";
    ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = "source-over";

    const drops = MX.drops;
    const speeds = MX.speeds;
    const len = drops.length;
    const size = MX.size;
    const cellW = MX.cellW;
    const cellH = MX.cellH;
    const charCount = matrixChars.length;
    const spriteNormal = MX.spriteNormal;
    const spriteHot = MX.spriteHot;
    const mx = mouse.x;
    const my = mouse.y;
    const hasMouse = mx !== null;

    for (let i = 0; i < len; i++) {
        const x = i * size;
        const row = drops[i] | 0;
        const y = row * size;
        let boost = 1;
        let hot = false;

        if (hasMouse) {
            const dx = x - mx;
            if (dx > -120 && dx < 120) {
                const absDx = dx < 0 ? -dx : dx;
                boost = 1 + (1 - absDx / 120) * 2.2;
                const dy = y - my;
                hot = dy > -140 && dy < 140;
            }
        }

        if (y > 0 && y < H + cellH) {
            const charIdx = (Math.random() * charCount) | 0;
            ctx.drawImage(
                hot ? spriteHot : spriteNormal,
                charIdx * cellW, 0, cellW, cellH,
                x, y - size, cellW, cellH
            );
        }

        if (y > H && Math.random() > 0.975) {
            drops[i] = 0;
            speeds[i] = 0.6 + Math.random() * 0.9;
        } else {
            drops[i] += speeds[i] * boost;
        }
    }
}

class Particle {
    constructor(x, y, isSpawned = false) {
        this.x = x !== undefined ? x : Math.random() * W;
        this.y = y !== undefined ? y : Math.random() * H;
        this.depth = 0.45 + Math.random() * 0.85;
        this.size = (Math.random() * 2.4 + 1.5) * this.depth;
        const speed = (0.18 + Math.random() * 0.28) * this.depth;
        const angle = Math.random() * TWO_PI;
        this.baseVx = Math.cos(angle) * speed;
        this.baseVy = Math.sin(angle) * speed;
        this.vx = this.baseVx;
        this.vy = this.baseVy;
        const pal = palette();
        this.color = pal[(Math.random() * pal.length) | 0];
        this.sprite = getParticleSprite(this.color, this.size);
        this.twinklePhase = Math.random() * TWO_PI;
        this.twinkleSpeed = 0.003 + Math.random() * 0.005;
        this.baseAlpha = 0.62 + this.depth * 0.32;
        this.alpha = isSpawned ? 0 : this.baseAlpha;
        this.isSpawned = isSpawned;
    }
    update(hasMouse, mx, my, isMouseDown, rSq) {
        this.twinklePhase += this.twinkleSpeed;
        const target = this.baseAlpha * (0.86 + 0.14 * Math.sin(this.twinklePhase));
        this.alpha += (target - this.alpha) * 0.04;

        this.vx += (this.baseVx - this.vx) * 0.018;
        this.vy += (this.baseVy - this.vy) * 0.018;



        const spSq = this.vx * this.vx + this.vy * this.vy;
        if (spSq > 20) {
            const scale = 4.47 / Math.sqrt(spSq);
            this.vx *= scale;
            this.vy *= scale;
        }

        this.x += this.vx;
        this.y += this.vy;

        if (this.x > W + 8) this.x = -8;
        else if (this.x < -8) this.x = W + 8;
        if (this.y > H + 8) this.y = -8;
        else if (this.y < -8) this.y = H + 8;
    }
}

function initParticles() {
    particles = [];
    const count = getBaseParticleCount();
    const cols = Math.ceil(Math.sqrt(count * (W / H)));
    const rows = Math.ceil(count / cols);
    const cellW = W / cols, cellH = H / rows;

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (particles.length >= count) break;
            particles.push(new Particle((c + 0.12 + Math.random() * 0.76) * cellW, (r + 0.12 + Math.random() * 0.76) * cellH, false));
        }
    }
}

function balanceSectors() {
    const halfW = W * 0.5, halfH = H * 0.5;
    const minPerQuadrant = (getBaseParticleCount() / 5) | 0;
    let q0 = 0, q1 = 0, q2 = 0, q3 = 0;
    for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (p.x >= halfW) {
            if (p.y >= halfH) q3++; else q1++;
        } else {
            if (p.y >= halfH) q2++; else q0++;
        }
    }
    const quadrants = [q0, q1, q2, q3];
    for (let q = 0; q < 4; q++) {
        if (quadrants[q] < minPerQuadrant) {
            particles.push(new Particle((q & 1) * halfW + 10 + Math.random() * (halfW - 20), (q >> 1) * halfH + 10 + Math.random() * (halfH - 20), true));
        }
    }
}

const LINE_BUCKETS = [
    { alpha: 0.16, coords: [] },
    { alpha: 0.32, coords: [] },
    { alpha: 0.50, coords: [] },
    { alpha: 0.68, coords: [] }
];
const MOUSE_BUCKETS = [
    { alpha: 0.38, coords: [] },
    { alpha: 0.62, coords: [] },
    { alpha: 0.90, coords: [] }
];

function drawParticlesFrame() {
    ctx.clearRect(0, 0, W, H);

    const mx = mouse.x;
    const my = mouse.y;
    const hasMouse = mx !== null && my !== null;

    if (hasMouse) {
        ctx.globalAlpha = 1;
        ctx.drawImage(getCursorGlow(mouse.down), mx - 180, my - 180);
    }

    frameCounter++;
    if (frameCounter % 60 === 0) balanceSectors();

    for (let b = 0; b < 4; b++) LINE_BUCKETS[b].coords.length = 0;
    for (let b = 0; b < 3; b++) MOUSE_BUCKETS[b].coords.length = 0;

    const len = particles.length;
    const isMouseDown = mouse.down;
    const rSq = mouse.radiusSq;

    let lastAlpha = -1;
    for (let i = 0; i < len; i++) {
        const p = particles[i];
        p.update(hasMouse, mx, my, isMouseDown, rSq);

        if (p.alpha !== lastAlpha) {
            ctx.globalAlpha = p.alpha;
            lastAlpha = p.alpha;
        }
        const sp = p.sprite;
        ctx.drawImage(sp.canvas, p.x - sp.half, p.y - sp.half);
    }

    for (let i = 0; i < len; i++) {
        const p = particles[i];
        const px = p.x;
        const py = p.y;

        for (let j = i + 1; j < len; j++) {
            const q = particles[j];
            const dx = px - q.x;
            if (dx > LINK_DIST || dx < -LINK_DIST) continue;
            const dy = py - q.y;
            if (dy > LINK_DIST || dy < -LINK_DIST) continue;

            const distSq = dx * dx + dy * dy;
            if (distSq < LINK_DIST_SQ) {
                const dist = Math.sqrt(distSq);
                const pairAlpha = p.alpha < q.alpha ? p.alpha : q.alpha;
                const rawAlpha = (1 - dist * INV_LINK_DIST) * pairAlpha;
                const bucketIdx = Math.min(3, (rawAlpha * 4.4) | 0);
                LINE_BUCKETS[bucketIdx].coords.push(px, py, q.x, q.y);
            }
        }

        if (hasMouse) {
            const dxM = px - mx;
            if (dxM < GRAB_DIST && dxM > -GRAB_DIST) {
                const dyM = py - my;
                if (dyM < GRAB_DIST && dyM > -GRAB_DIST) {
                    const distMSq = dxM * dxM + dyM * dyM;
                    if (distMSq < GRAB_DIST_SQ) {
                        const distM = Math.sqrt(distMSq);
                        const rawM = (1 - distM * INV_GRAB_DIST) * p.alpha;
                        const mIdx = Math.min(2, (rawM * 3.2) | 0);
                        MOUSE_BUCKETS[mIdx].coords.push(px, py, mx, my);
                    }
                }
            }
        }
    }

    ctx.lineWidth = 1.05;
    ctx.strokeStyle = `rgb(${accentRgb})`;
    for (let b = 0; b < 4; b++) {
        const coords = LINE_BUCKETS[b].coords;
        const cLen = coords.length;
        if (cLen === 0) continue;
        ctx.globalAlpha = LINE_BUCKETS[b].alpha;
        ctx.beginPath();
        for (let k = 0; k < cLen; k += 4) {
            ctx.moveTo(coords[k], coords[k + 1]);
            ctx.lineTo(coords[k + 2], coords[k + 3]);
        }
        ctx.stroke();
    }

    if (hasMouse) {
        ctx.lineWidth = 1.35;
        ctx.strokeStyle = `rgb(${accentRgb})`;
        for (let b = 0; b < 3; b++) {
            const coords = MOUSE_BUCKETS[b].coords;
            const cLen = coords.length;
            if (cLen === 0) continue;
            ctx.globalAlpha = MOUSE_BUCKETS[b].alpha;
            ctx.beginPath();
            for (let k = 0; k < cLen; k += 4) {
                ctx.moveTo(coords[k], coords[k + 1]);
                ctx.lineTo(coords[k + 2], coords[k + 3]);
            }
            ctx.stroke();
        }
    }



    ctx.globalAlpha = 1;
}

function initGrid() {
    GRID.pulses.length = 0;
}

function drawGridFrame(stamp) {
    ctx.clearRect(0, 0, W, H);
    const t = (stamp || performance.now()) * 0.001;

    const cell = W < 768 ? 44 : 52;
    const ox = (t * 14) % cell;
    const oy = (t * 9) % cell;

    const hasMouse = mouse.x !== null && mouse.y !== null;
    const mx = hasMouse ? mouse.x : -9999;
    const my = hasMouse ? mouse.y : -9999;
    const hoverRadius = W < 768 ? 140 : 190;
    const hoverRadiusSq = hoverRadius * hoverRadius;

    // Базовая 2D-сетка (вид сверху)
    ctx.beginPath();
    ctx.lineWidth = 1.25;
    ctx.strokeStyle = `rgba(${accentRgb}, 0.24)`;
    for (let x = ox - cell; x <= W + cell; x += cell) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
    }
    for (let y = oy - cell; y <= H + cell; y += cell) {
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
    }
    ctx.stroke();

    // Базовые узлы сетки для лучшей читаемости сквозь жидкое стекло
    ctx.fillStyle = `rgba(${accentRgb}, 0.28)`;
    ctx.beginPath();
    for (let x = ox - cell; x <= W + cell; x += cell) {
        for (let y = oy - cell; y <= H + cell; y += cell) {
            ctx.moveTo(x + 1.6, y);
            ctx.arc(x, y, 1.6, 0, TWO_PI);
        }
    }
    ctx.fill();

    // Обновляем волны от клика (GRID.pulses)
    const pulses = GRID.pulses;
    for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.r += 8;
        p.alpha *= 0.94;
        if (p.alpha < 0.02) {
            pulses.splice(i, 1);
            continue;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, TWO_PI);
        ctx.strokeStyle = `rgba(${accentRgb}, ${(p.alpha * 0.45).toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
    }

    // Подсветка узлов и перекрестий рядом с курсором и волнами клика
    for (let x = ox - cell; x <= W + cell; x += cell) {
        for (let y = oy - cell; y <= H + cell; y += cell) {
            let intensity = 0;

            if (hasMouse) {
                const dx = x - mx;
                const dy = y - my;
                const dSq = dx * dx + dy * dy;
                if (dSq < hoverRadiusSq) {
                    const d = Math.sqrt(dSq);
                    intensity = 1 - d / hoverRadius;
                }
            }

            for (let i = 0; i < pulses.length; i++) {
                const p = pulses[i];
                const dp = Math.abs(Math.hypot(x - p.x, y - p.y) - p.r);
                if (dp < 44) {
                    const wave = (1 - dp / 44) * p.alpha;
                    if (wave > intensity) intensity = wave;
                }
            }

            if (intensity > 0.04) {
                // Мягкое перекрестие на узле
                const arm = cell * 0.36;
                ctx.beginPath();
                ctx.strokeStyle = `rgba(${accentRgb}, ${(intensity * 0.38).toFixed(3)})`;
                ctx.lineWidth = 1.2;
                ctx.moveTo(x - arm, y);
                ctx.lineTo(x + arm, y);
                ctx.moveTo(x, y - arm);
                ctx.lineTo(x, y + arm);
                ctx.stroke();

                // Светящаяся точка узла
                ctx.beginPath();
                ctx.arc(x, y, 1.5 + intensity * 2.4, 0, TWO_PI);
                ctx.fillStyle = `rgba(${accentRgb}, ${(intensity * 0.9).toFixed(3)})`;
                ctx.fill();
            }
        }
    }

    // Мягкое радиальное свечение под курсором
    if (hasMouse) {
        const glow = ctx.createRadialGradient(mx, my, 0, mx, my, hoverRadius);
        glow.addColorStop(0, `rgba(${accentRgb}, 0.14)`);
        glow.addColorStop(1, `rgba(${accentRgb}, 0)`);
        ctx.fillStyle = glow;
        ctx.fillRect(mx - hoverRadius, my - hoverRadius, hoverRadius * 2, hoverRadius * 2);
    }

    ctx.globalAlpha = 1;
}

function tick(now) {
    rafId = null;
    if (!isPageVisible) return;
    const stamp = now || performance.now();
    fpsFrames++;
    if (stamp - fpsLastTime >= 1000) {
        currentFps = Math.round((fpsFrames * 1000) / (stamp - fpsLastTime));
        fpsFrames = 0;
        fpsLastTime = stamp;

        if (currentFps > 0 && currentFps < 28 && !reduceMotion) {
            lowFpsSamples++;
            if (lowFpsSamples >= 2 && perfScale > 0.4) {
                perfScale = Math.max(0.4, Number((perfScale - 0.18).toFixed(2)));
                autoThrottleActive = true;
                lowFpsSamples = 0;
                if (bgMode === "particles" && particles.length > getBaseParticleCount()) {
                    particles.length = getBaseParticleCount();
                }
            }
        } else {
            lowFpsSamples = 0;
        }
    }
    if (bgMode === "matrix") stepMatrix(stamp); else if (bgMode === "grid") drawGridFrame(stamp); else drawParticlesFrame();
    if (!reduceMotion) rafId = requestAnimationFrame(tick);
}

function startBackground() {
    resizeCanvas();
    if (bgMode === "matrix") initMatrix(); else if (bgMode === "grid") initGrid(); else initParticles();
    document.body.dataset.bg = bgMode;
    rafId = requestAnimationFrame(tick);
}

// 4. Интерактивный терминал (История, Tab-автодополнение, мини-игра, смена фона, FPS, рекорды)
const termInput = document.getElementById("term-input");
const termOutput = document.getElementById("term-output");

const AVAILABLE_COMMANDS = [
    "help", "about", "whoami", "skills", "games", "social", "contact", "neofetch", "status",
    "fps", "joke", "bg", "particles", "matrix", "grid", "theme", "guess", "date", "time", "echo", "history", "ls", "clear"
];

let commandHistory = [];
let historyIndex = -1;
let guessGame = { active: false, target: 0, attempts: 0 };

function say(en, ru) {
    addTermLine(currentLang === "ru" ? ru : en);
}

function executeTerminalCommand(rawInput) {
    const raw = rawInput.trim();
    const cmd = raw.toLowerCase();
    if (!raw) return;

    commandHistory.push(raw);
    historyIndex = -1;

    addTermLine(`guest@kendeveloper:~$ ${raw}`, "cmd");
    if (termInput) termInput.value = "";

    if (guessGame.active) {
        if (cmd === "exit" || cmd === "quit") {
            guessGame.active = false;
            addTermLine(currentLang === "ru" ? "Выход из игры." : "Exited game.");
            return;
        }
        const num = parseInt(cmd, 10);
        if (isNaN(num)) {
            addTermLine(currentLang === "ru" ? "Введите число от 1 до 100 (или 'exit' для выхода)." : "Enter a number from 1 to 100 (or 'exit' to quit).");
            return;
        }
        guessGame.attempts++;
        if (num === guessGame.target) {
            guessGame.active = false;
            addTermLine(currentLang === "ru"
                ? `[WIN] Победа! Вы угадали число ${guessGame.target} за ${guessGame.attempts} попыток!`
                : `[WIN] Victory! You guessed ${guessGame.target} in ${guessGame.attempts} attempts!`);
        } else if (num < guessGame.target) {
            addTermLine(currentLang === "ru" ? "[^] Загаданное число БОЛЬШЕ." : "[^] Too LOW. Try higher.");
        } else {
            addTermLine(currentLang === "ru" ? "[v] Загаданное число МЕНЬШЕ." : "[v] Too HIGH. Try lower.");
        }
        return;
    }

    const parts = cmd.split(/\s+/);
    if (handleExtra(parts[0], parts[1], raw)) return;

    if (cmd === "help") {
        addTermLine(currentLang === "ru"
            ? "Команды: about, whoami, skills, games, social, contact, neofetch, status, fps, joke, guess, date, time, echo, history, ls, clear\nФон: particles | matrix | grid | bg (переключить)\nТема: theme <blue|purple|green|orange|pink|cyan>\nПодсказка: ↑/↓ — история, Tab — автодополнение, / — перейти к терминалу."
            : "Commands: about, whoami, skills, games, social, contact, neofetch, status, fps, joke, guess, date, time, echo, history, ls, clear\nBackground: particles | matrix | grid | bg (toggle)\nTheme: theme <blue|purple|green|orange|pink|cyan>\nTip: ↑/↓ for history, Tab to autocomplete, / to jump to the terminal.");
    } else if (cmd === "about") {
        addTermLine(translations[currentLang].who_text);
    } else if (cmd === "games") {
        addTermLine("1. Snake v1.1 | 2. Stack Tower v1.0 | 3. Tic Tac Toe v1.0 | 4. Minesweeper v1.0 | 5. Matrix v1.0");
    } else if (cmd === "social") {
        addTermLine("Ken.wwxx.uk");
    } else if (cmd === "neofetch") {
        addTermLine(
`OS: WebBrowser x86_64
Host: Ken.wwxx.uk (KenDeveloper)
Shell: ksh 2.8.0
UI: Liquid Glass Engine
FPS: ~${currentFps}
Theme: Deep Obsidian & Neon`
        );
    } else if (cmd === "status") {
        const modeLabel = bgMode === "matrix" ? "Matrix Rain" : (bgMode === "grid" ? "Cyber Grid" : `Particles (${particles.length})`);
        const themeLabel = localStorage.getItem("kendeveloper_theme") || "blue";
        addTermLine(currentLang === "ru"
            ? `[OK] Фон: ${modeLabel} | Тема: ${themeLabel} | FPS: ~${currentFps} | Все системы в норме.`
            : `[OK] Background: ${modeLabel} | Theme: ${themeLabel} | FPS: ~${currentFps} | All systems operational.`);
    } else if (cmd === "fps") {
        addTermLine(currentLang === "ru"
            ? `Текущий FPS холста: ~${currentFps} (частиц: ${particles.length})`
            : `Current canvas FPS: ~${currentFps} (particles: ${particles.length})`);
    } else if (cmd === "guess") {
        guessGame = { active: true, target: Math.floor(Math.random() * 100) + 1, attempts: 0 };
        addTermLine(currentLang === "ru"
            ? "[?] Я загадал число от 1 до 100. Попробуйте угадать! (Введите 'exit' для выхода)"
            : "[?] I picked a number between 1 and 100. Try to guess it! (Type 'exit' to quit)");
    } else if (cmd === "joke") {
        const jokes = currentLang === "ru" ? [
            "— Почему программисты путают Хэллоуин и Рождество? — Потому что Oct 31 == Dec 25.",
            "Работает — не трогай. Но если очень хочется, сначала сделай git commit.",
            "Есть только 10 типов людей: те, кто понимает двоичную систему, и те, кто нет."
        ] : [
            "Why do programmers confuse Halloween and Christmas? Because Oct 31 == Dec 25.",
            "If it works, don't touch it. If you must, run 'git commit' first.",
            "There are only 10 types of people in the world: those who understand binary, and those who don't."
        ];
        addTermLine(jokes[Math.floor(Math.random() * jokes.length)]);
    } else if (cmd === "clear") {
        termOutput.innerHTML = "";
    } else {
        addTermLine(currentLang === "ru" 
            ? `Команда '${raw}' не найдена. Введите 'help'.` 
            : `Command '${raw}' not found. Type 'help'.`);
    }
}

function handleExtra(name, arg, raw) {
    switch (name) {
        case "particles":
            setBgMode("particles");
            say("Background mode: PARTICLES", "Режим фона: PARTICLES (частицы)");
            return true;
        case "matrix":
            setBgMode("matrix");
            say("Background mode: MATRIX", "Режим фона: MATRIX (матрица)");
            return true;
        case "grid":
            setBgMode("grid");
            say("Background mode: GRID", "Режим фона: GRID (сетка)");
            return true;
        case "bg": {
            const modes = ["particles", "matrix", "grid"];
            const mode = modes.includes(arg) ? arg : modes[(modes.indexOf(bgMode) + 1) % modes.length];
            setBgMode(mode);
            say(`Background mode: ${mode.toUpperCase()}`, `Режим фона: ${mode.toUpperCase()}`);
            return true;
        }
        case "theme": {
            if (arg && setTheme(arg)) {
                say(`Accent color: ${arg}`, `Акцентный цвет: ${arg}`);
            } else {
                say(`Usage: theme <${Object.keys(THEMES).join("|")}>`, `Использование: theme <${Object.keys(THEMES).join("|")}>`);
            }
            return true;
        }
        case "whoami":
            say("kendeveloper — web developer & indie game creator", "kendeveloper — веб-разработчик и создатель игр");
            return true;
        case "skills":
            addTermLine([...document.querySelectorAll(".skill-tag")].map(t => t.textContent.trim()).join(" | "));
            return true;
        case "contact":
            addTermLine("Ken.wwxx.uk");
            return true;
        case "date":
            addTermLine(new Date().toLocaleString(currentLang === "ru" ? "ru-RU" : "en-US"));
            return true;
        case "time":
            addTermLine(new Date().toLocaleTimeString(currentLang === "ru" ? "ru-RU" : "en-US"));
            return true;
        case "echo":
            addTermLine(raw.slice(4).trim());
            return true;
        case "history":
            commandHistory.forEach((c, i) => addTermLine(`${i + 1}  ${c}`));
            return true;
        case "ls":
            addTermLine("about.txt  skills.json  games/  roadmap.md  contact.txt");
            return true;
        case "sudo":
            say("kendeveloper is not in the sudoers file. This incident will be reported.", "kendeveloper нет в файле sudoers. Об этом инциденте будет сообщено.");
            return true;
    }
    return false;
}

function addTermLine(text, className = "") {
    if (!termOutput) return;
    const div = document.createElement("div");
    div.className = `term-line ${className}`;
    div.textContent = text;
    termOutput.appendChild(div);
    termOutput.scrollTop = termOutput.scrollHeight;
}

document.querySelectorAll(".term-chip").forEach(chip => {
    chip.addEventListener("click", () => {
        const c = chip.dataset.cmd;
        if (c) executeTerminalCommand(c);
    });
});

if (termInput) {
    termInput.addEventListener("keydown", e => {
        if (e.key === "Tab") {
            e.preventDefault();
            const current = termInput.value.trim().toLowerCase();
            if (!current) return;
            const matches = AVAILABLE_COMMANDS.filter(c => c.startsWith(current));
            if (matches.length === 1) {
                termInput.value = matches[0];
            } else if (matches.length > 1) {
                addTermLine(`guest@kendeveloper:~$ ${current}`, "cmd");
                addTermLine(matches.join("   "));
            }
            return;
        }

        if (e.key === "ArrowUp") {
            e.preventDefault();
            if (commandHistory.length > 0) {
                if (historyIndex === -1) historyIndex = commandHistory.length - 1;
                else if (historyIndex > 0) historyIndex--;
                termInput.value = commandHistory[historyIndex];
            }
            return;
        }
        if (e.key === "ArrowDown") {
            e.preventDefault();
            if (historyIndex !== -1) {
                if (historyIndex < commandHistory.length - 1) {
                    historyIndex++;
                    termInput.value = commandHistory[historyIndex];
                } else {
                    historyIndex = -1;
                    termInput.value = "";
                }
            }
            return;
        }

        if (e.key === "Enter") {
            executeTerminalCommand(termInput.value);
        }
    });
}

// 5. Фильтрация игр и локальные рекорды (localStorage)
const RECORDS_STORAGE_KEY = "kendeveloper_game_records";
function loadRecords() {
    try {
        return JSON.parse(localStorage.getItem(RECORDS_STORAGE_KEY) || "{}");
    } catch {
        return {};
    }
}
function saveRecords(records) {
    try {
        localStorage.setItem(RECORDS_STORAGE_KEY, JSON.stringify(records));
    } catch {}
}

function renderGameRecords() {
    const records = loadRecords();
    const ru = currentLang === "ru";
    document.querySelectorAll("[data-best-for]").forEach(el => {
        const key = el.dataset.bestFor;
        const val = records[key];
        if (val) {
            el.textContent = ru ? `Рекорд: ${val}` : `Best: ${val}`;
        } else {
            el.textContent = ru ? "+ рекорд" : "+ record";
        }
    });
}

document.querySelectorAll("[data-best-for]").forEach(el => {
    el.addEventListener("click", e => {
        e.preventDefault();
        e.stopPropagation();
        const key = el.dataset.bestFor;
        const records = loadRecords();
        const currentVal = records[key] || "";
        const promptMsg = currentLang === "ru"
            ? `Введите свой рекорд для "${key}" (или оставьте пустым для сброса):`
            : `Enter your best score for "${key}" (leave empty to clear):`;
        const nextVal = window.prompt(promptMsg, currentVal);
        if (nextVal === null) return;
        const trimmed = nextVal.trim().slice(0, 18);
        if (trimmed) records[key] = trimmed;
        else delete records[key];
        saveRecords(records);
        renderGameRecords();
    });
});

// Избранные игры (localStorage), живой поиск и фильтрация
const FAV_STORAGE_KEY = "kendeveloper_favorites";
function loadFavorites() {
    try {
        return new Set(JSON.parse(localStorage.getItem(FAV_STORAGE_KEY) || "[]"));
    } catch {
        return new Set();
    }
}
function saveFavorites(favSet) {
    try {
        localStorage.setItem(FAV_STORAGE_KEY, JSON.stringify([...favSet]));
    } catch {}
}

let activeCategoryFilter = "all";
let activeSearchQuery = "";
const filterBtns = document.querySelectorAll(".filter-btn[data-filter]");
const projectCards = document.querySelectorAll(".projects-grid .card");
const gamesSearchInput = document.getElementById("games-search");

const STAR_OUTLINE_SVG = '<svg class="ui-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
const STAR_FILLED_SVG = '<svg class="ui-icon" width="15" height="15" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';

function syncFavoriteButtons() {
    const favs = loadFavorites();
    document.querySelectorAll(".fav-btn[data-fav-key]").forEach(btn => {
        const key = btn.dataset.favKey;
        const isFav = favs.has(key);
        btn.classList.toggle("is-fav", isFav);
        btn.innerHTML = isFav ? STAR_FILLED_SVG : STAR_OUTLINE_SVG;
    });
}

function applyProjectFilters() {
    const favs = loadFavorites();
    const q = activeSearchQuery.trim().toLowerCase();
    projectCards.forEach(card => {
        const cat = card.dataset.category;
        const key = card.dataset.gameKey || "";
        const text = card.textContent.toLowerCase();
        const matchesCat =
            activeCategoryFilter === "all" ||
            (activeCategoryFilter === "fav" ? favs.has(key) : cat === activeCategoryFilter);
        const matchesQuery = !q || text.includes(q);
        card.classList.toggle("is-hidden", !(matchesCat && matchesQuery));
    });
}

document.querySelectorAll(".fav-btn[data-fav-key]").forEach(btn => {
    btn.addEventListener("click", e => {
        e.preventDefault();
        e.stopPropagation();
        const key = btn.dataset.favKey;
        const favs = loadFavorites();
        if (favs.has(key)) {
            favs.delete(key);
            showToast(currentLang === "ru" ? "Убрано из избранного" : "Removed from favorites");
        } else {
            favs.add(key);
            showToast(currentLang === "ru" ? "Добавлено в избранное" : "Added to favorites");
        }
        saveFavorites(favs);
        syncFavoriteButtons();
        applyProjectFilters();
    });
});

filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        activeCategoryFilter = btn.dataset.filter;
        filterBtns.forEach(b => b.classList.toggle("active", b === btn));
        applyProjectFilters();
    });
});

if (gamesSearchInput) {
    gamesSearchInput.addEventListener("input", () => {
        activeSearchQuery = gamesSearchInput.value;
        applyProjectFilters();
    });
}

const randomGameBtn = document.getElementById("random-game-btn");
if (randomGameBtn) {
    randomGameBtn.addEventListener("click", () => {
        const playableLinks = [...document.querySelectorAll('.projects-grid .card[data-category="game"] .card-link')];
        if (!playableLinks.length) return;
        const pick = playableLinks[Math.floor(Math.random() * playableLinks.length)];
        const title = pick.closest(".card")?.querySelector("h3")?.textContent || "Game";
        showToast(currentLang === "ru" ? `Запуск: ${title}...` : `Launching: ${title}...`);
        setTimeout(() => {
            window.location.href = pick.getAttribute("href");
        }, 320);
    });
}

// 6. Оптимизированный 3D-наклон карточек
if (!reduceMotion && window.matchMedia("(hover: hover)").matches) {
    document.querySelectorAll(".tilt-card").forEach(card => {
        let cardRaf = null;
        let lastX = 0, lastY = 0;

        card.addEventListener("mousemove", e => {
            lastX = e.clientX;
            lastY = e.clientY;
            if (cardRaf) return;
            cardRaf = requestAnimationFrame(() => {
                cardRaf = null;
                const rect = card.getBoundingClientRect();
                const x = lastX - rect.left;
                const y = lastY - rect.top;
                card.style.setProperty("--mouse-x", `${x}px`);
                card.style.setProperty("--mouse-y", `${y}px`);
                const rotX = ((y - rect.height / 2) / (rect.height / 2)) * -4.5;
                const rotY = ((x - rect.width / 2) / (rect.width / 2)) * 4.5;
                card.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-4px)`;
            });
        }, { passive: true });

        card.addEventListener("mouseleave", () => {
            if (cardRaf) {
                cancelAnimationFrame(cardRaf);
                cardRaf = null;
            }
            card.style.transform = "";
        }, { passive: true });
    });
}

// Единый оптимизированный обработчик скролла
const scrollBar = document.getElementById("scroll-progress");
const topBtn = document.createElement("button");
topBtn.className = "to-top";
topBtn.type = "button";
topBtn.setAttribute("aria-label", "Back to top");
topBtn.textContent = "↑";
document.body.appendChild(topBtn);
topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

let scrollTicking = false;
window.addEventListener("scroll", () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
        scrollTicking = false;
        const winScroll = window.scrollY || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        if (scrollBar && height > 0) {
            scrollBar.style.transform = `scaleX(${Math.min(Math.max(winScroll / height, 0), 1)})`;
        }
        topBtn.classList.toggle("show", winScroll > 600);
    });
}, { passive: true });

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// 7. Темы и интерактивность
const root = document.documentElement;

const THEMES = {
    blue: ["#58a6ff", "88, 166, 255"],
    purple: ["#bc8cff", "188, 140, 255"],
    green: ["#3fb950", "63, 185, 80"],
    orange: ["#f0883e", "240, 136, 62"],
    pink: ["#f472b6", "244, 114, 182"],
    cyan: ["#22d3ee", "34, 211, 238"]
};
function setTheme(name) {
    const t = THEMES[name];
    if (!t) return false;
    root.style.setProperty("--accent", t[0]);
    root.style.setProperty("--accent-rgb", t[1]);
    accentRgb = t[1];
    cursorGlowCanvas = null;
    localStorage.setItem("kendeveloper_theme", name);
    document.querySelectorAll(".theme-dot").forEach(dot => {
        dot.classList.toggle("active", dot.dataset.theme === name);
    });
    if (bgMode === "particles") initParticles();
    return true;
}

// «Расшифровка» заголовков при появлении и при наведении на имя
function scrambleText(el, finalText, dur = 600) {
    if (reduceMotion) return;
    cancelAnimationFrame(el._raf);
    const chars = "01{}[]<>/\$#_=+*";
    const t0 = performance.now();
    const step = now => {
        const p = Math.min(1, (now - t0) / dur);
        el.textContent = [...finalText].map((c, i) => (c === " " || i < p * finalText.length ? c : chars[Math.floor(Math.random() * chars.length)])).join("");
        if (p < 1) el._raf = requestAnimationFrame(step); else el.textContent = finalText;
    };
    el._raf = requestAnimationFrame(step);
}
const titleObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const finalText = translations[currentLang][el.dataset.i18n] || el.textContent;
        scrambleText(el, finalText, 650);
        titleObserver.unobserve(el);
    });
}, { threshold: 0.6 });
document.querySelectorAll(".section-title").forEach(el => titleObserver.observe(el));
const gradientName = document.querySelector(".gradient-text");
if (gradientName) gradientName.addEventListener("mouseenter", () => scrambleText(gradientName, "KenDeveloper", 500));

// Счётчики в блоке статистики
function countUp(el) {
    const end = Number(el.dataset.count);
    if (reduceMotion || end === 0) { el.textContent = end; return; }
    const t0 = performance.now();
    const step = now => {
        const p = Math.min(1, (now - t0) / 900);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
}
const statsEl = document.querySelector(".stats");
if (statsEl) {
    const statsObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.querySelectorAll("[data-count]").forEach(countUp);
            statsObserver.unobserve(entry.target);
        });
    }, { threshold: 0.4 });
    statsObserver.observe(statsEl);
}

// Подсветка активного пункта меню
const spyLinks = [...document.querySelectorAll(".nav-links a")];
const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) spyLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
    });
}, { rootMargin: "-40% 0px -55% 0px" });
spyLinks.forEach(a => { const sec = document.querySelector(a.getAttribute("href")); if (sec) spy.observe(sec); });

// Блик «жидкого стекла» и магнитные кнопки через rAF
const glassWrap = document.querySelector(".glass-wrapper");
if (glassWrap && !reduceMotion && window.matchMedia("(hover: hover)").matches) {
    let glassRaf = null;
    let gx = 0, gy = 0;
    glassWrap.addEventListener("mousemove", e => {
        gx = e.clientX;
        gy = e.clientY;
        if (glassRaf) return;
        glassRaf = requestAnimationFrame(() => {
            glassRaf = null;
            const r = glassWrap.getBoundingClientRect();
            glassWrap.style.setProperty("--sx", `${gx - r.left}px`);
            glassWrap.style.setProperty("--sy", `${gy - r.top}px`);
        });
    }, { passive: true });
}

if (!reduceMotion && window.matchMedia("(hover: hover)").matches) {
    document.querySelectorAll(".btn").forEach(b => {
        let btnRaf = null;
        let bx = 0, by = 0;
        b.addEventListener("mousemove", e => {
            bx = e.clientX;
            by = e.clientY;
            if (btnRaf) return;
            btnRaf = requestAnimationFrame(() => {
                btnRaf = null;
                const r = b.getBoundingClientRect();
                b.style.transform = `translate(${((bx - r.left - r.width / 2) * 0.16).toFixed(1)}px, ${((by - r.top - r.height / 2) * 0.16 - 2).toFixed(1)}px)`;
            });
        }, { passive: true });
        b.addEventListener("mouseleave", () => {
            if (btnRaf) {
                cancelAnimationFrame(btnRaf);
                btnRaf = null;
            }
            b.style.transform = "";
        }, { passive: true });
    });
}

// Клавиша "/" — перейти к терминалу
document.addEventListener("keydown", e => {
    if (e.key === "/" && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
        e.preventDefault();
        document.getElementById("terminal").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
        setTimeout(() => termInput && termInput.focus({ preventScroll: true }), 400);
    }
});

// 8. Единые счётчики посещений и реакций (без регистрации и ключей: Abacus JSON API + fallback на localStorage)
const ABACUS_BASE = "https://abacus.jasoncameron.dev";
const ABACUS_NS = "ken.wwxx.uk.v4";
const SHARED_COUNTERS_BASELINE = {
    visits: 0,
    reactions: {
        fire: 0,
        rocket: 0,
        heart: 0,
        like: 0,
        gem: 0
    }
};
const LOCAL_COUNTER_STATE_KEY = "kendeveloper_counters_v9";
const LOCAL_USER_FLAGS_KEY = "kendeveloper_user_flags_v8";

function loadCounterState() {
    try {
        const parsed = JSON.parse(localStorage.getItem(LOCAL_COUNTER_STATE_KEY) || "null");
        if (!parsed || typeof parsed !== "object") {
            return {
                visits: SHARED_COUNTERS_BASELINE.visits,
                reactions: { ...SHARED_COUNTERS_BASELINE.reactions }
            };
        }
        return {
            visits: Number.isFinite(Number(parsed.visits)) ? Math.max(0, Number(parsed.visits)) : SHARED_COUNTERS_BASELINE.visits,
            reactions: {
                fire: Number.isFinite(Number(parsed.reactions?.fire)) ? Math.max(0, Number(parsed.reactions.fire)) : SHARED_COUNTERS_BASELINE.reactions.fire,
                rocket: Number.isFinite(Number(parsed.reactions?.rocket)) ? Math.max(0, Number(parsed.reactions.rocket)) : SHARED_COUNTERS_BASELINE.reactions.rocket,
                heart: Number.isFinite(Number(parsed.reactions?.heart)) ? Math.max(0, Number(parsed.reactions.heart)) : SHARED_COUNTERS_BASELINE.reactions.heart,
                like: Number.isFinite(Number(parsed.reactions?.like)) ? Math.max(0, Number(parsed.reactions.like)) : SHARED_COUNTERS_BASELINE.reactions.like,
                gem: Number.isFinite(Number(parsed.reactions?.gem)) ? Math.max(0, Number(parsed.reactions.gem)) : SHARED_COUNTERS_BASELINE.reactions.gem
            }
        };
    } catch {
        return {
            visits: SHARED_COUNTERS_BASELINE.visits,
            reactions: { ...SHARED_COUNTERS_BASELINE.reactions }
        };
    }
}

function saveCounterState(state) {
    try {
        localStorage.setItem(LOCAL_COUNTER_STATE_KEY, JSON.stringify(state));
    } catch {}
}

function loadUserFlags() {
    try {
        const parsed = JSON.parse(localStorage.getItem(LOCAL_USER_FLAGS_KEY) || "{}");
        return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
        return {};
    }
}

function saveUserFlags(flags) {
    try {
        localStorage.setItem(LOCAL_USER_FLAGS_KEY, JSON.stringify(flags));
    } catch {}
}



async function abacusRequest(key, hit = false) {
    const action = hit ? "hit" : "get";
    const url = `${ABACUS_BASE}/${action}/${ABACUS_NS}/${key}?t=${Date.now()}`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    try {
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) return null;
        const data = await res.json();
        if (typeof data?.value !== "number") return null;
        const offset = key === "visits"
            ? SHARED_COUNTERS_BASELINE.visits
            : (SHARED_COUNTERS_BASELINE.reactions[key] ?? 0);
        return data.value + offset;
    } catch {
        if (hit) {
            const img = new Image();
            img.src = url;
        }
        return null;
    } finally {
        clearTimeout(timer);
    }
}

function renderCountersUI(state) {
    const visitEl = document.getElementById("visit-count");
    if (visitEl) {
        visitEl.textContent = Number(state.visits || 0).toLocaleString();
    }
    Object.keys(SHARED_COUNTERS_BASELINE.reactions).forEach(key => {
        const countEl = document.querySelector(`[data-r-count="${key}"]`);
        if (countEl) {
            countEl.textContent = Number(state.reactions[key] || 0).toLocaleString();
        }
    });
}

const REACTION_COLORS = {
    fire: "#ff7b29",
    rocket: "#bc8cff",
    heart: "#f43f5e",
    like: "#58a6ff",
    gem: "#22d3ee"
};

function triggerReactionBurst(btn, key) {
    if (reduceMotion) return;
    const rect = btn.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const color = REACTION_COLORS[key] || "#58a6ff";

    let layer = document.getElementById("reaction-fx-layer");
    if (!layer) {
        layer = document.createElement("div");
        layer.id = "reaction-fx-layer";
        layer.className = "reaction-fx-layer";
        document.body.appendChild(layer);
    }

    const wave = document.createElement("div");
    wave.className = "r-shockwave";
    wave.style.left = `${cx}px`;
    wave.style.top = `${cy}px`;
    wave.style.setProperty("--r-color", color);
    layer.appendChild(wave);
    setTimeout(() => wave.remove(), 450);

    const sparkCount = 18;
    for (let i = 0; i < sparkCount; i++) {
        const spark = document.createElement("div");
        spark.className = "r-spark";
        const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.35;
        const dist = 42 + Math.random() * 68;
        const tx = Math.cos(angle) * dist;
        const ty = Math.sin(angle) * dist - 14;
        const size = 4 + Math.random() * 5;
        const dur = 0.34 + Math.random() * 0.22;

        spark.style.left = `${cx}px`;
        spark.style.top = `${cy}px`;
        spark.style.setProperty("--r-color", i % 3 === 0 ? "#ffffff" : color);
        spark.style.setProperty("--tx", `${tx.toFixed(1)}px`);
        spark.style.setProperty("--ty", `${ty.toFixed(1)}px`);
        spark.style.setProperty("--size", `${size.toFixed(1)}px`);
        spark.style.setProperty("--dur", `${dur.toFixed(2)}s`);
        layer.appendChild(spark);
        setTimeout(() => spark.remove(), Math.ceil(dur * 1000) + 50);
    }

    const iconSvg = btn.querySelector("svg")?.outerHTML || "";
    const badge = document.createElement("div");
    badge.className = "r-float-badge";
    badge.style.left = `${cx}px`;
    badge.style.top = `${cy}px`;
    badge.style.setProperty("--r-color", color);
    badge.innerHTML = `${iconSvg}<span>+1</span>`;
    layer.appendChild(badge);
    setTimeout(() => badge.remove(), 600);
}

async function initCommunityCounters() {
    const flags = loadUserFlags();
    const state = loadCounterState();
    const isFirstVisit = !flags.visited;
    const reactionKeys = Object.keys(SHARED_COUNTERS_BASELINE.reactions);

    renderCountersUI(state);

    reactionKeys.forEach(key => {
        const btn = document.querySelector(`.reaction-btn[data-reaction="${key}"]`);
        if (!btn) return;
        if (flags[`react_${key}`]) {
            btn.classList.add("reacted");
            btn.disabled = true;
        }
        btn.addEventListener("click", async () => {
            const currentFlags = loadUserFlags();
            if (currentFlags[`react_${key}`] || btn.disabled) return;

            currentFlags[`react_${key}`] = true;
            saveUserFlags(currentFlags);

            btn.classList.add("reacted", "pop");
            btn.disabled = true;
            setTimeout(() => btn.classList.remove("pop"), 380);
            triggerReactionBurst(btn, key);

            const nextState = loadCounterState();
            nextState.reactions[key] = (nextState.reactions[key] || 0) + 1;
            saveCounterState(nextState);
            renderCountersUI(nextState);

            const remoteVal = await abacusRequest(key, true);
            if (typeof remoteVal === "number") {
                nextState.reactions[key] = Math.max(remoteVal, nextState.reactions[key]);
                saveCounterState(nextState);
                renderCountersUI(nextState);
            }
        });
    });

    const [visitsRemote, ...reactionsRemote] = await Promise.all([
        abacusRequest("visits", isFirstVisit),
        ...reactionKeys.map(key => abacusRequest(key, false))
    ]);

    let updated = false;
    if (typeof visitsRemote === "number") {
        state.visits = visitsRemote;
        updated = true;
        if (isFirstVisit) {
            flags.visited = true;
            saveUserFlags(flags);
        }
    } else if (isFirstVisit) {
        state.visits += 1;
        flags.visited = true;
        saveUserFlags(flags);
        updated = true;
    }

    reactionKeys.forEach((key, idx) => {
        if (typeof reactionsRemote[idx] === "number") {
            state.reactions[key] = reactionsRemote[idx];
            updated = true;
        }
    });

    if (updated) {
        saveCounterState(state);
        renderCountersUI(state);
    }
}

// Запуск
document.addEventListener("DOMContentLoaded", () => {
    setupAdaptiveUI();
    setLanguage(currentLang);
    renderGameRecords();
    typeEffect();
    const savedTheme = localStorage.getItem("kendeveloper_theme");
    if (savedTheme) setTheme(savedTheme);
    startBackground();
    initCommunityCounters();
    const copyEl = document.querySelector('[data-i18n="copyright"]');
    if (copyEl) {
        copyEl.textContent = translations[currentLang].copyright;
    }
});

// 9. Toast-уведомления, Command Palette (Ctrl+K), копирование почты и Konami Code
const toastContainer = document.getElementById("toast-container");
const TOAST_CHECK_SVG = '<svg class="ui-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';

function showToast(msg) {
    if (!toastContainer) return;
    const t = document.createElement("div");
    t.className = "toast";
    t.innerHTML = `${TOAST_CHECK_SVG}<span>${msg}</span>`;
    toastContainer.appendChild(t);
    requestAnimationFrame(() => t.classList.add("show"));
    setTimeout(() => {
        t.classList.remove("show");
        setTimeout(() => t.remove(), 250);
    }, 2400);
}

// Клики по кружкам тем в шапке
document.querySelectorAll(".theme-dot").forEach(dot => {
    dot.addEventListener("click", () => {
        const themeName = dot.dataset.theme;
        if (themeName && setTheme(themeName)) {
            showToast(currentLang === "ru" ? `Акцентная тема: ${themeName}` : `Accent theme: ${themeName}`);
        }
    });
});

// Кнопка быстрого копирования 
const copyEmailBtn = document.getElementById("copy-email-btn");
if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText(CONTACT_EMAIL);
            showToast(currentLang === "ru" ? `Почта ${CONTACT_EMAIL} скопирована` : `Copied ${CONTACT_EMAIL} to clipboard`);
        } catch {
            showToast(CONTACT_EMAIL);
        }
    });
}

// Command Palette (Ctrl+K / Cmd+K) с SVG-иконками
const PALETTE_SVGS = {
    snake: '<svg class="ui-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17h6a3 3 0 0 0 3-3v-4a3 3 0 0 1 3-3h4"/><circle cx="19" cy="7" r="1.5" fill="currentColor"/></svg>',
    layers: '<svg class="ui-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    grid: '<svg class="ui-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/></svg>',
    bomb: '<svg class="ui-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="13" r="8"/><path d="m19.5 4.5-2.8 2.8"/><path d="M16 3h5v5"/></svg>',
    terminal: '<svg class="ui-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
    dice: '<svg class="ui-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1" fill="currentColor"/><circle cx="15.5" cy="8.5" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="8.5" cy="15.5" r="1" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1" fill="currentColor"/></svg>',
    bg: '<svg class="ui-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
    globe: '<svg class="ui-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    palette: '<svg class="ui-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>',
    copy: '<svg class="ui-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>'
};

const cmdModal = document.getElementById("cmd-modal");
const cmdBackdrop = document.getElementById("cmd-backdrop");
const cmdSearch = document.getElementById("cmd-search");
const cmdList = document.getElementById("cmd-list");
const cmdPaletteBtn = document.getElementById("cmd-palette-btn");
let cmdSelectedIdx = 0;
let filteredPaletteItems = [];

function getPaletteActions() {
    const ru = currentLang === "ru";
    return [
        { icon: PALETTE_SVGS.snake, label: ru ? "Запустить: Змейка (Snake)" : "Play: Snake Game", tag: "game", run: () => location.href = "./snake/" },
        { icon: PALETTE_SVGS.layers, label: ru ? "Запустить: Башня (Stack Tower)" : "Play: Stack Tower", tag: "game", run: () => location.href = "./stack-tower/" },
        { icon: PALETTE_SVGS.grid, label: ru ? "Запустить: Крестики-нолики" : "Play: Tic Tac Toe", tag: "game", run: () => location.href = "./tic-tac-toe/" },
        { icon: PALETTE_SVGS.bomb, label: ru ? "Запустить: Сапёр (Minesweeper)" : "Play: Minesweeper", tag: "game", run: () => location.href = "./minesweeper/" },
        { icon: PALETTE_SVGS.terminal, label: ru ? "Запустить: Матрица (Matrix)" : "Launch: Matrix Visualizer", tag: "visual", run: () => location.href = "./matrix/" },
        { icon: PALETTE_SVGS.dice, label: ru ? "Случайная игра" : "Launch Random Game", tag: "game", run: () => randomGameBtn?.click() },
        { icon: PALETTE_SVGS.bg, label: ru ? "Переключить фон (Частицы / Матрица / Сетка)" : "Toggle Background (Particles / Matrix / Grid)", tag: "bg", run: () => {
            const modes = ["particles", "matrix", "grid"];
            const next = modes[(modes.indexOf(bgMode) + 1) % modes.length];
            setBgMode(next);
            showToast(ru ? `Фон: ${next.toUpperCase()}` : `Background: ${next.toUpperCase()}`);
        }},
        { icon: PALETTE_SVGS.grid, label: ru ? "Фон: Сетка с градиентом (Grid)" : "Background: Gradient Grid", tag: "bg", run: () => {
            setBgMode("grid");
            showToast(ru ? "Фон: GRID" : "Background: GRID");
        }},
        { icon: PALETTE_SVGS.globe, label: ru ? "Сменить язык (EN / RU)" : "Switch Language (EN / RU)", tag: "lang", run: () => setLanguage(currentLang === "en" ? "ru" : "en") },
        { icon: PALETTE_SVGS.palette, label: ru ? "Тема: Фиолетовая (Purple)" : "Theme: Purple", tag: "theme", run: () => { setTheme("purple"); showToast("Theme: purple"); } },
        { icon: PALETTE_SVGS.palette, label: ru ? "Тема: Зелёная (Green)" : "Theme: Green", tag: "theme", run: () => { setTheme("green"); showToast("Theme: green"); } },
        { icon: PALETTE_SVGS.palette, label: ru ? "Тема: Синяя (Blue)" : "Theme: Blue", tag: "theme", run: () => { setTheme("blue"); showToast("Theme: blue"); } },
        { icon: PALETTE_SVGS.palette, label: ru ? "Тема: Бирюзовая (Cyan)" : "Theme: Cyan", tag: "theme", run: () => { setTheme("cyan"); showToast("Theme: cyan"); } },
        { icon: PALETTE_SVGS.terminal, label: ru ? "Перейти к терминалу" : "Jump to Interactive Terminal", tag: "nav", run: () => {
            document.getElementById("terminal")?.scrollIntoView({ behavior: "smooth" });
            setTimeout(() => termInput?.focus(), 350);
        }},
        { icon: PALETTE_SVGS.copy, label: ru ? `Скопировать  (${CONTACT_EMAIL})` : `Copy  (${CONTACT_EMAIL})`, tag: "social", run: () => copyEmailBtn?.click() }
    ];
}

function renderPaletteList(query = "") {
    if (!cmdList) return;
    const q = query.trim().toLowerCase();
    const all = getPaletteActions();
    filteredPaletteItems = q ? all.filter(item => item.label.toLowerCase().includes(q) || item.tag.includes(q)) : all;
    cmdSelectedIdx = 0;
    cmdList.innerHTML = "";

    filteredPaletteItems.forEach((item, idx) => {
        const row = document.createElement("div");
        row.className = "cmd-item" + (idx === 0 ? " selected" : "");
        row.innerHTML = `<div class="cmd-item-left">${item.icon}<span>${item.label}</span></div><span class="cmd-item-tag">${item.tag}</span>`;
        row.addEventListener("mouseenter", () => {
            cmdSelectedIdx = idx;
            cmdList.querySelectorAll(".cmd-item").forEach((el, i) => el.classList.toggle("selected", i === idx));
        });
        row.addEventListener("click", () => {
            closeCmdPalette();
            item.run();
        });
        cmdList.appendChild(row);
    });
}

function openCmdPalette() {
    if (!cmdModal) return;
    cmdModal.classList.add("open");
    cmdModal.setAttribute("aria-hidden", "false");
    if (cmdSearch) {
        cmdSearch.placeholder = currentLang === "ru" ? "Введите команду или название игры..." : "Type a command or search games...";
        cmdSearch.value = "";
        renderPaletteList("");
        setTimeout(() => cmdSearch.focus(), 20);
    }
}

function closeCmdPalette() {
    if (!cmdModal) return;
    cmdModal.classList.remove("open");
    cmdModal.setAttribute("aria-hidden", "true");
}

if (cmdPaletteBtn) cmdPaletteBtn.addEventListener("click", openCmdPalette);
if (cmdBackdrop) cmdBackdrop.addEventListener("click", closeCmdPalette);

if (cmdSearch) {
    cmdSearch.addEventListener("input", () => renderPaletteList(cmdSearch.value));
    cmdSearch.addEventListener("keydown", e => {
        if (e.key === "Escape") {
            closeCmdPalette();
        } else if (e.key === "ArrowDown") {
            e.preventDefault();
            if (filteredPaletteItems.length) {
                cmdSelectedIdx = (cmdSelectedIdx + 1) % filteredPaletteItems.length;
                cmdList.querySelectorAll(".cmd-item").forEach((el, i) => el.classList.toggle("selected", i === cmdSelectedIdx));
            }
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            if (filteredPaletteItems.length) {
                cmdSelectedIdx = (cmdSelectedIdx - 1 + filteredPaletteItems.length) % filteredPaletteItems.length;
                cmdList.querySelectorAll(".cmd-item").forEach((el, i) => el.classList.toggle("selected", i === cmdSelectedIdx));
            }
        } else if (e.key === "Enter") {
            e.preventDefault();
            const chosen = filteredPaletteItems[cmdSelectedIdx];
            if (chosen) {
                closeCmdPalette();
                chosen.run();
            }
        }
    });
}

// Глобальные горячие клавиши: Ctrl+K / Cmd+K и пасхалка Konami Code
const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
let konamiPos = 0;

document.addEventListener("keydown", e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (cmdModal && cmdModal.classList.contains("open")) closeCmdPalette();
        else openCmdPalette();
        return;
    }
    if (e.key === "Escape" && cmdModal && cmdModal.classList.contains("open")) {
        closeCmdPalette();
        return;
    }

    if (!/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
        const expected = KONAMI[konamiPos];
        if (e.key === expected || e.key.toLowerCase() === expected) {
            konamiPos++;
            if (konamiPos === KONAMI.length) {
                konamiPos = 0;
                setBgMode("matrix");
                setTheme("green");
                showToast(currentLang === "ru" ? "КОД АКТИВИРОВАН: Режим Матрицы" : "KONAMI CODE UNLOCKED: Matrix Mode");
            }
        } else {
            konamiPos = 0;
        }
    }
});

// 10. Блокировка горячих клавиш DevTools и экран-заглушка при открытии инструментов разработчика
(function initDevToolsGuard() {
    const guardEl = document.getElementById("devtools-guard");
    const titleEl = document.getElementById("devtools-title");
    const descEl = document.getElementById("devtools-desc");

    let isBlocked = false;
    let dimVotes = 0;
    let hotkeyLockUntil = 0;

    function syncGuardTexts() {
        const ru = currentLang === "ru";
        if (titleEl) titleEl.textContent = ru ? "Открыт DevTools" : "DevTools is open";
        if (descEl) {
            descEl.textContent = ru
                ? "Закройте инструменты веб-разработчика, чтобы снова увидеть сайт и проекты."
                : "Close developer tools to continue viewing the website and projects.";
        }
    }

    function setBlocked(blocked) {
        const next = Boolean(blocked);
        isBlocked = next;
        syncGuardTexts();
        document.body.classList.toggle("devtools-blocked", next);
        if (guardEl) {
            guardEl.classList.toggle("active", next);
            guardEl.setAttribute("aria-hidden", next ? "false" : "true");
        }
    }

    function isDevToolsHotkey(e) {
        const code = e.code || "";
        const key = (e.key || "").toLowerCase();
        const keyCode = e.keyCode || e.which || 0;
        const ctrl = Boolean(e.ctrlKey);
        const meta = Boolean(e.metaKey);
        const alt = Boolean(e.altKey);
        const shift = Boolean(e.shiftKey);
        const mod = ctrl || meta;

        // Allow Cmd/Ctrl+K (Command Palette)
        if (mod && !shift && !alt && (code === "KeyK" || key === "k" || key === "л" || keyCode === 75)) {
            return false;
        }

        // Win+Shift+F5 / Meta+Shift+F5 / Shift+F5 / F5 combos (always catch F5 with any modifier or standalone)
        if (code === "F5" || key === "f5" || keyCode === 116) {
            return true;
        }

        // F12
        if (code === "F12" || key === "f12" || keyCode === 123) return true;

        // Function keys F1-F12 standalone
        if (!mod && !alt && !shift && ((keyCode >= 112 && keyCode <= 123) || /^F([1-9]|1[0-2])$/.test(code))) {
            return true;
        }

        // Ctrl/Cmd + Shift + DevTools/Inspect shortcuts
        const devShiftLetters = new Set([
            "i","j","c","k","d","e","m","p","s","g","b","l","o","r",
            "ш","о","с","л","в","у","ь","з","ы","п","и","д","щ","к"
        ]);
        const devShiftCodes = new Set([
            "KeyI","KeyJ","KeyC","KeyK","KeyD","KeyE","KeyM","KeyP","KeyS","KeyG","KeyB","KeyL","KeyO","KeyR"
        ]);
        const devShiftKeyCodes = new Set([73,74,67,75,68,69,77,80,83,71,66,76,79,82]);
        if (mod && shift && !alt && (devShiftLetters.has(key) || devShiftCodes.has(code) || devShiftKeyCodes.has(keyCode))) {
            return true;
        }

        // Ctrl/Cmd + Alt + DevTools shortcuts
        const devAltLetters = new Set(["i","j","c","k","d","g","u","m","p","s","e","o","ш","о","с","л","в","п","г","ь","з","ы","у","щ"]);
        if (mod && alt && (devAltLetters.has(key) || devShiftCodes.has(code) || code === "KeyU")) {
            return true;
        }

        // macOS Option+Command + DevTools shortcuts
        if (meta && alt && (devAltLetters.has(key) || devShiftCodes.has(code) || code === "KeyU")) {
            return true;
        }

        // View Source (Ctrl/Cmd+U) & Save Page (Ctrl/Cmd+S)
        if (mod && !shift && !alt && (
            code === "KeyU" || key === "u" || key === "г" || keyCode === 85 ||
            code === "KeyS" || key === "s" || key === "ы" || keyCode === 83
        )) {
            return true;
        }

        return false;
    }

    function onKeyEvent(e) {
        const target = e.target;
        const isEditable = target && target.closest && target.closest("input, textarea, #term-input, #games-search, #cmd-search");
        const hasMod = Boolean(e.ctrlKey || e.metaKey || e.altKey);

        // Allow normal typing in inputs (including Latin 'p' / Cyrillic 'з') when no Ctrl/Cmd/Alt modifier is held
        if (isEditable && !hasMod) {
            return;
        }

        if (!isDevToolsHotkey(e)) return;
        e.preventDefault();
        e.stopPropagation();
        if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
        hotkeyLockUntil = Date.now() + 800;
        return false;
    }

    ["keydown", "keypress", "keyup"].forEach(evtName => {
        window.addEventListener(evtName, onKeyEvent, { capture: true, passive: false });
        document.addEventListener(evtName, onKeyEvent, { capture: true, passive: false });
    });

    // Блокируем контекстное меню вне полей ввода
    document.addEventListener("contextmenu", e => {
        if (e.target && e.target.closest("#term-input, #games-search, #cmd-search")) return;
        e.preventDefault();
    }, { capture: true });

    // Проверка размеров окна (docked DevTools): без ложной блокировки zoom-уровней
    function detectDimensions() {
        if (!window.outerWidth || !window.outerHeight) return false;
        if (window.innerWidth < 450 || window.outerWidth < 450) return false;
        const wDiff = window.outerWidth - window.innerWidth;
        const hDiff = window.outerHeight - window.innerHeight;
        return wDiff > 160 || hDiff > 180;
    }

    // Проверка debugger (пауза в консоли / DevTools)
    function detectDebugger() {
        try {
            const t0 = performance.now();
            // eslint-disable-next-line no-debugger
            debugger;
            return (performance.now() - t0) > 120;
        } catch {
            return false;
        }
    }

    // Проверка по console (toString / getter) для отстыкованного DevTools
    function detectConsoleObject() {
        try {
            let tripped = false;
            const probe = new Image();
            Object.defineProperty(probe, "id", {
                get() {
                    tripped = true;
                    return "";
                }
            });
            console.debug(probe);
            return tripped;
        } catch {
            return false;
        }
    }

    let tick = 0;
    function runGuardCheck(forceDebugger = false) {
        if (document.hidden) return;
        tick++;
        const dimOpen = detectDimensions();
        const dbgOpen = (forceDebugger || (tick % 4 === 0 && Date.now() > hotkeyLockUntil))
            ? detectDebugger()
            : false;
        const consoleOpen = tick % 6 === 0 ? detectConsoleObject() : false;

        if (dimOpen || dbgOpen || consoleOpen) {
            dimVotes = Math.min(dimVotes + 2, 3);
        } else {
            dimVotes = Math.max(dimVotes - 1, 0);
        }
        setBlocked(dimVotes >= 2);
    }

    const timer = setInterval(() => runGuardCheck(false), 350);

    window.addEventListener("resize", () => {
        if (document.hidden) return;
        if (detectDimensions()) {
            dimVotes = Math.min(dimVotes + 2, 3);
        } else {
            dimVotes = Math.max(dimVotes - 1, 0);
        }
        setBlocked(dimVotes >= 2);
    }, { passive: true });

    window.addEventListener("focus", () => runGuardCheck(false), { passive: true });
    window.addEventListener("beforeunload", () => clearInterval(timer), { once: true });

    if (typeof setLanguage === "function") {
        const prev = setLanguage;
        window.setLanguage = function (lang) {
            prev(lang);
            syncGuardTexts();
        };
    }

    // Первичная проверка при старте
    setTimeout(() => runGuardCheck(false), 250);
})();
