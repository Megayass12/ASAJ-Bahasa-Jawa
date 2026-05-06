// ================================================================
// TRY OUT ASAJ – BASA JAWA KELAS 6 SD
// Materi: Unggah-ungguh Basa, Aksara Jawa, Tembang Macapat,
//         Geguritan, Wayang, Paribasan, Wacana, Tata Basa
// ================================================================

const questions = [

  // ══ UNGGAH-UNGGUH BASA (Tingkat Tutur) ══════════════════════

  {
    topic: "Unggah-ungguh Basa",
    text: 'Tembung "mangan" ing basa krama alus dadi ...',
    options: ["Nedha", "Mangan", "Dahar", "Ngunjuk"],
    answer: 2,
    explanation: 'Tembung "mangan" (makan) ing unggah-ungguh basa:\n• Ngoko: mangan\n• Krama: nedha\n• Krama inggil/alus: dahar\n\nKrama inggil digunakake kanggo ngurmati wong sing luwih tuwa utawa sing diajeni.'
  },
  {
    topic: "Unggah-ungguh Basa",
    text: 'Ukara sing bener miturut unggah-ungguh nalika ngomong marang bapak/ibu guru yaiku ...',
    options: [
      "Pak Guru, aku arep takon.",
      "Pak Guru, kula badhe nyuwun pirsa.",
      "Pak Guru, aku mau takon.",
      "Bapak Guru, aku pengin ngerti."
    ],
    answer: 1,
    explanation: 'Nalika ngomong marang guru (wong sing luwih tuwa), kudu nggunakake basa krama.\n• "kula" = aku (krama)\n• "badhe" = arep (krama)\n• "nyuwun pirsa" = takon (krama inggil)\n\nUkara sing bener: "Pak Guru, kula badhe nyuwun pirsa."'
  },
  {
    topic: "Unggah-ungguh Basa",
    text: 'Tembung "turu" ing basa krama inggil dadi ...',
    options: ["Tilem", "Sare", "Siram", "Lenggah"],
    answer: 1,
    explanation: 'Tembung "turu" (tidur) owahan unggah-ungguhe:\n• Ngoko: turu\n• Krama: tilem\n• Krama inggil: sare\n\nKrama inggil "sare" digunakake nalika ngomong bab tindak-tanduke wong sing diajeni.'
  },
  {
    topic: "Unggah-ungguh Basa",
    text: 'Tembung "omah" ing basa krama inggil dadi ...',
    options: ["Griya", "Dalem", "Wisma", "Gubug"],
    answer: 1,
    explanation: 'Tembung "omah" (rumah) owahane:\n• Ngoko: omah\n• Krama: griya\n• Krama inggil: dalem\n\n"Dalem" digunakake kanggo nyebut omahe wong sing diajeni. Contoh: "Bapak Guru, dalemipun wonten pundi?"'
  },
  {
    topic: "Unggah-ungguh Basa",
    text: 'Tembung "weruh" ing basa krama inggil dadi ...',
    options: ["Mangertos", "Pirsa", "Ngerti", "Wanuh"],
    answer: 1,
    explanation: 'Tembung "weruh" (tahu/melihat) owahane:\n• Ngoko: weruh\n• Krama: mangertos/pirsa\n• Krama inggil: pirsa\n\nContoh: "Ibu, panjenengan pirsa buku kula?" (Bu, ibu tahu buku saya?)'
  },

  // ══ AKSARA JAWA ═══════════════════════════════════════════════

  {
    topic: "Aksara Jawa",
    text: 'Aksara Jawa "Ha Na Ca Ra Ka" minangka urutan aksara Jawa kang sepisanan. Aksara Jawa cacahe ana ...',
    options: ["20 aksara", "25 aksara", "30 aksara", "26 aksara"],
    answer: 0,
    explanation: 'Aksara Jawa (Hanacaraka) cacahe ana 20 aksara, yaiku:\nHa Na Ca Ra Ka / Da Ta Sa Wa La / Pa Dha Ja Ya Nya / Ma Ga Ba Tha Nga\n\nSaben aksara iku wis duwe swara "a" tanpa sandhangan.'
  },
  {
    topic: "Aksara Jawa",
    text: 'Sandhangan kang digunakake kanggo ngganti swara "i" ing aksara Jawa yaiku ...',
    options: ["Wulu", "Suku", "Taling", "Pepet"],
    answer: 0,
    explanation: 'Sandhangan swara ing aksara Jawa:\n• Wulu (ꦸ) = swara "i"\n• Suku (ꦸ) = swara "u"\n• Taling (◌ꦼ) = swara "e" (seperti pada: "sega")\n• Pepet (ꦼ) = swara "ê" (e pepet)\n• Taling tarung = swara "o"\n\nDadi, kanggo ngganti swara "i" nganggo sandhangan wulu.'
  },
  {
    topic: "Aksara Jawa",
    text: 'Pasangan aksara Jawa digunakake kanggo ...',
    options: [
      "Ngganti swara vokal",
      "Nggabungake rong aksara lan mateni swara aksara sing ana ing ngarep",
      "Menehi tandha aksara mati",
      "Nulis aksara kapital"
    ],
    answer: 1,
    explanation: 'Pasangan digunakake nalika ana rong aksara sing disambung tanpa swara ing aksara kapisan (aksara mati).\nContoh: "nda" → aksara Na + pasangan Da\n\nPasangan nempel ing ngisor utawa ing mburi aksara sing diikutinya, mematikan bunyi vokal aksara sebelumnya.'
  },
  {
    topic: "Aksara Jawa",
    text: 'Tanda pamaos kang digunakake ing aksara Jawa kanggo nulis "ng" ing pungkasaning tembung (misale: "sing", "kang") yaiku ...',
    options: ["Layar", "Cecak", "Wignyan", "Pangkon"],
    answer: 1,
    explanation: 'Tanda pamaos (sandhangan panyigeg) ing aksara Jawa:\n• Layar = pungkasan "r" (contoh: sabar → saba + layar)\n• Cecak = pungkasan "ng" (contoh: sing, kang, mung)\n• Wignyan = pungkasan "h" (contoh: duh, wah)\n• Pangkon = mateni aksara (aksara sigeg biasa)\n\nDadi, pungkasan "ng" nganggo cecak.'
  },
  {
    topic: "Aksara Jawa",
    text: 'Aksara murda digunakake kanggo nulis ...',
    options: [
      "Jeneng dhewe (nama diri sendiri)",
      "Jeneng pangkat, gelar, lan jeneng papan/daerah sing diajeni",
      "Tembung ing wiwitan ukara",
      "Tembung-tembung sing angel"
    ],
    answer: 1,
    explanation: 'Aksara murda (aksara gedhe ing aksara Jawa) digunakake kanggo nulis:\n• Jeneng pangkat/gelar: Sultan, Presiden, Kanjeng\n• Jeneng papan/daerah: Jawa, Yogyakarta, Surakarta\n• Jeneng wong (nama orang) sing diajeni\n\nMirip fungsi huruf kapital ing aksara Latin.'
  },

  // ══ TEMBANG MACAPAT ═══════════════════════════════════════════

  {
    topic: "Tembang Macapat",
    text: 'Tembang macapat Pangkur nduweni guru gatra (jumlah baris) ... lan guru lagu/wilangan (rima/suku kata) sing bener yaiku ...',
    options: [
      "7 gatra, 8a-11i-8u-7a-12u-8a-8i",
      "8 gatra, 8i-8a-8e-8a-8i-8a",
      "6 gatra, 8u-8i-8a-8i-8a-8i",
      "7 gatra, 8u-11i-8u-7a-12u-8a-8i"
    ],
    answer: 0,
    explanation: 'Tembang Pangkur nduweni aturan (pathokan):\n• Guru gatra: 7 gatra (baris)\n• Guru wilangan lan guru lagu:\n  - Gatra 1: 8a\n  - Gatra 2: 11i\n  - Gatra 3: 8u\n  - Gatra 4: 7a\n  - Gatra 5: 12u\n  - Gatra 6: 8a\n  - Gatra 7: 8i\n\nAngka = cacahing wanda (suku kata), huruf = swara ing pungkasaning gatra.'
  },
  {
    topic: "Tembang Macapat",
    text: 'Tembang macapat kang nggambarake alam rumaja (masa muda/remaja) kang seneng, gembira, lan kebak semangat yaiku ...',
    options: ["Pangkur", "Sinom", "Dhandhanggula", "Durma"],
    answer: 1,
    explanation: 'Saben tembang macapat nduweni watak/karakter dhewe:\n• Sinom: nggambarake rumaja (pemuda), semangat, gesit, kebak gairah\n• Pangkur: greget, sereng, gagah\n• Dhandhanggula: luwes, seneng, endah, cocog kanggo situasi apa wae\n• Durma: sereng, nesu, perang\n• Kinanthi: seneng, gembira, kasih sayang\n• Pocung: sembrana parikena, dolanan'
  },
  {
    topic: "Tembang Macapat",
    text: 'Tembang Pocung nduweni watak ...',
    options: [
      "Sereng lan gagah",
      "Sedhih lan nelangsa",
      "Sembrana (jenaka) lan santai",
      "Kidung lan romantis"
    ],
    answer: 2,
    explanation: 'Watak tembang macapat:\n• Pocung: sembrana, lucu, dolanan, santai — biasane kanggo nulis cangkriman (teka-teki) utawa sindiran kang jenaka\n• Asmaradana: sedhih, lara ati, sengsara\n• Kinanthi: seneng, gembira, tentrem\n• Maskumambang: sedhih banget, nelangsa, prihatin'
  },
  {
    topic: "Tembang Macapat",
    text: 'Tembung "guru gatra" ing tembang macapat tegese ...',
    options: [
      "Cacahe wanda (suku kata) saben gatra",
      "Swara pungkasane saben gatra",
      "Cacahe gatra (baris) saben pada (bait)",
      "Irama saben tembang"
    ],
    answer: 2,
    explanation: 'Istilah ing tembang macapat:\n• Guru gatra = cacahing gatra (baris) saben pada (bait)\n• Guru wilangan = cacahing wanda (suku kata) saben gatra\n• Guru lagu = swara vokal ing pungkasaning gatra\n\nContoh Kinanthi: guru gatra = 6, guru wilangan lan lagu: 8u-8i-8a-8i-8a-8i'
  },

  // ══ GEGURITAN ════════════════════════════════════════════════

  {
    topic: "Geguritan",
    text: 'Wacan puisi Jawa kang ora kaiket paugeran kaya tembang macapat (bebas) diarani ...',
    options: ["Tembang", "Geguritan", "Parikan", "Cangkriman"],
    answer: 1,
    explanation: 'Geguritan minangka puisi Jawa gagrak anyar (modern) kang:\n• Ora kaiket aturan guru gatra, guru wilangan, lan guru lagu kaya tembang macapat\n• Bebas, ngutamakake rasa lan makna\n• Bisa ditulis sapa wae kanthi bebas\n• Mirip puisi bebas ing basa Indonesia'
  },
  {
    topic: "Geguritan",
    text: 'Nalika maca geguritan, salah sijine bab kang kudu digatekake yaiku "ekspresi". Tegese ekspresi ing kene yaiku ...',
    options: [
      "Maca kanthi cepet tanpa mandheg",
      "Nedahake raos kang cocog karo isi geguritan liwat sorot mripat lan praen",
      "Maca kanthi swara banter",
      "Maca kanthi basa sing bener"
    ],
    answer: 1,
    explanation: 'Bab-bab sing kudu digatekake nalika maca geguritan:\n1. Ekspresi = nedahake raos kang cocog karo isi (seneng, sedhih, nesu, gembira) liwat praen lan sorot mripat\n2. Intonasi = munggah mudhune swara\n3. Lafal = cetha pengucapane\n4. Jeda = mandheg sadhuwure titik/koma\n5. Penghayatan = ngrasakake isine geguritan'
  },

  // ══ WAYANG ════════════════════════════════════════════════════

  {
    topic: "Pawayangan",
    text: 'Lakon wayang kang nyritakake perang antarane Pandhawa lan Kurawa diarani ...',
    options: ["Ramayana", "Bharatayuda", "Arjunawiwaha", "Mahabharata"],
    answer: 1,
    explanation: 'Sajrone pewayangan Jawa:\n• Bharatayuda = perang gedhe antarane Pandhawa (5 putrane Pandu) vs Kurawa (100 putra Dhestarata) ing Tegal Kurukshetra\n• Mahabharata = epos/crita gedhe sumber carita Bharatayuda\n• Ramayana = crita Rama lan Shinta\n• Arjunawiwaha = crita Arjuna semedi'
  },
  {
    topic: "Pawayangan",
    text: 'Sapa jenenge tokoh Pandhawa kang kondhang minangka panah paling prigel (ahli memanah) ing pewayangan Jawa?',
    options: ["Yudhistira", "Bima", "Arjuna", "Nakula"],
    answer: 2,
    explanation: 'Lima Pandhawa lan watake:\n1. Yudhistira (Puntadewa) = adil, sabar, jujur — raja Pandhawa\n2. Bima (Werkudara) = kuat, gagah, setya — ahli gada\n3. Arjuna (Permadi) = bagus, prigel, sekti — ahli panah\n4. Nakula = tampan, setya, ahli keris\n5. Sadewa = pinter, wicaksana, ahli ilmu\n\nArjuna = ahli panah paling kondhang ing Pandhawa.'
  },
  {
    topic: "Pawayangan",
    text: 'Punakawan kang dadi pimpinan lan paling tuwa yaiku ...',
    options: ["Gareng", "Petruk", "Bagong", "Semar"],
    answer: 3,
    explanation: 'Punakawan minangka abdi kang setya lan jenaka:\n• Semar = pimpinan, paling tuwa, bisa dadi simbol rakyat cilik kang wicaksana\n• Gareng = anak mbarep Semar, cacat awak nanging lucu\n• Petruk = anak tengah, paling dhuwur, dawa ilate\n• Bagong = anak bungsu Semar, gemuk, polos nanging lucu\n\nSemar minangka figur kang paling diajeni ing Punakawan.'
  },
  {
    topic: "Pawayangan",
    text: 'Tokoh Gathutkaca ing pewayangan Jawa kondhang amarga ...',
    options: [
      "Pinter nyulap lan ngapusi mungsuh",
      "Sekti mandraguna lan bisa mabur tanpa sewiwi",
      "Prigel main keris lan tombak",
      "Dadi raja ing Hastinapura"
    ],
    answer: 1,
    explanation: 'Gathutkaca putra Bima (Werkudara) kondhang amarga:\n• Sekti mandraguna lan bisa mabur ing awang-awang tanpa sewiwi\n• Otot kawat, balung wesi (kuat luar biasa)\n• Nduweni pusaka otot kawat balung wesi\n• Mati saat perang Bharatayuda kena pusaka Kuntawijayandanu\n\nGathutkaca minangka pahlawan Pandhawa kang paling gagah.'
  },

  // ══ PARIBASAN & BEBASAN ═══════════════════════════════════════

  {
    topic: "Paribasan & Bebasan",
    text: 'Paribasan "Ajining diri gumantung saka lathi, ajining raga gumantung saka busana" tegese ...',
    options: [
      "Wong kang pinter ngomong lan apik busanane bakal dihormati",
      "Regane awak gumantung karo isi omongan lan penampilan",
      "Kudu nganggo busana apik supaya dihormati",
      "Omongan lan busana nggambarake pribadine wong"
    ],
    answer: 1,
    explanation: 'Paribasan "Ajining diri gumantung saka lathi, ajining raga gumantung saka busana":\n• Ajining diri (harga diri) gumantung saka lathi (ucapan/omongan)\n• Ajining raga (harga penampilan) gumantung saka busana (pakaian)\n\nMakna: regane awak/pribadi gumantung karo isi omongan lan penampilan kita. Omongan sing apik lan sopan nggambarake pribadi sing luhur.'
  },
  {
    topic: "Paribasan & Bebasan",
    text: 'Paribasan "Becik ketitik, ala ketara" tegese ...',
    options: [
      "Wong becik lan ala padha arane",
      "Kabecikan lan keaiban bakal ketara wusanane",
      "Kabecikan kudu disembunyekake",
      "Ala lan becik gumantung kahanan"
    ],
    answer: 1,
    explanation: '"Becik ketitik, ala ketara" tegese:\n• Becik = kabecikan, kebaikan\n• Ketitik = bakal ketara/katon\n• Ala = keaiban, keburukan\n• Ketara = bakal ketara/katon\n\nMakna: kabecikan lan keaiban uwong bakal ketara ing pungkasane. Ora ana sing bisa disembunyekake sateruse. Mirip "Sepandai-pandai tupai melompat, akhirnya jatuh juga."'
  },
  {
    topic: "Paribasan & Bebasan",
    text: 'Paribasan "Jer basuki mawa beya" tegese ...',
    options: [
      "Wong kaya kudu boros",
      "Saben keberhasilan mbutuhake pengorbanan/biaya",
      "Uang bisa ngatasi kabeh masalah",
      "Sukses gumantung karo nasib"
    ],
    answer: 1,
    explanation: '"Jer basuki mawa beya":\n• Jer = memang/jika\n• Basuki = selamat, sukses, berhasil\n• Mawa = membutuhkan\n• Beya = biaya, pengorbanan\n\nMakna: saben keberhasilan/kesuksesan mbutuhake pengorbanan, usaha, lan biaya. Ora ana hasil tanpa usaha. Ini adalah peribahasa yang bermakna bahwa untuk mencapai kebaikan perlu berkorban.'
  },
  {
    topic: "Paribasan & Bebasan",
    text: 'Tembung "parikan" minangka salah sijine kasusastran Jawa kang mirip karo ...',
    options: ["Geguritan", "Pantun (dalam basa Indonesia)", "Syair", "Gurindam"],
    answer: 1,
    explanation: 'Parikan yaiku unen-unen kang dumadi saka rong ukara utawa patang ukara, ukara kapisan dadi sampiran, ukara kapindho dadi isi.\n\nParikan mirip banget karo pantun ing basa Indonesia:\n• Dumadi saka 2 ukara (4 baris)\n• Ukara 1 = sampiran\n• Ukara 2 = isi\n• Bersajak: a-a utawa a-b-a-b\nContoh: "Sega gurih disambal terasi, / dadi murid kudu ngajeni guru."'
  },

  // ══ WACANA / BACAAN ═══════════════════════════════════════════

  {
    topic: "Wacana Jawa",
    text: 'Wacana:\n"Bocah-bocah kelas enem lagi gladhen kanggo mapag ujian. Saben dina, sawise mulih saka sekolah, padha sinau bebarengan. Guru uga tansah menehi semangat supaya padha sregep sinau."\n\nJudule wacana kasebut kang paling cocog yaiku ...',
    options: [
      "Bocah-bocah Dolan",
      "Semangat Sinau Kanggo Ujian",
      "Guru Kang Sabar",
      "Sekolah Kang Apik"
    ],
    answer: 1,
    explanation: 'Isi wacana nyritakake babagan bocah-bocah kang sregep sinau (gladhen) kanggo mapag ujian lan guru kang menehi semangat.\n\nJudul kudu nggambarake isi utama wacana. Judul kang paling cocog yaiku "Semangat Sinau Kanggo Ujian" amarga nyakup babab utama: semangat + sinau + ujian.'
  },
  {
    topic: "Wacana Jawa",
    text: 'Ukara "Ibu tindak menyang pasar tuku sayuran" yen diowahi dadi ukara pitakon (kalimat tanya) kang bener yaiku ...',
    options: [
      "Ibu tindak menyang pasar tuku sayuran?",
      "Ibu tindak menyang ngendi?",
      "Ibu tuku apa?",
      "Apa ibu tindak menyang pasar tuku sayuran?"
    ],
    answer: 3,
    explanation: 'Cara ndamel ukara pitakon (kalimat tanya) ing basa Jawa:\n1. Tembung pitakon "apa" kanggo takon ya/ora: "Apa ibu tindak menyang pasar?"\n2. Tembung pitakon "sapa" kanggo takon wong: "Sapa kang tindak menyang pasar?"\n3. Tembung pitakon "ngendi" kanggo takon papan: "Ibu tindak menyang ngendi?"\n\nUkara pitakon sing paling bener lan lengkap: "Apa ibu tindak menyang pasar tuku sayuran?"'
  },
  {
    topic: "Wacana Jawa",
    text: 'Wacana:\n"Pak Darmo lan tanggane padha kerja bakti ngresiki parit sing mampet. Bareng wis rampung, padha seneng amarga lingkungane dadi resik lan ora banjir maneh."\n\nWos/isi pokok wacana kasebut yaiku ...',
    options: [
      "Pak Darmo tuku omah anyar",
      "Gotong royong ngresiki lingkungan dadi manfaat",
      "Parit bisa nyebabake banjir",
      "Tanggane Pak Darmo sing rajin"
    ],
    answer: 1,
    explanation: 'Kanggo nemtokake wos/isi pokok wacana, goleka gagasan utama kang ana ing teks.\n\nWacana nyritakake:\n• Pak Darmo lan tanggane gotong royong\n• Ngresiki parit sing mampet\n• Hasilnya: lingkungan resik, ora banjir\n\nWos/isi pokok: gotong royong ngresiki lingkungan nggawa manfaat. Iki sing paling nyakup kabeh isi wacana.'
  },

  // ══ CANGKRIMAN ════════════════════════════════════════════════

  {
    topic: "Cangkriman",
    text: 'Cangkriman: "Saben-saben disuwek malah saya dawa."\nWangsulan cangkriman kasebut yaiku ...',
    options: ["Kabel", "Benang/Senar", "Dalan", "Usus"],
    answer: 1,
    explanation: 'Cangkriman (teka-teki Jawa) iki wangsulane "benang" utawa "senar":\n• Disuwek (ditarik ujungnya) = benang digulung/ditarik\n• Saya dawa = benang dari gulungan semakin panjang saat ditarik\n\nCangkriman minangka teka-teki tradisional Jawa kang asring digawe dolanan bocah-bocah lan nglatih pikiran.'
  },
  {
    topic: "Cangkriman",
    text: 'Cangkriman: "Dicakot buntute, ndas-e melu kecakot."\nWangsulan cangkriman kasebut yaiku ...',
    options: ["Cathut/Tang", "Ula", "Sabuk", "Tali"],
    answer: 0,
    explanation: 'Wangsulan cangkriman "Dicakot buntute, ndas-e melu kecakot" yaiku cathut/tang:\n• Dicakot buntute = dipegang/ditekan ujungnya (handle tang)\n• Ndas-e melu kecakot = kepala tang (ujung depan) ikut menjepit/mencakot\n\nCathut/tang: saat pegangannya ditekan, rahangnya (kepala) otomatis mencengkram.'
  },

  // ══ TATA BASA (Gramatika) ════════════════════════════════════

  {
    topic: "Tata Basa Jawa",
    text: 'Tembung kang duwe ater-ater (awalan) "N-" ing basa Jawa, yen tembung dasare diwiwiti aksara "p" dadi ...',
    options: ["Maca dadi: np-", "Dadi me- (mb-)", "Dadi ny- (ny-)", "Dadi ng-"],
    answer: 1,
    explanation: 'Owahan ater-ater "N-" ing basa Jawa:\n• N- + p → m- (p luluh) → contoh: nulis: N + tulis = nulis, N + pangan = mangan (p→m)\n• N- + t → n- (t luluh) → N + tuku = nuku\n• N- + k → ng- (k luluh) → N + kerja = ngerja\n• N- + c,j → ny- → N + jupuk = njupuk\n• N- + s → ny- → N + sablon = nyablon\n\nDadi ater-ater N- + p → m- (fonem p luluh dadi m)'
  },
  {
    topic: "Tata Basa Jawa",
    text: 'Tembung "sinau" minangka tembung kriya (kata kerja) krama duweke tembung ngoko ...',
    options: ["Belajar", "Sinau", "Sekolah", "Gladhi"],
    answer: 3,
    explanation: 'Owahan tembung kriya (kata kerja) ngoko – krama:\n• Gladhi (ngoko) = sinau (krama) = latihan/belajar\n• Sinau iku wis krama\n• Ing basa ngoko: bocah-bocah gladhi kanggo ujian\n• Ing basa krama: lare-lare sinau kangge ujian\n\nJadi, "sinau" (krama) tembung ngokone "gladhi".'
  },
  {
    topic: "Tata Basa Jawa",
    text: 'Ukara "Buku iku dituku dening Budi" minangka ukara ...',
    options: ["Ukara tanduk (aktif)", "Ukara tanggap (pasif)", "Ukara pitakon", "Ukara seru"],
    answer: 1,
    explanation: 'Jinis-jinis ukara ing basa Jawa:\n• Ukara tanduk (aktif): jejer nindakake pakaryan → contoh: "Budi nuku buku"\n• Ukara tanggap (pasif): jejer dikenani pakaryan (ada ater-ater di-, ke-, di-...-ake) → contoh: "Buku iku dituku dening Budi"\n\nUkara "Buku iku dituku dening Budi" → buku (jejer) dikenani tindakan (dituku/dibeli) → ukara tanggap (pasif).'
  },

  // ══ PEPINDHAN ════════════════════════════════════════════════

  {
    topic: "Pepindhan",
    text: 'Pepindhan minangka salah sijine kasusastran Jawa kang awujud ... (mirip majas perumpamaan)',
    options: [
      "Ukara pitakon sing angel",
      "Unen-unen kang mbandhingake sawijine kahanan karo sawijine benda/kahanan liya",
      "Tembang kang ora kaiket aturan",
      "Crita wayang sing dawa"
    ],
    answer: 1,
    explanation: 'Pepindhan yaiku unen-unen kang mbandhingake (membandingkan) sawijine bab/kahanan karo sawijine benda utawa kahanan liya, migunaake tembung "kaya" utawa "pindha".\n\nContoh pepindhan:\n• "Kaya banyu karo lenga" = ora bisa rukun\n• "Kaya singa luwe" = galak banget\n• "Pindha rembulan neng awan" = bingung/salah tempat\n\nMirip majas simile/perumpamaan ing basa Indonesia.'
  },

  // ══ KASUSASTRAN JAWA ════════════════════════════════════════

  {
    topic: "Kasusastran Jawa",
    text: '"Serat Wulangreh" minangka karya kasusastran Jawa kang ditulis dening ...',
    options: [
      "Sultan Hamengku Buwono I",
      "Pakubuwono IV",
      "Mangkunegara IV",
      "Ronggowarsito"
    ],
    answer: 1,
    explanation: '"Serat Wulangreh" ditulis dening Sri Susuhunan Pakubuwono IV, raja Kasunanan Surakarta.\n\nSerat Wulangreh isi piwulang (ajaran) moral lan budi pekerti, ditulis nganggo tembang macapat. Salah sijine tembang sing kondhang: "Padha gulangna ing kalbu / ing sasmita amrih lantip..."\n\nKarya kasusastran Jawa liyane:\n• Serat Wedhatama = Mangkunegara IV\n• Babad Tanah Jawi = crita sejarah'
  },
  {
    topic: "Kasusastran Jawa",
    text: 'Sekolah Rakyat kang diadegake dening Ki Hajar Dewantara diarani ...',
    options: ["Budi Utomo", "Taman Siswa", "Taman Bacaan", "Sekolah Jawa"],
    answer: 1,
    explanation: 'Ki Hajar Dewantara (Raden Mas Soewardi Soerjaningrat) ngedegake Taman Siswa ing Yogyakarta tanggal 3 Juli 1922.\n\nSemoyan/prinsipe Ki Hajar Dewantara:\n• Ing ngarsa sung tuladha (di depan memberi contoh)\n• Ing madya mangun karsa (di tengah memberi semangat)\n• Tut wuri handayani (di belakang memberi dorongan)\n\nUmume disebut "Bapak Pendidikan Nasional" lan diperingati saben 2 Mei minangka Hari Pendidikan Nasional.'
  },

  // ══ PRANATACARA / SESORAH ════════════════════════════════════

  {
    topic: "Pranatacara & Sesorah",
    text: 'Sesorah utawa pidato ing basa Jawa kang bener urutan struktune yaiku ...',
    options: [
      "Isi – Pembuka – Penutup",
      "Pembuka (uluk salam) – Purwaka – Isi – Wasana – Penutup (salam penutup)",
      "Salam – Isi – Salam penutup",
      "Purwaka – Pembuka – Wasana"
    ],
    answer: 1,
    explanation: 'Struktur sesorah (pidato) basa Jawa kang bener:\n1. Uluk salam = salam pembuka (Assalamualaikum / Sugeng enjang)\n2. Purwaka = pembuka/pengantar, isi syukur lan hormat\n3. Isi = pokok pidato/sesorah\n4. Wasana = penutup, kesimpulan lan panyuwun pangapura\n5. Salam panutup = salam penutup\n\nIki struktur baku sesorah ing basa Jawa.'
  },
  {
    topic: "Pranatacara & Sesorah",
    text: 'Tembung kang digunakake kanggo miwiti salam pambuka sesorah basa Jawa kepada hadirin yaiku ...',
    options: [
      '"Sugeng rawuh para pepundhen"',
      '"Para rawuh ingkang minulya"',
      '"Bapak-bapak lan ibu-ibu"',
      '"Sedulur-sedulur kabeh"'
    ],
    answer: 1,
    explanation: 'Nalika sesorah/pidato basa Jawa, sapaan kanggo hadirin nggunakake unggah-ungguh:\n• "Para rawuh ingkang minulya" = Hadirin yang terhormat (krama)\n• "Para tamu ingkang kula urmati" = Tamu yang saya hormati\n• "Para pepundhen, para sesepuh" = untuk orang-orang yang lebih dituakan\n\n"Para rawuh ingkang minulya" minangka sapaan krama kang paling umum lan bener.'
  },

  // ══ TEMBUNG SAROJA & ENTAR ════════════════════════════════════

  {
    topic: "Tembung Saroja & Entar",
    text: 'Tembung "ijo royo-royo" minangka tuladhane ...',
    options: ["Tembung saroja", "Tembung entar", "Tembung dwilingga", "Tembung camboran"],
    answer: 2,
    explanation: 'Jinis-jinis tembung:\n• Tembung saroja: gabungan 2 tembung sinonim → contoh: "ayem tentrem" (tenang-tentram), "gagah prakosa"\n• Tembung entar: tembung kias/kiasan → contoh: "ati dhuwur" (sombong), "entheng tangane" (suka memberi)\n• Tembung dwilingga: tembung kang dibaleni → contoh: "mlaku-mlaku", "ijo royo-royo", "abang-abang"\n• Tembung camboran: gabungan 2 tembung beda makna → contoh: "randha royal", "mata konde"\n\n"Ijo royo-royo" = dwilingga (pengulangan kata dengan imbuhan)'
  },
  {
    topic: "Tembung Saroja & Entar",
    text: 'Tembung entar "kandha mambu" tegese ...',
    options: [
      "Omong kang ambu enak",
      "Omong kang ora becik/wicara kang nyakiti ati",
      "Omong kang ngalem uwong",
      "Omong kang bisa dipercaya"
    ],
    answer: 1,
    explanation: 'Tembung entar (kiasan) "kandha mambu":\n• Kandha = omong, bicara\n• Mambu = berbau (tidak enak)\n• Kandha mambu = bicara yang berbau busuk = perkataan yang tidak enak/menyakiti hati\n\nContoh tembung entar liyane:\n• Ati dhuwur = sombong (hati tinggi)\n• Entheng tangane = suka memberi (ringan tangan)\n• Dawa tangane = suka mengambil milik orang (tangan panjang)'
  },

  // ══ UKARA PITAKON ════════════════════════════════════════════

  {
    topic: "Tata Basa Jawa",
    text: 'Tembung pitakon (kata tanya) "kapan" ing basa Jawa digunakake kanggo takon ...',
    options: ["Takon wong (siapa)", "Takon wektu (kapan)", "Takon papan (di mana)", "Takon carane (bagaimana)"],
    answer: 1,
    explanation: 'Tembung pitakon (kata tanya) ing basa Jawa:\n• Sapa = siapa (takon wong)\n• Kapan = kapan (takon wektu)\n• Ngendi = di mana/ke mana (takon papan)\n• Apa = apa (takon benda/kabar)\n• Pira = berapa (takon jumlah)\n• Kepriye = bagaimana (takon cara)\n• Geneya/kenapa = mengapa (takon sebab)\n\nDadi "kapan" digunakake kanggo takon wektu (waktu).'
  },

  // ══ SOAL TAMBAHAN & ULANGAN MATERI ═══════════════════════════

  {
    topic: "Unggah-ungguh Basa",
    text: 'Nalika ketemu karo tangga kang luwih tuwa, kang bener yaiku ...',
    options: [
      "Menehi salam \"Hei, arep menyang ngendi?\"",
      "Menehi salam \"Sugeng siang, Pak/Bu, badhe tindak wonten pundi?\"",
      "Meneng wae lan ora nyapa",
      "Langsung takon tanpa salam"
    ],
    answer: 1,
    explanation: 'Unggah-ungguh saat bertemu tetangga yang lebih tua:\n• Kudu nyapa luwih dhisik\n• Nggunakake basa krama ("sugeng", "tindak", "wonten pundi")\n• Sikap hormat lan sopan\n\nUkara kang bener: "Sugeng siang, Pak/Bu, badhe tindak wonten pundi?" amarga nggunakake basa krama lan nuduhake rasa hormat.'
  },
  {
    topic: "Tembang Macapat",
    text: 'Tembang macapat Kinanthi nduweni guru gatra ... lan watak ...',
    options: [
      "6 gatra, seneng lan gembira",
      "7 gatra, sedhih lan nelangsa",
      "8 gatra, sereng lan gagah",
      "5 gatra, greget lan semangat"
    ],
    answer: 0,
    explanation: 'Tembang Kinanthi:\n• Guru gatra: 6 gatra\n• Guru wilangan & lagu: 8u-8i-8a-8i-8a-8i\n• Watak: seneng, gembira, tentrem, penuh kasih sayang\n\nKinanthi asring digunakake kanggo nggambarake:\n• Rasa seneng lan bungah\n• Nasihat kang disampaikan dengan penuh kasih\n• Situasi damai dan harmonis'
  },
  {
    topic: "Pawayangan",
    text: 'Tokoh wayang kang nduweni watak sabar, jujur, lan adil, minangka pemimpin Pandhawa lima yaiku ...',
    options: ["Arjuna", "Bima", "Yudhistira", "Kresna"],
    answer: 2,
    explanation: 'Yudhistira (uga disebut Puntadewa utawa Dharmaputra) minangka:\n• Anak mbarep Prabu Pandu\n• Raja/pemimpin Pandhawa Lima\n• Watak: sabar, jujur, adil, wicaksana, ora tau goroh\n• Nduweni jimat "Jamus Kalimasada"\n\nYudhistira dadi simbol pemimpin kang becik: jujur, adil, lan wicaksana.'
  },
  {
    topic: "Kasusastran Jawa",
    text: 'Semoyan/prinsip Ki Hajar Dewantara kang paling kondhang lan dadi dasar pendidikan Indonesia yaiku ...',
    options: [
      "Ing ngarsa sung tuladha, ing madya mangun karsa, tut wuri handayani",
      "Rawe-rawe rantas, malang-malang putung",
      "Becik ketitik, ala ketara",
      "Sepi ing pamrih, rame ing gawe"
    ],
    answer: 0,
    explanation: 'Semoyan Ki Hajar Dewantara kang kondhang:\n• "Ing ngarsa sung tuladha" = di depan memberi teladan/contoh\n• "Ing madya mangun karsa" = di tengah memberi semangat/motivasi\n• "Tut wuri handayani" = di belakang memberi dorongan\n\nSemoyan ini digunakake minangka prinsip pendidikan Indonesia. "Tut wuri handayani" uga dadi logo Kemdikbud.'
  },

];

