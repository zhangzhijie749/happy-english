/**
 * 快乐英语 - 主应用逻辑
 * 面向小学生的英语学习APP
 */

class EnglishLearningApp {
    constructor() {
        // 默认设置
        this.defaultSettings = {
            dailyCount: 10,
            speechRate: 0.9,
            grade: 1,
            currentStreak: 0,
            lastStudyDate: null,
            totalWordsLearned: 0
        };

        // 应用状态
        this.state = {
            settings: this.loadSettings(),
            todayWords: [],
            currentWordIndex: 0,
            learnedToday: 0,
            learnedWords: this.loadLearnedWords(),
            reviewWords: this.loadReviewWords()
        };

        // 初始化
        this.init();
        this.checkSpeechSupport();
    }

    checkSpeechSupport() {
        const hasSpeech = 'speechSynthesis' in window;
        const hasVoices = hasSpeech && window.speechSynthesis.getVoices().length > 0;

        if (!hasSpeech) {
            console.warn('【语音检测】当前浏览器不支持语音朗读');
            this.showSpeechTip('你的手机浏览器不支持语音朗读，建议用 Chrome 或 Safari 打开');
        } else if (!hasVoices) {
            console.warn('【语音检测】语音引擎未加载，尝试异步加载...');
            // 华为等国产手机可能需要等待 voices 加载
            window.speechSynthesis.onvoiceschanged = () => {
                const voices = window.speechSynthesis.getVoices();
                if (voices.length === 0) {
                    this.showSpeechTip('手机语音引擎未安装，请按下方提示开启');
                } else {
                    this.hideSpeechTip();
                }
            };
            // 3秒后如果还没加载出来，给出提示
            setTimeout(() => {
                if (window.speechSynthesis.getVoices().length === 0) {
                    this.showSpeechTip('手机语音引擎未加载，请按下方提示开启朗读功能');
                }
            }, 3000);
        }
    }

    showSpeechTip(msg) {
        // 如果已存在提示则不重复创建
        if (document.getElementById('speech-tip')) return;

        const tip = document.createElement('div');
        tip.id = 'speech-tip';
        tip.innerHTML = `
            <div style="
                position:fixed; bottom:20px; left:20px; right:20px;
                background:#fff3cd; border:2px solid #ffc107;
                color:#856404; padding:16px; border-radius:12px;
                font-size:15px; line-height:1.6; z-index:10000;
                box-shadow:0 4px 12px rgba(0,0,0,0.15);
            ">
                <div style="font-weight:700; margin-bottom:6px;">⚠️ ${msg}</div>
                <div style="font-size:13px; color:#664d03;">
                    华为手机解决方法：<br>
                    1️⃣ 下载安装 "Google 文字转语音引擎"<br>
                    2️⃣ 设置 → 智慧助手 → 智慧语音 → 打开语音唤醒<br>
                    3️⃣ 或用 Chrome 浏览器重新打开本页面
                </div>
                <button onclick="this.parentElement.parentElement.remove()" style="
                    margin-top:10px; padding:8px 16px; background:#ffc107;
                    border:none; border-radius:8px; font-weight:600; cursor:pointer;
                ">我知道了</button>
            </div>
        `;
        document.body.appendChild(tip);
    }

