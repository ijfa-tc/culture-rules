// =====================================================================
// テーマ「さいがい・びょうき」の問題データ
// ・形は data_dorm.js と同じ（OK／ダメ、◎○✖）
// ・ふりがなは {漢字|かんじ} と書く
// ・セット1の絵は dis_d01.jpg〜dis_d14.jpg（ChatGPTで作成、900×600）
// ・teacherNote は先生用のメモ（生徒の画面には出ない）
// ・元の案：claude/quiz_draft_disaster_v1.md
// =====================================================================
window.IJFA_THEMES = window.IJFA_THEMES || {};
window.IJFA_THEMES.disaster = {
  key: "disaster",
  title: "さいがい・びょうき",
  titleId: "Bencana & Sakit",
  intro: "さいがいの ときは、まず いのちを まもります。{会社|かいしゃ}の {返事|へんじ}を {待|ま}たないで、にげる・119に {電話|でんわ}する。そのあとで、{会社|かいしゃ}に つたえます。",
  introId: "Saat bencana, lindungi nyawa terlebih dahulu. Jangan menunggu jawaban perusahaan; mengungsi atau telepon 119. Setelah itu, sampaikan kepada perusahaan.",
  sets: [
    // ================= セット1　きほん（OK／ダメ） =================
    {
      key: "basic",
      title: "きほん",
      titleId: "Dasar",
      description: "OKですか、ダメですか。よく {読|よ}んで、{考|かんが}えます。",
      questions: [
        {
          id: "dis-d01", image: "dis_d01.jpg", imageAlt: "ゆれているへやで、ドアへ走る人",
          text: "{寮|りょう}で {地震|じしん}です。ゆれて いる {間|あいだ}に、すぐ {外|そと}へ {走|はし}って {出|で}ます。",
          textId: "Gempa di asrama. Selagi masih bergoyang, langsung lari keluar.",
          answer: "dame", tag: "danger",
          explain: [
            ["なぜ？", "ゆれて いる {間|あいだ}は、{上|うえ}から {物|もの}や ガラスが {落|お}ちて きます。{走|はし}ると ころびます。"],
            ["どうする？", "ゆれて いる {間|あいだ}は、{頭|あたま}を まもります。{外|そと}へ とび{出|だ}しません。"],
            ["インドネシアでは？", "「{外|そと}へ {出|で}る」と {教|おし}える ことも あります。{日本|にほん}では、ゆれて いる {間|あいだ}は とび{出|だ}さないと {教|おし}えます。"]
          ],
          explainId: "Selagi bergoyang, barang atau kaca bisa jatuh dari atas, dan Anda bisa jatuh jika berlari. Lindungi kepala selama goyangan; jangan langsung lari keluar. Di Indonesia kadang diajarkan untuk keluar, tetapi di Jepang diajarkan untuk tidak lari keluar selama masih bergoyang.",
          teacherNote: "BMKGは可能なら外へ出る行動も掲載、気象庁は屋内ではあわてて飛び出さないと明示。「インドネシア人は外へ走る」とは一般化しない。シラバス３の注意事項。"
        },
        {
          id: "dis-d02", image: "dis_d02.jpg", imageAlt: "ゆれているへやで、つくえの下で頭をまもる人",
          text: "ゆれて いる {間|あいだ}は、つくえの {下|した}で {頭|あたま}を まもります。ゆれが {止|と}まってから、{出口|でぐち}を たしかめます。",
          textId: "Selama bergoyang, melindungi kepala di bawah meja. Setelah goyangan berhenti, memeriksa pintu keluar.",
          answer: "ok", tag: null,
          explain: [
            ["ポイント", "{窓|まど}や たなから はなれます。ゆれた あとは、くつを はいて {動|うご}きます。"]
          ],
          explainId: "Menjauh dari jendela dan rak. Setelah goyangan, pakai sepatu sebelum bergerak.",
          teacherNote: ""
        },
        {
          id: "dis-d04", image: "dis_d04.jpg", imageAlt: "ヘルメットをかぶって、工場の外を歩く人たち",
          text: "{工場|こうじょう}で {地震|じしん}です。ゆれが おさまってから、きめられた あつまる {場所|ばしょ}へ {行|い}きます。",
          textId: "Gempa di pabrik. Setelah goyangan reda, pergi ke tempat berkumpul yang ditentukan.",
          answer: "ok", tag: null,
          explain: [
            ["ポイント", "あつまる {場所|ばしょ}は、{会社|かいしゃ}に {入|はい}ったら すぐ たしかめて おきます。"]
          ],
          explainId: "Pastikan tempat berkumpul segera setelah mulai bekerja di perusahaan.",
          teacherNote: "集合場所・点呼・避難経路は会社ごとに確認する。機械を勝手に再起動しない。"
        },
        {
          id: "dis-d03", image: "dis_d03.jpg", imageAlt: "ゆれている工場で、たなの間を走る人",
          text: "{工場|こうじょう}で {地震|じしん}です。きかいを {止|と}めに、ゆれて いる {中|なか}、たなの {間|あいだ}を {走|はし}って {行|い}きます。",
          textId: "Gempa di pabrik. Untuk mematikan mesin, berlari di antara rak selagi masih bergoyang.",
          answer: "dame", tag: "danger",
          explain: [
            ["なぜ？", "たなや にもつが たおれて きます。"],
            ["どうする？", "まず {自分|じぶん}を まもります。ゆれが おさまってから、{会社|かいしゃ}の きまりに したがいます。"]
          ],
          explainId: "Rak dan barang bisa roboh. Lindungi diri sendiri dulu. Setelah goyangan reda, ikuti aturan perusahaan.",
          teacherNote: ""
        },
        {
          id: "dis-d05", image: "dis_d05.jpg", imageAlt: "海の近くで、さか道を上がる人たち",
          text: "{海|うみ}の {近|ちか}くで、{強|つよ}く ゆれました。けいほうを {待|ま}たないで、{高|たか}い {所|ところ}へ にげます。",
          textId: "Gempa kuat di dekat laut. Tanpa menunggu peringatan, mengungsi ke tempat tinggi.",
          answer: "ok", tag: null,
          explain: [
            ["ポイント", "つなみは、けいほうより {早|はや}く {来|く}る ことが あります。{会社|かいしゃ}への {電話|でんわ}や にもつより、にげる ことが {先|さき}です。"]
          ],
          explainId: "Tsunami bisa datang lebih cepat dari peringatan. Mengungsi lebih dulu daripada menelepon perusahaan atau mengambil barang.",
          teacherNote: ""
        },
        {
          id: "dis-d06", image: "dis_d06.jpg", imageAlt: "高い所にいる人たちからはなれて、海の近くの家のほうへ歩く人",
          text: "1{回目|かいめ}の つなみが {小|ちい}さかったので、にもつを とりに {家|いえ}に もどります。",
          textId: "Karena tsunami pertama kecil, kembali ke rumah untuk mengambil barang.",
          answer: "dame", tag: "danger",
          explain: [
            ["なぜ？", "つなみは {何回|なんかい}も {来|き}ます。あとの ほうが {大|おお}きい ことも あります。"],
            ["どうする？", "けいほうが おわるまで、もどりません。"]
          ],
          explainId: "Tsunami datang berkali-kali, dan yang berikutnya bisa lebih besar. Jangan kembali sampai peringatan dicabut.",
          teacherNote: ""
        },
        {
          id: "dis-d08", image: "dis_d08.jpg", imageAlt: "大雨の中、レインコートを着て、たてもののほうへ歩く人",
          text: "{大雨|おおあめ}です。{先|さき}に にげて、そのあと {会社|かいしゃ}に れんらくします。",
          textId: "Hujan lebat. Mengungsi lebih dulu, lalu menghubungi perusahaan.",
          answer: "ok", tag: null,
          explain: [
            ["ポイント", "いのちを まもってから、つたえます。"]
          ],
          explainId: "Lindungi nyawa dulu, baru sampaikan.",
          teacherNote: ""
        },
        {
          id: "dis-d07", image: "dis_d07.jpg", imageAlt: "外は大雨で放送があり、へやでスマホを見ている人",
          text: "{大雨|おおあめ}で「にげて ください」と {放送|ほうそう}が ありました。{会社|かいしゃ}の {返事|へんじ}を {待|ま}ってから にげます。",
          textId: "Karena hujan lebat, ada pengumuman \"Silakan mengungsi\". Menunggu jawaban perusahaan dulu baru mengungsi.",
          answer: "dame", tag: "danger",
          explain: [
            ["なぜ？", "{待|ま}って いる {間|あいだ}に、{水|みず}が ふえて にげられなく なります。"],
            ["どうする？", "「にげて」と {言|い}われたら、すぐ にげます。あぶないと {思|おも}った ときも、{自分|じぶん}で きめて にげます。"]
          ],
          explainId: "Selagi menunggu, air bisa naik sehingga tidak bisa mengungsi. Jika diminta mengungsi, segera pergi. Jika merasa berbahaya, putuskan sendiri dan mengungsi.",
          teacherNote: "警報の名前・レベルの数字は扱わない（2026-12-10 坂井さん指示）。避難の情報が出ていなくても危険なら自分で判断。"
        },
        {
          id: "dis-d10", image: "dis_d10.jpg", imageAlt: "夜、エアコンがついたへやで、水を飲む人",
          text: "あつい {夜|よる}、エアコンを つけて、{水|みず}を {飲|の}んでから ねます。",
          textId: "Malam yang panas, menyalakan AC dan minum air sebelum tidur.",
          answer: "ok", tag: null,
          explain: [
            ["ポイント", "ねっちゅうしょうは、{夜|よる}の へやでも なります。"]
          ],
          explainId: "Heatstroke bisa terjadi juga di kamar pada malam hari.",
          teacherNote: ""
        },
        {
          id: "dis-d09", image: "dis_d09.jpg", imageAlt: "夜、エアコンが止まったへやで、あせをかいて、ねている人",
          text: "{寮|りょう}の へやが とても あついです。{電気代|でんきだい}を せつやくしたいので、エアコンを つけないで ねます。",
          textId: "Kamar asrama sangat panas. Karena ingin menghemat listrik, tidur tanpa menyalakan AC.",
          answer: "dame", tag: "danger",
          explain: [
            ["なぜ？", "{日本|にほん}の なつは、{寮|りょう}の へやでも ねっちゅうしょうに なります。インドネシアより しっけが {多|おお}い {所|ところ}も あります。"],
            ["どうする？", "あつい ときは、エアコンを つかいます。"]
          ],
          explainId: "Musim panas di Jepang bisa menyebabkan heatstroke walaupun di kamar asrama. Ada daerah yang lebih lembap daripada Indonesia. Saat panas, gunakan AC.",
          teacherNote: "シラバス９（節約のし過ぎは病気につながる。真夏にエアコンを使わず熱中症）。"
        },
        {
          id: "dis-d11", image: "dis_d11.jpg", imageAlt: "雪の夜、火がついたストーブの近くで、ねている人",
          text: "{石油|せきゆ}ストーブを つけた まま ねます。",
          textId: "Tidur dengan kompor/pemanas minyak tanah tetap menyala.",
          answer: "dame", tag: "danger",
          explain: [
            ["なぜ？", "{火事|かじ}に なります。{空気|くうき}が わるく なって、たおれる ことも あります。この わるい {空気|くうき}は、においが ありません。"],
            ["どうする？", "ねる ときと {出|で}かける ときは、けします。"]
          ],
          explainId: "Bisa terjadi kebakaran. Udara juga bisa menjadi buruk sampai membuat pingsan, dan udara buruk itu tidak berbau. Matikan saat tidur dan saat keluar.",
          teacherNote: "一酸化炭素は無色・無臭。電気式の暖房と燃料を燃やす暖房を区別して説明する。寮で禁止の暖房器具もある。"
        },
        {
          id: "dis-d12", image: "dis_d12.jpg", imageAlt: "ストーブがついたへやで、まどをあける人",
          text: "ストーブを つかう ときは、ときどき まどを あけて、{空気|くうき}を {入|い}れかえます。",
          textId: "Saat memakai pemanas, sesekali membuka jendela untuk mengganti udara.",
          answer: "ok", tag: null,
          explain: [
            ["ポイント", "ストーブの {近|ちか}くに、ふとんや {服|ふく}を {置|お}きません。"]
          ],
          explainId: "Jangan menaruh kasur atau baju di dekat pemanas.",
          teacherNote: ""
        },
        {
          id: "dis-d14", image: "dis_d14.jpg", imageAlt: "へやで、体温計を持って、電話をする人",
          text: "{熱|ねつ}が {下|さ}がりました。{仕事|しごと}に {行|い}く {前|まえ}に、{会社|かいしゃ}に {電話|でんわ}して そうだんします。",
          textId: "Demam sudah turun. Sebelum berangkat kerja, menelepon perusahaan untuk berkonsultasi.",
          answer: "ok", tag: null,
          explain: [
            ["ポイント", "いつから {仕事|しごと}に {行|い}って いいかは、{会社|かいしゃ}の きまりと {医者|いしゃ}の {話|はなし}で きめます。"]
          ],
          explainId: "Kapan boleh kembali bekerja ditentukan oleh aturan perusahaan dan saran dokter.",
          teacherNote: "季節性インフルエンザに全国一律の出勤停止期間はない（シラバス３の「1週間出勤停止」は一律ではない）。職場が陰性証明を求めるのは望ましくない（厚労省）。"
        },
        {
          id: "dis-d13", image: "dis_d13.jpg", imageAlt: "マスクをして、作業着で、へやを出る人",
          text: "39{度|ど}の {熱|ねつ}が {下|さ}がりました。{会社|かいしゃ}に {言|い}わないで、つぎの {日|ひ} すぐ {仕事|しごと}に {行|い}きます。",
          textId: "Demam 39 derajat sudah turun. Tanpa bilang ke perusahaan, besoknya langsung berangkat kerja.",
          answer: "dame", tag: "rule",
          explain: [
            ["なぜ？", "インフルエンザなどは、{熱|ねつ}が {下|さ}がっても、ほかの {人|ひと}に うつる ことが あります。"],
            ["どうする？", "{行|い}く {前|まえ}に {会社|かいしゃ}に {聞|き}きます。"]
          ],
          explainId: "Influenza dan penyakit lain bisa menular walaupun demam sudah turun. Tanyakan perusahaan sebelum berangkat.",
          teacherNote: "インフルエンザを「Flu＝普通の風邪」と思っている（シラバス３）。"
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
          id: "dis-c01", icon: "🏠💥",
          text: "{夜|よる}、{寮|りょう}で {強|つよ}い {地震|じしん}が ありました。ゆれが おさまりました。へやの {物|もの}が たくさん {落|お}ちて います。",
          textId: "Malam hari, terjadi gempa kuat di asrama. Goyangan sudah reda. Banyak barang di kamar berjatuhan.",
          choices: [
            { text: "くつを はいて、{火|ひ}や ガスを たしかめ、{外|そと}の ようすを {見|み}て、ひつようなら にげる。", textId: "Memakai sepatu, memeriksa api dan gas, melihat keadaan di luar, lalu mengungsi jika perlu.", grade: "best" },
            { text: "{家族|かぞく}に「だいじょうぶ」と {送|おく}ってから、{会社|かいしゃ}にも れんらくする。", textId: "Mengirim pesan \"aman\" ke keluarga, lalu juga menghubungi perusahaan.", grade: "ok", note: "れんらくは {大事|だいじ}です。でも、{先|さき}に {自分|じぶん}の あんぜんを たしかめます。" },
            { text: "はだしで {外|そと}へ {走|はし}る。", textId: "Lari keluar tanpa alas kaki.", grade: "ng", note: "ガラスで けがを します。" },
            { text: "エレベーターで {下|した}に おりる。", textId: "Turun dengan lift.", grade: "ng", note: "{止|と}まって、{出|で}られなく なります。" }
          ],
          explainId: "Pakai sepatu, periksa api dan gas, lihat keadaan, dan mengungsi jika perlu. Menghubungi keluarga dan perusahaan penting, tetapi pastikan keselamatan sendiri dulu. Tanpa alas kaki bisa terluka kaca, dan lift bisa berhenti.",
          teacherNote: ""
        },
        {
          id: "dis-c02", icon: "🌧️📵",
          text: "{大雨|おおあめ}で「にげて ください」と {放送|ほうそう}が ありました。{会社|かいしゃ}の {人|ひと}に {電話|でんわ}しましたが、{出|で}ません。",
          textId: "Karena hujan lebat, ada pengumuman \"Silakan mengungsi\". Sudah menelepon orang perusahaan, tetapi tidak diangkat.",
          choices: [
            { text: "{先|さき}に にげて、あとで また れんらくする。", textId: "Mengungsi lebih dulu, lalu menghubungi lagi nanti.", grade: "best" },
            { text: "{寮|りょう}の {友|とも}だちに {声|こえ}を かけて、いっしょに にげる。", textId: "Mengajak teman di asrama dan mengungsi bersama.", grade: "best" },
            { text: "{会社|かいしゃ}の {人|ひと}から {電話|でんわ}が {来|く}るまで、へやで {待|ま}つ。", textId: "Menunggu di kamar sampai ada telepon dari orang perusahaan.", grade: "ng", note: "{待|ま}って いる {間|あいだ}に、にげられなく なります。" },
            { text: "{水|みず}が たまった {道|みち}を あるいて、ちかみちで にげる。", textId: "Mengungsi lewat jalan pintas yang tergenang air.", grade: "ng", note: "{下|した}が {見|み}えません。ながされる ことも あります。" }
          ],
          explainId: "Mengungsi lebih dulu dan hubungi lagi nanti; ajak juga teman. Jika menunggu telepon, bisa tidak sempat mengungsi. Jalan tergenang berbahaya karena dasarnya tidak terlihat dan bisa terseret arus.",
          teacherNote: "会社の返事を待たない。冠水した道や地下に入らない。"
        },
        {
          id: "dis-c03", icon: "🥵🚑",
          text: "あつい {日|ひ}、{友|とも}だちが ふらふらして、よんでも {返事|へんじ}が おかしいです。",
          textId: "Pada hari yang panas, teman sempoyongan dan jawabannya aneh saat dipanggil.",
          choices: [
            { text: "すぐ 119に {電話|でんわ}して、すずしい {所|ところ}で {体|からだ}を ひやす。", textId: "Segera telepon 119, lalu dinginkan badannya di tempat sejuk.", grade: "best" },
            { text: "{会社|かいしゃ}の {人|ひと}に {知|し}らせる。", textId: "Memberi tahu orang perusahaan.", grade: "ok", note: "{大事|だいじ}です。でも、119が {先|さき}です。" },
            { text: "{水|みず}を むりに {飲|の}ませる。", textId: "Memaksa minum air.", grade: "ng", note: "{返事|へんじ}が おかしい {人|ひと}は、のどに つまります。" },
            { text: "へやで ねかせて、{一人|ひとり}に して {仕事|しごと}に もどる。", textId: "Membaringkannya di kamar, meninggalkannya sendirian, lalu kembali bekerja.", grade: "ng" }
          ],
          explainId: "Jika jawabannya aneh, segera telepon 119 dan dinginkan badannya. Memberi tahu perusahaan juga penting, tetapi 119 lebih dulu. Jangan memaksa minum karena bisa tersedak, dan jangan meninggalkannya sendirian.",
          teacherNote: "熱中症：自分で飲めない・返事がおかしい → 119、無理に飲ませない、一人にしない。"
        },
        {
          id: "dis-c04", icon: "🔥🤢",
          text: "{寮|りょう}で {石油|せきゆ}ストーブを つかって います。{頭|あたま}が いたくて、はきけが します。においは しません。",
          textId: "Sedang memakai pemanas minyak tanah di asrama. Kepala sakit dan mual. Tidak ada bau.",
          choices: [
            { text: "ストーブを けして、まどを あけ、{外|そと}の {空気|くうき}を すう。{会社|かいしゃ}に れんらくする。ひどい ときは 119。", textId: "Mematikan pemanas, membuka jendela, menghirup udara luar, menghubungi perusahaan. Jika parah, 119.", grade: "best" },
            { text: "においが しないので、だいじょうぶと {思|おも}って ねる。", textId: "Karena tidak berbau, berpikir aman lalu tidur.", grade: "ng", note: "わるい {空気|くうき}は、においが ありません。" },
            { text: "{頭|あたま}の くすりを {飲|の}んで、そのまま ストーブの そばに いる。", textId: "Minum obat sakit kepala dan tetap berada di dekat pemanas.", grade: "ng" }
          ],
          explainId: "Matikan pemanas, buka jendela, hirup udara luar, dan hubungi perusahaan; jika parah, 119. Gas berbahaya dari pemanas tidak berbau, jadi \"tidak ada bau\" bukan berarti aman.",
          teacherNote: "一酸化炭素中毒（頭痛・吐き気・意識障害）。「におわないから大丈夫」は誤り。"
        },
        {
          id: "dis-c05", icon: "🤒🏥",
          text: "{熱|ねつ}が 39{度|ど} あって、{体|からだ}が とても だるいです。",
          textId: "Demam 39 derajat dan badan sangat lemas.",
          choices: [
            { text: "{会社|かいしゃ}に {電話|でんわ}して、{病院|びょういん}に {行|い}く。", textId: "Menelepon perusahaan, lalu pergi ke rumah sakit/klinik.", grade: "best" },
            { text: "「かぜだから」と、{仕事|しごと}に {行|い}く。", textId: "Berangkat kerja karena \"cuma flu biasa\".", grade: "ng", note: "インフルエンザかも しれません。みんなに うつります。" },
            { text: "れんらくしないで、へやで ねて いる。", textId: "Tidur di kamar tanpa memberi kabar.", grade: "ng" },
            { text: "{友|とも}だちの くすりを もらって {飲|の}む。", textId: "Minta obat teman lalu meminumnya.", grade: "ng", note: "あなたに {合|あ}う くすりとは かぎりません。" }
          ],
          explainId: "Telepon perusahaan dan pergi ke dokter. Mungkin influenza, jadi jangan berangkat kerja karena bisa menular. Jangan tidur tanpa kabar, dan jangan minum obat teman karena belum tentu cocok.",
          teacherNote: "シラバス３：インフルエンザを「Flu＝普通の風邪」と思っている。"
        },
        {
          id: "dis-c06", icon: "🌙💔",
          text: "{夜中|よなか}、{同|おな}じ へやの {友|とも}だちが、きゅうに {胸|むね}が いたいと {言|い}って、{息|いき}が くるしそうです。",
          textId: "Tengah malam, teman sekamar tiba-tiba mengeluh dadanya sakit dan tampak sesak napas.",
          choices: [
            { text: "すぐ 119に {電話|でんわ}する。そのあと {会社|かいしゃ}にも れんらくする。", textId: "Segera telepon 119, lalu hubungi juga perusahaan.", grade: "best" },
            { text: "{朝|あさ}まで ようすを {見|み}る。", textId: "Menunggu dan melihat keadaan sampai pagi.", grade: "ng" },
            { text: "{会社|かいしゃ}の {人|ひと}が いいと {言|い}うまで、{待|ま}つ。", textId: "Menunggu sampai orang perusahaan mengizinkan.", grade: "ng", note: "いのちに かかわる ときは、{待|ま}ちません。" }
          ],
          explainId: "Nyeri dada mendadak dan sesak napas berbahaya. Segera telepon 119, lalu hubungi perusahaan. Jangan menunggu sampai pagi atau menunggu izin perusahaan.",
          teacherNote: "119の目安：意識がない・急に息苦しい・強い胸の痛み・片側の手足が動かない・突然の激しい痛み・大量の出血。救急車は無料（治療費は別）。"
        }
      ]
    },

    // ================= セット3　つたえる（◎○✖） =================
    {
      key: "tsutaeru",
      title: "つたえる",
      titleId: "Menyampaikan",
      description: "{言|い}い{方|かた}を えらびます。",
      intro: {
        title: "つたえる かたち",
        lines: [
          ["li", "ぶじの れんらく：{名前|なまえ} ＋ いる {場所|ばしょ} ＋ けが ＋ いっしょに いる {人|ひと}"],
          ["li", "{病院|びょういん}で：どこが ＋ いつから ＋ どう した"]
        ],
        textId: "Kabar selamat: nama + lokasi sekarang + ada luka atau tidak + orang yang bersama. Di rumah sakit: bagian mana + sejak kapan + apa yang terjadi."
      },
      summary: {
        lines: [
          "ゆれて いる {間|あいだ}は、{頭|あたま}を まもる。{外|そと}へ とび{出|だ}さない。",
          "「にげて」と {言|い}われたら、{会社|かいしゃ}の {返事|へんじ}を {待|ま}たないで にげる。そのあと つたえる。",
          "あつい へやでは エアコン。ストーブは {空気|くうき}を {入|い}れかえる。",
          "{食|た}べられる ほぞん{食|しょく}を、{自分|じぶん}で じゅんびして おきます。"
        ],
        textId: "Selama bergoyang, lindungi kepala dan jangan lari keluar. Jika diminta mengungsi, jangan menunggu jawaban perusahaan; mengungsi lalu sampaikan. Di kamar panas gunakan AC; saat memakai pemanas, ganti udara. Siapkan sendiri makanan darurat yang bisa Anda makan."
      },
      questions: [
        {
          id: "dis-t01", icon: "📞✅",
          text: "{地震|じしん}の あと、{会社|かいしゃ}の {人|ひと}に {電話|でんわ}が つながりました。",
          textId: "Setelah gempa, telepon ke orang perusahaan tersambung.",
          choices: [
            { text: "「○○です。{寮|りょう}に います。けがは ありません。{同|おな}じ へやの △△さんも だいじょうぶです。」", textId: "\"(Nama) desu. Ryou ni imasu. Kega wa arimasen. Onaji heya no (nama)-san mo daijoubu desu.\"", grade: "best" },
            { text: "「だいじょうぶです。」", textId: "\"Daijoubu desu.\"", grade: "ng", note: "だれが、どこに いるか、ほかの {人|ひと}は どうか、わかりません。" },
            { text: "{電話|でんわ}を しない。", textId: "Tidak menelepon.", grade: "ng", note: "{会社|かいしゃ}は、みんなを さがして います。" }
          ],
          explainId: "Sebutkan nama, lokasi, ada luka atau tidak, dan keadaan orang yang bersama. \"Daijoubu desu\" saja tidak jelas siapa dan di mana. Perusahaan sedang mencari semua orang, jadi hubungi.",
          teacherNote: "安否連絡の方法・連絡先は会社・監理団体と事前に決めておく。"
        },
        {
          id: "dis-t02", icon: "🏥✋",
          text: "{病院|びょういん}で、{手首|てくび}が いたい ことを つたえます。",
          textId: "Di rumah sakit, menyampaikan bahwa pergelangan tangan sakit.",
          choices: [
            { text: "「{右|みぎ}の {手首|てくび}が いたいです。きのう、{重|おも}い {物|もの}を もってから です。」", textId: "\"Migi no tekubi ga itai desu. Kinou, omoi mono o motte kara desu.\"", grade: "best" },
            { text: "「{手|て}が いたいです。」", textId: "\"Te ga itai desu.\"", grade: "ng", note: "ほんとうに あった {話|はなし}：「{手|て}」と {言|い}って、ちがう {所|ところ}を {見|み}られた {人|ひと}が います。" },
            { text: "「いたいです。」", textId: "\"Itai desu.\"", grade: "ng", note: "どこが、いつからか わかりません。" }
          ],
          explainId: "Sebutkan bagian tubuh dengan tepat, sejak kapan, dan penyebabnya. Ada orang yang bilang \"tangan\" padahal pergelangan tangan, sehingga bagian lain yang diperiksa.",
          teacherNote: "シラバス３の事例。体の部分の言葉（手首・足首など）を練習する。"
        },
        {
          id: "dis-t03", icon: "🏫🍙",
          text: "ひなんじょで、{食|た}べ{物|もの}を もらいます。ぶたにくを {食|た}べません。",
          textId: "Di tempat pengungsian, menerima makanan. Anda tidak makan daging babi.",
          choices: [
            { text: "「すみません、わたしは ぶたにくを {食|た}べません。ぶたにくが {入|はい}って いない {物|もの}は ありますか。」", textId: "\"Sumimasen, watashi wa butaniku o tabemasen. Butaniku ga haitte inai mono wa arimasu ka.\"", grade: "best" },
            { text: "「ハラールは ありますか。」", textId: "\"Haraaru wa arimasu ka.\"", grade: "ng", note: "{日本|にほん}の {人|ひと}には、わからない ことが {多|おお}いです。" },
            { text: "{何|なに}も {言|い}わないで、{何|なに}も {食|た}べない。", textId: "Tidak bilang apa-apa dan tidak makan apa pun.", grade: "ng", note: "さいがいの ときは、{食|た}べないと {体|からだ}が もちません。{食|た}べられる {物|もの}を {自分|じぶん}でも じゅんびして おきます。" }
          ],
          explainId: "Sebutkan dengan jelas apa yang tidak dimakan dan tanyakan makanan lain. Banyak orang Jepang tidak paham \"halal\". Saat bencana, tidak makan membuat badan lemah; siapkan juga sendiri makanan yang bisa dimakan.",
          teacherNote: "避難所にハラール食や礼拝場所が必ずあるとは教えない。"
        }
      ]
    }
  ]
};