// ─── STATE ──────────────────────────────────────────────
let currentQuestion = 0;
let userAnswers = new Array(questions.length).fill(null);
let timerInterval = null;
let timeLeft = 60 * 60;
let studentName = '';

// ─── PAGE NAV ───────────────────────────────────────────
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => {
    p.classList.remove('active');
    p.style.display = 'none';
  });
  const t = document.getElementById(id);
  t.style.display = 'flex';
  setTimeout(() => t.classList.add('active'), 10);
}

// ─── START ──────────────────────────────────────────────
function startExam() {
  const inp = document.getElementById('student-name');
  studentName = inp.value.trim();
  if (!studentName) {
    inp.focus();
    inp.style.borderColor = '#d97706';
    inp.placeholder = 'Jeneng ora oleh kosong!';
    setTimeout(() => { inp.style.borderColor = ''; inp.placeholder = 'Tulis jenengmu ing kene...'; }, 2000);
    return;
  }
  userAnswers = new Array(questions.length).fill(null);
  currentQuestion = 0;
  timeLeft = 60 * 60;
  document.getElementById('student-label').textContent = `👤 ${studentName}`;
  buildNavGrid();
  renderQuestion(0);
  startTimer();
  showPage('page-exam');
}

// ─── TIMER ──────────────────────────────────────────────
function startTimer() {
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    timeLeft--;
    if (timeLeft <= 0) { clearInterval(timerInterval); showResults(); return; }
    updateTimerDisplay();
  }, 1000);
  updateTimerDisplay();
}

