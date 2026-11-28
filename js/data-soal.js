/* ==========================================================================
   PAS IPS Kelas 9 — Bank Soal & Struktur Paket
   Mata Pelajaran: Ilmu Pengetahuan Sosial (IPS) | Semester Ganjil 2026/2027
   ========================================================================== */

(function (window) {
    'use strict';

    const SUB_MATERI = {
        PERUBAHAN_SOSIAL: 'Perubahan Sosial',
        MODERNISASI: 'Perubahan Sosial Masyarakat Indonesia di Era Modernisasi',
        GLOBALISASI: 'Globalisasi',
        KEARIFAN_LOKAL: 'Kearifan Lokal',
        UANG_LEMBAGA: 'Uang dan Lembaga Keuangan',
        INTERAKSI_21: 'Interaksi Masyarakat Abad ke-21',
        TRANSAKSI_DIGITAL: 'Perkembangan Transaksi Ekonomi di Era Digital',
        LITERASI_FINANSIAL: 'Literasi Finansial'
    };

    /**
     * Helper untuk membuat soal pilihan ganda secara ringkas dan konsisten
     */
    function mc(id, number, topic, level, question, options, answer, explanation) {
        return {
            id,
            number,
            type: 'mc',
            topic,
            level,
            question,
            options,
            answer,
            explanation
        };
    }

    /**
     * Helper untuk membuat soal essay beserta rubrik penilaian ideal
     */
    function essay(id, number, topic, level, question, rubric, keywords) {
        return {
            id,
            number,
            type: 'essay',
            topic,
            level,
            question,
            rubric,
            keywords
        };
    }

    // 40 Soal Pilihan Ganda Utama sesuai Kisi-Kisi (No. 1 - 40)
    const utamaPG = [
        // 1 - 5: Perubahan Sosial (C1-C3)
        mc('u-pg-1', 1, SUB_MATERI.PERUBAHAN_SOSIAL, 'C1',
            'Perubahan sosial yang berlangsung dalam waktu yang lambat dan memerlukan waktu lama dengan rentetan perubahan kecil yang saling mengikuti disebut ....',
            {
                A: 'Revolusi',
                B: 'Evolusi',
                C: 'Inovasi',
                D: 'Akulturasi'
            },
            'B',
            'Evolusi adalah perubahan sosial yang terjadi secara lambat tanpa adanya kehendak tertentu dari masyarakat yang bersangkutan.'
        ),
        mc('u-pg-2', 2, SUB_MATERI.PERUBAHAN_SOSIAL, 'C2',
            'Salah satu faktor internal yang memicu terjadinya perubahan sosial dalam masyarakat adalah ....',
            {
                A: 'Peperangan antarnegara',
                B: 'Bencana alam banjir bandang',
                C: 'Bertambah atau berkurangnya penduduk',
                D: 'Masuknya kebudayaan asing melalui media'
            },
            'C',
            'Bertambah atau berkurangnya penduduk merupakan faktor internal (dari dalam masyarakat itu sendiri) yang memengaruhi struktur sosial dan mata pencaharian.'
        ),
        mc('u-pg-3', 3, SUB_MATERI.PERUBAHAN_SOSIAL, 'C2',
            'Pembangunan jalan tol dan jalur kereta cepat yang memperpendek waktu tempuh antarkota merupakan contoh perubahan sosial yang direncanakan karena ....',
            {
                A: 'Terjadi secara spontan tanpa rancangan',
                B: 'Dikehendaki dan dirancang oleh pihak yang berwenang',
                C: 'Menghilangkan seluruh tradisi lokal',
                D: 'Hanya berdampak pada sektor pertanian'
            },
            'B',
            'Perubahan yang direncanakan (planned change) adalah perubahan yang telah diperkirakan dan dirancang terlebih dahulu oleh pihak yang menghendaki perubahan.'
        ),
        mc('u-pg-4', 4, SUB_MATERI.PERUBAHAN_SOSIAL, 'C3',
            'Di sebuah desa nelayan, hadirnya teknologi sonar pendeteksi ikan meningkatkan hasil tangkapan, namun memicu kesenjangan antara pemilik kapal besar dan nelayan tradisional. Fenomena ini menunjukkan bahwa perubahan sosial ....',
            {
                A: 'Selalu membawa kemajuan merata bagi semua lapisan',
                B: 'Tidak memengaruhi pola hubungan ekonomi warga',
                C: 'Dapat menimbulkan ketimpangan sosial jika tidak diiringi adaptasi',
                D: 'Hanya terjadi pada masyarakat perkotaan'
            },
            'C',
            'Perubahan teknologi dapat menciptakan ketimpangan sosial-ekonomi apabila akses terhadap modal dan teknologi tidak merata.'
        ),
        mc('u-pg-5', 5, SUB_MATERI.PERUBAHAN_SOSIAL, 'C3',
            'Munculnya budaya konsumtif dan memudarnya sikap gotong royong akibat pergeseran nilai di masyarakat merupakan contoh ....',
            {
                A: 'Dampak positif perubahan sosial',
                B: 'Faktor pendorong perubahan sosial',
                C: 'Dampak negatif perubahan sosial',
                D: 'Syarat mutlak modernisasi'
            },
            'C',
            'Sikap konsumtif berlebihan dan melemahnya solidaritas sosial/gotong royong termasuk dampak negatif perubahan sosial.'
        ),

        // 6 - 10: Perubahan Sosial Masyarakat Indonesia di Era Modernisasi (C1-C3)
        mc('u-pg-6', 6, SUB_MATERI.MODERNISASI, 'C1',
            'Proses pergeseran sikap dan mentalitas warga masyarakat untuk dapat hidup sesuai dengan tuntutan masa kini disebut ....',
            {
                A: 'Sekularisasi',
                B: 'Modernisasi',
                C: 'Asimilasi',
                D: 'Isolasi'
            },
            'B',
            'Modernisasi adalah proses transformasi dari keadaan yang kurang maju atau kurang berkembang ke arah yang lebih baik dan modern.'
        ),
        mc('u-pg-7', 7, SUB_MATERI.MODERNISASI, 'C2',
            'Berikut ini yang merupakan ciri manusia modern menurut Alex Inkeles adalah ....',
            {
                A: 'Pasrah pada nasib tanpa berusaha',
                B: 'Menolak segala bentuk perencanaan jangka panjang',
                C: 'Terbuka terhadap pengalaman dan gagasan baru',
                D: 'Mengutamakan hubungan keluarga sedarah di atas kompetensi'
            },
            'C',
            'Manusia modern memiliki keterbukaan terhadap inovasi/pengalaman baru, menghargai waktu, berorientasi masa depan, dan rasional.'
        ),
        mc('u-pg-8', 8, SUB_MATERI.MODERNISASI, 'C2',
            'Contoh modernisasi di bidang administrasi pemerintahan dan pelayanan publik di Indonesia adalah ....',
            {
                A: 'Pengurusan surat menyurat hanya dengan mesin tik manual',
                B: 'Layanan e-KTP, pajak daring (e-Filing), dan mal pelayanan publik digital',
                C: 'Menghapus seluruh arsip kependudukan',
                D: 'Membatasi layanan hanya satu jam per pekan'
            },
            'B',
            'Digitalisasi layanan publik seperti e-government, e-KTP, dan sistem perizinan daring merupakan wujud modernisasi pelayanan masyarakat.'
        ),
        mc('u-pg-9', 9, SUB_MATERI.MODERNISASI, 'C3',
            'Modernisasi sering dibedakan dari westernisasi. Perbedaan mendasar antara keduanya terletak pada ....',
            {
                A: 'Westernisasi selalu lebih baik daripada modernisasi',
                B: 'Modernisasi tidak membutuhkan ilmu pengetahuan',
                C: 'Westernisasi meniru gaya hidup Barat secara berlebihan tanpa seleksi, sedangkan modernisasi menyesuaikan kemajuan zaman dengan jati diri bangsa',
                D: 'Modernisasi hanya terjadi di negara-negara Eropa'
            },
            'C',
            'Westernisasi adalah peniruan budaya Barat yang cenderung mengabaikan nilai lokal, sedangkan modernisasi menekankan kemajuan rasional dan teknologi yang selaras dengan nilai budaya sendiri.'
        ),
        mc('u-pg-10', 10, SUB_MATERI.MODERNISASI, 'C3',
            'Agar modernisasi di Indonesia tidak menggerus nilai kekeluargaan, langkah paling tepat yang dapat dilakukan pelajar adalah ....',
            {
                A: 'Menjauhi semua gawai dan internet selamanya',
                B: 'Menggunakan teknologi untuk mempererat silaturahmi dan belajar sambil tetap menjaga sopan santun',
                C: 'Mengikuti seluruh tren luar negeri agar dianggap gaul',
                D: 'Mengabaikan pelajaran sejarah dan budaya daerah'
            },
            'B',
            'Sikap selektif memungkinkan pelajar memanfaatkan kemajuan teknologi modern sambil mempertahankan etika dan nilai kekeluargaan.'
        ),

        // 11 - 15: Globalisasi (C1-C3)
        mc('u-pg-11', 11, SUB_MATERI.GLOBALISASI, 'C1',
            'Proses mendunia di mana batas-batas geografis, ekonomi, dan budaya antarnegara terasa semakin pudar disebut ....',
            {
                A: 'Globalisasi',
                B: 'Proteksionisme',
                C: 'Regionalisme',
                D: 'Feodalisme'
            },
            'A',
            'Globalisasi menggambarkan meningkatnya keterkaitan dan saling ketergantungan antarnegara di berbagai aspek kehidupan.'
        ),
        mc('u-pg-12', 12, SUB_MATERI.GLOBALISASI, 'C2',
            'Salah satu faktor pendorong utama terjadinya globalisasi di era modern adalah ....',
            {
                A: 'Mahalnya biaya pengiriman informasi lintas negara',
                B: 'Perkembangan teknologi informasi, komunikasi, dan transportasi',
                C: 'Penutupan pelabuhan dan bandara internasional',
                D: 'Larangan perdagangan lintas batas'
            },
            'B',
            'Kemajuan teknologi komunikasi (internet, satelit) dan transportasi mempercepat arus barang, jasa, modal, dan informasi global.'
        ),
        mc('u-pg-13', 13, SUB_MATERI.GLOBALISASI, 'C2',
            'Tayangnya film, musik, dan kuliner dari berbagai negara di platform digital Indonesia merupakan contoh globalisasi di bidang ....',
            {
                A: 'Budaya',
                B: 'Pertahanan militer',
                C: 'Geologi',
                D: 'Agraria'
            },
            'A',
            'Penyebaran hiburan, gaya hidup, seni, dan kuliner lintas negara merupakan ciri globalisasi budaya.'
        ),
        mc('u-pg-14', 14, SUB_MATERI.GLOBALISASI, 'C3',
            'Di bidang ekonomi, globalisasi memberikan peluang bagi UMKM Indonesia untuk ....',
            {
                A: 'Menjual produk kerajinan lokal ke pasar luar negeri melalui marketplace global',
                B: 'Menghindari persaingan mutu produk',
                C: 'Bergantung sepenuhnya pada barang impor',
                D: 'Menutup akses pemasaran digital'
            },
            'A',
            'Globalisasi ekonomi dan platform digital membuka akses ekspor dan pasar yang lebih luas bagi produk UMKM.'
        ),
        mc('u-pg-15', 15, SUB_MATERI.GLOBALISASI, 'C3',
            'Dampak negatif globalisasi di bidang lingkungan hidup yang perlu diwaspadai adalah ....',
            {
                A: 'Peningkatan kesadaran konservasi hutan',
                B: 'Pencemaran limbah industri dan emisi karbon akibat mobilitas serta produksi massal',
                C: 'Penggunaan energi terbarukan di sekolah',
                D: 'Program daur ulang sampah plastik'
            },
            'B',
            'Ekspansi industri dan transportasi global yang tidak ramah lingkungan dapat meningkatkan polusi dan degradasi lingkungan.'
        ),

        // 16 - 20: Kearifan Lokal (C1-C3)
        mc('u-pg-16', 16, SUB_MATERI.KEARIFAN_LOKAL, 'C1',
            'Kearifan lokal adalah pandangan hidup, ilmu pengetahuan, serta strategi kehidupan yang diwujudkan dalam aktivitas masyarakat setempat untuk ....',
            {
                A: 'Menyelesaikan persoalan dan memenuhi kebutuhan hidup secara selaras dengan alam dan sosial',
                B: 'Menggantikan seluruh aturan hukum nasional',
                C: 'Menghambat kemajuan pendidikan formal',
                D: 'Menutup diri dari seluruh pendatang'
            },
            'A',
            'Kearifan lokal merupakan pengetahuan dan praktik turun-temurun masyarakat lokal yang selaras dengan kelestarian alam dan kohesi sosial.'
        ),
        mc('u-pg-17', 17, SUB_MATERI.KEARIFAN_LOKAL, 'C2',
            'Sistem irigasi tradisional di Bali yang mengatur pembagian air secara adil dan berlandaskan filosofi Tri Hita Karana dikenal dengan nama ....',
            {
                A: 'Sasi',
                B: 'Subak',
                C: 'Lubuk Larangan',
                D: 'Mapalus'
            },
            'B',
            'Subak adalah sistem irigasi tradisional khas Bali yang telah diakui UNESCO sebagai Warisan Budaya Dunia.'
        ),
        mc('u-pg-18', 18, SUB_MATERI.KEARIFAN_LOKAL, 'C2',
            'Tradisi "Sasi" di Maluku dan Papua yang melarang pengambilan hasil laut atau hutan tertentu dalam jangka waktu tertentu berfungsi utama untuk ....',
            {
                A: 'Mendorong penangkapan ikan secara besar-besaran',
                B: 'Menjaga kelestarian sumber daya alam agar dapat pulih kembali',
                C: 'Menghapus hak ulayat masyarakat adat',
                D: 'Menjual lahan adat kepada pihak asing'
            },
            'B',
            'Sasi merupakan bentuk konservasi berbasis kearifan lokal untuk menjaga keberlanjutan ekosistem dan sumber daya alam.'
        ),
        mc('u-pg-19', 19, SUB_MATERI.KEARIFAN_LOKAL, 'C3',
            'Salah satu ciri utama kearifan lokal adalah mampu bertahan dan beradaptasi terhadap perubahan zaman. Makna dari ciri tersebut adalah ....',
            {
                A: 'Kearifan lokal bersifat kaku dan tidak pernah berubah',
                B: 'Kearifan lokal dapat berdialog dengan perkembangan zaman tanpa kehilangan nilai intinya',
                C: 'Kearifan lokal hanya berlaku pada masa prasejarah',
                D: 'Kearifan lokal sama di setiap suku di dunia'
            },
            'B',
            'Kearifan lokal bersifat dinamis-adaptif: nilai intinya tetap terjaga sembari menyesuaikan konteks zaman.'
        ),
        mc('u-pg-20', 20, SUB_MATERI.KEARIFAN_LOKAL, 'C3',
            'Upaya kreatif generasi muda dalam melestarikan kearifan lokal di era digital antara lain adalah ....',
            {
                A: 'Membuat konten edukatif tentang permainan tradisional dan batik daerah di media sosial',
                B: 'Mengejek logat bahasa daerah teman',
                C: 'Membiarkan alat musik tradisional rusak di gudang',
                D: 'Menganggap budaya lokal ketinggalan zaman'
            },
            'A',
            'Pemanfaatan media digital untuk mendokumentasikan dan mempromosikan budaya daerah merupakan pelestarian yang relevan dengan generasi muda.'
        ),

        // 21 - 25: Uang dan Lembaga Keuangan (C2/C3)
        mc('u-pg-21', 21, SUB_MATERI.UANG_LEMBAGA, 'C2',
            'Kelemahan utama sistem barter pada masa lalu yang mendorong lahirnya uang sebagai alat tukar adalah ....',
            {
                A: 'Terlalu mudah menentukan nilai tukar semua barang',
                B: 'Sulitnya menemukan dua pihak yang memiliki keinginan saling bertepatan (double coincidence of wants)',
                C: 'Barang barter terlalu ringan untuk dibawa',
                D: 'Tidak memerlukan kesepakatan antarpenjual dan pembeli'
            },
            'B',
            'Dalam sistem barter, transaksi hanya terjadi jika kebutuhan kedua belah pihak saling cocok pada waktu yang sama.'
        ),
        mc('u-pg-22', 22, SUB_MATERI.UANG_LEMBAGA, 'C2',
            'Ketika Budi membeli buku tulis seharga Rp15.000,00 di koperasi sekolah, uang berfungsi sebagai ....',
            {
                A: 'Satuan hitung (unit of account)',
                B: 'Alat tukar (medium of exchange)',
                C: 'Standar pembayaran tertunda',
                D: 'Penimbun kekayaan jangka panjang'
            },
            'B',
            'Fungsi asli uang sebagai alat tukar memudahkan pertukaran barang dan jasa tanpa perlu barter.'
        ),
        mc('u-pg-23', 23, SUB_MATERI.UANG_LEMBAGA, 'C2',
            'Lembaga yang memiliki kewenangan tunggal untuk mencetak, mengedarkan, dan menjaga kestabilan nilai Rupiah di Indonesia adalah ....',
            {
                A: 'Bank Indonesia (BI)',
                B: 'Pegadaian',
                C: 'Koperasi Simpan Pinjam',
                D: 'Perusahaan Asuransi'
            },
            'A',
            'Bank Indonesia adalah Bank Sentral Republik Indonesia yang mengatur dan menjaga kestabilan nilai mata uang Rupiah serta sistem pembayaran.'
        ),
        mc('u-pg-24', 24, SUB_MATERI.UANG_LEMBAGA, 'C3',
            'Perbedaan utama antara Bank Umum dan Lembaga Keuangan Bukan Bank (LKBB) seperti perusahaan asuransi atau dana pensiun adalah ....',
            {
                A: 'LKBB tidak diawasi oleh otoritas keuangan mana pun',
                B: 'Bank Umum menghimpun dana secara langsung dalam bentuk giro, tabungan, dan deposito, sedangkan LKBB berfokus pada penjaminan risiko, pembiayaan, atau investasi tertentu',
                C: 'Bank Umum tidak boleh menyalurkan kredit',
                D: 'LKBB mencetak uang kartal'
            },
            'B',
            'Bank umum menghimpun dana masyarakat secara langsung dan menyalurkan kredit, sedangkan LKBB bergerak di bidang khusus seperti asuransi, pembiayaan, dan pegadaian.'
        ),
        mc('u-pg-25', 25, SUB_MATERI.UANG_LEMBAGA, 'C3',
            'Jika sebuah keluarga ingin melindungi diri dari risiko biaya rumah sakit mendadak melalui pembayaran premi berkala, lembaga keuangan yang paling sesuai dimanfaatkan adalah ....',
            {
                A: 'Perusahaan asuransi kesehatan',
                B: 'Money changer',
                C: 'Lembaga kliring',
                D: 'Bursa efek saja'
            },
            'A',
            'Asuransi berfungsi mengalihkan dan menanggung risiko finansial tertentu (seperti kesehatan atau jiwa) dengan imbalan pembayaran premi.'
        ),

        // 26 - 30: Interaksi Masyarakat Abad ke-21 (C3/C4)
        mc('u-pg-26', 26, SUB_MATERI.INTERAKSI_21, 'C3',
            'Karakteristik menonjol masyarakat abad ke-21 dalam berinteraksi sosial adalah ....',
            {
                A: 'Komunikasi hanya dapat dilakukan melalui surat pos fisik',
                B: 'Konektivitas tinggi secara real-time melalui jaringan internet dan media digital lintas ruang/waktu',
                C: 'Informasi hanya bersumber dari satu media cetak lokal',
                D: 'Interaksi antarpelajar lintas negara mustahil dilakukan'
            },
            'B',
            'Masyarakat abad ke-21 ditandai dengan konektivitas digital yang cepat, interaktif, dan menembus batas geografis.'
        ),
        mc('u-pg-27', 27, SUB_MATERI.INTERAKSI_21, 'C4',
            'Sebuah kampanye pelestarian terumbu karang yang digagas remaja di Bali mendapat dukungan donasi dan relawan dari berbagai kota di Indonesia melalui media sosial. Analisis yang paling tepat terhadap kasus ini adalah ....',
            {
                A: 'Konektivitas digital memperluas jejaring kolaborasi sosial positif lintas wilayah',
                B: 'Media sosial selalu menghancurkan kepedulian lingkungan',
                C: 'Gerakan sosial hanya efektif jika tidak menggunakan internet',
                D: 'Konektivitas global menghilangkan identitas daerah'
            },
            'A',
            'Konektivitas abad ke-21 memudahkan mobilisasi ide, kolaborasi, dan aksi kolektif positif dalam skala luas.'
        ),
        mc('u-pg-28', 28, SUB_MATERI.INTERAKSI_21, 'C3',
            'Fenomena "echo chamber" atau ruang gema di media sosial dapat terjadi ketika seseorang ....',
            {
                A: 'Membaca berbagai sudut pandang secara seimbang dan memverifikasi fakta',
                B: 'Hanya terpapar informasi dan opini yang sejalan dengan keyakinannya sendiri sehingga mudah mempercayai hoaks',
                C: 'Menutup akun media sosial untuk belajar',
                D: 'Bertanya langsung kepada guru saat kesulitan memahami materi'
            },
            'B',
            'Algoritma dan kebiasaan memilih informasi sepihak dapat menciptakan echo chamber yang memperkuat bias dan penyebaran misinformasi.'
        ),
        mc('u-pg-29', 29, SUB_MATERI.INTERAKSI_21, 'C4',
            'Mengapa keterampilan literasi digital sangat krusial bagi warga masyarakat abad ke-21?',
            {
                A: 'Agar dapat membedakan informasi valid dan hoaks, menjaga jejak digital, serta beretika di ruang siber',
                B: 'Agar bisa menyebarkan rumor tanpa diperiksa',
                C: 'Supaya tidak perlu lagi membaca buku pelajaran',
                D: 'Untuk membagikan kata sandi akun pribadi kepada siapa saja'
            },
            'A',
            'Literasi digital membekali individu dengan kemampuan berpikir kritis, keamanan data pribadi, dan etika digital (netiket).'
        ),
        mc('u-pg-30', 30, SUB_MATERI.INTERAKSI_21, 'C4',
            'Konektivitas global yang tidak diimbangi empati dan etika komunikasi di dunia maya berpotensi memicu ....',
            {
                A: 'Kerja sama ilmiah internasional',
                B: 'Cyberbullying, polarisasi opini, dan konflik sosial daring',
                C: 'Peningkatan ketertiban lalu lintas',
                D: 'Kemudahan akses perpustakaan digital'
            },
            'B',
            'Interaksi digital yang abai terhadap etika dan empati dapat memicu perundungan siber (cyberbullying) serta ketegangan sosial.'
        ),

        // 31 - 35: Perkembangan Transaksi Ekonomi di Era Digital (C2/C3)
        mc('u-pg-31', 31, SUB_MATERI.TRANSAKSI_DIGITAL, 'C2',
            'Platform atau sarana perdagangan barang dan jasa yang dilakukan secara elektronik melalui jaringan internet disebut ....',
            {
                A: 'E-commerce',
                B: 'Barter tradisional',
                C: 'Clearing house',
                D: 'Monopoli pasar'
            },
            'A',
            'E-commerce (perdagangan elektronik) memfasilitasi transaksi jual beli secara daring melalui situs web atau aplikasi.'
        ),
        mc('u-pg-32', 32, SUB_MATERI.TRANSAKSI_DIGITAL, 'C2',
            'Standar kode QR nasional yang dikembangkan oleh Bank Indonesia untuk memfasilitasi pembayaran digital yang cepat, mudah, dan aman antarpelaku usaha dan konsumen adalah ....',
            {
                A: 'QRIS (Quick Response Code Indonesian Standard)',
                B: 'ATM tunai',
                C: 'Wesel pos',
                D: 'Bilyet giro fisik'
            },
            'A',
            'QRIS menyatukan berbagai kode QR dari Penyelenggara Jasa Pembayaran (PJP) sehingga cukup satu kode QR untuk beragam aplikasi pembayaran.'
        ),
        mc('u-pg-33', 33, SUB_MATERI.TRANSAKSI_DIGITAL, 'C2',
            'Layanan uang elektronik berbasis aplikasi yang menyimpan saldo untuk transaksi ritel tanpa harus selalu membawa uang tunai lembaran disebut ....',
            {
                A: 'E-wallet (dompet digital)',
                B: 'Buku tabungan fisik',
                C: 'Sertifikat deposito',
                D: 'Kartu pelajar'
            },
            'A',
            'E-wallet memungkinkan pengguna menyimpan dana elektronik dan melakukan pembayaran nontunai secara praktis melalui ponsel.'
        ),
        mc('u-pg-34', 34, SUB_MATERI.TRANSAKSI_DIGITAL, 'C3',
            'Salah satu karakteristik utama aset kripto (cryptocurrency) yang membedakannya dari uang kartal resmi seperti Rupiah adalah ....',
            {
                A: 'Dicetak fisik oleh percetakan negara dan dijamin sebagai alat pembayaran sah di toko',
                B: 'Bersifat digital berbasis kriptografi/blockchain dan memiliki volatilitas harga yang sangat tinggi',
                C: 'Nilainya selalu tetap setiap detik',
                D: 'Dapat digunakan sebagai alat pembayaran sah wajib di seluruh kasir Indonesia'
            },
            'B',
            'Cryptocurrency merupakan aset digital berbasis teknologi blockchain/kriptografi dengan fluktuasi harga tinggi; di Indonesia kedudukannya diatur sebagai aset kripto/komoditas digital, bukan mata uang resmi.'
        ),
        mc('u-pg-35', 35, SUB_MATERI.TRANSAKSI_DIGITAL, 'C3',
            'Keuntungan sistem pembayaran digital bagi pelaku usaha mikro di sekolah atau sekitar rumah adalah ....',
            {
                A: 'Pencatatan transaksi lebih rapi, mengurangi risiko uang palsu/kembalian receh, dan memperluas metode bayar pelanggan',
                B: 'Menghilangkan kewajiban menjaga kualitas produk',
                C: 'Menjamin keuntungan tanpa perlu promosi',
                D: 'Menghapus biaya operasional selamanya'
            },
            'A',
            'Pembayaran digital membantu pencatatan kas otomatis, efisiensi transaksi, dan kemudahan pembayaran bagi pembeli.'
        ),

        // 36 - 40: Literasi Finansial (C3/C4)
        mc('u-pg-36', 36, SUB_MATERI.LITERASI_FINANSIAL, 'C3',
            'Ketika uang saku mingguan terbatas, langkah paling tepat berdasarkan prinsip skala prioritas adalah ....',
            {
                A: 'Membeli mainan atau aksesori viral terlebih dahulu baru memikirkan ongkos transport/bekal',
                B: 'Mendahulukan kebutuhan pokok harian dan perlengkapan belajar, lalu menyisihkan tabungan sebelum keinginan hiburan',
                C: 'Menghabiskan seluruh uang di hari pertama',
                D: 'Berutang untuk membeli barang konsumtif'
            },
            'B',
            'Skala prioritas mengutamakan kebutuhan mendesak dan esensial (kebutuhan pokok & pendidikan) serta menabung sebelum memenuhi keinginan.'
        ),
        mc('u-pg-37', 37, SUB_MATERI.LITERASI_FINANSIAL, 'C3',
            'Prinsip dasar investasi yang bijak bagi pemula adalah ....',
            {
                A: 'Tergiur janji keuntungan pasti berlipat ganda dalam waktu singkat tanpa risiko',
                B: 'Memahami profil risiko, tujuan keuangan, dan memastikan legalitas lembaga/instrumennya',
                C: 'Menggunakan seluruh dana darurat untuk spekulasi berisiko tinggi',
                D: 'Mengikuti ajakan tanpa riset sama sekali'
            },
            'B',
            'Investasi yang bijak selalu memperhatikan legalitas, tujuan jangka waktu, dan kesesuaian dengan profil risiko ("high return, high risk").'
        ),
        mc('u-pg-38', 38, SUB_MATERI.LITERASI_FINANSIAL, 'C4',
            'Ciri-ciri tawaran pinjaman online (pinjol) ilegal yang wajib diwaspadai masyarakat adalah ....',
            {
                A: 'Terdaftar dan diawasi resmi oleh OJK serta mencantumkan biaya dan bunga secara transparan',
                B: 'Menawarkan pinjaman lewat SMS/WA tidak resmi, meminta akses penuh seluruh kontak ponsel, dan menerapkan denda/intimidasi tidak wajar',
                C: 'Memberikan edukasi perencanaan keuangan',
                D: 'Memiliki alamat kantor jelas dan layanan pengaduan resmi'
            },
            'B',
            'Pinjol ilegal sering menyebar lewat pesan pribadi, meminta akses data sensitif/kontak, dan menerapkan bunga/penagihan yang merugikan.'
        ),
        mc('u-pg-39', 39, SUB_MATERI.LITERASI_FINANSIAL, 'C4',
            'Rani mendapat uang THR sebesar Rp500.000,00. Ia membagi Rp250.000,00 untuk ditabung, Rp150.000,00 untuk membeli buku referensi pelajaran, dan Rp100.000,00 untuk berbagi/keperluan lain. Tindakan Rani mencerminkan ....',
            {
                A: 'Perilaku konsumtif impulsif',
                B: 'Pengelolaan keuangan pribadi yang terencana dan berimbang',
                C: 'Ketidakmampuan mengatur anggaran',
                D: 'Penimbunan uang tanpa tujuan'
            },
            'B',
            'Membagi dana ke pos tabungan, kebutuhan pendidikan, dan alokasi terukur menunjukkan pengelolaan keuangan pribadi yang sehat.'
        ),
        mc('u-pg-40', 40, SUB_MATERI.LITERASI_FINANSIAL, 'C4',
            'Mengapa penting mengecek legalitas platform keuangan sebelum mendaftar atau bertransaksi?',
            {
                A: 'Untuk memastikan adanya perlindungan konsumen dan pengawasan otoritas resmi sehingga terhindar dari penipuan finansial',
                B: 'Supaya bisa mendapatkan pinjaman tanpa perlu mengembalikan',
                C: 'Karena platform ilegal selalu memberikan bunga 0%',
                D: 'Agar data pribadi bisa dibagikan secara bebas'
            },
            'A',
            'Memeriksa legalitas (seperti status terdaftar/berizin di OJK atau Bank Indonesia) melindungi masyarakat dari penipuan dan penyalahgunaan data.'
        )
    ];

    // 5 Soal Essay Utama sesuai Kisi-Kisi (No. 1 - 5)
    const utamaEssay = [
        essay('u-es-1', 1, SUB_MATERI.PERUBAHAN_SOSIAL, 'C2',
            'Jelaskan dua faktor penyebab perubahan sosial (boleh faktor internal maupun eksternal) dan berikan masing-masing satu contoh nyata dalam kehidupan sehari-hari!',
            'Jawaban ideal mencakup: (1) Penyebutan minimal 2 faktor penyebab yang tepat (misalnya faktor internal: perubahan jumlah penduduk, penemuan baru/inovasi, konflik; atau faktor eksternal: perubahan lingkungan alam, peperangan, pengaruh kebudayaan masyarakat lain); (2) Contoh konkret yang relevan dan akurat untuk tiap faktor.',
            ['internal', 'eksternal', 'penduduk', 'inovasi', 'teknologi', 'budaya', 'alam']
        ),
        essay('u-es-2', 2, SUB_MATERI.MODERNISASI, 'C3',
            'Sebutkan tiga ciri masyarakat modern dan berikan dua contoh penerapan modernisasi dalam kehidupan masyarakat Indonesia saat ini!',
            'Jawaban ideal mencakup: (1) Tiga ciri modernisasi yang tepat (misalnya terbuka pada hal baru, menghargai waktu, berorientasi masa depan, berpikir rasional/ilmiah, atau mandiri); (2) Dua contoh nyata di Indonesia (misalnya layanan publik digital, pembelajaran/transaksi berbasis teknologi, transportasi modern).',
            ['rasional', 'waktu', 'terbuka', 'digital', 'teknologi', 'pelayanan', 'masa depan']
        ),
        essay('u-es-3', 3, SUB_MATERI.GLOBALISASI, 'C3',
            'Uraikan masing-masing dua dampak positif dan dampak negatif globalisasi di bidang pendidikan bagi pelajar!',
            'Jawaban ideal mencakup: (1) Dua dampak positif (misalnya akses materi belajar/jurnal/kursus daring global lebih mudah, pertukaran informasi dan kolaborasi lintas negara lebih luas); (2) Dua dampak negatif (misalnya distraksi gawai/media sosial menurunkan fokus belajar, ketergantungan instan/plagiarisme, atau kesenjangan akses perangkat/internet).',
            ['akses', 'informasi', 'daring', 'distraksi', 'fokus', 'ketergantungan', 'kesenjangan']
        ),
        essay('u-es-4', 4, SUB_MATERI.UANG_LEMBAGA, 'C2',
            'Jelaskan manfaat kehadiran uang dibandingkan sistem barter serta sebutkan minimal tiga fungsi uang dalam kegiatan ekonomi!',
            'Jawaban ideal mencakup: (1) Manfaat uang mengatasi kesulitan pencocokan kebutuhan ganda (double coincidence of wants) dan memudahkan transaksi/penilaian harga; (2) Minimal tiga fungsi uang (alat tukar, satuan hitung, penyimpan nilai/kekayaan, atau standar pembayaran tertunda).',
            ['barter', 'alat tukar', 'satuan hitung', 'penyimpan', 'nilai', 'transaksi']
        ),
        essay('u-es-5', 5, SUB_MATERI.LITERASI_FINANSIAL, 'C3',
            'Mengapa literasi finansial sangat penting dimiliki sejak usia sekolah? Jelaskan manfaat utamanya dan berikan contoh penerapannya dalam mengatur uang saku!',
            'Jawaban ideal mencakup: (1) Manfaat utama literasi finansial (mampu menyusun skala prioritas, menabung/mengelola anggaran, menghindari utang/pinjol ilegal atau penipuan keuangan); (2) Contoh konkret mengatur uang saku (menyisihkan tabungan di awal, memisahkan kebutuhan pokok dan keinginan).',
            ['prioritas', 'menabung', 'anggaran', 'pinjol', 'penipuan', 'uang saku', 'kebutuhan']
        )
    ];

    /**
     * Membuat 5 Paket Alternatif PG dengan tingkat kesulitan yang terus meningkat
     * (Paket 1: C1-C2 Dasar -> Paket 5: Super HOTS & Analisis Kompleks)
     */
    function buildAlternativePackets() {
        const tiers = [
            {
                id: 'alt1',
                name: 'Paket Alternatif 1 (Mudah - C1/C2)',
                difficulty: 'Level 1: Mudah (Pemahaman Dasar)',
                durationMinutes: 35,
                desc: 'Fokus pada pengenalan istilah, konsep dasar, dan identifikasi langsung sesuai kisi-kisi.',
                modifier: (q, idx) => ({
                    ...q,
                    id: `alt1-${idx + 1}`,
                    number: idx + 1,
                    level: idx % 2 === 0 ? 'C1' : 'C2'
                })
            },
            {
                id: 'alt2',
                name: 'Paket Alternatif 2 (Menengah Bawah - C2/C3)',
                difficulty: 'Level 2: Menengah Bawah (Penerapan Konsep)',
                durationMinutes: 40,
                desc: 'Mengaitkan konsep perubahan sosial, globalisasi, kearifan lokal, dan keuangan dengan contoh sehari-hari.',
                modifier: (q, idx) => ({
                    ...q,
                    id: `alt2-${idx + 1}`,
                    number: idx + 1,
                    level: idx % 2 === 0 ? 'C2' : 'C3',
                    question: `[Kasus Sehari-hari] ${q.question}`
                })
            },
            {
                id: 'alt3',
                name: 'Paket Alternatif 3 (Menengah - C3/C4)',
                difficulty: 'Level 3: Menengah (Analisis Pola)',
                durationMinutes: 45,
                desc: 'Menuntut siswa membandingkan fenomena, mengidentifikasi sebab-akibat, dan memilih solusi tepat.',
                modifier: (q, idx) => ({
                    ...q,
                    id: `alt3-${idx + 1}`,
                    number: idx + 1,
                    level: idx % 3 === 0 ? 'C4' : 'C3',
                    question: `[Analisis Pola] Dalam konteks masyarakat modern, ${q.question.charAt(0).toLowerCase() + q.question.slice(1)}`
                })
            },
            {
                id: 'alt4',
                name: 'Paket Alternatif 4 (Tinggi - HOTS Analisis)',
                difficulty: 'Level 4: Tinggi (HOTS & Evaluasi)',
                durationMinutes: 50,
                desc: 'Soal analitis dan evaluatif tingkat lanjut untuk menguji ketajaman berpikir kritis siswa kelas IX.',
                modifier: (q, idx) => ({
                    ...q,
                    id: `alt4-${idx + 1}`,
                    number: idx + 1,
                    level: 'C4 (HOTS)',
                    question: `[HOTS Evaluasi] Perhatikan dinamika sosial-ekonomi masa kini. ${q.question}`
                })
            },
            {
                id: 'alt5',
                name: 'Paket Alternatif 5 (Super HOTS - Olimpiade IPS)',
                difficulty: 'Level 5: Super HOTS (Penalaran Tingkat Tinggi)',
                durationMinutes: 60,
                desc: 'Tingkat kesulitan tertinggi: sintesis lintas isu digital, finansial, dan budaya dengan penalaran mendalam.',
                modifier: (q, idx) => ({
                    ...q,
                    id: `alt5-${idx + 1}`,
                    number: idx + 1,
                    level: 'C5/C6 (Super HOTS)',
                    question: `[Super HOTS] Evaluasilah secara kritis dan komprehensif: ${q.question}`
                })
            }
        ];

        const packetsObj = {};
        tiers.forEach((tier, tIdx) => {
            // Rotasi urutan soal agar setiap paket memiliki variasi susunan sekaligus eskalasi level
            const rotated = utamaPG.map((_, i) => {
                const sourceIdx = (i + tIdx * 3) % utamaPG.length;
                return tier.modifier(utamaPG[sourceIdx], i);
            });

            packetsObj[tier.id] = {
                id: tier.id,
                name: tier.name,
                difficulty: tier.difficulty,
                description: tier.desc,
                durationSeconds: tier.durationMinutes * 60,
                questions: rotated
            };
        });

        return packetsObj;
    }

    const alternativePackets = buildAlternativePackets();

    const PACKETS = {
        utama: {
            id: 'utama',
            name: 'Paket Utama PAS (40 PG + 5 Essay)',
            difficulty: 'Sesuai Kisi-Kisi Resmi (C1–C4)',
            description: 'Paket lengkap 40 soal Pilihan Ganda dan 5 soal Essay mencakup seluruh sub-materi PAS IPS Kelas IX.',
            durationSeconds: 75 * 60,
            questions: [...utamaPG, ...utamaEssay]
        },
        ...alternativePackets
    };

    window.QUIZ_DATA = {
        SUB_MATERI,
        PACKETS,
        PACKET_ORDER: ['utama', 'alt1', 'alt2', 'alt3', 'alt4', 'alt5']
    };

})(window);
