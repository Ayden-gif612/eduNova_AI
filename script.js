/* ==================== MAIN APPLICATION SCRIPT ==================== */

class EduNovaApp {
    constructor() {
        this.currentLanguage = localStorage.getItem('lang') || 'uz';
        this.darkMode = localStorage.getItem('darkMode') === 'true';
        this.userXP = parseInt(localStorage.getItem('userXP') || '0');
        this.quizzesCompleted = parseInt(localStorage.getItem('quizzesCompleted') || '0');
        this.lessonsCompleted = parseInt(localStorage.getItem('lessonsCompleted') || '0');
        this.quizAnswers = {};
        this.currentQuizIndex = 0;
        this.quizScore = 0;
        this.progressChart = null;
        
        this.init();
    }
    
    init() {
        this.setupTheme();
        this.setupLanguage();
        this.setupNavigation();
        this.setupButtons();
        this.setupQuiz();
        this.setupDashboard();
        this.setupScrollAnimations();
        this.hideLoader();
    }
    
    setupTheme() {
        if (this.darkMode) {
            document.body.classList.add('dark');
        }
        document.getElementById('darkModeToggle').addEventListener('click', () => this.toggleDarkMode());
    }
    
    toggleDarkMode() {
        this.darkMode = !this.darkMode;
        document.body.classList.toggle('dark');
        localStorage.setItem('darkMode', this.darkMode);
    }
    
    setupLanguage() {
        // Set language buttons
        document.querySelectorAll('.lang-btn').forEach(btn => {
            if (btn.getAttribute('data-lang') === this.currentLanguage) {
                btn.classList.add('active');
            }
            btn.addEventListener('click', (e) => this.setLanguage(e.target.getAttribute('data-lang')));
        });
        
        this.updateTranslations();
    }
    
    setLanguage(lang) {
        this.currentLanguage = lang;
        localStorage.setItem('lang', lang);
        document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelector(`[data-lang="${lang}"]`).classList.add('active');
        this.updateTranslations();
    }
    
