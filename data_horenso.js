// =====================================================================
// テーマ「ほうれんそう」の問題データ
// ・形は data_dorm.js と同じ（OK／ダメ、えらぶ、◎○✖）
// ・ふりがなは {漢字|かんじ} と書く
// ・セット1の絵は hrs_h01.jpg〜hrs_h14.jpg（ChatGPTで作成、900×600）
// ・teacherNote は先生用のメモ（生徒の画面には出ない）
// ・元の案：claude/quiz_draft_horenso_v1.md
// =====================================================================
window.IJFA_THEMES = window.IJFA_THEMES || {};
window.IJFA_THEMES.horenso = {
  key: "horenso",
  title: "ほうれんそう",
  titleId: "Lapor, Kabari, Konsultasi",
  intro: "ほうれんそうの きほんは 3つ。① かくさない　② かってに きめない　③ {早|はや}く {言|い}う。わるい ことほど、{早|はや}く {言|い}います。",
  introId: "Dasar hourensou ada 3: (1) jangan disembunyikan, (2) jangan memutuskan sendiri, (3) sampaikan lebih awal. Semakin buruk beritanya, semakin cepat disampaikan.",
  sets: [
    // ================= セット1　きほん（OK／ダメ） =================
    {
      key: "basic",
      title: "きほん",
      titleId: "Dasar",
      description: "OKですか、ダメですか。よく {読|よ}んで、{考|かんが}えます。",
      questions: [
        {
          id: "hrs-h01", image: "hrs_h01.jpg", imageAlt: "工場で、角がかけた部品をゴミばこに入れようとする人",
          text: "ふりょうひんを {作|つく}って しまいました。だれも {気|き}づいて いないので、だまって すてます。",
          textId: "Membuat barang cacat. Karena tidak ada yang sadar, diam-diam membuangnya.",
          answer: "dame", tag: "rule",
          explain: [
            ["なぜ？", "{同|おな}じ ミスが つづいて いるかも しれません。お{客|きゃく}さんに わるい {物|もの}が とどく ことも あります。"],
            ["ほんとうに あった {話|はなし}", "ミスを かくして、あとで わかった {人|ひと}が います。ミスより、かくした ことが もんだいに なりました。"],
            ["どうする？", "すぐ {上司|じょうし}に {言|い}います。"]
          ],
          explainId: "Mungkin kesalahan yang sama masih berlanjut, dan barang buruk bisa sampai ke pelanggan. Ada orang yang menyembunyikan kesalahan lalu ketahuan; yang jadi masalah adalah menyembunyikannya, bukan kesalahannya. Segera sampaikan kepada atasan.",
          teacherNote: ""
        },
        {
          id: "hrs-h02", image: "hrs_h02.jpg", imageAlt: "角がかけた部品をゆびさして、上司に見せる人",
          text: "ふりょうひんを {作|つく}って しまいました。すぐ {上司|じょうし}に {言|い}って、どこから わるいか、いっしょに {見|み}ます。",
          textId: "Membuat barang cacat. Segera memberi tahu atasan dan bersama-sama memeriksa mulai dari mana yang rusak.",
          answer: "ok", tag: null,
          explain: [
            ["ポイント", "{早|はや}く {言|い}えば、すてる {物|もの}が {少|すく}なく なります。"]
          ],
          explainId: "Jika disampaikan cepat, barang yang harus dibuang jadi lebih sedikit.",
          teacherNote: ""
        },
        {
          id: "hrs-h03", image: "hrs_h03.jpg", imageAlt: "はこと部品をゆびさして、上司と話す人",
          text: "しじを {聞|き}きました。「この {部品|ぶひん}を 10こ、Aの はこですね」と くりかえして たしかめます。",
          textId: "Mendengar instruksi. Mengulanginya untuk memastikan: \"Komponen ini 10 buah, ke kotak A, ya.\"",
          answer: "ok", tag: null,
          explain: [
            ["ポイント", "くりかえすと、まちがいに すぐ {気|き}づけます。"]
          ],
          explainId: "Dengan mengulang, kesalahan bisa langsung diketahui.",
          teacherNote: ""
        },
        {
          id: "hrs-h04", image: "hrs_h04.jpg", imageAlt: "上司が話していて、こまった顔でわらう人",
          text: "しじが はやくて、よく わかりませんでした。「はい」と {言|い}って、「たぶん こうだろう」と {思|おも}って やります。",
          textId: "Instruksinya cepat dan kurang paham. Menjawab \"Ya\" lalu mengerjakan dengan menebak \"mungkin begini\".",
          answer: "dame", tag: "rule",
          explain: [
            ["なぜ？", "ちがって いたら、ぜんぶ やりなおしです。"],
            ["どうする？", "「すみません、もう{一度|いちど} おねがいします」と {言|い}います。"]
          ],
          explainId: "Jika salah, semuanya harus diulang. Katakan, \"Sumimasen, mou ichido onegaishimasu.\"",
          teacherNote: ""
        },
        {
          id: "hrs-h06", image: "hrs_h06.jpg", imageAlt: "つんだはこをゆびさして、上司に話す人",
          text: "{作業|さぎょう}が {終|お}わりました。{上司|じょうし}に「{終|お}わりました。つぎは {何|なに}を しますか」と {言|い}います。",
          textId: "Pekerjaan selesai. Berkata kepada atasan, \"Sudah selesai. Selanjutnya apa yang harus saya kerjakan?\"",
          answer: "ok", tag: null,
          explain: [
            ["ポイント", "{終|お}わった ことを つたえると、{上司|じょうし}は つぎの {仕事|しごと}を たのめます。"]
          ],
          explainId: "Dengan memberi tahu bahwa sudah selesai, atasan bisa memberi pekerjaan berikutnya.",
          teacherNote: ""
        },
        {
          id: "hrs-h05", image: "hrs_h05.jpg", imageAlt: "休けい室でスマホを見る人と、まどの向こうにいる上司",
          text: "{作業|さぎょう}が {終|お}わりました。{上司|じょうし}に {言|い}わないで、{休|きゅう}けい{室|しつ}で スマホを {見|み}て {待|ま}ちます。",
          textId: "Pekerjaan selesai. Tanpa memberi tahu atasan, menunggu sambil main HP di ruang istirahat.",
          answer: "dame", tag: "rule",
          explain: [
            ["なぜ？", "{上司|じょうし}は、あなたが まだ {作業中|さぎょうちゅう}だと {思|おも}って います。つぎの {仕事|しごと}を たのめません。"],
            ["どうする？", "「{終|お}わりました」と {言|い}って、つぎの {仕事|しごと}を {聞|き}きます。"]
          ],
          explainId: "Atasan mengira Anda masih bekerja, sehingga tidak bisa memberi pekerjaan berikutnya. Katakan \"Owarimashita\" lalu tanyakan pekerjaan berikutnya.",
          teacherNote: ""
        },
        {
          id: "hrs-h07", image: "hrs_h07.jpg", imageAlt: "夕方、上司に頭を下げて話す人。上司はうでを組んでいる",
          text: "{上司|じょうし}に「3{時|じ}までに」と {言|い}われましたが、まにあいません。{終|お}わってから「おくれました」と {言|い}います。",
          textId: "Atasan berkata \"sampai jam 3\", tetapi tidak akan sempat. Setelah selesai baru berkata, \"Saya terlambat.\"",
          answer: "dame", tag: "rule",
          explain: [
            ["なぜ？", "{早|はや}く わかれば、{上司|じょうし}は {人|ひと}を ふやす ことが できました。"],
            ["どうする？", "まにあわないと わかった とき、すぐ {言|い}います。"]
          ],
          explainId: "Jika tahu lebih awal, atasan bisa menambah orang. Sampaikan segera saat tahu tidak akan sempat.",
          teacherNote: ""
        },
        {
          id: "hrs-h08", image: "hrs_h08.jpg", imageAlt: "昼、つくえの部品をゆびさして、上司に話す人",
          text: "まにあわないと わかったので、2{時|じ}に「あと 1{時間|じかん} かかります」と {上司|じょうし}に {言|い}います。",
          textId: "Karena tahu tidak akan sempat, pukul 2 berkata kepada atasan, \"Masih perlu 1 jam lagi.\"",
          answer: "ok", tag: null,
          explain: [
            ["ポイント", "わるい ことほど、{早|はや}く {言|い}います。"]
          ],
          explainId: "Semakin buruk beritanya, semakin cepat disampaikan.",
          teacherNote: ""
        },
        {
          id: "hrs-h10", image: "hrs_h10.jpg", imageAlt: "事務所で、書類を持って、会社の人に見せる人",
          text: "{先|せん}ぱいの {休|やす}みと、{自分|じぶん}の {休|やす}みが ちがいます。けいやくしょを {持|も}って、{会社|かいしゃ}の {人|ひと}に {聞|き}きます。",
          textId: "Hari libur senior dan hari libur Anda berbeda. Membawa kontrak dan bertanya kepada orang perusahaan.",
          answer: "ok", tag: null,
          explain: [
            ["ポイント", "{休|やす}みや きゅうりょうは、{人|ひと}に よって ちがう ことが あります。{自分|じぶん}の けいやくしょが きじゅんです。"]
          ],
          explainId: "Libur dan gaji bisa berbeda tiap orang. Patokannya adalah kontrak Anda sendiri.",
          teacherNote: "シラバス４のQ&A（会社のカレンダー・自分の雇用条件書を確認）。"
        },
        {
          id: "hrs-h09", image: "hrs_h09.jpg", imageAlt: "夜のへやで、家族とビデオ電話をする人。ふきだしに、やじるしとお金",
          text: "{先|せん}ぱいが「{来月|らいげつ}から きゅうりょうが {上|あ}がるよ」と {言|い}いました。{会社|かいしゃ}に たしかめないで、{家族|かぞく}に「きゅうりょうが {上|あ}がる」と {言|い}います。",
          textId: "Senior berkata, \"Mulai bulan depan gaji naik.\" Tanpa memastikan ke perusahaan, memberi tahu keluarga, \"Gaji akan naik.\"",
          answer: "dame", tag: "danger",
          explain: [
            ["なぜ？", "{先|せん}ぱいと あなたの けいやくは、ちがう ことが あります。"],
            ["ほんとうに あった {話|はなし}", "{先|せん}ぱいの {話|はなし}を しんじて、「きゅうりょうが ちがう」と {会社|かいしゃ}に もんくを {言|い}った {人|ひと}が います。でも、けいやくしょの とおりでした。"],
            ["どうする？", "{自分|じぶん}の けいやくしょを {見|み}ます。わからなければ、{会社|かいしゃ}に {聞|き}きます。"]
          ],
          explainId: "Kontrak senior dan Anda bisa berbeda. Ada orang yang percaya cerita senior lalu protes \"gajinya beda\" ke perusahaan, padahal sesuai kontrak. Lihat kontrak sendiri; jika tidak paham, tanyakan ke perusahaan.",
          teacherNote: "シラバス４の事例（雇用契約書を確認せず先輩の話をうのみにした）。"
        },
        {
          id: "hrs-h11", image: "hrs_h11.jpg", imageAlt: "部品のはこを動かす人と、うしろを向いている上司",
          text: "もっと はやく できる やり{方|かた}を {見|み}つけました。{上司|じょうし}に {言|い}わないで、やり{方|かた}を かえます。",
          textId: "Menemukan cara yang lebih cepat. Mengubah cara kerja tanpa memberi tahu atasan.",
          answer: "dame", tag: ["rule", "danger"],
          explain: [
            ["なぜ？", "はやくても、あんぜんや しつが わるく なる ことが あります。{上司|じょうし}が しらない やり{方|かた}は、だれも チェック できません。"],
            ["どうする？", "やる {前|まえ}に、{上司|じょうし}に そうだんします。"]
          ],
          explainId: "Walaupun lebih cepat, keselamatan atau kualitas bisa menurun. Cara yang tidak diketahui atasan tidak bisa diperiksa siapa pun. Konsultasikan dulu sebelum mencoba.",
          teacherNote: ""
        },
        {
          id: "hrs-h12", image: "hrs_h12.jpg", imageAlt: "部品のならべ方の図を、上司に見せて話す人",
          text: "もっと はやく できる やり{方|かた}を {見|み}つけました。「こう しても いいですか」と {上司|じょうし}に そうだんします。",
          textId: "Menemukan cara yang lebih cepat. Berkonsultasi kepada atasan, \"Bolehkah saya melakukannya seperti ini?\"",
          answer: "ok", tag: null,
          explain: [
            ["ポイント", "いい アイデアは、そうだんすれば、みんなの やり{方|かた}に なります。"]
          ],
          explainId: "Ide yang bagus, jika dikonsultasikan, bisa menjadi cara kerja semua orang.",
          teacherNote: ""
        },
        {
          id: "hrs-h14", image: "hrs_h14.jpg", imageAlt: "角がかけた部品を、赤いわんしょうの人に見せる人。上司のいすにはだれもいない",
          text: "ミスを しました。{上司|じょうし}が いません。{近|ちか}くの リーダーに つたえて、あとで {上司|じょうし}にも {言|い}います。",
          textId: "Membuat kesalahan, tetapi atasan tidak ada. Menyampaikan kepada leader di dekat, lalu nanti juga memberi tahu atasan.",
          answer: "ok", tag: null,
          explain: [
            ["ポイント", "{上司|じょうし}が いない ときは、ほかの {人|ひと}に {言|い}います。{待|ま}つ ことは しません。"]
          ],
          explainId: "Jika atasan tidak ada, sampaikan kepada orang lain. Jangan menunggu.",
          teacherNote: ""
        },
        {
          id: "hrs-h13", image: "hrs_h13.jpg", imageAlt: "電話をしている上司を見ながら、角がかけた部品をつくえに置く人",
          text: "{小|ちい}さい ミスを しました。{上司|じょうし}は いそがしそうなので、{仕事|しごと}が {終|お}わってから {言|い}います。",
          textId: "Membuat kesalahan kecil. Karena atasan tampak sibuk, baru akan memberi tahu setelah kerja selesai.",
          answer: "dame", tag: "rule",
          explain: [
            ["なぜ？", "{小|ちい}さい ミスも、{時間|じかん}が たつと {大|おお}きく なります。"],
            ["どうする？", "「すみません、{今|いま} いいですか」と {言|い}って、すぐ つたえます。"]
          ],
          explainId: "Kesalahan kecil pun bisa membesar seiring waktu. Katakan \"Sumimasen, ima ii desu ka\" lalu segera sampaikan.",
          teacherNote: ""
        }
      ]
    },

    // ================= セット2　こんなとき、どうする？（◎○✖） =================
    {
      key: "action",
      title: "こんなとき、どうする？",
      titleId: "Kalau begini, bagaimana?",
      description: "いちばん いい ものを えらびます。",
      questions: [
        {
          id: "hrs-c01", icon: "💴❓",
          text: "きゅうりょうが、{思|おも}って いたより 3{万円|まんえん} {少|すく}ないです。",
          textId: "Gaji 30.000 yen lebih sedikit dari yang diperkirakan.",
          choices: [
            { text: "きゅうりょうめいさいと けいやくしょを {見|み}て、{会社|かいしゃ}の {人|ひと}に {聞|き}く。", textId: "Melihat slip gaji dan kontrak, lalu bertanya kepada perusahaan.", grade: "best" },
            { text: "{会社|かいしゃ}に {聞|き}いても わからない ときは、くみあいや IJFAに そうだんする。", textId: "Jika masih tidak paham setelah bertanya, berkonsultasi dengan kumiai atau IJFA.", grade: "best" },
            { text: "{先|せん}ぱいに「だまされたんだよ」と {言|い}われたので、{仕事|しごと}を {休|やす}んで おこって いる ことを つたえる。", textId: "Senior bilang \"kamu ditipu\", lalu tidak masuk kerja untuk menunjukkan marah.", grade: "ng", note: "まず、{何|なに}が ちがうか たしかめます。" },
            { text: "だまって、{休|やす}みの {日|ひ}に ほかの アルバイトを さがす。", textId: "Diam-diam mencari kerja sambilan di hari libur.", grade: "ng", note: "ほかの {仕事|しごと}は ほうりつ いはんです。" }
          ],
          explainId: "Pertama, lihat slip gaji dan kontrak lalu tanyakan ke perusahaan. Jika masih tidak paham, berkonsultasi dengan kumiai atau IJFA. Jangan langsung marah karena cerita senior. Kerja sambilan lain melanggar hukum.",
          teacherNote: "税金・社会保険・寮費などの控除を知らずに「少ない」と思う例が多い。シラバス８のQ&A（会社に確認してから組合・送り出し機関へ）。技能実習生の資格外活動は不可。"
        },
        {
          id: "hrs-c02", icon: "🤕🙋‍♀️",
          text: "{生理|せいり}で おなかが とても いたいです。{上司|じょうし}は {男性|だんせい}で、{言|い}いにくいです。",
          textId: "Sedang haid dan perut sangat sakit. Atasan laki-laki, jadi sulit mengatakannya.",
          choices: [
            { text: "「{体|たい}ちょうが わるいです。{少|すこ}し {休|やす}んでも いいですか」と {上司|じょうし}に {言|い}う。", textId: "Berkata kepada atasan, \"Saya kurang enak badan. Boleh istirahat sebentar?\"", grade: "best", note: "くわしく {言|い}わなくても いいです。" },
            { text: "{女性|じょせい}の {社員|しゃいん}や {先|せん}ぱいに {話|はな}して、つたえて もらう。", textId: "Bercerita kepada karyawan atau senior perempuan dan meminta tolong disampaikan.", grade: "best" },
            { text: "はずかしいので、がまんして きかいの {仕事|しごと}を つづける。", textId: "Karena malu, menahan diri dan terus bekerja dengan mesin.", grade: "ng", note: "ぐあいが わるい ときの {仕事|しごと}は、けがの もとです。" },
            { text: "{何|なに}も {言|い}わないで、トイレで {長|なが}く {休|やす}む。", textId: "Diam-diam istirahat lama di toilet.", grade: "ng", note: "みんなが あなたを さがします。" }
          ],
          explainId: "Tidak perlu menjelaskan detail; cukup bilang kurang enak badan. Bisa juga minta tolong karyawan perempuan. Bekerja dengan mesin saat tidak sehat bisa menyebabkan cedera, dan diam-diam di toilet membuat semua orang mencari Anda.",
          teacherNote: "シラバス６・８（生理痛のときの相談相手を持つ）。会社に女性社員がいない場合もあるので、Aを先に練習する。"
        },
        {
          id: "hrs-c03", icon: "✋😣",
          text: "{日本人|にほんじん}の どうりょうに、{頭|あたま}を なでられました。いやでした。",
          textId: "Rekan kerja orang Jepang mengelus kepala Anda. Anda tidak suka.",
          choices: [
            { text: "「すみません、{頭|あたま}は さわらないで ください」と、ていねいに {言|い}う。", textId: "Berkata dengan sopan, \"Maaf, tolong jangan sentuh kepala saya.\"", grade: "best" },
            { text: "{自分|じぶん}で {言|い}いにくいので、{上司|じょうし}や くみあい・IJFAに そうだんする。", textId: "Karena sulit mengatakan sendiri, berkonsultasi dengan atasan, kumiai, atau IJFA.", grade: "best" },
            { text: "{大|おお}きな {声|こえ}で おこる。", textId: "Marah dengan suara keras.", grade: "ng", note: "あいては、わるい いみで して いない ことが {多|おお}いです。" },
            { text: "だまって がまんして、その {人|ひと}と {話|はな}さない ように する。", textId: "Diam, menahan diri, dan menghindari orang itu.", grade: "ng", note: "あいては {気|き}づかないで、また します。" }
          ],
          explainId: "Hal yang tidak Anda sukai boleh disampaikan dengan sopan. Biasanya orang itu tidak bermaksud buruk, jadi jangan marah dengan suara keras. Jika diam saja, ia tidak sadar dan akan mengulanginya.",
          teacherNote: "シラバス８の事例（インドネシアでは頭を神聖な場所とする考え方がある。日本では悪意なく触ることがある）。「いやなことは、ていねいに言っていい」と教える。"
        },
        {
          id: "hrs-c04", icon: "👊🆘",
          text: "{会社|かいしゃ}の {人|ひと}に たたかれました。",
          textId: "Dipukul oleh orang perusahaan.",
          choices: [
            { text: "くみあいや IJFAに、すぐ そうだんする。", textId: "Segera berkonsultasi dengan kumiai atau IJFA.", grade: "best" },
            { text: "たたいた {人|ひと}では ない {上司|じょうし}に そうだんする。", textId: "Berkonsultasi dengan atasan lain yang bukan pelakunya.", grade: "ok", note: "いいです。でも、くみあい・IJFAにも {言|い}います。" },
            { text: "「{自分|じぶん}が わるかったから」と、だれにも {言|い}わない。", textId: "Tidak bilang siapa pun karena \"saya yang salah\".", grade: "ng", note: "どんな りゆうでも、たたくのは ダメです。" },
            { text: "やりかえす。", textId: "Membalas.", grade: "ng", note: "あなたも もんだいに なります。" }
          ],
          explainId: "Apa pun alasannya, memukul tidak boleh. Segera berkonsultasi dengan kumiai atau IJFA. Berkonsultasi dengan atasan lain juga boleh, tetapi beri tahu kumiai/IJFA juga. Jika membalas, Anda juga akan bermasalah.",
          teacherNote: "シラバス８のQ&A（従業員からなら社長・組合・送り出し機関、社長からなら組合・送り出し機関）。けががあれば病院、危険なら110。OTITの番号は別途説明。"
        },
        {
          id: "hrs-c05", icon: "😞🏢",
          text: "{仕事|しごと}で {大|おお}きな ミスを して、{上司|じょうし}に つよく おこられました。つぎの {日|ひ}、{会社|かいしゃ}に {行|い}きたく ありません。",
          textId: "Membuat kesalahan besar dan dimarahi keras oleh atasan. Keesokan harinya, tidak ingin pergi ke kantor.",
          choices: [
            { text: "{会社|かいしゃ}に {行|い}って、「きのうは すみませんでした。つぎは こう します」と {言|い}う。", textId: "Datang ke kantor dan berkata, \"Maaf atas kemarin. Selanjutnya saya akan melakukannya begini.\"", grade: "best" },
            { text: "つらい {気|き}もちを、くみあいや IJFAに {話|はな}す。", textId: "Menceritakan perasaan berat kepada kumiai atau IJFA.", grade: "best" },
            { text: "れんらくしないで {休|やす}む。", textId: "Tidak masuk tanpa kabar.", grade: "ng", note: "もっと {大|おお}きな もんだいに なります。" },
            { text: "{友|とも}だちに たのんで、「びょうきです」と うそを {言|い}って もらう。", textId: "Minta tolong teman berbohong \"dia sakit\".", grade: "ng" }
          ],
          explainId: "Dimarahi bukan berarti dibenci. Datang, minta maaf, dan sampaikan apa yang akan Anda lakukan selanjutnya. Perasaan berat boleh diceritakan kepada kumiai atau IJFA. Tidak masuk tanpa kabar atau berbohong membuat masalah lebih besar.",
          teacherNote: "怒られた翌日の無断欠勤・失踪につながる流れを止める問題。「怒られた＝嫌われた」ではないことも話せる。"
        },
        {
          id: "hrs-c06", icon: "📲💰",
          text: "{友|とも}だちから「もっと きゅうりょうが いい {仕事|しごと}が ある。{会社|かいしゃ}を やめて {来|き}て」と さそわれました。",
          textId: "Teman mengajak, \"Ada pekerjaan dengan gaji lebih tinggi. Keluar dari perusahaan dan datanglah.\"",
          choices: [
            { text: "ことわる。こまって いる ことが あれば、{会社|かいしゃ}・くみあい・IJFAに そうだんする。", textId: "Menolak; jika ada masalah, berkonsultasi dengan perusahaan, kumiai, atau IJFA.", grade: "best" },
            { text: "「こんな {話|はなし}が ありました」と、くみあいや IJFAに {言|い}う。", textId: "Memberi tahu kumiai atau IJFA, \"Ada tawaran seperti ini.\"", grade: "best" },
            { text: "{話|はなし}だけ {聞|き}きに、{休|やす}みの {日|ひ}に {会|あ}いに {行|い}く。", textId: "Pergi menemui di hari libur hanya untuk mendengar.", grade: "ng", note: "はじめは「{休|やす}みの {日|ひ}だけ」と さそわれます。" },
            { text: "{会社|かいしゃ}に {言|い}わないで、{休|やす}みの {日|ひ}だけ その {仕事|しごと}を する。", textId: "Tanpa bilang perusahaan, bekerja di sana hanya di hari libur.", grade: "ng", note: "ほうりつ いはんです。{日本|にほん}に いられなく なります。" }
          ],
          explain: [
            ["ほんとうに あった {話|はなし}", "{休|やす}みの {日|ひ}の アルバイトに さそわれて、そのあと {会社|かいしゃ}から いなく なった {人|ひと}が います。{仕事|しごと}は なく、へやから {出|で}られなく なりました。"]
          ],
          explainId: "Ada orang yang diajak kerja sambilan di hari libur lalu kabur dari perusahaan; ternyata tidak ada pekerjaan dan ia tidak bisa keluar dari kamar. Tolak, dan beri tahu kumiai atau IJFA. Bekerja di tempat lain melanggar hukum dan Anda tidak bisa tinggal di Jepang lagi.",
          teacherNote: "シラバス６の失踪事例（土日にアパートに来てアルバイトに誘い、数か月後に失踪の手引き。その後は仕事がなく缶詰め）。失踪すると送り出し機関として助けられない。"
        }
      ]
    },

    // ================= セット3　つたえる（◎○✖） =================
    {
      key: "tsutaeru",
      title: "つたえる",
      titleId: "Menyampaikan",
      description: "{上司|じょうし}に {言|い}う {言|い}い{方|かた}を えらびます。",
      intro: {
        title: "ほうこくの かたち",
        lines: [
          ["h", "{何|なに}を ＋ どう した ＋ {今|いま} どう なって いるか"],
          ["li", "「すみません。Aの はこに {入|い}れる {部品|ぶひん}を、Bの はこに {入|い}れて しまいました。{今|いま} 10こ あります。」"]
        ],
        textId: "Pola laporan: apa + apa yang terjadi + keadaan sekarang. Contoh: \"Sumimasen. A no hako ni ireru buhin o, B no hako ni irete shimaimashita. Ima 10-ko arimasu.\""
      },
      questions: [
        {
          id: "hrs-t01", icon: "📦🔀",
          text: "{部品|ぶひん}を、ちがう はこに {入|い}れて しまいました。{上司|じょうし}に {言|い}います。",
          textId: "Memasukkan komponen ke kotak yang salah. Menyampaikan kepada atasan.",
          choices: [
            { text: "「すみません。Aの はこに {入|い}れる {部品|ぶひん}を、Bの はこに 10こ {入|い}れて しまいました。」", textId: "\"Sumimasen. A no hako ni ireru buhin o, B no hako ni 10-ko irete shimaimashita.\"", grade: "best" },
            { text: "「すみません、まちがえました。」", textId: "\"Sumimasen, machigaemashita.\"", grade: "ng", note: "{何|なに}を どう まちがえたか、わかりません。" },
            { text: "「Bの はこが ちかくに ありました。」", textId: "\"B no hako ga chikaku ni arimashita.\" (Kotak B ada di dekat saya.)", grade: "ng", note: "あやまる ことばが なく、いいわけに {聞|き}こえます。" }
          ],
          explainId: "Sebutkan apa dan bagaimana kesalahannya. \"Machigaemashita\" saja tidak jelas. Menyebut alasan tanpa minta maaf terdengar seperti dalih.",
          teacherNote: ""
        },
        {
          id: "hrs-t02", icon: "🕒🗣️",
          text: "{作業|さぎょう}が、3{時|じ}に まにあいません。{上司|じょうし}に {言|い}います。",
          textId: "Pekerjaan tidak akan selesai sampai jam 3. Menyampaikan kepada atasan.",
          choices: [
            { text: "「すみません。Aの {作業|さぎょう}は、あと 1{時間|じかん} かかります。4{時|じ}に {終|お}わります。」", textId: "\"Sumimasen. A no sagyou wa, ato 1-jikan kakarimasu. 4-ji ni owarimasu.\"", grade: "best" },
            { text: "「すみません、おそく なります。」", textId: "\"Sumimasen, osoku narimasu.\"", grade: "ng", note: "どのくらい おそいか、わかりません。" },
            { text: "{何|なに}も {言|い}わないで、いそいで やる。", textId: "Tidak bilang apa-apa dan buru-buru mengerjakan.", grade: "ng" }
          ],
          explainId: "Sebutkan berapa lama lagi dan jam berapa selesai. \"Osoku narimasu\" saja tidak jelas seberapa terlambat.",
          teacherNote: ""
        },
        {
          id: "hrs-t03", icon: "🔢🔁",
          text: "{上司|じょうし}が「この {部品|ぶひん}、20こ、2ばんの たなに {入|い}れて」と {言|い}いました。",
          textId: "Atasan berkata, \"Komponen ini, 20 buah, masukkan ke rak nomor 2.\"",
          choices: [
            { text: "「はい。この {部品|ぶひん}を 20こ、2ばんの たなですね。」", textId: "\"Hai. Kono buhin o 20-ko, 2-ban no tana desu ne.\"", grade: "best" },
            { text: "「はい。」", textId: "\"Hai.\"", grade: "ng", note: "まちがって {聞|き}いて いても、{気|き}づけません。" },
            { text: "「わかりました。たな ですね。」", textId: "\"Wakarimashita. Tana desu ne.\"", grade: "ng", note: "{数|かず}と ばんごうが ありません。" }
          ],
          explainId: "Ulangi angka dan nomornya. Hanya \"Hai\" tidak bisa menangkap salah dengar. Tanpa jumlah dan nomor, pengulangannya tidak berguna.",
          teacherNote: "数字の聞き取り（シラバス９）。復唱は指差し確認と同じ考え方。"
        },
        {
          id: "hrs-t04", icon: "💴🗣️",
          text: "きゅうりょうが、けいやくしょより {少|すく}ないです。{会社|かいしゃ}の {人|ひと}に {聞|き}きます。",
          textId: "Gaji lebih kecil daripada di kontrak. Bertanya kepada orang perusahaan.",
          choices: [
            { text: "「すみません、そうだんが あります。{今月|こんげつ}の きゅうりょうが、けいやくしょより 3{万円|まんえん} {少|すく}ないです。りゆうを {教|おし}えて ください。」", textId: "\"Sumimasen, soudan ga arimasu. Kongetsu no kyuuryou ga, keiyakusho yori 3-man-en sukunai desu. Riyuu o oshiete kudasai.\"", grade: "best" },
            { text: "「きゅうりょうが おかしいです。」", textId: "\"Kyuuryou ga okashii desu.\"", grade: "ng", note: "{何|なに}が どう おかしいか、わかりません。" },
            { text: "「どろぼうですか。」", textId: "\"Dorobou desu ka.\" (Apakah Anda pencuri?)", grade: "ng", note: "まだ りゆうが わかりません。けんかに なります。" }
          ],
          explainId: "Sebutkan bulan, berapa selisihnya, lalu minta penjelasan. \"Kyuuryou ga okashii desu\" tidak jelas. Menuduh \"pencuri\" sebelum tahu alasannya akan memicu pertengkaran.",
          teacherNote: ""
        }
      ]
    },

    // ================= セット4　だれに 言う？（えらぶ） =================
    {
      key: "dare",
      title: "だれに {言|い}う？",
      titleId: "Kepada siapa?",
      description: "{会社|かいしゃ}の {人|ひと}？ くみあい・IJFA？ 110・119？",
      options: [
        { key: "company", label: "{会社|かいしゃ}の {人|ひと}", labelId: "Orang perusahaan", color: "blue", icon: "🏢" },
        { key: "kumiai", label: "くみあい・IJFA", labelId: "Kumiai / IJFA", color: "green", icon: "🤝" },
        { key: "emergency", label: "110・119", labelId: "110 / 119", color: "red", icon: "🚨" }
      ],
      intro: {
        title: "だれに {言|い}う？",
        lines: [
          ["li", "{仕事|しごと}の ことは、まず {会社|かいしゃ}の {人|ひと}。"],
          ["li", "{会社|かいしゃ}に {言|い}いにくい こと、{会社|かいしゃ}の {人|ひと}が した ことは、くみあい・IJFA。"],
          ["li", "いのちが あぶない ときは、110・119。"]
        ],
        textId: "Urusan pekerjaan, pertama ke orang perusahaan. Hal yang sulit disampaikan ke perusahaan atau yang dilakukan orang perusahaan, ke kumiai/IJFA. Jika nyawa terancam, 110/119."
      },
      summary: {
        lines: [
          "① かくさない　② かってに きめない　③ {早|はや}く {言|い}う。",
          "{先|せん}ぱいの {話|はなし}より、{自分|じぶん}の けいやくしょと {会社|かいしゃ}の せつめいを たしかめます。",
          "{会社|かいしゃ}に {言|い}いにくい ことは、くみあい・IJFAに そうだんして いいです。"
        ],
        textId: "(1) Jangan disembunyikan, (2) jangan memutuskan sendiri, (3) sampaikan lebih awal. Daripada cerita senior, pastikan kontrak sendiri dan penjelasan perusahaan. Hal yang sulit disampaikan ke perusahaan boleh dikonsultasikan ke kumiai atau IJFA."
      },
      questions: [
        {
          id: "hrs-w01", icon: "⚙️❓",
          text: "きかいの つかい{方|かた}が わかりません。",
          textId: "Tidak tahu cara memakai mesin.",
          answer: "company",
          explain: [
            ["ポイント", "{仕事|しごと}の ことは、まず {会社|かいしゃ}の {人|ひと}に {聞|き}きます。"]
          ],
          explainId: "Urusan pekerjaan, pertama tanyakan kepada orang perusahaan.",
          teacherNote: ""
        },
        {
          id: "hrs-w05", icon: "🛂🏢",
          text: "{会社|かいしゃ}の {人|ひと}に「パスポートは {会社|かいしゃ}で あずかる」と {言|い}われました。",
          textId: "Orang perusahaan berkata, \"Paspor disimpan di perusahaan.\"",
          answer: "kumiai",
          explain: [
            ["なぜ？", "パスポートや ざいりゅうカードは、{自分|じぶん}で もちます。{会社|かいしゃ}が あずかるのは ダメです。"]
          ],
          explainId: "Paspor dan kartu izin tinggal dipegang sendiri. Perusahaan tidak boleh menyimpannya.",
          teacherNote: "技能実習法で、旅券・在留カードの保管は禁止。本人の希望で預ける場合も問題になりやすい。"
        },
        {
          id: "hrs-w07", icon: "🧍‍♂️💤",
          text: "{友|とも}だちが たおれて、よんでも こたえません。",
          textId: "Teman pingsan dan tidak merespons saat dipanggil.",
          answer: "emergency",
          explain: [
            ["どうする？", "119です。そのあと、{会社|かいしゃ}にも {言|い}います。"]
          ],
          explainId: "Telepon 119. Setelah itu, beri tahu juga perusahaan.",
          teacherNote: ""
        },
        {
          id: "hrs-w03", icon: "💴❓",
          text: "{会社|かいしゃ}に きゅうりょうの ことを {聞|き}きましたが、せつめいが ありません。",
          textId: "Sudah bertanya soal gaji ke perusahaan, tetapi tidak ada penjelasan.",
          answer: "kumiai",
          explain: [
            ["ポイント", "まず {会社|かいしゃ}に {聞|き}きました。それでも わからない ときは、くみあい・IJFAです。"]
          ],
          explainId: "Anda sudah bertanya ke perusahaan. Jika masih tidak jelas, ke kumiai/IJFA.",
          teacherNote: ""
        },
        {
          id: "hrs-w02", icon: "🤕🙋‍♀️",
          text: "{生理|せいり}で おなかが いたくて、{少|すこ}し {休|やす}みたいです。",
          textId: "Sedang haid, perut sakit, ingin istirahat sebentar.",
          answer: "company",
          explain: [
            ["ポイント", "{仕事|しごと}を {休|やす}む ことは、{会社|かいしゃ}の {人|ひと}に {言|い}います。{言|い}いにくい ときは、{女性|じょせい}の {社員|しゃいん}に {言|い}っても いいです。"]
          ],
          explainId: "Istirahat dari pekerjaan disampaikan kepada orang perusahaan. Jika sulit, boleh lewat karyawan perempuan.",
          teacherNote: ""
        },
        {
          id: "hrs-w08", icon: "📲💰",
          text: "{友|とも}だちに「{休|やす}みの {日|ひ}だけ、いい アルバイトが ある」と さそわれました。",
          textId: "Teman mengajak, \"Ada kerja sambilan bagus hanya di hari libur.\"",
          answer: "kumiai",
          explain: [
            ["どうする？", "ことわって、くみあい・IJFAに {言|い}います。（{会社|かいしゃ}の {人|ひと}に {言|い}っても いいです）"]
          ],
          explainId: "Tolak, lalu beri tahu kumiai/IJFA. (Memberi tahu orang perusahaan juga boleh.)",
          teacherNote: "会社に言ってもよいが、生徒が言いにくい場面なので正解はくみあい・IJFAにした。"
        },
        {
          id: "hrs-w06", icon: "🌙🚪",
          text: "{夜|よる}、{寮|りょう}に {知|し}らない {人|ひと}が {入|はい}って きました。こわいです。",
          textId: "Malam hari, orang tak dikenal masuk ke asrama. Takut.",
          answer: "emergency",
          explain: [
            ["どうする？", "あぶない ときは、すぐ 110。そのあと、{会社|かいしゃ}にも {言|い}います。"]
          ],
          explainId: "Jika berbahaya, segera telepon 110. Setelah itu, beri tahu juga perusahaan.",
          teacherNote: ""
        },
        {
          id: "hrs-w04", icon: "👊🏢",
          text: "{社長|しゃちょう}に たたかれました。",
          textId: "Dipukul oleh direktur.",
          answer: "kumiai",
          explain: [
            ["ポイント", "{会社|かいしゃ}の {人|ひと}が した ことは、くみあい・IJFAに {言|い}います。けがが ひどい とき、また あぶない ときは、110・119です。"]
          ],
          explainId: "Hal yang dilakukan orang perusahaan disampaikan ke kumiai/IJFA. Jika lukanya parah atau masih berbahaya, 110/119.",
          teacherNote: "シラバス８のQ&A（社長からなら組合・送り出し機関）。"
        }
      ]
    }
  ]
};
