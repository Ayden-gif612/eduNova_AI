/* ==================== CONFIGURATION & TRANSLATIONS ==================== */

const CONFIG = {
    appName: 'EduNova AI',
    version: '2.0.0',
    languages: ['uz', 'ru', 'en'],
    defaultLanguage: 'uz'
};

const TRANSLATIONS = {
    uz: {
        // Navigation
        nav_home: 'Bosh sahifa',
        nav_lessons: 'Darslar',
        nav_interactive: 'Interaktiv',
        nav_quiz: 'Quiz',
        nav_dashboard: 'Dashboard',
        nav_about: 'Haqida',
        
        // Hero Section
        hero_badge: 'Zamonaviy Ta\'lim',
        hero_title: 'Sun\'iy Intellekt Dunyosiga Xush Kelibsiz',
        hero_subtitle: 'Interaktiv darslar, mastery quizlar va raqamli sertifikat bilan AI asoslarini o\'rganing. Kelajakni o\'zingiz qo\'ling!',
        start_btn: 'Boshlash',
        learn_more: 'Batafsil',
        
        // Stats
        stat_students: 'O\'quvchilar',
        stat_lessons: 'Darslar',
        stat_quizzes: 'Quizlar',
        
        // Features Section
        features_title: 'Asosiy Xususiyatlar',
        feature1_title: 'Strukturalangan Darslar',
        feature1_desc: 'Beginner dan Expert darajasigacha AI haqida to\'liq kurs',
        feature2_title: 'Interaktiv Sinov',
        feature2_desc: 'Real-time feedback bilan dinamik quizlar',
        feature3_title: 'Progres Analytics',
        feature3_desc: 'Batafsil statistika va o\'rganish trend-lari',
        feature4_title: 'Raqamli Sertifikat',
        feature4_desc: 'Yutuqlaringizni tasdiqlaydigan professional sertifikat',
        feature5_title: 'Ko\'p Tillik',
        feature5_desc: 'O\'zbek, Rus, Ingliz tillarida to\'liq qo\'llab-quvvatlash',
        feature6_title: 'Mobil Optimized',
        feature6_desc: 'Har qanday qurilmada mükammali ishlaydi',
        
        // Lessons Section
        lessons_title: 'Zamonaviy Darslar',
        level_beginner: 'Beginner',
        level_intermediate: 'Intermediate',
        level_advanced: 'Advanced',
        level_expert: 'Expert',
        lesson1_title: 'Sun\'iy Intellekt Nima?',
        lesson1_desc: 'AI tushunchasi, tarixiy rivojlanishi va bugungi ahamiyatini o\'rganing.',
        lesson2_title: 'Machine Learning Asoslari',
        lesson2_desc: 'Mashinalar qanday ma\'lumotlardan o\'rganadi? ML algoritmlarini tushuntirish.',
        lesson3_title: 'Deep Learning & Neural Networks',
        lesson3_desc: 'Chuqur o\'rganish va neyron tarmoqlarining qoida-kanunlari.',
        lesson4_title: 'Natural Language Processing',
        lesson4_desc: 'Kompyuterlar qanday insan tilini tushunadi va qayta ishlaydi?',
        lesson5_title: 'Computer Vision & Image Processing',
        lesson5_desc: 'AI qanday rasmlarni taniydi va tahlil qiladi?',
        lesson6_title: 'AI Etika va Kelajak',
        lesson6_desc: 'AI ning ijtimoiy ta\'siri, etika va kelajagi haqida.',
        start_lesson: 'Boshlash',
        
        // Interactive Section
        interactive_title: 'Interaktiv Mashq',
        interactive1_title: '🎯 AI Decision Tree',
        interactive1_desc: 'AI ning qarorlarini grafik ko\'rinishida tushunish',
        interactive2_title: '🧠 Neyron Tarmoq',
        interactive2_desc: 'Neyron tarmoqning ishlashini animatsiya bilan ko\'ring',
        interactive3_title: '📊 Ma\'lumot Transformatsiyasi',
        interactive3_desc: 'Raw ma\'lumotlar qanday qayta ishlanadi?',
        
        // Quiz Section
        quiz_title: 'Bilimingizni Sinab Ko\'ring',
        next_question: 'Keyingisi',
        
        // Dashboard
        dashboard_title: 'Shaxsiy Dashboard',
        total_xp: 'Jami XP',
        level: 'Level',
        quizzes_completed: 'Quiz Tugallandi',
        lessons_completed: 'Darslar Tugallandi',
        progress_chart: '📈 O\'rganish Progres',
        achievements: '🏅 Erishimlar',
        
        // About
        about_title: 'Haqida',
        about_mission: 'Bizning Missiya',
        about_mission_text: 'EduNova AI - bu yoshlarga va kattalarni sun\'iy intellekt dunyo siri bilan tanishtiradigan zamonaviy ta\'lim platformasi.',
        about_stats: 'Statistika',
        about_users: 'Faol foydalanuvchilar',
        about_completions: 'Quiz tugallangan',
        about_satisfaction: 'Qoniqish darajasi',
        
        // CTA
        cta_title: 'AI Kelajagiga Tayyor Bormi?',
        cta_desc: 'Bugun o\'rganishni boshlang va foydalanuvchi sertifikat oling!',
        cta_button: 'Hozir Boshlash',
        
        // Footer
        footer_desc: 'Zamonaviy AI ta\'lim platformasi',
        footer_quick_links: 'Tez havolalar',
        footer_follow: 'Bizni Kuzatib Turing',
        footer_copyright: '© 2024 EduNova AI. Barcha huquqlar himoyalangan.',
        
        // Retake
        retake_quiz: 'Qayta Sinamoq'
    },
    
    ru: {
        // Navigation
        nav_home: 'Главная',
        nav_lessons: 'Уроки',
        nav_interactive: 'Интерактив',
        nav_quiz: 'Тест',
        nav_dashboard: 'Панель',
        nav_about: 'О нас',
        
        // Hero Section
        hero_badge: 'Современное Образование',
        hero_title: 'Добро пожаловать в мир искусственного интеллекта',
        hero_subtitle: 'Изучайте основы ИИ с интерактивными уроками, проходите тесты и получайте сертификат. Возьмите будущее в свои руки!',
        start_btn: 'Начать',
        learn_more: 'Узнать больше',
        
        // Stats
        stat_students: 'Студентов',
        stat_lessons: 'Уроков',
        stat_quizzes: 'Тестов',
        
        // Features Section
        features_title: 'Основные возможности',
        feature1_title: 'Структурированные уроки',
        feature1_desc: 'Полный курс ИИ от Beginner до Expert уровня',
        feature2_title: 'Интерактивные тесты',
        feature2_desc: 'Динамические тесты с обратной связью в реальном времени',
        feature3_title: 'Аналитика прогресса',
        feature3_desc: 'Подробная статистика и тренды обучения',
        feature4_title: 'Цифровой сертификат',
        feature4_desc: 'Профессиональный сертификат, подтверждающий ваши достижения',
        feature5_title: 'Многоязычность',
        feature5_desc: 'Полная поддержка на узбекском, русском и английском языках',
        feature6_title: 'Оптимизировано для мобильных',
        feature6_desc: 'Отлично работает на любом устройстве',
        
        // Lessons Section
        lessons_title: 'Современные уроки',
        level_beginner: 'Начало',
        level_intermediate: 'Средний',
        level_advanced: 'Продвинутый',
        level_expert: 'Эксперт',
        lesson1_title: 'Что такое искусственный интеллект?',
        lesson1_desc: 'Изучите концепцию ИИ, его историческое развитие и современное значение.',
        lesson2_title: 'Основы машинного обучения',
        lesson2_desc: 'Как машины обучаются на данных? Понимание алгоритмов машинного обучения.',
        lesson3_title: 'Глубокое обучение и нейросети',
        lesson3_desc: 'Принципы глубокого обучения и архитектуры нейронных сетей.',
        lesson4_title: 'Обработка естественного языка',
        lesson4_desc: 'Как компьютеры понимают и обрабатывают человеческий язык?',
        lesson5_title: 'Компьютерное зрение и обработка изображений',
        lesson5_desc: 'Как ИИ распознает и анализирует изображения?',
        lesson6_title: 'Этика ИИ и будущее',
        lesson6_desc: 'Социальное влияние ИИ, этика и будущее.',
        start_lesson: 'Начать',
        
        // Interactive Section
        interactive_title: 'Интерактивное обучение',
        interactive1_title: '🎯 Дерево решений ИИ',
        interactive1_desc: 'Поймите решения ИИ в графическом формате',
        interactive2_title: '🧠 Нейросеть',
        interactive2_desc: 'Посмотрите работу нейросети с помощью анимации',
        interactive3_title: '📊 Преобразование данных',
        interactive3_desc: 'Как обрабатываются сырые данные?',
        
        // Quiz Section
        quiz_title: 'Проверьте свои знания',
        next_question: 'Далее',
        
        // Dashboard
        dashboard_title: 'Личная панель',
        total_xp: 'Всего XP',
        level: 'Уровень',
        quizzes_completed: 'Тестов пройдено',
        lessons_completed: 'Уроков завершено',
        progress_chart: '📈 Прогресс обучения',
        achievements: '🏅 Достижения',
        
        // About
        about_title: 'О нас',
        about_mission: 'Наша миссия',
        about_mission_text: 'EduNova AI - это современная образовательная платформа, которая знакомит молодежь и взрослых с миром искусственного интеллекта.',
        about_stats: 'Статистика',
        about_users: 'Активные пользователи',
        about_completions: 'Тестов пройдено',
        about_satisfaction: 'Уровень удовлетворения',
        
        // CTA
        cta_title: 'Готовы ли вы к будущему ИИ?',
        cta_desc: 'Начните обучение сегодня и получите свой сертификат!',
        cta_button: 'Начать сейчас',
        
        // Footer
        footer_desc: 'Современная платформа обучения ИИ',
        footer_quick_links: 'Быстрые ссылки',
        footer_follow: 'Следите за нами',
        footer_copyright: '© 2024 EduNova AI. Все права защищены.',
        
        // Retake
        retake_quiz: 'Переделать'
    },
    
    en: {
        // Navigation
        nav_home: 'Home',
        nav_lessons: 'Lessons',
        nav_interactive: 'Interactive',
        nav_quiz: 'Quiz',
        nav_dashboard: 'Dashboard',
        nav_about: 'About',
        
        // Hero Section
        hero_badge: 'Modern Education',
        hero_title: 'Welcome to the World of Artificial Intelligence',
        hero_subtitle: 'Learn AI basics with interactive lessons, take engaging quizzes, and earn a digital certificate. Take the future into your hands!',
        start_btn: 'Start',
        learn_more: 'Learn More',
        
        // Stats
        stat_students: 'Students',
        stat_lessons: 'Lessons',
        stat_quizzes: 'Quizzes',
        
        // Features Section
        features_title: 'Key Features',
        feature1_title: 'Structured Lessons',
        feature1_desc: 'Complete AI course from Beginner to Expert level',
        feature2_title: 'Interactive Quizzes',
        feature2_desc: 'Dynamic quizzes with real-time feedback',
        feature3_title: 'Progress Analytics',
        feature3_desc: 'Detailed statistics and learning trends',
        feature4_title: 'Digital Certificate',
        feature4_desc: 'Professional certificate verifying your achievements',
        feature5_title: 'Multilingual',
        feature5_desc: 'Full support in Uzbek, Russian, and English',
        feature6_title: 'Mobile Optimized',
        feature6_desc: 'Works perfectly on any device',
        
        // Lessons Section
        lessons_title: 'Modern Lessons',
        level_beginner: 'Beginner',
        level_intermediate: 'Intermediate',
        level_advanced: 'Advanced',
        level_expert: 'Expert',
        lesson1_title: 'What is Artificial Intelligence?',
        lesson1_desc: 'Learn about AI concepts, historical development, and modern importance.',
        lesson2_title: 'Machine Learning Fundamentals',
        lesson2_desc: 'How do machines learn from data? Understanding ML algorithms.',
        lesson3_title: 'Deep Learning & Neural Networks',
        lesson3_desc: 'Principles of deep learning and neural network architectures.',
        lesson4_title: 'Natural Language Processing',
        lesson4_desc: 'How do computers understand and process human language?',
        lesson5_title: 'Computer Vision & Image Processing',
        lesson5_desc: 'How does AI recognize and analyze images?',
        lesson6_title: 'AI Ethics and the Future',
        lesson6_desc: 'Social impact of AI, ethics, and the future.',
        start_lesson: 'Start',
        
        // Interactive Section
        interactive_title: 'Interactive Practice',
        interactive1_title: '🎯 AI Decision Tree',
        interactive1_desc: 'Understand AI decisions in graphical format',
        interactive2_title: '🧠 Neural Network',
        interactive2_desc: 'See how neural networks work with animation',
        interactive3_title: '📊 Data Transformation',
        interactive3_desc: 'How are raw data processed?',
        
        // Quiz Section
        quiz_title: 'Test Your Knowledge',
        next_question: 'Next',
        
        // Dashboard
        dashboard_title: 'Personal Dashboard',
        total_xp: 'Total XP',
        level: 'Level',
        quizzes_completed: 'Quizzes Completed',
        lessons_completed: 'Lessons Completed',
        progress_chart: '📈 Learning Progress',
        achievements: '🏅 Achievements',
        
        // About
        about_title: 'About Us',
        about_mission: 'Our Mission',
        about_mission_text: 'EduNova AI is a modern educational platform that introduces students and adults to the world of artificial intelligence.',
        about_stats: 'Statistics',
        about_users: 'Active Users',
        about_completions: 'Quizzes Completed',
        about_satisfaction: 'Satisfaction Rate',
        
        // CTA
        cta_title: 'Ready for the AI Future?',
        cta_desc: 'Start learning today and earn your certificate!',
        cta_button: 'Start Now',
        
        // Footer
        footer_desc: 'Modern AI learning platform',
        footer_quick_links: 'Quick Links',
        footer_follow: 'Follow Us',
        footer_copyright: '© 2024 EduNova AI. All rights reserved.',
        
        // Retake
        retake_quiz: 'Retake'
    }
};

