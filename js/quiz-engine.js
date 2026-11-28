/* ==========================================================================
   PAS IPS Kelas 9 — Main Quiz Engine & UI Controller
   Mengatur Navigasi View, Smooth Slide Transition, Timer, Evaluasi & Modal
   ========================================================================== */

(function (window, document) {
    'use strict';

    const state = {
        currentView: 'secDashboard',
        selectedPacketId: 'utama',
        examMode: 'exam', // 'exam' | 'practice'
        student: { name: '', studentClass: '' },
        questions: [],
        currentIndex: 0,
        slideDirection: 'next', // 'next' | 'prev'
        answers: {}, // { [questionId]: 'A' | 'jawaban essay' }
        doubts: {},  // { [questionId]: boolean }
        timerInterval: null,
        remainingSeconds: 0,
        totalDurationSeconds: 0,
        lastResultRecord: null,
        fontScaleIndex: 0,
        fontScales: [1, 1.08, 1.16]
    };

    const els = {};

    function cacheElements() {
        els.views = {
            secDashboard: document.getElementById('secDashboard'),
            secExam: document.getElementById('secExam'),
            secResult: document.getElementById('secResult')
        };
        els.headerPacketName = document.getElementById('headerPacketName');
        els.selectedPacketTitle = document.getElementById('selectedPacketTitle');
        els.selectedPacketBadge = document.getElementById('selectedPacketBadge');
        els.studentName = document.getElementById('studentName');
        els.studentClass = document.getElementById('studentClass');
        els.examMode = document.getElementById('examMode');
        els.quickStatsContainer = document.getElementById('quickStatsContainer');

        // Exam elements
        els.examPacketLabel = document.getElementById('examPacketLabel');
        els.examQuestionCounter = document.getElementById('examQuestionCounter');
        els.timerBox = document.getElementById('timerBox');
        els.timerDisplay = document.getElementById('timerDisplay');
        els.examProgressBar = document.getElementById('examProgressBar');
        els.questionSlideTrack = document.getElementById('questionSlideTrack');
        els.questionNumberGrid = document.getElementById('questionNumberGrid');
        els.btnPrevQuestion = document.getElementById('btnPrevQuestion');
        els.btnNextQuestion = document.getElementById('btnNextQuestion');
        els.btnDoubtToggle = document.getElementById('btnDoubtToggle');
        els.btnFinishExam = document.getElementById('btnFinishExam');

        // Result elements
        els.resStudentName = document.getElementById('resStudentName');
        els.resStudentMeta = document.getElementById('resStudentMeta');
        els.resFinalScore = document.getElementById('resFinalScore');
        els.resUniqueBadgeTitle = document.getElementById('resUniqueBadgeTitle');
        els.resUniqueDescription = document.getElementById('resUniqueDescription');
        els.resCorrectCount = document.getElementById('resCorrectCount');
        els.resWrongCount = document.getElementById('resWrongCount');
        els.resTimeUsed = document.getElementById('resTimeUsed');
        els.essayReviewList = document.getElementById('essayReviewList');

        // Modals & Kebab
        els.kebabDropdown = document.getElementById('kebabDropdown');
        els.packetOptionList = document.getElementById('packetOptionList');
        els.fullHistoryList = document.getElementById('fullHistoryList');
    }

    function escapeHtml(text) {
        if (typeof text !== 'string') return '';
        return text
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    function formatTime(totalSec) {
        const safeSec = Math.max(0, Math.floor(totalSec));
        const mins = Math.floor(safeSec / 60);
        const secs = safeSec % 60;
        return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }

    function formatDurationHuman(secUsed) {
        const safeSec = Math.max(0, Math.floor(secUsed));
        const mins = Math.floor(safeSec / 60);
        const secs = safeSec % 60;
        return `${mins}m ${secs}s`;
    }

    function switchView(viewId) {
        Object.keys(els.views).forEach((key) => {
            const el = els.views[key];
            if (!el) return;
            if (key === viewId) {
                el.classList.add('active');
            } else {
                el.classList.remove('active');
            }
        });
        state.currentView = viewId;
        closeKebabMenu();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function syncPacketUI() {
        const packet = window.QUIZ_DATA.PACKETS[state.selectedPacketId] || window.QUIZ_DATA.PACKETS.utama;
        state.selectedPacketId = packet.id;
        if (els.headerPacketName) els.headerPacketName.textContent = packet.name;
        if (els.selectedPacketTitle) els.selectedPacketTitle.textContent = packet.name;
        if (els.selectedPacketBadge) els.selectedPacketBadge.textContent = packet.difficulty;
    }

    function renderQuickStats() {
        if (!els.quickStatsContainer) return;
        const history = window.StorageAnalytics.getExamHistory();
        if (!history.length) {
            els.quickStatsContainer.innerHTML = `
                <div class="empty-state">
                    <i class="fa-solid fa-clipboard-question"></i>
                    <p>Belum ada riwayat pengerjaan tes. Mulai tes pertama Anda!</p>
                </div>`;
            return;
        }

        const latest = history[0];
        const avgScore = (
            history.reduce((acc, item) => acc + Number(item.score || 0), 0) / history.length
        ).toFixed(1);

        els.quickStatsContainer.innerHTML = `
            <div class="card-stats-grid" style="margin-bottom:0.85rem;">
                <div class="stat-mini" style="background:var(--bg-surface-alt);border:1px solid var(--border-color);">
                    <strong style="color:var(--primary);">${history.length}x</strong>
                    <span style="color:var(--text-muted);opacity:1;">Total Tes</span>
                </div>
                <div class="stat-mini" style="background:var(--bg-surface-alt);border:1px solid var(--border-color);">
                    <strong style="color:var(--secondary);">${avgScore}</strong>
                    <span style="color:var(--text-muted);opacity:1;">Rata-rata</span>
                </div>
                <div class="stat-mini" style="background:var(--bg-surface-alt);border:1px solid var(--border-color);">
                    <strong style="color:var(--success);">${latest.score}</strong>
                    <span style="color:var(--text-muted);opacity:1;">Skor Terakhir</span>
                </div>
            </div>
            <div style="padding:0.85rem 1rem;border-radius:var(--radius-md);background:var(--bg-surface-alt);border:1px solid var(--border-color);">
                <small style="color:var(--text-muted);display:block;font-weight:600;">Pengerjaan Terakhir (${escapeHtml(latest.date)})</small>
                <strong style="display:block;margin:0.2rem 0;">${escapeHtml(latest.studentName)} — ${escapeHtml(latest.packetName)}</strong>
                <span style="font-size:0.82rem;color:var(--primary);font-weight:700;">${escapeHtml(latest.badgeTitle)}</span>
            </div>`;
    }

    function startTimer() {
        stopTimer();
        const packet = window.QUIZ_DATA.PACKETS[state.selectedPacketId];
        state.totalDurationSeconds = packet.durationSeconds || 3600;
        state.remainingSeconds = state.totalDurationSeconds;

        if (state.examMode === 'practice') {
            els.timerBox.classList.remove('warning');
            els.timerDisplay.textContent = 'Mode Latihan';
            return;
        }

        els.timerDisplay.textContent = formatTime(state.remainingSeconds);
        els.timerBox.classList.remove('warning');

        state.timerInterval = setInterval(() => {
            state.remainingSeconds -= 1;
            els.timerDisplay.textContent = formatTime(state.remainingSeconds);

            if (state.remainingSeconds <= 180 && state.remainingSeconds > 0) {
                els.timerBox.classList.add('warning');
            }

            if (state.remainingSeconds <= 0) {
                stopTimer();
                alert('Waktu pengerjaan telah habis! Jawaban Anda akan dikumpulkan otomatis.');
                finishExam();
            }
        }, 1000);
    }

    function stopTimer() {
        if (state.timerInterval) {
            clearInterval(state.timerInterval);
            state.timerInterval = null;
        }
    }

    function renderQuestionGrid() {
        if (!els.questionNumberGrid) return;
        els.questionNumberGrid.innerHTML = '';

        state.questions.forEach((q, idx) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'q-num-btn';
            const labelPrefix = q.type === 'essay' ? 'E' : '';
            btn.textContent = `${labelPrefix}${q.number}`;

            const ans = state.answers[q.id];
            const hasAnswer = typeof ans === 'string' && ans.trim().length > 0;
            const isDoubt = Boolean(state.doubts[q.id]);

            if (isDoubt) btn.classList.add('doubt');
            else if (hasAnswer) btn.classList.add('answered');

            if (idx === state.currentIndex) btn.classList.add('current');

            btn.addEventListener('click', () => goToQuestion(idx));
            els.questionNumberGrid.appendChild(btn);
        });
    }

    function renderCurrentQuestionSlide() {
        const q = state.questions[state.currentIndex];
        if (!q || !els.questionSlideTrack) return;

        const total = state.questions.length;
        const currentNum = state.currentIndex + 1;
        const typeLabel = q.type === 'essay' ? `Essay No. ${q.number}` : `Pilihan Ganda No. ${q.number}`;

        els.examPacketLabel.textContent = window.QUIZ_DATA.PACKETS[state.selectedPacketId].name;
        els.examQuestionCounter.textContent = `Soal ${currentNum} dari ${total} (${typeLabel})`;
        els.examProgressBar.style.width = `${(currentNum / total) * 100}%`;

        // Navigasi prev/next/finish
        els.btnPrevQuestion.disabled = state.currentIndex === 0;
        const isLast = state.currentIndex === total - 1;
        els.btnNextQuestion.style.display = isLast ? 'none' : 'inline-flex';
        els.btnFinishExam.style.display = isLast ? 'inline-flex' : 'none';

        // Tombol ragu-ragu
        const isDoubt = Boolean(state.doubts[q.id]);
        els.btnDoubtToggle.classList.toggle('flagged', isDoubt);

        const slideAnimClass = state.slideDirection === 'prev' ? 'slide-in-left' : 'slide-in-right';
        const userAnswer = state.answers[q.id] || '';

        let bodyHtml = '';
        if (q.type === 'mc') {
            const keys = Object.keys(q.options);
            const optionsHtml = keys.map((k) => {
                const isSelected = userAnswer === k;
                let extraClass = isSelected ? 'selected' : '';
                return `
                    <div class="option-item ${extraClass}" data-opt="${k}">
                        <span class="option-key">${k}</span>
                        <span>${escapeHtml(q.options[k])}</span>
                    </div>`;
            }).join('');

            let feedbackHtml = '';
            if (state.examMode === 'practice' && userAnswer) {
                const isCorrect = userAnswer === q.answer;
                feedbackHtml = `
                    <div class="practice-feedback">
                        <strong>${isCorrect ? '✅ Jawaban Tepat!' : `❌ Kurang Tepat (Kunci: ${q.answer})`}</strong>
                        <p style="margin-top:0.35rem;">${escapeHtml(q.explanation)}</p>
                    </div>`;
            }

            bodyHtml = `<div class="options-list">${optionsHtml}</div>${feedbackHtml}`;
        } else {
            const rubricHtml = state.examMode === 'practice'
                ? `<div class="practice-feedback">
                       <strong>💡 Rubrik Jawaban Ideal:</strong>
                       <p style="margin-top:0.35rem;">${escapeHtml(q.rubric)}</p>
                   </div>`
                : '';

            bodyHtml = `
                <textarea class="essay-textarea" id="essayInputArea" placeholder="Tuliskan uraian jawaban essay Anda secara jelas dan terstruktur di sini...">${escapeHtml(userAnswer)}</textarea>
                ${rubricHtml}`;
        }

        els.questionSlideTrack.innerHTML = `
            <div class="slide-item ${slideAnimClass}">
                <div class="q-meta-row">
                    <span class="q-pill">${typeLabel}</span>
                    <span class="q-pill topic">${escapeHtml(q.topic)}</span>
                    <span class="q-pill">Level ${escapeHtml(q.level)}</span>
                </div>
                <div class="q-text">${escapeHtml(q.question)}</div>
                ${bodyHtml}
            </div>`;

        // Pasang event listener opsi PG
        if (q.type === 'mc') {
            els.questionSlideTrack.querySelectorAll('.option-item').forEach((optEl) => {
                optEl.addEventListener('click', () => {
                    const chosenKey = optEl.getAttribute('data-opt');
                    state.answers[q.id] = chosenKey;
                    renderQuestionGrid();
                    renderCurrentQuestionSlide();
                });
            });
        } else {
            const textarea = document.getElementById('essayInputArea');
            if (textarea) {
                textarea.addEventListener('input', (e) => {
                    state.answers[q.id] = e.target.value;
                    renderQuestionGrid();
                });
            }
        }

        renderQuestionGrid();
    }

    function goToQuestion(index) {
        if (index < 0 || index >= state.questions.length || index === state.currentIndex) return;
        state.slideDirection = index > state.currentIndex ? 'next' : 'prev';
        state.currentIndex = index;
        renderCurrentQuestionSlide();
    }

    function evaluateExam() {
        const mcQuestions = state.questions.filter(q => q.type === 'mc');
        const essayQuestions = state.questions.filter(q => q.type === 'essay');

        let mcCorrect = 0;
        mcQuestions.forEach((q) => {
            if (state.answers[q.id] === q.answer) {
                mcCorrect += 1;
            }
        });

        let essayScoreTotal = 0;
        const essayAnswersMap = {};

        essayQuestions.forEach((eq) => {
            const ansText = (state.answers[eq.id] || '').trim();
            essayAnswersMap[eq.id] = ansText;

            if (ansText.length > 0) {
                const lower = ansText.toLowerCase();
                const matchedKw = (eq.keywords || []).filter(kw => lower.includes(kw.toLowerCase())).length;
                const lengthFactor = Math.min(1, ansText.length / 75);
                const kwFactor = eq.keywords && eq.keywords.length
                    ? Math.min(1, matchedKw / Math.min(3, eq.keywords.length))
                    : 0.7;
                // Skor per soal essay maksimal 10 poin (total 5 essay = 50 poin jika dihitung terpisah, atau proporsional)
                essayScoreTotal += ((lengthFactor * 0.45 + kwFactor * 0.55) * 10);
            }
        });

        let finalScore = 0;
        let correctCount = mcCorrect;
        let wrongCount = mcQuestions.length - mcCorrect;

        if (essayQuestions.length > 0 && mcQuestions.length > 0) {
            // Bobot PG 70% + Essay 30% (maks 30 poin -> dikonversi ke skala 100)
            const pgPercent = (mcCorrect / mcQuestions.length) * 70;
            const essayMaxPoints = essayQuestions.length * 10;
            const essayPercent = (essayScoreTotal / essayMaxPoints) * 30;
            finalScore = Math.round(pgPercent + essayPercent);
        } else if (mcQuestions.length > 0) {
            finalScore = Math.round((mcCorrect / mcQuestions.length) * 100);
        }

        finalScore = Math.max(0, Math.min(100, finalScore));
        const timeUsedSec = Math.max(1, state.totalDurationSeconds - state.remainingSeconds);

        return {
            studentName: state.student.name,
            studentClass: state.student.studentClass,
            packetId: state.selectedPacketId,
            packetName: window.QUIZ_DATA.PACKETS[state.selectedPacketId].name,
            score: finalScore,
            correctCount,
            wrongCount,
            totalQuestions: state.questions.length,
            timeUsedFormatted: state.examMode === 'practice' ? 'Latihan' : formatDurationHuman(timeUsedSec),
            essayAnswers: essayAnswersMap,
            essayQuestions
        };
    }

    function renderResultView(record) {
        state.lastResultRecord = record;
        const badge = window.StorageAnalytics.getUniqueBadge(record.score);

        els.resStudentName.textContent = record.studentName;
        els.resStudentMeta.textContent = `${record.studentClass} • ${record.packetName}`;
        els.resFinalScore.textContent = record.score;
        els.resUniqueBadgeTitle.textContent = badge.title;
        els.resUniqueDescription.textContent = badge.desc;
        els.resCorrectCount.textContent = record.correctCount;
        els.resWrongCount.textContent = record.wrongCount;
        els.resTimeUsed.textContent = record.timeUsedFormatted;

        const essayQuestions = state.questions.filter(q => q.type === 'essay');
        if (!essayQuestions.length) {
            els.essayReviewList.innerHTML = `
                <p style="color:var(--text-muted);font-size:0.92rem;">
                    Paket yang Anda kerjakan adalah paket Pilihan Ganda murni (${record.totalQuestions} soal).
                </p>`;
        } else {
            els.essayReviewList.innerHTML = essayQuestions.map((eq) => {
                const studentAns = (state.answers[eq.id] || '').trim() || '(Tidak dijawab)';
                return `
                    <div class="essay-review-item">
                        <div class="q-meta-row" style="margin-bottom:0.45rem;">
                            <span class="q-pill">Essay No. ${eq.number}</span>
                            <span class="q-pill topic">${escapeHtml(eq.topic)}</span>
                        </div>
                        <p style="font-weight:700;margin-bottom:0.4rem;">${escapeHtml(eq.question)}</p>
                        <p style="font-size:0.9rem;"><strong>Jawaban Anda:</strong> ${escapeHtml(studentAns)}</p>
                        <div class="rubric-box">
                            <strong>Rubrik / Kunci Ideal:</strong> ${escapeHtml(eq.rubric)}
                        </div>
                    </div>`;
            }).join('');
        }

        switchView('secResult');
    }

    function finishExam() {
        stopTimer();
        const evalResult = evaluateExam();
        const savedRecord = window.StorageAnalytics.saveExamResult(evalResult);
        renderQuickStats();
        renderResultView(savedRecord || evalResult);
    }

    // Public API (`window.QuizApp`)
    const QuizApp = {
        init: function () {
            cacheElements();
            const savedProfile = window.StorageAnalytics.getStudentProfile();
            if (savedProfile.name && els.studentName) els.studentName.value = savedProfile.name;
            if (savedProfile.studentClass && els.studentClass) els.studentClass.value = savedProfile.studentClass;
            if (savedProfile.mode && els.examMode) els.examMode.value = savedProfile.mode;

            syncPacketUI();
            renderQuickStats();

            document.addEventListener('click', (e) => {
                if (els.kebabDropdown && !e.target.closest('.kebab-wrapper')) {
                    els.kebabDropdown.classList.remove('show');
                }
            });
        },

        navigateToDashboard: function () {
            stopTimer();
            renderQuickStats();
            switchView('secDashboard');
        },

        startExam: function (event) {
            if (event) event.preventDefault();
            const name = (els.studentName.value || '').trim();
            const studentClass = (els.studentClass.value || '').trim();
            const mode = els.examMode.value || 'exam';

            if (!name || !studentClass) {
                alert('Mohon lengkapi Nama dan Kelas terlebih dahulu.');
                return;
            }

            state.student = { name, studentClass };
            state.examMode = mode;
            window.StorageAnalytics.saveStudentProfile(name, studentClass, mode);

            const packet = window.QUIZ_DATA.PACKETS[state.selectedPacketId] || window.QUIZ_DATA.PACKETS.utama;
            state.questions = packet.questions.slice();
            state.currentIndex = 0;
            state.answers = {};
            state.doubts = {};
            state.slideDirection = 'next';

            switchView('secExam');
            renderCurrentQuestionSlide();
            startTimer();
        },

        nextSlide: function () {
            if (state.currentIndex < state.questions.length - 1) {
                goToQuestion(state.currentIndex + 1);
            }
        },

        prevSlide: function () {
            if (state.currentIndex > 0) {
                goToQuestion(state.currentIndex - 1);
            }
        },

        toggleDoubtFlag: function () {
            const q = state.questions[state.currentIndex];
            if (!q) return;
            state.doubts[q.id] = !state.doubts[q.id];
            els.btnDoubtToggle.classList.toggle('flagged', Boolean(state.doubts[q.id]));
            renderQuestionGrid();
        },

        confirmFinishExam: function () {
            const answeredCount = state.questions.filter((q) => {
                const a = state.answers[q.id];
                return typeof a === 'string' && a.trim().length > 0;
            }).length;

            const unanswered = state.questions.length - answeredCount;
            const msg = unanswered > 0
                ? `Masih ada ${unanswered} soal yang belum terjawab. Yakin ingin mengumpulkan ujian sekarang?`
                : 'Yakin ingin menyelesaikan dan mengumpulkan hasil ujian sekarang?';

            if (confirm(msg)) {
                finishExam();
            }
        },

        resetCurrentQuiz: function () {
            closeKebabMenu();
            if (state.currentView !== 'secExam') {
                alert('Tidak ada sesi ujian aktif yang sedang berjalan.');
                return;
            }
            if (confirm('Reset semua jawaban dan mulai ulang paket soal ini?')) {
                state.currentIndex = 0;
                state.answers = {};
                state.doubts = {};
                state.slideDirection = 'prev';
                renderCurrentQuestionSlide();
                startTimer();
            }
        },

        toggleKebabMenu: function (event) {
            if (event) event.stopPropagation();
            if (els.kebabDropdown) {
                els.kebabDropdown.classList.toggle('show');
            }
        },

        toggleTheme: function () {
            document.body.classList.toggle('dark-theme');
            const isDark = document.body.classList.contains('dark-theme');
            const icon = document.querySelector('#btnThemeToggle i');
            if (icon) {
                icon.className = isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
            }
        },

        toggleFontSize: function () {
            state.fontScaleIndex = (state.fontScaleIndex + 1) % state.fontScales.length;
            const scale = state.fontScales[state.fontScaleIndex];
            document.documentElement.style.setProperty('--font-scale', String(scale));
        },

        showPacketModal: function () {
            closeKebabMenu();
            if (!els.packetOptionList) return;

            els.packetOptionList.innerHTML = window.QUIZ_DATA.PACKET_ORDER.map((pid) => {
                const pkt = window.QUIZ_DATA.PACKETS[pid];
                const isSelected = pid === state.selectedPacketId;
                const mins = Math.round((pkt.durationSeconds || 3600) / 60);
                return `
                    <div class="packet-card-option ${isSelected ? 'selected' : ''}" onclick="QuizApp.selectPacket('${pkt.id}')">
                        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
                            <strong>${escapeHtml(pkt.name)}</strong>
                            <span class="badge">${escapeHtml(pkt.difficulty)}</span>
                        </div>
                        <p style="font-size:0.84rem;color:var(--text-muted);margin-top:0.35rem;">${escapeHtml(pkt.description)}</p>
                        <small style="display:block;margin-top:0.45rem;font-weight:700;color:var(--primary);">
                            ${pkt.questions.length} Soal • Estimasi ${mins} Menit
                        </small>
                    </div>`;
            }).join('');

            openModal('modalPacketSelect');
        },

        selectPacket: function (packetId) {
            if (!window.QUIZ_DATA.PACKETS[packetId]) return;
            state.selectedPacketId = packetId;
            syncPacketUI();
            closeModal('modalPacketSelect');

            if (state.currentView === 'secExam') {
                if (confirm('Pindah ke paket soal terpilih dan mulai ulang sesi ujian?')) {
                    const pkt = window.QUIZ_DATA.PACKETS[packetId];
                    state.questions = pkt.questions.slice();
                    state.currentIndex = 0;
                    state.answers = {};
                    state.doubts = {};
                    renderCurrentQuestionSlide();
                    startTimer();
                }
            }
        },

        showKisiKisi: function () {
            closeKebabMenu();
            openModal('modalKisiKisi');
        },

        showHistoryModal: function () {
            closeKebabMenu();
            if (!els.fullHistoryList) return;
            const history = window.StorageAnalytics.getExamHistory();

            if (!history.length) {
                els.fullHistoryList.innerHTML = `
                    <div class="empty-state">
                        <i class="fa-solid fa-folder-open"></i>
                        <p>Belum ada riwayat tes yang tersimpan.</p>
                    </div>`;
            } else {
                els.fullHistoryList.innerHTML = history.map((rec) => `
                    <div class="essay-review-item">
                        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
                            <strong>${escapeHtml(rec.studentName)} (${escapeHtml(rec.studentClass)})</strong>
                            <span class="badge">Skor: ${rec.score}</span>
                        </div>
                        <div style="font-size:0.84rem;color:var(--text-muted);margin-top:0.25rem;">
                            ${escapeHtml(rec.packetName)} • ${escapeHtml(rec.date)} • Waktu: ${escapeHtml(rec.timeUsedFormatted)}
                        </div>
                        <div style="font-size:0.84rem;font-weight:700;color:var(--primary);margin-top:0.3rem;">
                            ${escapeHtml(rec.badgeTitle)}
                        </div>
                    </div>`).join('');
            }

            openModal('modalHistory');
        },

        clearHistoryData: function () {
            if (confirm('Hapus seluruh riwayat tes siswa secara permanen?')) {
                window.StorageAnalytics.clearExamHistory();
                renderQuickStats();
                this.showHistoryModal();
            }
        },

        copyShareText: function () {
            if (!state.lastResultRecord) return;
            const text = window.StorageAnalytics.generateShareText(state.lastResultRecord);
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text).then(() => {
                    alert('Teks status WA / Instagram Story berhasil disalin ke clipboard!');
                }).catch(() => {
                    fallbackCopyText(text);
                });
            } else {
                fallbackCopyText(text);
            }
        },

        downloadResultCard: function () {
            window.print();
        },

        closeModal: function (modalId) {
            closeModal(modalId);
        }
    };

    function openModal(id) {
        const m = document.getElementById(id);
        if (m) m.classList.add('show');
    }

    function closeModal(id) {
        const m = document.getElementById(id);
        if (m) m.classList.remove('show');
    }

    function closeKebabMenu() {
        if (els.kebabDropdown) {
            els.kebabDropdown.classList.remove('show');
        }
    }

    function fallbackCopyText(text) {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        alert('Teks status berhasil disalin!');
    }

    window.QuizApp = QuizApp;
    document.addEventListener('DOMContentLoaded', () => QuizApp.init());

})(window, document);