    hideSpeechTip() {
        const tip = document.getElementById('speech-tip');
        if (tip) tip.remove();
    }
    }

    // ===== 存储管理 =====
    loadSettings() {
        try {
            const saved = localStorage.getItem('yle_settings');
            if (saved) {
                return { ...this.defaultSettings, ...JSON.parse(saved) };
            }
        } catch (e) {
            console.warn('Failed to load settings:', e);
        }
        return { ...this.defaultSettings };
    }

    saveSettings() {
        try {
            localStorage.setItem('yle_settings', JSON.stringify(this.state.settings));
        } catch (e) {
            console.warn('Failed to save settings:', e);
        }
    }

    loadLearnedWords() {
        try {
            const saved = localStorage.getItem('yle_learned_words');
            return saved ? JSON.parse(saved) : [];
        } catch (e) {
            return [];
        }
    }

    saveLearnedWords() {
        try {
            localStorage.setItem('yle_learned_words', JSON.stringify(this.state.learnedWords));
        } catch (e) {
            console.warn('Failed to save learned words:', e);
        }
    }

    loadReviewWords() {
        try {
            const saved = localStorage.getItem('yle_review_words');
            return saved ? JSON.parse(saved) : [];
        } catch (e) {
            return [];
        }
    }

    saveReviewWords() {
        try {
            localStorage.setItem('yle_review_words', JSON.stringify(this.state.reviewWords));
        } catch (e) {
            console.warn('Failed to save review words:', e);
        }
    }

    // ===== 初始化 =====
    init() {
        this.checkStreak();
        this.updateUI();
        this.setupEventListeners();

        // 模拟加载后隐藏启动画面
        setTimeout(() => {
            document.getElementById('splash-screen').classList.add('hidden');
            document.getElementById('app').classList.remove('hidden');
        }, 1800);
    }

    checkStreak() {
        const today = new Date().toDateString();
        const lastDate = this.state.settings.lastStudyDate;

        if (lastDate) {
            const last = new Date(lastDate);
            const diff = Math.floor((new Date() - last) / (1000 * 60 * 60 * 24));

            if (diff === 1) {
                // 连续学习
            } else if (diff > 1) {
                // 中断，重置
                this.state.settings.currentStreak = 0;
                this.saveSettings();
            }
        }
    }

    updateUI() {
        // 更新统计数据
        document.getElementById('streak-days').textContent = this.state.settings.currentStreak;
        document.getElementById('total-words').textContent = this.state.settings.totalWordsLearned;

        // 更新进度环
        const dailyCount = this.state.settings.dailyCount;
        const learnedToday = this.getTodayLearnedCount();
        const progress = learnedToday / dailyCount;
        const circumference = 2 * Math.PI * 54;
        const offset = circumference - (progress * circumference);

        document.getElementById('progress-circle').style.strokeDashoffset = offset;
        document.getElementById('progress-current').textContent = learnedToday;
        document.getElementById('progress-total').textContent = dailyCount;

        // 更新设置按钮状态
        this.updateSettingsUI();
    }

    getTodayLearnedCount() {
        const today = new Date().toDateString();
        return this.state.learnedWords.filter(w => w.date === today).length;
    }

    updateSettingsUI() {
        // 每日单词数量
        document.querySelectorAll('[data-value]').forEach(btn => {
            btn.classList.toggle('active', parseInt(btn.dataset.value) === this.state.settings.dailyCount);
        });

        // 朗读速度
        document.querySelectorAll('[data-speed]').forEach(btn => {
            btn.classList.toggle('active', parseFloat(btn.dataset.speed) === this.state.settings.speechRate);
        });

        // 年级
        document.querySelectorAll('[data-grade]').forEach(btn => {
            btn.classList.toggle('active', parseInt(btn.dataset.grade) === this.state.settings.grade);
        });
    }

    setupEventListeners() {
        // 键盘导航
        document.addEventListener('keydown', (e) => {
            const learnView = document.getElementById('learn-view');
            if (!learnView.classList.contains('active')) return;

            if (e.key === 'ArrowRight' || e.key === ' ') {
                e.preventDefault();
                this.nextWord();
            } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                this.prevWord();
            } else if (e.key === 's') {
                this.speakCurrentWord();
            }
        });

        // 触摸滑动支持
        let touchStartX = 0;
        const learnView = document.getElementById('learn-view');

        learnView.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        learnView.addEventListener('touchend', (e) => {
            const touchEndX = e.changedTouches[0].screenX;
            const diff = touchStartX - touchEndX;

            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    this.nextWord();
                } else {
                    this.prevWord();
                }
            }
        }, { passive: true });
    }

    // ===== 视图导航 =====
    showView(viewId) {
        document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
        document.getElementById(viewId).classList.add('active');
    }

    goHome() {
        this.showView('home-view');
        this.updateUI();
    }

    // ===== 学习功能 =====
    startLearning() {
        const dailyCount = this.state.settings.dailyCount;
        const grade = this.state.settings.grade;

        // 获取今日单词
        this.state.todayWords = this.generateDailyWords(dailyCount, grade);
        this.state.currentWordIndex = 0;

        if (this.state.todayWords.length === 0) {
            alert('太棒了！今天的单词都学完了，去复习一下吧！');
            return;
        }

        // iOS/安卓兼容性：用户首次点击时解锁音频
        this.unlockAudio();

        this.showView('learn-view');
        this.renderCurrentWord();
        this.updateLearnProgress();
    }

    unlockAudio() {
        if (this.audioUnlocked) return;
        if (!window.speechSynthesis) return;

        // 播放一个无声的 utterance 来解锁浏览器的音频权限
        const unlockUtterance = new SpeechSynthesisUtterance('');
        unlockUtterance.volume = 0;
        window.speechSynthesis.speak(unlockUtterance);
        window.speechSynthesis.cancel();

        this.audioUnlocked = true;
    }

    generateDailyWords(count, grade) {
        const today = new Date().toDateString();
        const allWords = getWordsByGrade(grade);

        // 过滤掉今天已经学过的
        const learnedToday = new Set(
            this.state.learnedWords
                .filter(w => w.date === today)
                .map(w => w.word)
        );

        const available = allWords.filter(w => !learnedToday.has(w.word));

        // 如果不够，从历史学过的单词中补充（复习）
        let selected = shuffleArray(available).slice(0, count);

        if (selected.length < count) {
            const historyWords = this.state.learnedWords
                .filter(w => !learnedToday.has(w.word))
                .map(w => {
                    // 从数据库中找到完整单词信息
                    for (let g = 1; g <= 6; g++) {
                        const found = getWordsByGrade(g).find(word => word.word === w.word);
                        if (found) return found;
                    }
                    return null;
                })
                .filter(Boolean);

            const additional = shuffleArray(historyWords).slice(0, count - selected.length);
            selected = [...selected, ...additional];
        }

        return selected;
    }

    renderCurrentWord() {
        const word = this.state.todayWords[this.state.currentWordIndex];
        if (!word) return;

        const card = document.getElementById('word-card');
        card.classList.remove('flip');

        // 触发重排以重启动画
        void card.offsetWidth;
        card.classList.add('flip');

        document.getElementById('word-image').textContent = word.emoji;
        document.getElementById('word-text').textContent = word.word;
        document.getElementById('word-phonetic').textContent = word.phonetic;
        document.getElementById('word-meaning').textContent = word.meaning;

        // 渲染短语
        const phrasesList = document.getElementById('phrases-list');
        phrasesList.innerHTML = word.phrases.map((phrase, index) => `
            <div class="phrase-item">
                <div class="phrase-number">${index + 1}</div>
                <div class="phrase-content">
                    <div class="phrase-en">${phrase.en}</div>
                    <div class="phrase-cn">${phrase.cn}</div>
                </div>
                <button class="phrase-speak" onclick="app.speakPhrase(${index})" title="朗读">🔊</button>
            </div>
        `).join('');

        // 更新按钮状态
        this.updateNavigationButtons();
    }

    updateNavigationButtons() {
        const total = this.state.todayWords.length;
        const current = this.state.currentWordIndex;

        const nextBtn = document.getElementById('btn-next');
        if (current >= total - 1) {
            nextBtn.innerHTML = '<span>完成</span>';
        } else {
            nextBtn.innerHTML = '<span>下一个</span>';
        }
    }

    updateLearnProgress() {
        const total = this.state.todayWords.length;
        const current = this.state.currentWordIndex;
        const progress = total > 0 ? ((current + 1) / total) * 100 : 0;

        document.getElementById('learn-progress-fill').style.width = progress + '%';
        document.getElementById('learn-progress-text').textContent = `${current + 1}/${total}`;
    }

    nextWord() {
        // 标记当前单词为已学
        this.markWordAsLearned();

        if (this.state.currentWordIndex < this.state.todayWords.length - 1) {
            this.state.currentWordIndex++;
            this.renderCurrentWord();
            this.updateLearnProgress();
        } else {
            this.completeLearning();
        }
    }

    prevWord() {
        if (this.state.currentWordIndex > 0) {
            this.state.currentWordIndex--;
            this.renderCurrentWord();
            this.updateLearnProgress();
        }
    }

    markWordAsLearned() {
        const word = this.state.todayWords[this.state.currentWordIndex];
        if (!word) return;

        const today = new Date().toDateString();

        // 检查是否已记录
        const alreadyLearned = this.state.learnedWords.some(
            w => w.word === word.word && w.date === today
        );

        if (!alreadyLearned) {
            this.state.learnedWords.push({
                word: word.word,
                meaning: word.meaning,
                emoji: word.emoji,
                date: today,
                timestamp: Date.now()
            });

            this.state.settings.totalWordsLearned++;
            this.state.learnedToday++;

            // 添加到复习列表
            this.addToReview(word);

            this.saveLearnedWords();
            this.saveSettings();
        }
    }

    addToReview(word) {
        const existingIndex = this.state.reviewWords.findIndex(w => w.word === word.word);

        if (existingIndex >= 0) {
            // 更新复习时间
            this.state.reviewWords[existingIndex].lastReview = Date.now();
            this.state.reviewWords[existingIndex].reviewCount =
                (this.state.reviewWords[existingIndex].reviewCount || 0) + 1;
        } else {
            this.state.reviewWords.push({
                word: word.word,
                meaning: word.meaning,
                emoji: word.emoji,
                addedAt: Date.now(),
                lastReview: Date.now(),
                reviewCount: 1
            });
        }

        // 限制复习列表长度
        if (this.state.reviewWords.length > 200) {
            this.state.reviewWords = this.state.reviewWords.slice(-200);
        }

        this.saveReviewWords();
    }

    completeLearning() {
        const today = new Date().toDateString();

        // 更新连续学习天数
        if (this.state.settings.lastStudyDate !== today) {
            this.state.settings.currentStreak++;
            this.state.settings.lastStudyDate = today;
            this.saveSettings();
        }

        // 显示完成页面
        const learnedCount = this.state.todayWords.length;
        const phrasesCount = learnedCount * 5;

        document.getElementById('complete-count').textContent = learnedCount;
        document.getElementById('complete-phrases').textContent = phrasesCount;

        this.showView('complete-view');
        this.celebrate();
    }

    celebrate() {
        // 简单的庆祝动画 - 创建一些飘落的emoji
        const emojis = ['🎉', '⭐', '🎊', '🏆', '🌟', '✨', '🎈', '🎁'];
        const container = document.body;

        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                const el = document.createElement('div');
                el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
                el.style.position = 'fixed';
                el.style.left = Math.random() * 100 + 'vw';
                el.style.top = '-50px';
                el.style.fontSize = '24px';
                el.style.pointerEvents = 'none';
                el.style.zIndex = '9999';
                el.style.transition = 'all 2s ease-in';
                container.appendChild(el);

                requestAnimationFrame(() => {
                    el.style.transform = `translateY(${window.innerHeight + 100}px) rotate(${Math.random() * 360}deg)`;
                });

                setTimeout(() => el.remove(), 2000);
            }, i * 150);
        }
    }

    // ===== 语音功能 =====
    speak(text, rate = null) {
        if (!window.speechSynthesis) {
            console.warn('Speech synthesis not supported');
            this.showVisualSpeech(text);
            return;
        }

        // iOS Safari 兼容性：需要先 resume 音频上下文
        if (window.speechSynthesis.paused) {
            window.speechSynthesis.resume();
        }

        // 取消之前的朗读
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = rate || this.state.settings.speechRate;
        utterance.pitch = 1.1;
        utterance.lang = 'en-US';
        utterance.volume = 1;

        // 获取语音列表（兼容异步加载）
        let voices = window.speechSynthesis.getVoices();

        // 如果voices为空，尝试用中文语音引擎兜底（华为手机常见）
        const setVoice = () => {
            voices = window.speechSynthesis.getVoices();
            let selectedVoice = voices.find(v => v.lang && v.lang.includes('en'))
                || voices.find(v => v.name && v.name.includes('English'))
                || voices.find(v => v.lang && v.lang.includes('zh')) // 华为手机可能只有中文引擎
                || voices[0];
            if (selectedVoice) {
                utterance.voice = selectedVoice;
            }
        };

        if (voices.length === 0) {
            window.speechSynthesis.onvoiceschanged = setVoice;
            // 华为手机兼容：延迟执行，等待引擎加载
            setTimeout(() => {
                voices = window.speechSynthesis.getVoices();
                if (voices.length > 0) setVoice();
            }, 200);
        } else {
            setVoice();
        }

        // 播放，同时准备视觉反馈
        const play = () => {
            try {
                window.speechSynthesis.speak(utterance);
                // 如果500ms后没有播放事件触发，可能是失败了
                setTimeout(() => {
                    if (!window.speechSynthesis.speaking && !window.speechSynthesis.pending) {
                        console.warn('语音播放可能未启动，显示视觉反馈');
                        this.showVisualSpeech(text);
                    }
                }, 500);
            } catch (e) {
                console.warn('语音播放失败:', e);
                this.showVisualSpeech(text);
            }
        };

        setTimeout(play, 50);
    }

    // 视觉朗读反馈（语音引擎不可用时的大字展示）
    showVisualSpeech(text) {
        // 移除旧的
        const old = document.getElementById('visual-speech');
        if (old) old.remove();

        const el = document.createElement('div');
        el.id = 'visual-speech';
        el.innerHTML = `
            <div style="
                position:fixed; top:50%; left:50%; transform:translate(-50%,-50%);
                background:rgba(78,205,196,0.95); color:#fff;
                padding:24px 36px; border-radius:20px; font-size:28px;
                font-weight:800; z-index:99999; text-align:center;
                box-shadow:0 10px 40px rgba(0,0,0,0.3);
                animation:popIn 0.3s ease;
            ">
                🔊 ${text}
            </div>
        `;
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 1500);
    }

    speakCurrentWord() {
        const word = this.state.todayWords[this.state.currentWordIndex];
        if (word) {
            this.speak(word.word);
        }
    }

    speakPhrase(index) {
        const word = this.state.todayWords[this.state.currentWordIndex];
        if (word && word.phrases[index]) {
            this.speak(word.phrases[index].en);
        }
    }

    // ===== 复习功能 =====
    showReview() {
        const reviewList = document.getElementById('review-list');

        if (this.state.reviewWords.length === 0) {
            reviewList.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">📭</div>
                    <div class="empty-state-text">还没有需要复习的单词，先去学习吧！</div>
                </div>
            `;
        } else {
            // 按最近复习时间排序（最近复习的在前）
            const sorted = [...this.state.reviewWords].sort((a, b) => b.lastReview - a.lastReview);

            reviewList.innerHTML = sorted.slice(0, 50).map(word => {
                const date = new Date(word.lastReview);
                const dateStr = `${date.getMonth() + 1}月${date.getDate()}日`;
                return `
                    <div class="review-item">
                        <div class="review-emoji">${word.emoji || '📝'}</div>
                        <div class="review-info">
                            <div class="review-word">${word.word}</div>
                            <div class="review-meaning">${word.meaning}</div>
                            <div class="review-date">最近复习: ${dateStr}</div>
                        </div>
                        <button class="review-speak" onclick="app.speak('${word.word}')" title="朗读">🔊</button>
                    </div>
                `;
            }).join('');
        }

        this.showView('review-view');
    }

    // ===== 设置功能 =====
    showSettings() {
        this.updateSettingsUI();
        this.showView('settings-view');
    }

    setDailyCount(count) {
        this.state.settings.dailyCount = count;
        this.saveSettings();
        this.updateSettingsUI();
        this.updateUI();
    }

    setSpeechRate(rate) {
        this.state.settings.speechRate = rate;
        this.saveSettings();
        this.updateSettingsUI();

        // 预览朗读速度
        this.speak('Hello, this is a test.', rate);
    }

    setGrade(grade) {
        this.state.settings.grade = grade;
        this.saveSettings();
        this.updateSettingsUI();
    }

    resetProgress() {
        if (confirm('确定要重置所有学习进度吗？这将清除所有已学单词记录。')) {
            this.state.learnedWords = [];
            this.state.reviewWords = [];
            this.state.settings.currentStreak = 0;
            this.state.settings.totalWordsLearned = 0;
            this.state.settings.lastStudyDate = null;

            this.saveLearnedWords();
            this.saveReviewWords();
            this.saveSettings();
            this.updateUI();

            alert('学习进度已重置！');
        }
    }
}

// ===== 初始化应用 =====
let app;

// 确保语音列表加载完成
if (window.speechSynthesis) {
    window.speechSynthesis.onvoiceschanged = () => {
        // 语音列表已加载
    };
}

document.addEventListener('DOMContentLoaded', () => {
    app = new EnglishLearningApp();

    // 注册 Service Worker（支持离线使用）
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js')
            .then((registration) => {
                console.log('SW registered:', registration.scope);
            })
            .catch((error) => {
                console.warn('SW registration failed:', error);
            });
    }
});

// 防止页面滚动反弹（iOS）
document.addEventListener('touchmove', (e) => {
    if (e.target.closest('.phrases-list, .review-list')) {
        return; // 允许列表内滚动
    }
    // e.preventDefault();
}, { passive: true });
