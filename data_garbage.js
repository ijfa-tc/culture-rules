// =====================================================================
// テーマ「ゴミの 分け方」の問題データ
// ・形は data_dorm.js と同じ（OK／ダメ、◎○✖）
// ・分け方は市ごとに違うので、「これは何ゴミ？」は問わない。
//   「市のルールを たしかめる」「火事・けが・トラブルを ふせぐ」を問う。
// ・ふりがなは {漢字|かんじ} と書く
// ・セット1の絵は gbg_g01.jpg〜gbg_g12.jpg（ChatGPTで作成、900×600）
// ・元の案：claude/quiz_draft_train_garbage_v1.md、調査 claude/research_garbage_2026-12.md
// =====================================================================
window.IJFA_THEMES = window.IJFA_THEMES || {};
window.IJFA_THEMES.garbage = {
  key: "garbage",
  title: "ゴミの {分|わ}け{方|かた}",
  titleId: "Cara Memilah Sampah",
  intro: "ゴミの {分|わ}け{方|かた}は、{住|す}んで いる {市|し}で ちがいます。{前|まえ}の {町|まち}や インドネシアの やり{方|かた}では なく、{今|いま}の {市|し}の ルールを たしかめます。わからない ときは、{会社|かいしゃ}の {人|ひと}に {聞|き}きます。",
  introId: "Cara memilah sampah berbeda di setiap kota. Bukan cara di kota sebelumnya atau di Indonesia, tetapi pastikan aturan kota tempat tinggal sekarang. Jika tidak tahu, tanyakan kepada orang perusahaan.",
  sets: [
    // ================= セット1　きほん（OK／ダメ） =================
    {
      key: "basic",
      title: "きほん",
      titleId: "Dasar",
      description: "OKですか、ダメですか。よく {読|よ}んで、{考|かんが}えます。",
      questions: [
        {
          id: "gbg-g01", image: "gbg_g01.jpg", imageAlt: "ゴミおきばで、ほかのふくろの横にゴミぶくろを置く人",
          text: "ゴミを、きまった {日|ひ}の、きまった {時間|じかん}に、きまった {場所|ばしょ}に {出|だ}します。",
          textId: "Membuang sampah pada hari, jam, dan tempat yang ditentukan.",
          answer: "ok", tag: null,
          explain: [
            ["ポイント", "{朝|あさ}に {出|だ}す {市|し}も、{夜|よる}に {出|だ}す {市|し}も あります。{自分|じぶん}の {市|し}の {時間|じかん}を たしかめます。"]
          ],
          explainId: "Ada kota yang membuang sampah pagi hari, ada juga yang malam hari. Pastikan jam di kota Anda.",
          teacherNote: "新宿区は収集日の朝8時まで、福岡市はごみ出し日の日没〜午前0時など。"
        },
        {
          id: "gbg-g02", image: "gbg_g02.jpg", imageAlt: "夕方、ほかのゴミがないゴミおきばに、ゴミぶくろを置く人",
          text: "{朝|あさ} おきられないので、きまった {時間|じかん}より ずっと {前|まえ}の、{前|まえ}の {日|ひ}の {夕方|ゆうがた}に {出|だ}します。",
          textId: "Karena tidak bisa bangun pagi, membuang sampah jauh sebelum jam yang ditentukan, yaitu sore hari sebelumnya.",
          answer: "dame", tag: "meiwaku",
          explain: [
            ["なぜ？", "カラスや ねこが ゴミを ちらかします。においも します。きんじょの {人|ひと}から くじょうが {来|き}ます。"],
            ["どうする？", "きまった {時間|じかん}に {出|だ}します。"]
          ],
          explainId: "Gagak atau kucing akan mengacak-acak sampah, dan baunya menyebar. Tetangga bisa mengadu. Buang pada jam yang ditentukan.",
          teacherNote: ""
        },
        {
          id: "gbg-g04", image: "gbg_g04.jpg", imageAlt: "へやで、ゴミの絵がかいてある紙をゆびさして、会社の人と話す人",
          text: "ひっこしました。{市|し}の ゴミの {案内|あんない}を {見|み}て、わからない ところは {会社|かいしゃ}の {人|ひと}に {聞|き}きます。",
          textId: "Pindah rumah. Melihat panduan sampah dari kota, dan bagian yang tidak dimengerti ditanyakan ke orang perusahaan.",
          answer: "ok", tag: null,
          explain: [
            ["ポイント", "インドネシア{語|ご}の {案内|あんない}が ある {市|し}も あります。"]
          ],
          explainId: "Ada kota yang punya panduan dalam bahasa Indonesia.",
          teacherNote: "人吉市・大津市・橋本市などにインドネシア語の案内がある。"
        },
        {
          id: "gbg-g03", image: "gbg_g03.jpg", imageAlt: "かん・紙・びんが入ったふくろを、ゴミおきばに置く人。うしろに段ボール箱",
          text: "ひっこしました。{前|まえ}の {町|まち}と {同|おな}じ {分|わ}け{方|かた}で、ゴミを {出|だ}します。",
          textId: "Pindah rumah. Membuang sampah dengan cara memilah yang sama seperti di kota sebelumnya.",
          answer: "dame", tag: "rule",
          explain: [
            ["なぜ？", "{市|し}が かわると、{分|わ}け{方|かた}も かわります。ペットボトルの ふたが「プラスチック」の {市|し}も、「{燃|も}える ゴミ」の {市|し}も あります。"],
            ["どうする？", "{新|あたら}しい {市|し}の ルールを たしかめます。"]
          ],
          explainId: "Jika kotanya berbeda, cara memilahnya juga berbeda. Ada kota yang menganggap tutup botol PET sebagai \"plastik\", ada juga yang \"sampah bakar\". Pastikan aturan kota yang baru.",
          teacherNote: "横浜市はキャップ・ラベルが「プラスチック資源」、福岡市は「燃えるごみ」。"
        },
        {
          id: "gbg-g05", image: "gbg_g05.jpg", imageAlt: "台所で、モバイルバッテリーをゴミぶくろに入れる人",
          text: "{古|ふる}い モバイルバッテリーを、{燃|も}えない ゴミの {袋|ふくろ}に まぜて {出|だ}します。",
          textId: "Membuang power bank lama dengan dicampur ke kantong sampah tidak bisa dibakar.",
          answer: "dame", tag: "danger",
          explain: [
            ["なぜ？", "ゴミの {車|くるま}や ゴミの {工場|こうじょう}で つぶされて、{火事|かじ}に なります。"],
            ["どうする？", "{市|し}の きめた {方法|ほうほう}で、ほかの ゴミと {分|わ}けて {出|だ}します。わからなければ {聞|き}きます。"]
          ],
          explainId: "Bisa terhimpit di truk atau pabrik sampah dan menyebabkan kebakaran. Pisahkan dari sampah lain sesuai cara yang ditentukan kota; jika tidak tahu, tanyakan.",
          teacherNote: "リチウムイオン電池（モバイルバッテリー、ワイヤレスイヤホン、ハンディファン等）。出し方は自治体で違う。"
        },
        {
          id: "gbg-g06", image: "gbg_g06.jpg", imageAlt: "店で、電池の絵がある箱に、電池を入れる人",
          text: "つかい{終|お}わった でんちは、ほかの ゴミに まぜないで、{市|し}の きめた {方法|ほうほう}で {出|だ}します。",
          textId: "Baterai bekas tidak dicampur dengan sampah lain, dan dibuang sesuai cara yang ditentukan kota.",
          answer: "ok", tag: null,
          explain: [
            ["ポイント", "でんちの {出|だ}し{方|かた}も、{市|し}で ちがいます。"]
          ],
          explainId: "Cara membuang baterai juga berbeda di setiap kota.",
          teacherNote: ""
        },
        {
          id: "gbg-g08", image: "gbg_g08.jpg", imageAlt: "外で、スプレーかんを、かんのかごに入れる人",
          text: "スプレーの かんは、{中|なか}みを つかい{終|お}わってから、{市|し}の {案内|あんない}の とおりに {出|だ}します。",
          textId: "Kaleng semprot dibuang setelah isinya habis, sesuai panduan kota.",
          answer: "ok", tag: null,
          explain: [
            ["ポイント", "あなを あけるか どうかも、{市|し}で ちがいます。{部屋|へや}の {中|なか}や {火|ひ}の {近|ちか}くで ガスを {出|だ}しません。"]
          ],
          explainId: "Apakah kaleng perlu dilubangi juga berbeda di setiap kota. Jangan mengeluarkan gas di dalam kamar atau dekat api.",
          teacherNote: "札幌市は穴をあけない、長野市は屋外で穴をあける。"
        },
        {
          id: "gbg-g07", image: "gbg_g07.jpg", imageAlt: "台所で、スプレーかんを、紙やバナナのかわが入ったふくろに入れる人",
          text: "スプレーの かんに、{中|なか}みが まだ のこって います。そのまま ほかの ゴミと いっしょに {出|だ}します。",
          textId: "Kaleng semprot masih ada isinya. Dibuang begitu saja bersama sampah lain.",
          answer: "dame", tag: "danger",
          explain: [
            ["なぜ？", "ゴミの {車|くるま}の {中|なか}で ばくはつしたり、{火事|かじ}に なったり します。"],
            ["どうする？", "つかいきれない ときは、{市|し}や {会社|かいしゃ}の {人|ひと}に {聞|き}きます。"]
          ],
          explainId: "Bisa meledak atau menyebabkan kebakaran di truk sampah. Jika isinya tidak bisa dihabiskan, tanyakan ke kota atau orang perusahaan.",
          teacherNote: ""
        },
        {
          id: "gbg-g09", image: "gbg_g09.jpg", imageAlt: "シールがはられたふくろの横で、ゴミを2つのふくろに分ける人",
          text: "{出|だ}した ゴミに「{分|わ}け{方|かた}が ちがいます」の シールが はられて、のこって いました。{分|わ}けなおして、つぎの ただしい {日|ひ}に {出|だ}します。",
          textId: "Sampah yang dibuang ditempeli stiker \"cara memilah salah\" dan tidak diangkut. Memilah ulang, lalu membuangnya pada hari yang benar berikutnya.",
          answer: "ok", tag: null,
          explain: [
            ["ポイント", "シールの {字|じ}が {読|よ}めない ときは、{会社|かいしゃ}の {人|ひと}に {見|み}せて {聞|き}きます。"]
          ],
          explainId: "Jika tulisan stikernya tidak bisa dibaca, tunjukkan dan tanyakan kepada orang perusahaan.",
          teacherNote: "さいたま市などは警告シールを貼って収集しない。分別の間違いで「その場で罰金」とは教えない。"
        },
        {
          id: "gbg-g10", image: "gbg_g10.jpg", imageAlt: "夜、シールとゴミぶくろを持って、ゴミおきばの前を歩く人",
          text: "{出|だ}した ゴミに シールが はられて、のこって いました。{夜|よる}の うちに、シールを はがして、ほかの ゴミおきばに {置|お}きます。",
          textId: "Sampah yang dibuang ditempeli stiker dan tidak diangkut. Malam harinya, stikernya dilepas lalu sampah ditaruh di tempat sampah lain.",
          answer: "dame", tag: "rule",
          explain: [
            ["なぜ？", "ほかの {場所|ばしょ}の {人|ひと}に めいわくです。だれが {出|だ}したか、わかる ことも あります。{会社|かいしゃ}に くじょうが {来|き}ます。"],
            ["どうする？", "{自分|じぶん}で {分|わ}けなおして、ただしい {日|ひ}に {出|だ}します。"]
          ],
          explainId: "Itu mengganggu orang di tempat lain, dan kadang ketahuan siapa yang membuang. Keluhan akan sampai ke perusahaan. Pilah ulang sendiri dan buang pada hari yang benar.",
          teacherNote: ""
        },
        {
          id: "gbg-g12", image: "gbg_g12.jpg", imageAlt: "事務所で、れいぞうこ・つくえ・ひこうきのことを、会社の人に話す人",
          text: "{帰国|きこく}の 2か{月|げつ} {前|まえ}に、つかって いる れいぞうこや つくえを どう するか、{会社|かいしゃ}に そうだんします。",
          textId: "Dua bulan sebelum pulang ke Indonesia, berkonsultasi dengan perusahaan tentang kulkas dan meja yang dipakai.",
          answer: "ok", tag: null,
          explain: [
            ["ポイント", "{大|おお}きな {物|もの}を {捨|す}てるには、もうしこみや お{金|かね}が ひつような ことが あります。{早|はや}く そうだんします。"]
          ],
          explainId: "Membuang barang besar kadang perlu pendaftaran dan biaya. Konsultasikan lebih awal.",
          teacherNote: "粗大ごみは申込制・有料が多い。エアコン・テレビ・冷蔵庫・洗濯機は家電リサイクル法の対象で、リサイクル料金と収集運搬料金がかかる。"
        },
        {
          id: "gbg-g11", image: "gbg_g11.jpg", imageAlt: "道に置いたれいぞうこをのこして、旅行バッグを引いて歩く人",
          text: "{帰国|きこく}の {日|ひ}、もう つかわない れいぞうこを、{寮|りょう}の {前|まえ}の {道|みち}に {置|お}いて {帰|かえ}ります。",
          textId: "Pada hari pulang ke Indonesia, meninggalkan kulkas yang tidak dipakai lagi di jalan depan asrama.",
          answer: "dame", tag: ["law", "meiwaku"],
          explain: [
            ["なぜ？", "{道|みち}に ゴミを {置|お}いて いくのは、ほうりつ いはんに なる ことが あります。{会社|かいしゃ}が かわりに お{金|かね}を はらって かたづける ことに なります。"],
            ["どうする？", "{帰国|きこく}が きまったら、{早|はや}く {会社|かいしゃ}に そうだんします。"]
          ],
          explainId: "Meninggalkan sampah di jalan bisa melanggar hukum. Perusahaan akan menanggung biaya untuk membereskannya. Jika sudah pasti pulang, segera konsultasikan dengan perusahaan.",
          teacherNote: "廃棄物処理法16条（不法投棄。個人は5年以下の拘禁刑または1,000万円以下の罰金）。寮に残したことが全て不法投棄罪になるわけではない。「無料回収」業者は許可の有無を確認。"
        }
      ]
    },

    // ================= セット2　こんなとき、どうする？（◎○✖） =================
    {
      key: "action",
      title: "こんなとき、どうする？",
      titleId: "Kalau begini, bagaimana?",
      description: "いちばん いい ものを えらびます。",
      summary: {
        lines: [
          "ゴミの {分|わ}け{方|かた}は {市|し}で ちがいます。{今|いま}の {市|し}の ルールを たしかめます。",
          "でんち・モバイルバッテリー・スプレーかんは、{火事|かじ}の もとです。ほかの ゴミに まぜません。",
          "{帰国|きこく}の {前|まえ}は、{早|はや}く {会社|かいしゃ}に そうだんして、かたづけて から {帰|かえ}ります。"
        ],
        textId: "Cara memilah sampah berbeda di tiap kota; pastikan aturan kota sekarang. Baterai, power bank, dan kaleng semprot bisa menyebabkan kebakaran; jangan dicampur dengan sampah lain. Sebelum pulang ke Indonesia, segera konsultasikan dengan perusahaan dan bereskan sebelum pergi."
      },
      questions: [
        {
          id: "gbg-c01", icon: "🍳❓",
          text: "こわれた フライパンを {捨|す}てたいです。{何|なに}ゴミか わかりません。",
          textId: "Ingin membuang wajan yang rusak, tetapi tidak tahu termasuk sampah apa.",
          choices: [
            { text: "{市|し}の {案内|あんない}を {見|み}る。わからなければ {会社|かいしゃ}の {人|ひと}に {聞|き}く。", textId: "Melihat panduan kota. Jika masih tidak tahu, bertanya kepada orang perusahaan.", grade: "best" },
            { text: "{燃|も}える ゴミの {袋|ふくろ}に まぜて {出|だ}す。", textId: "Mencampurnya ke kantong sampah bakar.", grade: "ng", note: "のこされて、また もどって {来|き}ます。" },
            { text: "{寮|りょう}の ゴミおきばの {横|よこ}に {置|お}いて おく。", textId: "Menaruhnya di samping tempat sampah asrama.", grade: "ng", note: "だれも もって {行|い}きません。めいわくに なります。" }
          ],
          explainId: "Lihat panduan kota dan tanyakan jika tidak tahu. Jika dicampur sembarangan, sampah tidak diangkut dan kembali. Jika ditaruh di samping tempat sampah, tidak ada yang mengangkutnya dan mengganggu orang lain.",
          teacherNote: ""
        },
        {
          id: "gbg-c02", icon: "🏷️❓",
          text: "{出|だ}した ゴミに、{読|よ}めない {字|じ}の シールが はられて、のこって いました。",
          textId: "Sampah yang dibuang ditempeli stiker bertuliskan huruf yang tidak bisa dibaca, dan tidak diangkut.",
          choices: [
            { text: "シールを {会社|かいしゃ}の {人|ひと}に {見|み}せて、{何|なに}が ちがうか {聞|き}く。", textId: "Menunjukkan stiker ke orang perusahaan dan bertanya apa yang salah.", grade: "best" },
            { text: "スマホで シールを {訳|やく}して、{自分|じぶん}で {分|わ}けなおす。", textId: "Menerjemahkan stiker dengan HP, lalu memilah ulang sendiri.", grade: "best" },
            { text: "{読|よ}めないので、そのままに して おく。", textId: "Karena tidak bisa dibaca, dibiarkan saja.", grade: "ng", note: "ずっと のこって、きんじょの めいわくに なります。" },
            { text: "{夜|よる}の うちに、ほかの {場所|ばしょ}へ もって いく。", textId: "Malam harinya, dibawa ke tempat lain.", grade: "ng" }
          ],
          explainId: "Tanyakan orang perusahaan atau terjemahkan sendiri lalu pilah ulang. Jika dibiarkan, sampah tetap tertinggal dan mengganggu tetangga. Jangan memindahkannya ke tempat lain.",
          teacherNote: ""
        },
        {
          id: "gbg-c03", icon: "📄🚚",
          text: "{帰国|きこく}の {前|まえ}、ポストに「{家具|かぐ}・{家電|かでん}、むりょうで かいしゅうします」の チラシが {入|はい}って いました。",
          textId: "Sebelum pulang, ada brosur di kotak surat: \"Mengambil perabot dan elektronik secara gratis.\"",
          choices: [
            { text: "{会社|かいしゃ}に そうだんしてから きめる。", textId: "Memutuskan setelah berkonsultasi dengan perusahaan.", grade: "best" },
            { text: "すぐ {電話|でんわ}して、{全部|ぜんぶ} わたす。", textId: "Langsung menelepon dan menyerahkan semuanya.", grade: "ng", note: "きょかの ない {業者|ぎょうしゃ}も あります。あとで お{金|かね}を {言|い}われる ことも あります。" },
            { text: "{会社|かいしゃ}に {言|い}わないで、つぎに {入|はい}る {人|ひと}の ために、へやに {置|お}いて いく。", textId: "Tanpa bilang ke perusahaan, meninggalkannya di kamar untuk penghuni berikutnya.", grade: "ng", note: "{会社|かいしゃ}が いいと {言|い}えば OKです。だまって {置|お}いて いくと、かたづける お{金|かね}が かかります。" }
          ],
          explainId: "Konsultasikan dengan perusahaan dulu. Ada pengepul tanpa izin, dan kadang kemudian meminta bayaran. Meninggalkan barang untuk penghuni berikutnya boleh jika perusahaan mengizinkan; jika diam-diam, akan ada biaya untuk membereskannya.",
          teacherNote: "「無料回収」の表示だけで判断しない（環境省）。"
        },
        {
          id: "gbg-c04", icon: "📱🎈",
          text: "スマホの でんちが ふくらんで きました。",
          textId: "Baterai HP mulai menggembung.",
          choices: [
            { text: "つかうのを やめて、{店|みせ}や {市|し}に どう {捨|す}てるか {聞|き}く。", textId: "Berhenti memakainya, lalu bertanya ke toko atau kota cara membuangnya.", grade: "best" },
            { text: "{燃|も}えない ゴミに {出|だ}す。", textId: "Membuangnya ke sampah tidak bisa dibakar.", grade: "ng", note: "つぶされると、{火事|かじ}に なります。" },
            { text: "{自分|じぶん}で あけて、{中|なか}を {見|み}る。", textId: "Membukanya sendiri dan melihat isinya.", grade: "ng", note: "{火|ひ}が {出|で}る ことが あります。" },
            { text: "まだ つかえるので、じゅうでんして つかう。", textId: "Karena masih bisa dipakai, terus diisi daya dan dipakai.", grade: "ng", note: "じゅうでん{中|ちゅう}に {火|ひ}が {出|で}る ことが あります。" }
          ],
          explainId: "Hentikan pemakaian dan tanyakan cara membuangnya ke toko atau kota. Jika dibuang biasa bisa terbakar saat terhimpit; jika dibuka sendiri atau terus diisi daya, bisa keluar api.",
          teacherNote: "膨張・破損した電池は一般の回収箱に入れず、自治体・メーカーに相談（消防庁・JBRC）。"
        }
      ]
    }
  ]
};