// Quiz Questions
const QUIZ_QUESTIONS = {
    uz: [
        {
            q: '1. Sun\'iy Intellekt nima?',
            options: ['Avtomatik Intellekt', 'Sun\'iy Intellekt', 'Algoritmik Interfeys', 'Yuqori Tezlik'],
            correct: 1
        },
        {
            q: '2. Machine Learning qaysi ma\'lumotlarga asoslanadi?',
            options: ['Matn', 'Raqamlar', 'Statistika va ma\'lumotlar', 'Rasmlar'],
            correct: 2
        },
        {
            q: '3. Qaysi soha robotlarga atrof-muhitni tushunishga yordam beradi?',
            options: ['Web dasturlash', 'Kompyuter ko\'rish', 'Blokcheyn', 'Bulut'],
            correct: 1
        }
    ],
    ru: [
        {
            q: '1. Что означает ИИ?',
            options: ['Автоматический интеллект', 'Искусственный интеллект', 'Алгоритмический интерфейс', 'Высокая скорость'],
            correct: 1
        },
        {
            q: '2. На чем основано машинное обучение?',
            options: ['Текст', 'Числа', 'Статистика и данные', 'Изображения'],
            correct: 2
        },
        {
            q: '3. Какая область помогает роботам понимать окружение?',
            options: ['Веб-разработка', 'Компьютерное зрение', 'Блокчейн', 'Облака'],
            correct: 1
        }
    ],
    en: [
        {
            q: '1. What does AI stand for?',
            options: ['Automated Intelligence', 'Artificial Intelligence', 'Algorithmic Interface', 'Advanced Integration'],
            correct: 1
        },
        {
            q: '2. Machine Learning relies on?',
            options: ['Text', 'Numbers', 'Statistics & Data', 'Images'],
            correct: 2
        },
        {
            q: '3. Which field helps robots understand environment?',
            options: ['Web dev', 'Computer Vision', 'Blockchain', 'Cloud'],
            correct: 1
        }
    ]
};

// Export for use in script.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CONFIG, TRANSLATIONS, QUIZ_QUESTIONS };
}