function updateTimerDisplay() {
  const m = Math.floor(timeLeft / 60).toString().padStart(2, '0');
  const s = (timeLeft % 60).toString().padStart(2, '0');
  const el = document.getElementById('timer');
  const wrap = document.getElementById('timer-wrap');
  el.textContent = `${m}:${s}`;
  if (timeLeft <= 300) { el.classList.add('danger'); wrap.classList.add('danger-bg'); }
  else { el.classList.remove('danger'); wrap.classList.remove('danger-bg'); }
}

// ─── NAV GRID ───────────────────────────────────────────
function buildNavGrid() {
  const grid = document.getElementById('nav-grid');
  grid.innerHTML = '';
  questions.forEach((_, i) => {
    const btn = document.createElement('button');
    btn.textContent = i + 1;
    btn.className = 'nav-btn';
    btn.onclick = () => goToQuestion(i);
    btn.id = `nb-${i}`;
    grid.appendChild(btn);
  });
  updateNavGrid();
}

function updateNavGrid() {
  questions.forEach((_, i) => {
    const btn = document.getElementById(`nb-${i}`);
    if (!btn) return;
    btn.className = 'nav-btn';
    if (userAnswers[i] !== null) btn.classList.add('answered');
    if (i === currentQuestion) btn.classList.add('current');
  });
}

