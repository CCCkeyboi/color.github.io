import { questions, resultsData } from './data.js';

class App {
    constructor() {
        this.currentQuestionIndex = 0;
        this.scores = {
            control: 0,
            surrender: 0,
            visual: 0,
            sensory: 0,
            fantasy: 0
        };
        
        this.elements = {
            introScreen: document.getElementById('screen-intro'),
            quizScreen: document.getElementById('screen-quiz'),
            resultScreen: document.getElementById('screen-result'),
            startBtn: document.getElementById('btn-start'),
            restartBtn: document.getElementById('btn-restart'),
            questionText: document.getElementById('question-text'),
            optionsContainer: document.getElementById('options-container'),
            progressBar: document.getElementById('progress-bar'),
            progressText: document.getElementById('progress-text'),
            resultTitle: document.getElementById('result-title'),
            resultSubtitle: document.getElementById('result-subtitle'),
            resultAnalysis: document.getElementById('result-analysis'),
            resultOrigin: document.getElementById('result-origin')
        };

        this.init();
    }

    init() {
        lucide.createIcons();
        this.bindEvents();
    }

    bindEvents() {
        this.elements.startBtn.addEventListener('click', () => this.startQuiz());
        this.elements.restartBtn.addEventListener('click', () => this.resetQuiz());
    }

    switchScreen(from, to) {
        from.classList.remove('active');
        from.classList.add('hidden');
        
        to.classList.remove('hidden');

        setTimeout(() => {
            to.classList.add('active');
        }, 50);
    }

    startQuiz() {
        this.switchScreen(this.elements.introScreen, this.elements.quizScreen);
        this.renderQuestion();
    }

    renderQuestion() {
        const q = questions[this.currentQuestionIndex];
        this.elements.questionText.textContent = q.text;
        this.elements.optionsContainer.innerHTML = '';

        q.options.forEach((opt, index) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn w-full text-left p-4 rounded-xl border border-zinc-800 bg-zinc-900/40 text-zinc-300 hover:text-white flex items-center gap-3';
            
            const letter = String.fromCharCode(65 + index);
            btn.innerHTML = `
                <span class="flex items-center justify-center w-8 h-8 rounded-lg bg-zinc-800 text-xs font-semibold text-zinc-400 shrink-0">${letter}</span>
                <span class="text-sm md:text-base leading-relaxed">${opt.text}</span>
            `;
            
            btn.addEventListener('click', () => this.handleAnswer(opt.type));
            this.elements.optionsContainer.appendChild(btn);
        });

        this.updateProgress();
    }

    handleAnswer(type) {
        this.scores[type]++;
        

        const btns = this.elements.optionsContainer.querySelectorAll('button');
        btns.forEach(b => b.style.pointerEvents = 'none'); // Disable double click

        setTimeout(() => {
            this.currentQuestionIndex++;
            if (this.currentQuestionIndex < questions.length) {
                this.renderQuestion();
            } else {
                this.showResult();
            }
        }, 300); // Small delay for smooth transition
    }

    updateProgress() {
        const current = this.currentQuestionIndex + 1;
        const total = questions.length;
        this.elements.progressText.textContent = `${current} / ${total}`;
        const percentage = (current / total) * 100;
        this.elements.progressBar.style.width = `${percentage}%`;
    }

    calculateResult() {
        let maxScore = -1;
        let dominantType = '';
        
        for (const [type, score] of Object.entries(this.scores)) {
            if (score > maxScore) {
                maxScore = score;
                dominantType = type;
            }
        }
        
        return resultsData[dominantType];
    }

    showResult() {
        const result = this.calculateResult();
        
        this.elements.resultTitle.textContent = result.title;
        this.elements.resultSubtitle.textContent = result.subtitle;
        this.elements.resultAnalysis.textContent = result.analysis;
        this.elements.resultOrigin.textContent = result.origin;

        this.switchScreen(this.elements.quizScreen, this.elements.resultScreen);
    }

    resetQuiz() {
        this.currentQuestionIndex = 0;
        for (let key in this.scores) {
            this.scores[key] = 0;
        }
        this.switchScreen(this.elements.resultScreen, this.elements.introScreen);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new App();
});
