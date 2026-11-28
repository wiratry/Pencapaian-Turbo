/* ==========================================================================
   PAS IPS Kelas 9 — Storage, History, & Social Media Analytics Engine
   Backend Simulasi: State Management, LocalStorage, Analytics & Share Card
   ========================================================================== */

(function (window) {
    'use strict';

    const STORAGE_KEYS = {
        STUDENT_INFO: 'pas_ips_student_info',
        EXAM_HISTORY: 'pas_ips_exam_history',
        APP_THEME: 'pas_ips_theme',
        FONT_SCALE: 'pas_ips_font_scale'
    };

    /**
     * Julukan Unik berdasarkan Rentang Nilai & Karakteristik Jawaban
     */
    const UNIQUE_BADGES = [
        {
            minScore: 90,
            title: '🏆 Master Strategis IPS Abad 21',
            desc: 'Luar biasa! Pemahaman kritis pada materi modernisasi, globalisasi, dan literasi finansial sangat sempurna!'
        },
        {
            minScore: 80,
            title: '🌟 Analis Ekonomi & Budaya Muda',
            desc: 'Sangat baik! Memiliki penguasaan materi yang kuat pada transaksi digital dan kearifan lokal.'
        },
        {
            minScore: 70,
            title: '💡 Cendekiawan IPS Adaptif',
            desc: 'Bagus! Mampu menghubungkan konsep perubahan sosial dengan tantangan finansial modern.'
        },
        {
            minScore: 60,
            title: '📘 Pejuang Literasi Finansial',
            desc: 'Cukup baik. Tingkatkan lagi analisis pada materi lembaga keuangan dan interaksi digital.'
        },
        {
            minScore: 0,
            title: '🌱 Pembelajar Tangguh IPS',
            desc: 'Jangan berkecil hati! Pelajari kembali kisi-kisi dan pembahasan untuk meraih nilai maksimal.'
        }
    ];

    const StorageAnalytics = {
        /**
         * Menyimpan Profil Siswa Aktif
         */
        saveStudentProfile: function (name, studentClass, mode) {
            const profile = { name, studentClass, mode, updatedAt: new Date().toISOString() };
            try {
                localStorage.setItem(STORAGE_KEYS.STUDENT_INFO, JSON.stringify(profile));
            } catch (e) {
                console.warn('LocalStorage error:', e);
            }
            return profile;
        },

        /**
         * Mengambil Profil Siswa yang Tersimpan
         */
        getStudentProfile: function () {
            try {
                const data = localStorage.getItem(STORAGE_KEYS.STUDENT_INFO);
                return data ? JSON.parse(data) : { name: '', studentClass: '', mode: 'exam' };
            } catch (e) {
                return { name: '', studentClass: '', mode: 'exam' };
            }
        },

        /**
         * Menentukan Julukan Unik Berdasarkan Skor
         */
        getUniqueBadge: function (score) {
            return UNIQUE_BADGES.find(b => score >= b.minScore) || UNIQUE_BADGES[UNIQUE_BADGES.length - 1];
        },

        /**
         * Menyimpan Hasil Tes ke Riwayat (History Log)
         */
        saveExamResult: function (resultData) {
            try {
                const history = this.getExamHistory();
                const badge = this.getUniqueBadge(resultData.score);
                
                const record = {
                    id: 'REC-' + Date.now(),
                    date: new Date().toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' }),
                    studentName: resultData.studentName,
                    studentClass: resultData.studentClass,
                    packetId: resultData.packetId,
                    packetName: resultData.packetName,
                    score: resultData.score,
                    correctCount: resultData.correctCount,
                    wrongCount: resultData.wrongCount,
                    totalQuestions: resultData.totalQuestions,
                    timeUsedFormatted: resultData.timeUsedFormatted,
                    badgeTitle: badge.title,
                    badgeDesc: badge.desc,
                    essayAnswers: resultData.essayAnswers || {}
                };

                history.unshift(record); // Tambahkan ke paling atas
                // Simpan maksimal 30 riwayat terakhir untuk efisiensi memori
                localStorage.setItem(STORAGE_KEYS.EXAM_HISTORY, JSON.stringify(history.slice(0, 30)));
                return record;
            } catch (e) {
                console.error('Gagal menyimpan riwayat ujian:', e);
                return null;
            }
        },

        /**
         * Mengambil Semua Riwayat Ujian Siswa
         */
        getExamHistory: function () {
            try {
                const data = localStorage.getItem(STORAGE_KEYS.EXAM_HISTORY);
                return data ? JSON.parse(data) : [];
            } catch (e) {
                return [];
            }
        },

        /**
         * Menghapus Seluruh Riwayat Ujian
         */
        clearExamHistory: function () {
            try {
                localStorage.removeItem(STORAGE_KEYS.EXAM_HISTORY);
                return true;
            } catch (e) {
                return false;
            }
        },

        /**
         * Generate Teks Ringkas yang Estetik untuk Status WA / Instagram Story
         */
        generateShareText: function (record) {
            return `🎓 *HASIL UJIAN PAS IPS KELAS 9* 🎓\n` +
                   `----------------------------------------\n` +
                   `👤 *Nama:* ${record.studentName} (${record.studentClass})\n` +
                   `📚 *Paket:* ${record.packetName}\n` +
                   `💯 *Skor Akhir:* ${record.score} / 100\n` +
                   `✅ *Benar:* ${record.correctCount} | ❌ *Salah:* ${record.wrongCount}\n` +
                   `⏱️ *Waktu Pengerjaan:* ${record.timeUsedFormatted}\n` +
                   `🏅 *Julukan:* ${record.badgeTitle}\n` +
                   `💬 "${record.badgeDesc}"\n` +
                   `----------------------------------------\n` +
                   `🔥 *Tahun Pelajaran 2026/2027 — Verified Test Result*`;
        }
    };

    window.StorageAnalytics = StorageAnalytics;

})(window);