// ─── RENDER QUESTION ─────────────────────────────────────
function renderQuestion(index) {
  currentQuestion = index;
  const q = questions[index];
  document.getElementById('q-number').textContent = `Soal ${index + 1} / ${questions.length}`;
  document.getElementById('q-topic').textContent = q.topic;

  const qTextEl = document.getElementById('q-text');
  qTextEl.innerHTML = '';

  if (q.text) {
    const textDiv = document.createElement('div');
    textDiv.style.cssText = 'white-space:pre-wrap;font-weight:700;line-height:1.8;margin-bottom:10px';
    textDiv.textContent = q.text;
    qTextEl.appendChild(textDiv);
  }
  if (q.html) {
    const htmlDiv = document.createElement('div');
    htmlDiv.innerHTML = q.html;
    qTextEl.appendChild(htmlDiv);
  }

  const optContainer = document.getElementById('q-options');
  optContainer.innerHTML = '';
  const labels = ['A', 'B', 'C', 'D'];
  q.options.forEach((opt, i) => {
    const div = document.createElement('div');
    div.className = 'option' + (userAnswers[index] === i ? ' selected' : '');
    div.onclick = () => selectAnswer(i);
    div.innerHTML = `<span class="opt-label">${labels[i]}</span><span class="opt-text">${opt}</span>`;
    optContainer.appendChild(div);
  });

  document.getElementById('btn-prev').disabled = index === 0;
  document.getElementById('btn-next').textContent =
    index === questions.length - 1 ? 'Rampung ✓' : 'Sabanjure ▶';

  updateNavGrid();
  const card = document.getElementById('question-card');
  card.classList.remove('slide-in');
  void card.offsetWidth;
  card.classList.add('slide-in');
}

