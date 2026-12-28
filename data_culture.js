// =====================================================================
// テーマ「食事・ぶんか」の問題データ
// ・形は data_dorm.js と同じ（OK／ダメ、◎○✖）
// ・ふりがなは {漢字|かんじ} と書く
// ・セット1の絵は cul_f01.jpg〜cul_f16.jpg（ChatGPTで作成、900×600）
// ・teacherNote は先生用のメモ（生徒の画面には出ない）
// ・元の案：claude/quiz_draft_culture_v1.md
// ・宗教上の判断はしない。「たしかめる → わからなければ聞く → 自分で決める」と相談のしかたを教える
// =====================================================================
window.IJFA_THEMES = window.IJFA_THEMES || {};
window.IJFA_THEMES.culture = {
  key: "culture",
  title: "{食事|しょくじ}・ぶんか",
  titleId: "Makan & Budaya",
  intro: "{日本|にほん}の {会社|かいしゃ}の {人|ひと}は、ハラールや おいのりを よく {知|し}らない ことが {多|おお}いです。だから、{自分|じぶん}から {先|さき}に つたえます。{食|た}べるか、{飲|の}むか、いのるかは、あなたが きめます。",
  introId: "Banyak orang di perusahaan Jepang belum begitu tahu tentang halal atau ibadah. Karena itu, sampaikan sendiri lebih dulu. Makan, minum, atau beribadah, Anda sendiri yang memutuskan.",
  sets: [
    // ================= セット1　きほん（OK／ダメ） =================
    {
      key: "basic",
      title: "きほん",
      titleId: "Dasar",
      description: "OKですか、ダメですか。よく {読|よ}んで、{考|かんが}えます。",
      questions: [
        {
          id: "cul-f01", image: "cul_f01.jpg", imageAlt: "かんぱいする 3人。1人は お茶",
          text: "{会社|かいしゃ}の かんげいかいです。かんぱいは、お{茶|ちゃ}で します。",
          textId: "Acara penyambutan di perusahaan. Bersulang dengan teh.",
          answer: "ok", tag: null,
          explain: [
            ["ポイント", "かんぱいは、お{酒|さけ}で なくても いいです。"]
          ],
          explainId: "Bersulang tidak harus dengan alkohol.",
          teacherNote: ""
        },
        {
          id: "cul-f02", image: "cul_f02.jpg", imageAlt: "先ぱいに お酒を すすめられて、こまった かおで 飲む 人",
          text: "「わたしは お{酒|さけ}を {飲|の}まない」と きめて います。でも、{先|せん}ぱいに「{一|いっ}ぱい だけ」と すすめられて、ことわれないで {飲|の}みます。",
          textId: "Anda sudah memutuskan \"saya tidak minum alkohol\". Tetapi senior menawarkan \"segelas saja\", dan Anda tidak bisa menolak lalu meminumnya.",
          answer: "dame", tag: null,
          explain: [
            ["なぜ？", "あなたが きめた ことを、ほかの {人|ひと}に きめさせて います。{一回|いっかい} {飲|の}むと、つぎも すすめられます。"],
            ["どうする？", "「すみません、わたしは お{酒|さけ}を {飲|の}みません。お{茶|ちゃ}で おねがいします」と はっきり {言|い}います。"]
          ],
          explainId: "Anda membiarkan orang lain memutuskan hal yang sudah Anda putuskan. Jika minum sekali, lain kali akan ditawari lagi. Katakan dengan jelas, \"Sumimasen, watashi wa osake o nomimasen. Ocha de onegaishimasu.\"",
          teacherNote: "シラバス３・４（飲めないと強制はしない。個人の自由。断り方を練習する）。飲酒の強要はハラスメントになり得る。"
        },
        {
          id: "cul-f04", image: "cul_f04.jpg", imageAlt: "べんとうを 食べる 人たちの よこで、何も 食べないで いる 人",
          text: "{会社|かいしゃ}の {人|ひと}は、わたしが {食|た}べられない {物|もの}を {知|し}って いるはずだと {思|おも}って、{何|なに}も {言|い}いません。",
          textId: "Mengira orang perusahaan pasti tahu makanan yang tidak bisa Anda makan, jadi tidak bilang apa-apa.",
          answer: "dame", tag: null,
          explain: [
            ["なぜ？", "{日本|にほん}の {会社|かいしゃ}の {人|ひと}は、ハラールを {知|し}らない ことが {多|おお}いです。{言|い}わないと、わかりません。"],
            ["どうする？", "{自分|じぶん}から つたえます。"]
          ],
          explainId: "Banyak orang di perusahaan Jepang tidak tahu tentang halal. Jika tidak disampaikan, mereka tidak akan tahu. Sampaikan sendiri.",
          teacherNote: ""
        },
        {
          id: "cul-f03", image: "cul_f03.jpg", imageAlt: "上司に、ぶたにくと お酒に ✖を つけて つたえる 人",
          text: "{入社|にゅうしゃ}して すぐ、{上司|じょうし}に「ぶたにくと お{酒|さけ}が {入|はい}った {物|もの}は {食|た}べません」と つたえて おきます。",
          textId: "Segera setelah masuk kerja, memberi tahu atasan, \"Saya tidak makan makanan yang mengandung babi dan alkohol.\"",
          answer: "ok", tag: null,
          explain: [
            ["ポイント", "{先|さき}に つたえると、かんげいかいや おべんとうの とき、{会社|かいしゃ}の {人|ひと}も こまりません。"]
          ],
          explainId: "Jika disampaikan lebih dulu, orang perusahaan juga tidak kebingungan saat acara penyambutan atau bento.",
          teacherNote: ""
        },
        {
          id: "cul-f05", image: "cul_f05.jpg", imageAlt: "べんとうを 指さして、会社の 人に 聞く 人",
          text: "{会社|かいしゃ}の おべんとうです。{何|なに}が {入|はい}って いるか わからないので、{会社|かいしゃ}の {人|ひと}に「ぶたにくは {入|はい}って いますか」と {聞|き}きます。",
          textId: "Bento dari perusahaan. Karena tidak tahu isinya, bertanya kepada orang perusahaan, \"Apakah ada daging babi?\"",
          answer: "ok", tag: null,
          explain: [
            ["ポイント", "わからない ときは、{聞|き}いてから きめます。"]
          ],
          explainId: "Jika tidak tahu, tanyakan dulu baru putuskan.",
          teacherNote: ""
        },
        {
          id: "cul-f06", image: "cul_f06.jpg", imageAlt: "べんとうの おかずを ふあんそうに 食べる 人",
          text: "{会社|かいしゃ}の おべんとうです。{何|なに}が {入|はい}って いるか わかりません。{聞|き}くのが はずかしいので、「たぶん だいじょうぶ」と {思|おも}って {食|た}べます。",
          textId: "Bento dari perusahaan, tidak tahu isinya. Karena malu bertanya, makan sambil berpikir \"mungkin tidak apa-apa\".",
          answer: "dame", tag: null,
          explain: [
            ["なぜ？", "ぶたにくが {見|み}えなくても、ぶたの あぶらや エキスが {入|はい}って いる ことが あります。"],
            ["ポイント", "{食|た}べるか どうかは、あなたが きめます。でも、きめる {前|まえ}に たしかめます。"]
          ],
          explainId: "Walaupun daging babi tidak terlihat, bisa saja ada lemak atau kaldu babi. Makan atau tidak, Anda yang memutuskan. Tetapi pastikan dulu sebelum memutuskan.",
          teacherNote: "豚肉・ゼラチンはアレルギー表示の「推奨」項目なので、表示がなくても入っていないとは言えない（電車・お店編と共通）。"
        },
        {
          id: "cul-f08", image: "cul_f08.jpg", imageAlt: "上司に 言わないで、作業場を 出て いく 人",
          text: "{仕事中|しごとちゅう}、おいのりの {時間|じかん}に なりました。{上司|じょうし}に {言|い}わないで、{作業|さぎょう}を はなれます。",
          textId: "Saat bekerja, waktu salat tiba. Meninggalkan pekerjaan tanpa memberi tahu atasan.",
          answer: "dame", tag: "rule",
          explain: [
            ["なぜ？", "あなたが いないと、ラインが {止|と}まったり、みんなが さがしたり します。"],
            ["どうする？", "{先|さき}に、{時間|じかん}と {場所|ばしょ}を {上司|じょうし}に そうだんして きめて おきます。"]
          ],
          explainId: "Jika Anda tidak ada, lini produksi bisa berhenti atau semua orang mencari Anda. Konsultasikan dan tentukan waktu serta tempatnya dengan atasan lebih dulu.",
          teacherNote: "シラバス６（仕事中の礼拝）。礼拝の時間を一律に与える法律上の義務はない。休憩と組み合わせる相談が現実的。"
        },
        {
          id: "cul-f07", image: "cul_f07.jpg", imageAlt: "へやの すみで、マットの 上で おいのりする 人",
          text: "{休|きゅう}けい{時間|じかん}に、{会社|かいしゃ}の {人|ひと}と そうだんして きめた {場所|ばしょ}で おいのりします。",
          textId: "Pada jam istirahat, beribadah di tempat yang sudah disepakati dengan orang perusahaan.",
          answer: "ok", tag: null,
          explain: [
            ["ポイント", "そうだんして きめて おけば、{会社|かいしゃ}の {人|ひと}も あんしんです。"]
          ],
          explainId: "Jika sudah dikonsultasikan dan ditentukan, orang perusahaan juga merasa tenang.",
          teacherNote: ""
        },
        {
          id: "cul-f09", image: "cul_f09.jpg", imageAlt: "そうこの 通路で おいのりする 人と、近づく フォークリフト",
          text: "おいのりの {場所|ばしょ}が ないので、そうこの {通路|つうろ}の はしで おいのりします。",
          textId: "Tidak ada tempat ibadah, jadi beribadah di pinggir lorong gudang.",
          answer: "dame", tag: "danger",
          explain: [
            ["なぜ？", "フォークリフトや にもつが {通|とお}ります。ひじょうぐちを ふさぐ ことも あります。"],
            ["どうする？", "あんぜんな {場所|ばしょ}を、{会社|かいしゃ}の {人|ひと}と そうだんして きめます。"]
          ],
          explainId: "Forklift dan barang lewat di sana, dan bisa menghalangi pintu darurat. Tentukan tempat yang aman bersama orang perusahaan.",
          teacherNote: ""
        },
        {
          id: "cul-f10", image: "cul_f10.jpg", imageAlt: "せんめんじょの ゆかを ふく 人",
          text: "ウドゥの あと、せんめんじょの ゆかを ふいてから {出|で}ます。",
          textId: "Setelah wudu, mengelap lantai wastafel sebelum keluar.",
          answer: "ok", tag: null,
          explain: [
            ["ポイント", "ほかの {人|ひと}も つかう {場所|ばしょ}です。ぬれた ゆかは、ころぶ もとです。"]
          ],
          explainId: "Tempat itu juga dipakai orang lain. Lantai basah bisa membuat orang terpeleset.",
          teacherNote: ""
        },
        {
          id: "cul-f11", image: "cul_f11.jpg", imageAlt: "ゆかを 水びたしの まま、トイレを 出て いく 人",
          text: "ウドゥの あと、トイレの ゆかが {水|みず}びたしの まま {出|で}ます。",
          textId: "Setelah wudu, keluar dari toilet dengan lantai masih basah kuyup.",
          answer: "dame", tag: "meiwaku",
          explain: [
            ["なぜ？", "ほかの {人|ひと}が すべって ころびます。ゆかが いたむ ことも あります。"],
            ["ほんとうに あった {話|はなし}", "トイレの {水|みず}で あらって、まわりを びしょびしょに して、{会社|かいしゃ}から ちゅういされた {人|ひと}が います。"]
          ],
          explainId: "Orang lain bisa terpeleset, dan lantai bisa rusak. Ada orang yang mencuci dengan air toilet sampai sekitarnya basah kuyup, lalu ditegur perusahaan.",
          teacherNote: "シラバス４の事例（トイレの使い方）。"
        },
        {
          id: "cul-f12", image: "cul_f12.jpg", imageAlt: "カレンダーを 見せて、上司に レバランの 休みを そうだんする 人",
          text: "レバランに {休|やす}みたいので、2か{月|げつ} {前|まえ}に、{上司|じょうし}に そうだんします。",
          textId: "Ingin libur saat Lebaran, jadi berkonsultasi dengan atasan 2 bulan sebelumnya.",
          answer: "ok", tag: null,
          explain: [
            ["ポイント", "{日本|にほん}では、レバランは {休|やす}みの {日|ひ}では ありません。{早|はや}く そうだんすると、{会社|かいしゃ}も じゅんびが できます。"]
          ],
          explainId: "Di Jepang, Lebaran bukan hari libur. Jika berkonsultasi lebih awal, perusahaan juga bisa bersiap.",
          teacherNote: ""
        },
        {
          id: "cul-f14", image: "cul_f14.jpg", imageAlt: "おまつりで、とった しゃしんを 友だちに 見せる 人",
          text: "おまつりで、{友|とも}だちと しゃしんを とりました。SNSに のせる {前|まえ}に、{友|とも}だちに「のせても いい？」と {聞|き}きます。",
          textId: "Berfoto dengan teman di festival. Sebelum mengunggah ke media sosial, bertanya kepada teman, \"Boleh diunggah?\"",
          answer: "ok", tag: null,
          explain: [
            ["ポイント", "とる ことと、SNSに のせる ことは、べつです。のせる {前|まえ}にも {聞|き}きます。"]
          ],
          explainId: "Memotret dan mengunggah ke media sosial adalah dua hal berbeda. Tanyakan juga sebelum mengunggah.",
          teacherNote: ""
        },
        {
          id: "cul-f13", image: "cul_f13.jpg", imageAlt: "みんなで 休みを たのみに 来て、こまる 上司",
          text: "レバランは {大切|たいせつ}な {日|ひ}なので、インドネシア{人|じん}の みんなで {同|おな}じ {日|ひ}に {休|やす}みを {出|だ}しました。{会社|かいしゃ}に「{全員|ぜんいん}は こまる」と {言|い}われましたが、{休|やす}みます。",
          textId: "Karena Lebaran hari penting, semua orang Indonesia mengajukan libur di hari yang sama. Perusahaan bilang \"kalau semua libur, kami kesulitan\", tetapi tetap libur.",
          answer: "dame", tag: "rule",
          explain: [
            ["なぜ？", "{全員|ぜんいん} {休|やす}むと、{仕事|しごと}が {止|と}まります。"],
            ["どうする？", "{会社|かいしゃ}と {日|ひ}を そうだんします。{日|ひ}を かえる ことも あります。"]
          ],
          explainId: "Jika semua libur, pekerjaan berhenti. Konsultasikan harinya dengan perusahaan; kadang harinya diubah.",
          teacherNote: "シラバス６の事例。年休は目的を問わず取れるが、事業の正常な運営を妨げる場合は会社が時季を変えられる。"
        },
        {
          id: "cul-f16", image: "cul_f16.jpg", imageAlt: "ちゃわんを 手に もって 食べる 人",
          text: "ごはんの ちゃわんを {手|て}に もって {食|た}べます。",
          textId: "Makan sambil memegang mangkuk nasi.",
          answer: "ok", tag: null,
          explain: [
            ["ポイント", "{日本|にほん}では、{小|ちい}さい ちゃわんや おわんは {手|て}に もって {食|た}べます。"]
          ],
          explainId: "Di Jepang, mangkuk nasi atau mangkuk sup yang kecil dipegang saat makan.",
          teacherNote: ""
        },
        {
          id: "cul-f15", image: "cul_f15.jpg", imageAlt: "学校から 帰る 子どもを、スマホで とる 人",
          text: "{学校|がっこう}から {帰|かえ}る {日本|にほん}の {子|こ}どもが かわいいので、しゃしんを とります。",
          textId: "Anak-anak Jepang yang pulang sekolah terlihat lucu, jadi memotret mereka.",
          answer: "dame", tag: "danger",
          explain: [
            ["なぜ？", "{知|し}らない {人|ひと}に とられると、{子|こ}どもや {親|おや}は こわいと {思|おも}います。けいさつに {話|はなし}が {行|い}く ことも あります。"],
            ["ほんとうに あった {話|はなし}", "{学校|がっこう}から {帰|かえ}る {子|こ}どもの しゃしんを とって、{親|おや}が けいさつに そうだんした {人|ひと}が います。{会社|かいしゃ}が わかり、{国|くに}に {帰|かえ}る ことに なりました。"],
            ["インドネシアでは？", "かわいい {子|こ}どもの しゃしんを とるのは、ふつうの ことかも しれません。{日本|にほん}では、{知|し}らない {子|こ}どもの しゃしんは とりません。"]
          ],
          explainId: "Jika difoto orang yang tidak dikenal, anak dan orang tuanya merasa takut, dan bisa sampai ke polisi. Ada orang yang memotret anak pulang sekolah; orang tuanya melapor ke polisi, perusahaannya diketahui, dan ia dipulangkan ke Indonesia. Di Indonesia mungkin biasa, tetapi di Jepang jangan memotret anak yang tidak dikenal.",
          teacherNote: "シラバス４の事例。盗撮（性的姿態等撮影罪）ではないが、肖像権・プライバシーと、通報・帰国につながる重大な問題。"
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
          id: "cul-c01", icon: "🍽️❓",
          text: "{会社|かいしゃ}の かんげいかいです。りょうりに、ぶたにくや お{酒|さけ}が {入|はい}って いるか わかりません。",
          textId: "Acara penyambutan perusahaan. Tidak tahu apakah masakannya mengandung babi atau alkohol.",
          choices: [
            { text: "「すみません、ぶたにくと お{酒|さけ}が {入|はい}って いない りょうりは ありますか」と {聞|き}く。", textId: "Bertanya, \"Maaf, apakah ada masakan yang tidak mengandung babi dan alkohol?\"", grade: "best" },
            { text: "わからない {物|もの}は {食|た}べないで、{食|た}べられる {物|もの}だけ {食|た}べる。", textId: "Tidak makan yang tidak jelas, hanya makan yang bisa dimakan.", grade: "ok", note: "いいです。つぎからは、{先|さき}に つたえて おきます。" },
            { text: "{何|なに}も {言|い}わないで、{何|なに}も {食|た}べないで、{早|はや}く {帰|かえ}る。", textId: "Tidak bilang apa-apa, tidak makan apa pun, lalu pulang cepat.", grade: "ng", note: "{会社|かいしゃ}の {人|ひと}は「りょうりが きらいだった？」と しんぱいします。" },
            { text: "「ハラールが ない」と おこる。", textId: "Marah karena \"tidak ada yang halal\".", grade: "ng", note: "{日本|にほん}の {会社|かいしゃ}は、ハラールを {知|し}らない ことが {多|おお}いです。" }
          ],
          explainId: "Tanyakan masakan yang tidak mengandung babi dan alkohol. Hanya makan yang bisa dimakan juga boleh; lain kali sampaikan lebih dulu. Jika pulang tanpa bicara, orang perusahaan akan khawatir. Perusahaan Jepang banyak yang tidak tahu tentang halal, jadi jangan marah.",
          teacherNote: ""
        },
        {
          id: "cul-c02", icon: "🍺🙅",
          text: "{先|せん}ぱいに「{一|いっ}ぱい くらい いいでしょ」と、{何回|なんかい}も お{酒|さけ}を すすめられます。",
          textId: "Senior berkali-kali menawarkan alkohol, \"Segelas saja tidak apa-apa, kan?\"",
          choices: [
            { text: "「すみません、わたしは お{酒|さけ}を {飲|の}みません。お{茶|ちゃ}で おねがいします」と、はっきり {言|い}う。", textId: "Berkata dengan jelas, \"Maaf, saya tidak minum alkohol. Teh saja.\"", grade: "best" },
            { text: "{何回|なんかい} {言|い}っても すすめられるので、ほかの {上司|じょうし}や くみあい・IJFAに そうだんする。", textId: "Karena terus ditawari walaupun sudah menolak, berkonsultasi dengan atasan lain atau kumiai/IJFA.", grade: "best" },
            { text: "「{先|せん}ぱいが {言|い}うから」と、{一|いっ}ぱいだけ {飲|の}む。", textId: "Minum segelas saja karena \"disuruh senior\".", grade: "ng", note: "つぎも すすめられます。" },
            { text: "これから、{飲|の}み{会|かい}には ぜんぶ {行|い}かない。", textId: "Mulai sekarang, tidak pergi ke acara minum sama sekali.", grade: "ok", note: "{行|い}かなくても いいです。でも、{会社|かいしゃ}の {人|ひと}と なかよく なる {場|ば}も なくなります。お{茶|ちゃ}で さんかできます。" }
          ],
          explainId: "Tolak dengan jelas dan minta teh. Jika terus ditawari, berkonsultasi dengan atasan lain atau kumiai/IJFA. Jika minum karena disuruh, lain kali akan ditawari lagi. Tidak ikut acara minum boleh, tetapi kesempatan akrab dengan rekan kerja juga hilang; Anda bisa ikut dengan teh.",
          teacherNote: "シラバス３・４のQ&A（先輩は飲んでるよ？一杯くらいいいでしょ？）。"
        },
        {
          id: "cul-c03", icon: "🕌⏰",
          text: "おいのりの {時間|じかん}と、{仕事|しごと}の {時間|じかん}が かさなります。{会社|かいしゃ}に おいのりの {部屋|へや}は ありません。",
          textId: "Waktu salat dan jam kerja bertabrakan. Di perusahaan tidak ada ruang ibadah.",
          choices: [
            { text: "{上司|じょうし}に「おいのりの {時間|じかん}と {場所|ばしょ}を そうだんしたいです」と {言|い}い、{休|きゅう}けい{時間|じかん}に {合|あ}わせられるか {聞|き}く。", textId: "Berkata kepada atasan, \"Saya ingin berkonsultasi tentang waktu dan tempat salat,\" lalu bertanya apakah bisa disesuaikan dengan jam istirahat.", grade: "best" },
            { text: "{休|きゅう}けい{時間|じかん}の {中|なか}で できる やり{方|かた}を {自分|じぶん}で {考|かんが}えて、{会社|かいしゃ}に つたえる。", textId: "Memikirkan sendiri cara yang bisa dilakukan dalam jam istirahat, lalu menyampaikannya ke perusahaan.", grade: "best" },
            { text: "{言|い}わないで、{少|すこ}しだけ {作業|さぎょう}を ぬける。", textId: "Diam-diam meninggalkan pekerjaan sebentar.", grade: "ng", note: "みんなが あなたを さがします。" },
            { text: "「{会社|かいしゃ}が {時間|じかん}と {部屋|へや}を じゅんびして くれるはず」と、{待|ま}つ。", textId: "Menunggu karena \"perusahaan pasti menyiapkan waktu dan ruangan\".", grade: "ng", note: "{会社|かいしゃ}は、{知|し}らない ことが {多|おお}いです。{自分|じぶん}から そうだんします。" }
          ],
          explainId: "Konsultasikan waktu dan tempat dengan atasan, atau pikirkan sendiri cara dalam jam istirahat lalu sampaikan. Jangan diam-diam meninggalkan pekerjaan. Perusahaan sering tidak tahu, jadi jangan menunggu disiapkan; berkonsultasilah sendiri.",
          teacherNote: "礼拝の時間・部屋を会社が用意する一律の義務はない。労働基準法3条は信条による差別的取扱いを禁止。"
        },
        {
          id: "cul-c04", icon: "🌙🗣️",
          text: "{来週|らいしゅう}から だんじきが はじまります。",
          textId: "Puasa dimulai minggu depan.",
          choices: [
            { text: "だんじきの {前|まえ}に、{上司|じょうし}に「だんじき{中|ちゅう}は、{昼|ひる}に {食|た}べたり {飲|の}んだり しません。ぐあいが わるく なったら、すぐ {言|い}います」と つたえる。", textId: "Sebelum puasa, memberi tahu atasan, \"Selama puasa saya tidak makan dan minum di siang hari. Jika merasa tidak enak badan, saya akan segera bilang.\"", grade: "best" },
            { text: "「{会社|かいしゃ}の {人|ひと}は {知|し}って いるだろう」と、{何|なに}も {言|い}わない。", textId: "Tidak bilang apa-apa karena \"orang perusahaan mungkin sudah tahu\".", grade: "ng", note: "{知|し}らない ことが {多|おお}いです。たおれた とき、まわりが こまります。" },
            { text: "「だんじき{中|ちゅう}なので、おもい {仕事|しごと}は できません」と {言|い}って、{仕事|しごと}を ことわる。", textId: "Menolak pekerjaan dengan berkata, \"Karena sedang puasa, saya tidak bisa melakukan pekerjaan berat.\"", grade: "ng", note: "だんじきは、{仕事|しごと}を {休|やす}む りゆうに なりません。こまる ときは、そうだんします。" },
            { text: "ぐあいが わるく なっても、だんじき{中|ちゅう}なので がまんする。", textId: "Walaupun merasa tidak enak badan, menahan diri karena sedang puasa.", grade: "ng" }
          ],
          explainId: "Sampaikan sendiri sebelum puasa dimulai. Orang perusahaan sering tidak tahu. Puasa bukan alasan untuk tidak bekerja; jika kesulitan, berkonsultasilah. Jika merasa tidak enak badan, jangan menahan diri.",
          teacherNote: "シラバス６（断食は休んだりさぼったりしてよい言い訳にならない。断食してはいけないと強制はしない。日本人目線の話のみ）。熱中症の判断は仕事の安全編C2。"
        },
        {
          id: "cul-c05", icon: "🌙📆",
          text: "レバランに {休|やす}みを とりたいと {言|い}いました。{会社|かいしゃ}に「その {週|しゅう}は いそがしいので、ほかの {日|ひ}に して ほしい」と {言|い}われました。",
          textId: "Mengajukan libur saat Lebaran. Perusahaan berkata, \"Minggu itu sibuk, jadi tolong pilih hari lain.\"",
          choices: [
            { text: "{会社|かいしゃ}の {話|はなし}を {聞|き}いて、ほかの {日|ひ}を そうだんする。", textId: "Mendengarkan penjelasan perusahaan dan membicarakan hari lain.", grade: "best" },
            { text: "「{先|せん}ぱいの ときは {休|やす}めたのに」と、おこる。", textId: "Marah karena \"waktu senior dulu bisa libur\".", grade: "ng", note: "{年|とし}や {仕事|しごと}の いそがしさで ちがいます。" },
            { text: "だまって {休|やす}む。", textId: "Libur tanpa izin.", grade: "ng" },
            { text: "どう しても こまる ときは、くみあい・IJFAに そうだんする。", textId: "Jika benar-benar kesulitan, berkonsultasi dengan kumiai/IJFA.", grade: "ok", note: "そうだんは いいです。でも、{会社|かいしゃ}が {日|ひ}を かえる ことは、ルールの {中|なか}で できます。" }
          ],
          explainId: "Dengarkan perusahaan dan bicarakan hari lain. Kondisi bisa berbeda tiap tahun atau tergantung kesibukan, jadi jangan marah membandingkan dengan senior. Berkonsultasi ke kumiai/IJFA boleh, tetapi perusahaan memang boleh mengubah hari sesuai aturan.",
          teacherNote: "シラバス６の事例（先輩の時は全員取得できたが後輩の時は認められなかった）。時季変更権。"
        },
        {
          id: "cul-c06", icon: "🍜🍱",
          text: "{会社|かいしゃ}の しょくどうに、{毎日|まいにち} {食|た}べられる {物|もの}が ありません。",
          textId: "Di kantin perusahaan, setiap hari tidak ada makanan yang bisa dimakan.",
          choices: [
            { text: "{自分|じぶん}で おべんとうを {作|つく}って もって いく。", textId: "Membuat bekal sendiri dan membawanya.", grade: "best" },
            { text: "{会社|かいしゃ}に「{食|た}べられる {物|もの}が ないので、おべんとうを もって きても いいですか」と {聞|き}く。", textId: "Bertanya kepada perusahaan, \"Karena tidak ada yang bisa saya makan, bolehkah saya membawa bekal?\"", grade: "best" },
            { text: "お{金|かね}を せつやくしたいので、{昼|ひる}は {何|なに}も {食|た}べないで {仕事|しごと}を する。", textId: "Karena ingin berhemat, bekerja tanpa makan siang.", grade: "ng", note: "ふらふらして、けがの もとです。" },
            { text: "{毎日|まいにち}、{安|やす}い カップラーメンだけ {食|た}べる。", textId: "Setiap hari hanya makan mi cup yang murah.", grade: "ng", note: "3{年間|ねんかん}、{元気|げんき}に はたらけません。" }
          ],
          explainId: "Buat bekal sendiri, atau tanyakan apakah boleh membawa bekal. Bekerja tanpa makan bisa membuat sempoyongan dan cedera. Hanya makan mi cup setiap hari membuat Anda tidak bisa bekerja sehat selama 3 tahun.",
          teacherNote: "シラバス６（バランスのよい食事、インドミーの話）。「会社が用意してくれる」前提にしない問題。"
        }
      ]
    },

    // ================= セット3　つたえる（◎○✖） =================
    {
      key: "tsutaeru",
      title: "つたえる",
      titleId: "Menyampaikan",
      description: "{会社|かいしゃ}の {人|ひと}に {言|い}う {言|い}い{方|かた}を えらびます。",
      intro: {
        title: "つたえる かたち",
        lines: [
          ["h", "すみません ＋ {何|なに}を しない／したいか ＋ できる ことも つたえる"],
          ["li", "「すみません、わたしは お{酒|さけ}を {飲|の}みません。お{茶|ちゃ}で おねがいします。」"]
        ],
        textId: "Pola: \"Sumimasen\" + apa yang tidak dilakukan / ingin dilakukan + sampaikan juga apa yang bisa. Contoh: \"Sumimasen, watashi wa osake o nomimasen. Ocha de onegaishimasu.\""
      },
      summary: {
        lines: [
          "{日本|にほん}の {会社|かいしゃ}の {人|ひと}は、ハラールや おいのりを {知|し}らない ことが {多|おお}いです。{自分|じぶん}から {先|さき}に つたえます。",
          "{食|た}べるか、{飲|の}むかは、あなたが きめます。きめる {前|まえ}に、たしかめます。",
          "ごはんに はしを {立|た}てません。（{亡|な}くなった {人|ひと}に そなえる {形|かたち}です）"
        ],
        textId: "Banyak orang di perusahaan Jepang tidak tahu tentang halal atau ibadah; sampaikan sendiri lebih dulu. Makan atau minum, Anda sendiri yang memutuskan; pastikan dulu sebelum memutuskan. Jangan menancapkan sumpit di nasi (itu bentuk sesajen untuk orang yang meninggal)."
      },
      questions: [
        {
          id: "cul-t01", icon: "🗣️🍽️",
          text: "{会社|かいしゃ}の {人|ひと}に、{食|た}べられない {物|もの}を つたえます。",
          textId: "Menyampaikan kepada orang perusahaan makanan yang tidak bisa dimakan.",
          choices: [
            { text: "「すみません、わたしは ぶたにくと お{酒|さけ}が {入|はい}った {物|もの}を {食|た}べません。ほかの {物|もの}は {食|た}べられます。」", textId: "\"Sumimasen, watashi wa butaniku to osake ga haitta mono o tabemasen. Hoka no mono wa taberaremasu.\"", grade: "best" },
            { text: "「ハラールが いいです。」", textId: "\"Haraaru ga ii desu.\"", grade: "ng", note: "{日本|にほん}の {人|ひと}は、ハラールの いみが わからない ことが {多|おお}いです。" },
            { text: "「ぶたは だめです。」", textId: "\"Buta wa dame desu.\"", grade: "ng", note: "つよく {聞|き}こえます。{何|なに}が {食|た}べられるかも わかりません。" }
          ],
          explainId: "Sebutkan dengan jelas apa yang tidak dimakan dan bahwa makanan lain bisa dimakan. Banyak orang Jepang tidak paham arti \"halal\". \"Buta wa dame desu\" terdengar keras dan tidak menjelaskan apa yang bisa dimakan.",
          teacherNote: ""
        },
        {
          id: "cul-t02", icon: "🍺🍵",
          text: "{飲|の}み{会|かい}で、お{酒|さけ}を すすめられました。ことわります。",
          textId: "Di acara minum, ditawari alkohol. Menolak.",
          choices: [
            { text: "「すみません、わたしは お{酒|さけ}を {飲|の}みません。お{茶|ちゃ}で おねがいします。」", textId: "\"Sumimasen, watashi wa osake o nomimasen. Ocha de onegaishimasu.\"", grade: "best" },
            { text: "「いいえ。」", textId: "\"Iie.\"", grade: "ng", note: "りゆうが なく、つめたく {聞|き}こえます。" },
            { text: "{何|なに}も {言|い}わないで、グラスを おいた ままに する。", textId: "Tidak bilang apa-apa dan membiarkan gelasnya.", grade: "ng", note: "また つがれます。" }
          ],
          explainId: "Tolak dengan sopan dan minta minuman lain. \"Iie\" saja terdengar dingin. Jika diam saja, gelas akan diisi lagi.",
          teacherNote: ""
        },
        {
          id: "cul-t03", icon: "🕌🗣️",
          text: "{上司|じょうし}に、おいのりの ことを そうだんします。",
          textId: "Berkonsultasi dengan atasan tentang ibadah.",
          choices: [
            { text: "「すみません、そうだんが あります。1{日|にち}に 2{回|かい}、5{分|ふん}ぐらい おいのりを したいです。{休|きゅう}けい{時間|じかん}に、あいて いる {部屋|へや}を つかっても いいですか。」", textId: "\"Sumimasen, soudan ga arimasu. Ichinichi ni 2-kai, 5-fun gurai oinori o shitai desu. Kyuukei jikan ni, aite iru heya o tsukatte mo ii desu ka.\"", grade: "best" },
            { text: "「おいのりの {部屋|へや}を ください。」", textId: "\"Oinori no heya o kudasai.\"", grade: "ng", note: "おねがいでは なく、ようきゅうに {聞|き}こえます。いつ、どのくらい かも わかりません。" },
            { text: "「おいのりの {時間|じかん}が ほしいです。」", textId: "\"Oinori no jikan ga hoshii desu.\"", grade: "ng", note: "いつ、どのくらい かが わかりません。" }
          ],
          explainId: "Sebutkan berapa kali dan berapa lama, lalu tanyakan dengan bentuk permohonan. \"Oinori no heya o kudasai\" terdengar seperti tuntutan. Tanpa waktu dan lamanya, atasan tidak bisa memutuskan.",
          teacherNote: "回数・時間は勤務時間と季節で変わる。生徒ごとに自分の言い方を作らせる。"
        },
        {
          id: "cul-t04", icon: "🌙🗓️",
          text: "レバランに {休|やす}みを とりたいです。{上司|じょうし}に {言|い}います。",
          textId: "Ingin libur saat Lebaran. Menyampaikan kepada atasan.",
          choices: [
            { text: "「すみません、○{月|がつ}○{日|にち}に ゆうきゅうを いただきたいです。レバランと いう {大切|たいせつ}な {日|ひ}です。よろしいでしょうか。」", textId: "\"Sumimasen, ○-gatsu ○-nichi ni yuukyuu o itadakitai desu. Rebaran to iu taisetsu na hi desu. Yoroshii deshou ka.\"", grade: "best" },
            { text: "「レバランなので、{休|やす}みます。」", textId: "\"Rebaran na node, yasumimasu.\"", grade: "ng", note: "もう きめた {言|い}い{方|かた}です。そうだんの かたちに します。" },
            { text: "{前|まえ}の {週|しゅう}に、はじめて {言|い}う。", textId: "Baru menyampaikan seminggu sebelumnya.", grade: "ng", note: "{会社|かいしゃ}は じゅんびが できません。" }
          ],
          explainId: "Gunakan bentuk konsultasi dan sebutkan tanggalnya. \"Yasumimasu\" terdengar sudah diputuskan sendiri. Jika baru bilang seminggu sebelumnya, perusahaan tidak bisa bersiap.",
          teacherNote: ""
        }
      ]
    }
  ]
};