    updateTranslations() {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (TRANSLATIONS[this.currentLanguage][key]) {
                if (el.tagName === 'INPUT' && el.hasAttribute('placeholder')) {
                    el.placeholder = TRANSLATIONS[this.currentLanguage][key];
                } else {
                    el.innerText = TRANSLATIONS[this.currentLanguage][key];
                }
            }
        });
    }
    
    setupNavigation() {
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const navMenu = document.getElementById('navMenu');
        
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
        
        // Close menu on link click
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }
    
    setupButtons() {
        const startBtn = document.getElementById('startBtn');
        const learnMoreBtn = document.getElementById('learnMoreBtn');
        const ctaButton = document.querySelector('[data-i18n="cta_button"]');
        
        startBtn?.addEventListener('click', () => this.scrollToSection('lessons'));
        learnMoreBtn?.addEventListener('click', () => this.scrollToSection('features'));
        ctaButton?.addEventListener('click', () => this.scrollToSection('quiz'));
    }
    
    scrollToSection(sectionId) {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    }
    
    setupQuiz() {
        const questions = QUIZ_QUESTIONS[this.currentLanguage];
        if (questions && questions.length > 0) {
            this.startQuiz();
        }
    }
    
    startQuiz() {
        this.currentQuizIndex = 0;
        this.quizScore = 0;
        this.quizAnswers = {};
        this.displayQuestion();
    }
    
    displayQuestion() {
        const questions = QUIZ_QUESTIONS[this.currentLanguage];
        if (this.currentQuizIndex >= questions.length) {
            this.showQuizResults();
            return;
        }
        
        const question = questions[this.currentQuizIndex];
        document.getElementById('quizQuestion').innerText = question.q;
        document.getElementById('quizCounter').innerText = `${this.currentQuizIndex + 1}/${questions.length}`;
        
        const progressPercent = ((this.currentQuizIndex + 1) / questions.length) * 100;
        document.getElementById('progressFill').style.width = progressPercent + '%';
        
        const optionsContainer = document.getElementById('quizOptions');
        optionsContainer.innerHTML = '';
        
        const icons = ['🅰️', '🅱️', '🅲️', '🅳️'];
        
        question.options.forEach((option, index) => {
            const optionBtn = document.createElement('div');
            optionBtn.className = 'quiz-option';
            optionBtn.innerHTML = `<span style="font-size:1.5rem;">${icons[index]}</span><span>${option}</span>`;
            optionBtn.style.animation = `slideIn 0.3s ease ${index * 0.1}s both`;
            optionBtn.addEventListener('click', () => this.selectAnswer(index));
            optionsContainer.appendChild(optionBtn);
        });
        
        document.getElementById('quizFeedback').className = 'quiz-feedback';
    }
    
    selectAnswer(index) {
        const questions = QUIZ_QUESTIONS[this.currentLanguage];
        const correct = questions[this.currentQuizIndex].correct === index;
        
        const options = document.querySelectorAll('.quiz-option');
        options.forEach((opt, i) => {
            opt.style.pointerEvents = 'none';
            opt.style.opacity = i === index ? '1' : '0.5';
        });
        
        options[index].classList.add(correct ? 'correct' : 'incorrect');
        
        if (correct) {
            this.quizScore += 10;
            this.userXP += 10;
        }
        
        const feedback = document.getElementById('quizFeedback');
        feedback.className = `quiz-feedback show ${correct ? 'correct' : 'incorrect'}`;
        feedback.innerHTML = correct 
            ? '<i class="fas fa-check-circle"></i> To\'g\'ri javob! +10 XP' 
            : '<i class="fas fa-times-circle"></i> Noto\'g\'ri! To\'g\'ri javob: ' + questions[this.currentQuizIndex].options[questions[this.currentQuizIndex].correct];
        
        setTimeout(() => this.nextQuestion(), 2000);
    }
    
    nextQuestion() {
        this.currentQuizIndex++;
        setTimeout(() => this.displayQuestion(), 300);
    }
    
    showQuizResults() {
        this.quizzesCompleted++;
        localStorage.setItem('userXP', this.userXP);
        localStorage.setItem('quizzesCompleted', this.quizzesCompleted);
        
        const questions = QUIZ_QUESTIONS[this.currentLanguage];
        const totalPoints = questions.length * 10;
        const percentage = Math.round((this.quizScore / totalPoints) * 100);
        
        document.getElementById('quizContent').style.display = 'none';
        document.getElementById('quizResults').style.display = 'block';
        document.getElementById('scorePercent').innerText = percentage;
        
        let title = '';
        let message = '';
        let emoji = '';
        
        if (percentage === 100) {
            title = '🏆 MUKAMMALI!';
            message = 'Siz 100% to\'g\'ri javob berdingiz! Haqiqiy AI ustasi!';
            emoji = '⭐⭐⭐';
        } else if (percentage >= 80) {
            title = '🎉 QAYDATAN!';
            message = 'Ajoyib natija! Siz AI haqida juda yaxshi bilasiz!';
            emoji = '⭐⭐';
        } else if (percentage >= 60) {
            title = '👏 YAXSHI!';
            message = 'Yaxshi! Bir oz ko\'proq mustahkamlab oling.';
            emoji = '⭐';
        } else {
            title = '📚 DAVOM ETISH!';
            message = 'Xavotirlanmang! Yana sinamoq bilan o\'rganing.';
            emoji = '💪';
        }
        
        document.getElementById('resultTitle').innerHTML = title;
        document.getElementById('resultMessage').innerHTML = `${message}<br><br>${emoji}`;
        
        document.getElementById('retakeQuizBtn').addEventListener('click', () => this.retakeQuiz());
        
        this.updateDashboard();
    }
    
    retakeQuiz() {
        document.getElementById('quizResults').style.display = 'none';
        document.getElementById('quizContent').style.display = 'block';
        this.startQuiz();
    }
    
    setupDashboard() {
        this.updateDashboard();
    }
    
    updateDashboard() {
        const userLevel = Math.floor(this.userXP / 100) + 1;
        
        document.getElementById('totalXP').innerText = this.userXP;
        document.getElementById('userLevel').innerText = userLevel;
        document.getElementById('quizzesCompleted').innerText = this.quizzesCompleted;
        document.getElementById('lessonsCompleted').innerText = this.lessonsCompleted;
        
        this.updateProgressChart();
        
        localStorage.setItem('userXP', this.userXP);
        localStorage.setItem('quizzesCompleted', this.quizzesCompleted);
        localStorage.setItem('lessonsCompleted', this.lessonsCompleted);
    }
    
    updateProgressChart() {
        const ctx = document.getElementById('progressChart');
        if (!ctx) return;
        
        if (this.progressChart) {
            this.progressChart.destroy();
        }
        
        this.progressChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5'],
                datasets: [{
                    label: 'XP Progress',
                    data: [this.userXP * 0.1, this.userXP * 0.3, this.userXP * 0.5, this.userXP * 0.7, this.userXP],
                    borderColor: '#6366f1',
                    backgroundColor: 'rgba(99, 102, 241, 0.1)',
                    tension: 0.4,
                    fill: true,
                    pointRadius: 5,
                    pointBackgroundColor: '#f59e0b'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: true,
                        labels: {
                            color: getComputedStyle(document.documentElement).getPropertyValue('--text').trim()
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            color: getComputedStyle(document.documentElement).getPropertyValue('--text-secondary').trim()
                        }
                    },
                    x: {
                        ticks: {
                            color: getComputedStyle(document.documentElement).getPropertyValue('--text-secondary').trim()
                        }
                    }
                }
            }
        });
    }
    
    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal');
                }
            });
        }, observerOptions);
        
        document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));
    }
    
    hideLoader() {
        setTimeout(() => {
            const loader = document.getElementById('loader');
            loader.classList.add('hidden');
            setTimeout(() => loader.style.display = 'none', 500);
        }, 1500);
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new EduNovaApp();
    
    // Add smooth scroll behavior for anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                document.querySelector(href).scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey || e.metaKey) {
            switch(e.key) {
                case 'k':
                    e.preventDefault();
                    document.querySelector('#navMenu')?.scrollIntoView({ behavior: 'smooth' });
                    break;
            }
        }
    });
});

// Performance optimization - lazy loading
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// Export app class for external use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = EduNovaApp;
}