function selectAnswer(i) {
  userAnswers[currentQuestion] = i;
  renderQuestion(currentQuestion);
}

function prevQuestion() { if (currentQuestion > 0) renderQuestion(currentQuestion - 1); }
function nextQuestion() {
  if (currentQuestion < questions.length - 1) renderQuestion(currentQuestion + 1);
  else finishExam();
}
function goToQuestion(i) { renderQuestion(i); }

// ─── FINISH ─────────────────────────────────────────────
function finishExam() {
  const un = userAnswers.filter(a => a === null).length;
  if (un > 0) {
    if (!confirm(`Isih ana ${un} soal kang durung dijawab. Yakin arep dikumpulake?`)) return;
  }
  clearInterval(timerInterval);
  showResults();
}

// ─── RESULTS ────────────────────────────────────────────
function showResults() {
  let correct = 0, wrong = 0, empty = 0;
  questions.forEach((q, i) => {
    if (userAnswers[i] === null) empty++;
    else if (userAnswers[i] === q.answer) correct++;
    else wrong++;
  });
  const score = Math.round((correct / questions.length) * 100);

  document.getElementById('result-name').textContent = `👤 ${studentName}`;
  document.getElementById('score-val').textContent = score;
  document.getElementById('stat-correct').textContent = correct;
  document.getElementById('stat-wrong').textContent = wrong;
  document.getElementById('stat-empty').textContent = empty;

  const circ = 2 * Math.PI * 50;
  const ring = document.getElementById('ring-fill');
  ring.style.strokeDasharray = circ;
  ring.style.strokeDashoffset = circ;
  setTimeout(() => { ring.style.strokeDashoffset = circ - (score / 100) * circ; }, 400);

  if (score >= 80) ring.style.stroke = '#4ade80';
  else if (score >= 60) ring.style.stroke = '#fde68a';
  else ring.style.stroke = '#f87171';

  let emoji, msg;
  if (score >= 90) { emoji = '🏆'; msg = 'Luar biasa! Nilai panjenengan apik banget. Panjenengan wis nguasai Basa Jawa kanthi apik!'; }
  else if (score >= 80) { emoji = '🌟'; msg = 'Apik banget! Meh sempurna. Sinaua maneh soal kang salah supaya luwih maksimal!'; }
  else if (score >= 60) { emoji = '👍'; msg = 'Lumayan apik! Isih ana materi kang perlu diperdalam. Aja nyerah, terus sinau!'; }
  else if (score >= 40) { emoji = '📚'; msg = 'Kudu luwih akeh latihan. Sinaua basa Jawa maneh kanthi tlaten banjur coba maneh!'; }
  else { emoji = '💪'; msg = 'Aja mutung! Sinaua saka wiwitan, saben usaha mesthi ana hasilnya. Ayo maju!'; }

  document.getElementById('result-emoji').textContent = emoji;
  document.getElementById('result-msg').textContent = msg;
  showPage('page-result');
}

// ─── REVIEW ─────────────────────────────────────────────
function reviewAnswers() {
  const list = document.getElementById('review-list');
  list.innerHTML = '';
  const labels = ['A', 'B', 'C', 'D'];

  questions.forEach((q, i) => {
    const ua = userAnswers[i];
    const isCorrect = ua === q.answer;
    const isEmpty = ua === null;
    const div = document.createElement('div');
    div.className = `review-item ${isCorrect ? 'rev-correct' : isEmpty ? 'rev-empty' : 'rev-wrong'}`;
    const badge = isCorrect ? '✅ Bener' : isEmpty ? '⬜ Durung Dijawab' : '❌ Salah';

    let qDisplay = '';
    if (q.text) qDisplay += `<div style="white-space:pre-wrap;margin-bottom:6px">${q.text}</div>`;
    if (q.html) qDisplay += q.html;

    div.innerHTML = `
      <div class="rev-header">
        <span class="rev-num">Soal ${i + 1}</span>
        <span class="rev-topic">${q.topic}</span>
        <span class="rev-status">${badge}</span>
      </div>
      <div class="rev-question">${qDisplay}</div>
      <div class="rev-options">
        ${q.options.map((opt, oi) => {
          let cls = '';
          if (oi === q.answer) cls = 'rev-opt-correct';
          else if (oi === ua && !isCorrect) cls = 'rev-opt-wrong';
          return `<div class="rev-opt ${cls}"><span class="opt-label">${labels[oi]}</span><span>${opt}</span></div>`;
        }).join('')}
      </div>
      <div class="rev-explanation"><strong>📝 Katrangan:</strong><br/>${q.explanation.replace(/\n/g, '<br/>')}</div>
    `;
    list.appendChild(div);
  });
  showPage('page-review');
}

function backToResult() { showPage('page-result'); }
function restartExam() { clearInterval(timerInterval); showPage('page-cover'); }