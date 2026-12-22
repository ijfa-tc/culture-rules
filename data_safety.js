// =====================================================================
// テーマ「仕事の あんぜん」の問題データ
// ・形は data_dorm.js と同じ（OK／ダメ、◎○✖）
// ・セット4「どこが あぶない？」は find: true。choices の grade は
//   あぶない こうどう＝"best"（せいかい）、あんぜんな こうどう＝"ng"
// ・セット1の絵は safe_s01.jpg〜safe_s16.jpg（ChatGPTで作成、900×600）
// ・ふりがなは {漢字|かんじ} と書く
// ・teacherNote は先生用のメモ（生徒の画面には出ない）
// ・元の案：claude/quiz_draft_safety_v1.md（v2）
// =====================================================================
window.IJFA_THEMES = window.IJFA_THEMES || {};
window.IJFA_THEMES.safety = {
  key: "safety",
  title: "{仕事|しごと}の あんぜん",
  titleId: "Keselamatan Kerja",
  intro: "あぶない ときは 3つ。① {止|と}める　② {聞|き}く　③ つたえる。「いそがしい」「みんな やって いる」は、りゆうに なりません。",
  introId: "Saat berbahaya, ingat 3 hal: (1) hentikan, (2) tanyakan, (3) sampaikan. \"Sedang sibuk\" atau \"semua orang juga begitu\" bukan alasan.",
  sets: [
    // ================= セット1　きほん（OK／ダメ） =================
    {
      key: "basic",
      title: "きほん",
      titleId: "Dasar",
      description: "OKですか、ダメですか。よく {読|よ}んで、{考|かんが}えます。",
      questions: [
        {
          id: "safe-s01", image: "safe_s01.jpg", imageAlt: "止まりかけのきかいに手を入れようとする人",
          text: "きかいに {物|もの}が つまりました。{止|と}める ボタンを おしました。すぐに {手|て}を {入|い}れて、とります。",
          textId: "Ada barang tersangkut di mesin. Sudah menekan tombol stop, lalu langsung memasukkan tangan untuk mengambilnya.",
          answer: "dame", tag: "danger",
          explain: [
            ["なぜ？", "ボタンを おしても、すぐには {止|と}まらない きかいが あります。ほかの {人|ひと}が、また うごかす ことも あります。"],
            ["どうする？", "「{止|と}める → うごかない ように する → {止|と}まったのを {見|み}る」。それから {手|て}を {入|い}れます。"]
          ],
          explainId: "Ada mesin yang tidak langsung berhenti walaupun tombol sudah ditekan, dan orang lain bisa menyalakannya lagi. Urutannya: hentikan → pastikan tidak bisa dinyalakan → lihat sampai benar-benar berhenti. Baru masukkan tangan.",
          teacherNote: "清掃・点検・修理・調整で危険があるときは、原則として運転を止め、再起動を防ぐ措置が必要（労働安全衛生規則107・108条）。電源を切っても刃の惰性回転などが残ることがある。方法（電源を切る・鍵・表示）は機械と会社による。"
        },
        {
          id: "safe-s02", image: "safe_s02.jpg", imageAlt: "止まったきかいのスイッチに鍵、中を見る人",
          text: "きかいを {止|と}めました。ほかの {人|ひと}が うごかさない ように して、かんぜんに {止|と}まったのを {見|み}てから、{手|て}を {入|い}れます。",
          textId: "Mesin sudah dihentikan. Setelah memastikan orang lain tidak bisa menyalakannya dan mesin benar-benar berhenti, baru memasukkan tangan.",
          answer: "ok", tag: null,
          explain: [
            ["ポイント", "「{止|と}まったのを {見|み}た」ことが {大切|たいせつ}です。やり{方|かた}は、{会社|かいしゃ}の きめた とおりに します。"]
          ],
          explainId: "Yang penting adalah sudah melihat mesin benar-benar berhenti. Ikuti cara yang ditentukan perusahaan.",
          teacherNote: ""
        },
        {
          id: "safe-s04", image: "safe_s04.jpg", imageAlt: "手ぶくろをして、カッターで段ボールを切る人",
          text: "カッターで、だんボールを {切|き}る {仕事|しごと}です。きめられた {手|て}ぶくろを します。",
          textId: "Memotong kardus dengan cutter. Memakai sarung tangan yang ditentukan.",
          answer: "ok", tag: null,
          explain: [
            ["なぜ？", "{切|き}る {仕事|しごと}では、{手|て}ぶくろが {手|て}を まもります。"],
            ["ポイント", "「{手|て}ぶくろは いい／わるい」では ありません。{仕事|しごと}に よって ちがいます。"]
          ],
          explainId: "Pada pekerjaan memotong, sarung tangan melindungi tangan. Bukan soal sarung tangan baik atau buruk; tergantung pekerjaannya.",
          teacherNote: "切創用・耐熱用・耐薬品用などの種類がある。食品用の薄い手袋は刃物から守るとは限らない。"
        },
        {
          id: "safe-s03", image: "safe_s03.jpg", imageAlt: "回るドリルの前で、手ぶくろをはめる人",
          text: "ドリルの {仕事|しごと}です。{上司|じょうし}に「{手|て}ぶくろは しないで」と {言|い}われました。{手|て}が よごれるので、{手|て}ぶくろを します。",
          textId: "Pekerjaan memakai bor. Atasan berkata, \"Jangan pakai sarung tangan.\" Karena tangan jadi kotor, tetap memakai sarung tangan.",
          answer: "dame", tag: "danger",
          explain: [
            ["なぜ？", "{回|まわ}る きかいでは、{手|て}ぶくろが まきこまれて、{手|て}も いっしょに {入|はい}ります。"],
            ["どうする？", "きめられた とおりに します。"]
          ],
          explainId: "Pada mesin yang berputar, sarung tangan bisa tergulung bersama tangan. Ikuti yang ditentukan.",
          teacherNote: "ボール盤など回転する刃物に手が巻き込まれるおそれがある作業では、手袋の使用が禁止される（安衛則111条）。「機械作業では必ず手袋」と教えない。"
        },
        {
          id: "safe-s06", image: "safe_s06.jpg", imageAlt: "動いているきかいに手を入れる先ぱいと男の人",
          text: "{日本人|にほんじん}の {先|せん}ぱいは、うごいて いる きかいに {手|て}を {入|い}れて います。「みんな やって いる」ので、あなたも {同|おな}じ ように します。",
          textId: "Senior orang Jepang memasukkan tangan ke mesin yang bergerak. Karena \"semua orang juga begitu\", Anda melakukan hal yang sama.",
          answer: "dame", tag: "danger",
          explain: [
            ["なぜ？", "ほかの {人|ひと}が けがを して いない ことは、あんぜんの しょうめいに なりません。"],
            ["ほんとうに あった {話|はなし}", "うごいて いる のこぎりの {前|まえ}の {物|もの}を とろうと して、うでを {大|おお}けがした {人|ひと}が います。「みんな やって いる」と {思|おも}って いました。"],
            ["どうする？", "あぶない ことは、まねしません。"]
          ],
          explainId: "Orang lain belum terluka bukan bukti bahwa itu aman. Ada orang yang ingin mengambil barang di depan gergaji yang masih berputar dan lengannya terluka parah; ia mengira \"semua orang juga begitu\". Jangan meniru hal yang berbahaya.",
          teacherNote: "シラバス６の事例。機械の種類が不明なので「巻き込まれ」と断定して説明しない。シラバス５「ルールを守らない日本人の真似をしない」。"
        },
        {
          id: "safe-s05", image: "safe_s05.jpg", imageAlt: "止まったきかいの中を、ブラシでそうじする2人",
          text: "{日本人|にほんじん}の {先|せん}ぱいは、きかいを {止|と}めてから {中|なか}を そうじして います。あなたも {同|おな}じ ように します。",
          textId: "Senior orang Jepang membersihkan bagian dalam mesin setelah menghentikannya. Anda melakukan hal yang sama.",
          answer: "ok", tag: null,
          explain: [
            ["ポイント", "{先|せん}ぱいの まねは、あんぜんな ことなら いいです。"]
          ],
          explainId: "Meniru senior boleh, jika yang ditiru adalah cara yang aman.",
          teacherNote: ""
        },
        {
          id: "safe-s07", image: "safe_s07.jpg", imageAlt: "足場でハーネスのフックをかける人",
          text: "{高|たか}い ところの {仕事|しごと}です。ハーネスを つけて、フックを かけてから {上|あ}がります。",
          textId: "Bekerja di tempat tinggi. Memakai harness dan mengaitkan pengaitnya sebelum naik.",
          answer: "ok", tag: null,
          explain: [
            ["ポイント", "ハーネスは、フックを かけて はじめて あなたを まもります。つけて いるだけでは、まもれません。"]
          ],
          explainId: "Harness baru melindungi Anda setelah pengaitnya dikaitkan. Hanya dipakai saja tidak melindungi.",
          teacherNote: "高さ2m以上で墜落のおそれがある作業は、作業床・手すりが基本。困難なら墜落制止用器具。安全な取付設備に正しく接続する。「2m未満なら安全」ではない。"
        },
        {
          id: "safe-s08", image: "safe_s08.jpg", imageAlt: "屋根のうすい板の上を歩く人",
          text: "やねの {上|うえ}の {仕事|しごと}です。うすい {板|いた}の {上|うえ}を あるくと ちかいので、その {上|うえ}を あるきます。",
          textId: "Bekerja di atas atap. Karena lebih dekat, berjalan di atas papan tipis.",
          answer: "dame", tag: "danger",
          explain: [
            ["なぜ？", "うすい {板|いた}や、{光|ひかり}を {入|い}れる プラスチックの {板|いた}は、{人|ひと}が {乗|の}ると われます。"],
            ["ほんとうに あった {話|はなし}", "わたっては いけない やねを あるいて、10メートル {下|した}に おちた {人|ひと}が います。{長|なが}い あいだ {目|め}を さましませんでした。「{日本人|にほんじん}も わたって いたから いい」と {思|おも}って いました。"],
            ["どうする？", "きめられた {道|みち}（あゆみ{板|いた}）を あるきます。"]
          ],
          explainId: "Papan tipis atau papan plastik tembus cahaya bisa pecah jika diinjak. Ada orang yang jatuh 10 meter karena berjalan di atap yang tidak boleh dilewati; lama tidak sadarkan diri. Ia mengira \"orang Jepang juga lewat\". Berjalanlah di jalur yang ditentukan.",
          teacherNote: "踏み抜きのおそれがある屋根では、幅30cm以上の歩み板・防網などが必要（安衛則524条）。シラバス６の事例（ハーネス無着用でもあった）。"
        },
        {
          id: "safe-s09", image: "safe_s09.jpg", imageAlt: "フォークリフトに乗りこむ人",
          text: "フォークリフトの こうしゅうを うけて いません。{上司|じょうし}が いないので、{少|すこ}しだけ うごかします。",
          textId: "Belum mengikuti pelatihan forklift. Karena atasan tidak ada, menjalankannya sedikit saja.",
          answer: "dame", tag: ["law", "danger"],
          explain: [
            ["なぜ？", "うごかし{方|かた}だけ わかっても、あぶない ことが わかりません。にもつが {高|たか}いと、かんたんに たおれます。"],
            ["ほんとうに あった {話|はなし}", "こうしゅうを うけないで きかいを うんてんして、たおれた {人|ひと}が います。"],
            ["どうする？", "「{少|すこ}しだけ」でも、うんてんしません。"]
          ],
          explainId: "Walaupun tahu cara menjalankannya, belum tahu bahayanya. Jika muatannya tinggi, forklift mudah terguling. Ada orang yang mengemudikan mesin tanpa pelatihan lalu terguling. \"Sedikit saja\" pun jangan.",
          teacherNote: "フォークリフトは最大荷重1t以上で技能講習、1t未満で特別教育。車両系建設機械は機体重量3t以上で技能講習、3t未満で特別教育。就業制限業務は会社が無資格者を就かせることも、本人が行うことも禁止。「すぐ逮捕」とは言わない。シラバス５の事例。"
        },
        {
          id: "safe-s10", image: "safe_s10.jpg", imageAlt: "フォークリフトの運転手と、歩道を歩く人",
          text: "フォークリフトが {来|き}ます。うんてんして いる {人|ひと}と {目|め}を {合|あ}わせて、{人|ひと}の あるく {道|みち}を {通|とお}ります。",
          textId: "Ada forklift datang. Bertatap mata dengan pengemudinya dan berjalan di jalur pejalan kaki.",
          answer: "ok", tag: null,
          explain: [
            ["なぜ？", "うんてんして いる {人|ひと}から、あなたが {見|み}えない ことが あります。"],
            ["ポイント", "フォークリフトの うしろや {横|よこ}に {近|ちか}づきません。"]
          ],
          explainId: "Pengemudi forklift kadang tidak bisa melihat Anda. Jangan mendekat ke belakang atau samping forklift.",
          teacherNote: ""
        },
        {
          id: "safe-s12", image: "safe_s12.jpg", imageAlt: "せんざいを上司に見せて聞く人",
          text: "{字|じ}が {読|よ}めない せんざいが あります。つかう {前|まえ}に、{上司|じょうし}に {何|なに}か {聞|き}きます。",
          textId: "Ada deterjen yang tulisannya tidak bisa dibaca. Sebelum memakainya, bertanya kepada atasan.",
          answer: "ok", tag: null,
          explain: [
            ["ポイント", "わからない {物|もの}は、つかう {前|まえ}に {聞|き}きます。"]
          ],
          explainId: "Barang yang tidak dipahami, tanyakan sebelum dipakai.",
          teacherNote: ""
        },
        {
          id: "safe-s11", image: "safe_s11.jpg", imageAlt: "2つのせんざいをバケツに入れる人",
          text: "トイレの そうじです。よごれが とれないので、2つの せんざいを まぜて つかいます。",
          textId: "Membersihkan toilet. Karena kotorannya tidak hilang, mencampur 2 jenis deterjen.",
          answer: "dame", tag: "danger",
          explain: [
            ["なぜ？", "まぜると、どくの ガスが {出|で}る せんざいが あります。"],
            ["どうする？", "「まぜるな {危険|きけん}」を {見|み}ます。きめられた せんざいを つかいます。"]
          ],
          explainId: "Ada deterjen yang mengeluarkan gas beracun jika dicampur. Lihat tulisan \"Mazeruna kiken\". Pakai deterjen yang ditentukan.",
          teacherNote: "塩素系と酸性の洗浄剤で塩素ガスが出る。続けて使って流しや床で混ざる場合も危険。寮の掃除でも起きる。"
        },
        {
          id: "safe-s13", image: "safe_s13.jpg", imageAlt: "ヘルメットのあごひもがさがっている人",
          text: "{仕事|しごと}の {前|まえ}に、ヘルメットを かぶります。あつい ので、あごの ひもは しめません。",
          textId: "Sebelum bekerja, memakai helm. Karena panas, tali dagunya tidak dikencangkan.",
          answer: "dame", tag: ["rule", "danger"],
          explain: [
            ["なぜ？", "ころんだ とき、ヘルメットが とれて、{頭|あたま}を まもれません。かぶって いても、まもれて いません。"],
            ["どうする？", "ひもを しめて、{正|ただ}しく かぶります。"]
          ],
          explainId: "Saat jatuh, helm bisa lepas dan tidak melindungi kepala. Walaupun dipakai, kepala tidak terlindungi. Kencangkan tali dan pakai dengan benar.",
          teacherNote: ""
        },
        {
          id: "safe-s14", image: "safe_s14.jpg", imageAlt: "手を見せながら上司に話す人",
          text: "きかいに {手|て}が はさまれ そうに なりました。けがは ありません。でも、{上司|じょうし}に {言|い}います。",
          textId: "Tangan hampir terjepit mesin. Tidak terluka, tetapi tetap memberi tahu atasan.",
          answer: "ok", tag: null,
          explain: [
            ["なぜ？", "つぎは、ほかの {人|ひと}が けがを するかも しれません。"],
            ["ポイント", "けがに ならなかった「ヒヤリ」を つたえると、{会社|かいしゃ}は じこの {前|まえ}に なおせます。"]
          ],
          explainId: "Lain kali orang lain bisa terluka. Jika kejadian \"hampir celaka\" disampaikan, perusahaan bisa memperbaikinya sebelum terjadi kecelakaan.",
          teacherNote: "ヒヤリハット。報告した人を責めない職場づくりが大事。"
        },
        {
          id: "safe-s15", image: "safe_s15.jpg", imageAlt: "指を背中にかくす人と、奥の上司",
          text: "カッターで {指|ゆび}を {少|すこ}し {切|き}りました。{小|ちい}さい きずなので、だれにも {言|い}いません。",
          textId: "Jari sedikit teriris cutter. Karena lukanya kecil, tidak memberi tahu siapa pun.",
          answer: "dame", tag: "rule",
          explain: [
            ["なぜ？", "{小|ちい}さい きずでも、わるく なる ことが あります。{会社|かいしゃ}は、{同|おな}じ けがが おきない ように なおせません。"],
            ["どうする？", "すぐ {上司|じょうし}に {言|い}います。"]
          ],
          explainId: "Luka kecil pun bisa memburuk, dan perusahaan tidak bisa mencegah cedera yang sama. Segera sampaikan kepada atasan.",
          teacherNote: "仕事のけがは労災保険の対象（外国人も同じ）。「4日休まないと治療に使えない」は誤り。労災かくしは会社の法令違反。"
        },
        {
          id: "safe-s16", image: "safe_s16.jpg", imageAlt: "手を上げて上司に聞く人",
          text: "はじめての {仕事|しごと}です。やり{方|かた}が よく わかりません。まわりの {人|ひと}を まねしないで、{上司|じょうし}に {聞|き}いてから やります。",
          textId: "Pekerjaan pertama kali dan kurang paham caranya. Tidak meniru orang di sekitar, tetapi bertanya kepada atasan dulu baru mengerjakan.",
          answer: "ok", tag: null,
          explain: [
            ["ポイント", "{聞|き}くのは はずかしい ことでは ありません。わからない まま やると、けがや {不良品|ふりょうひん}に なります。"]
          ],
          explainId: "Bertanya bukan hal yang memalukan. Jika dikerjakan tanpa paham, bisa cedera atau menghasilkan barang cacat.",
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
          id: "safe-c01", icon: "⚙️🗣️",
          text: "{先|せん}ぱいが、うごいて いる きかいに {手|て}を {入|い}れて います。あなたにも「はやく やって」と {言|い}いました。",
          textId: "Senior memasukkan tangan ke mesin yang sedang bergerak. Ia juga berkata kepada Anda, \"Cepat kerjakan.\"",
          choices: [
            { text: "「{止|と}めてから やっても いいですか」と {聞|き}いて、{止|と}まったのを {見|み}てから やる。", textId: "Bertanya \"Boleh saya hentikan dulu?\" lalu mengerjakan setelah melihat mesin berhenti.", grade: "best" },
            { text: "{自分|じぶん}では {言|い}いにくいので、{上司|じょうし}に {聞|き}く。", textId: "Karena sulit mengatakan sendiri, bertanya kepada atasan.", grade: "ok", note: "{上司|じょうし}に {聞|き}いて いいです。" },
            { text: "{止|と}める ボタンだけ おして、すぐ {手|て}を {入|い}れる。", textId: "Hanya menekan tombol stop lalu langsung memasukkan tangan.", grade: "ng", note: "{止|と}まったのを {見|み}て いません。" },
            { text: "「{気|き}を つければ だいじょうぶ」と {思|おも}って、ゆっくり {手|て}を {入|い}れる。", textId: "Berpikir \"asal hati-hati tidak apa-apa\" lalu pelan-pelan memasukkan tangan.", grade: "ng", note: "ゆっくりでも、まきこまれます。" }
          ],
          explainId: "Hentikan mesin dan lihat sampai benar-benar berhenti. Jika sulit mengatakan sendiri, boleh bertanya kepada atasan. Hanya menekan tombol stop belum cukup, dan pelan-pelan pun tangan bisa tergulung.",
          teacherNote: ""
        },
        {
          id: "safe-c02", icon: "🥵🌙",
          text: "なつの あつい {工場|こうじょう}です。{頭|あたま}が いたくて、ふらふら します。（だんじき{中|ちゅう}です）",
          textId: "Pabrik yang panas di musim panas. Kepala sakit dan sempoyongan. (Sedang berpuasa.)",
          choices: [
            { text: "{仕事|しごと}を {止|と}めて、すぐ {上司|じょうし}に {言|い}う。すずしい ところで {休|やす}む。", textId: "Hentikan pekerjaan, segera beri tahu atasan, dan beristirahat di tempat sejuk.", grade: "best" },
            { text: "「あと 1{時間|じかん}で {休|きゅう}けいだから」と がまんする。", textId: "Menahan diri karena \"satu jam lagi istirahat\".", grade: "ng", note: "ねっちゅうしょうは、きゅうに わるく なります。" },
            { text: "だれにも {言|い}わないで、トイレで {少|すこ}し {休|やす}む。", textId: "Diam-diam beristirahat sebentar di toilet.", grade: "ng", note: "{一人|ひとり}で たおれると、だれも {気|き}が つきません。" }
          ],
          explain: [
            ["ポイント", "{会社|かいしゃ}の {人|ひと}は、あなたが {昼|ひる}に {水|みず}を のまない ことを {知|し}らない かもしれません。だんじきの {前|まえ}に、{自分|じぶん}から つたえて おきます。"]
          ],
          explainId: "Heatstroke bisa memburuk tiba-tiba, dan jika pingsan sendirian tidak ada yang tahu. Orang perusahaan mungkin tidak tahu bahwa Anda tidak minum di siang hari. Sampaikan sendiri sebelum puasa dimulai.",
          teacherNote: "2025年6月から、暑い作業では会社に報告体制・手順の整備と周知が義務（安衛則612条の2）。断食中の人も対象。断食を続けるかの宗教上の判断はしない。返事がおかしい・自分で飲めない場合は119。"
        },
        {
          id: "safe-c03", icon: "⚙️🔊",
          text: "きかいから、いつもと ちがう {音|おと}が します。",
          textId: "Dari mesin terdengar suara yang tidak biasa.",
          choices: [
            { text: "きかいを {止|と}めて、{上司|じょうし}に {言|い}う。", textId: "Hentikan mesin lalu beri tahu atasan.", grade: "best" },
            { text: "{止|と}め{方|かた}が わからないので、すぐ {上司|じょうし}に {言|い}う。", textId: "Karena tidak tahu cara menghentikannya, segera beri tahu atasan.", grade: "best" },
            { text: "「まだ うごいて いるから、{仕事|しごと}が {終|お}わってから {言|い}おう」と {思|おも}う。", textId: "Berpikir \"masih jalan, nanti saja setelah selesai kerja\".", grade: "ng", note: "こわれる {前|まえ}の {音|おと}かも しれません。" },
            { text: "{止|と}め{方|かた}が わからないので、ボタンを いろいろ おして みる。", textId: "Karena tidak tahu cara menghentikannya, menekan berbagai tombol.", grade: "ng", note: "ちがう きかいが うごく ことも あります。" }
          ],
          explainId: "Hentikan mesin atau segera beri tahu atasan. Suara aneh bisa jadi tanda akan rusak. Jangan menekan tombol sembarangan karena mesin lain bisa ikut bergerak.",
          teacherNote: "止めてよい機械か、止め方は会社による。止め方と非常停止ボタンの場所を入社後すぐ確認させる。"
        },
        {
          id: "safe-c04", icon: "👨‍🏫❓",
          text: "{作業|さぎょう}の {前|まえ}に、{上司|じょうし}が やり{方|かた}を せつめいしました。よく わかりませんでした。{上司|じょうし}が「わかった？」と {聞|き}きました。",
          textId: "Sebelum bekerja, atasan menjelaskan caranya. Anda kurang paham. Atasan bertanya, \"Sudah paham?\"",
          choices: [
            { text: "「すみません、もう{一度|いちど} {見|み}せて ください」と {言|い}う。", textId: "Berkata, \"Maaf, tolong tunjukkan sekali lagi.\"", grade: "best" },
            { text: "「ここが わかりません」と、わからない ところを {言|い}う。", textId: "Menyebutkan bagian yang tidak dipahami.", grade: "best" },
            { text: "「はい」と {言|い}って、まわりの {人|ひと}を {見|み}ながら やる。", textId: "Menjawab \"Ya\" lalu bekerja sambil melihat orang lain.", grade: "ng", note: "あぶない ところも まねして しまいます。" },
            { text: "「{上司|じょうし}は いそがしそうだから」と、「はい」と {言|い}って、{作業|さぎょう}の {前|まえ}に {友|とも}だちに {聞|き}く。", textId: "Karena atasan tampak sibuk, menjawab \"Ya\" lalu bertanya kepada teman sebelum mulai.", grade: "ok", note: "{作業|さぎょう}の {前|まえ}に {聞|き}けば OKです。でも、{友|とも}だちが {正|ただ}しいとは かぎりません。" }
          ],
          explainId: "Jika belum paham, katakan sekarang. Menjawab \"ya\" lalu meniru orang lain bisa ikut meniru bagian yang berbahaya. Bertanya kepada teman boleh jika sebelum mulai, tetapi teman belum tentu benar.",
          teacherNote: "厚労省は外国人の労災の要因に「日本語の理解」「コミュニケーション不足」を挙げる。「わかった？」に「はい」と答える習慣を変える問題。"
        },
        {
          id: "safe-c05", icon: "⛑️🏠",
          text: "{朝|あさ}、ヘルメットを {寮|りょう}に わすれました。{今日|きょう}は {高|たか}い ところの {仕事|しごと}は ありません。",
          textId: "Pagi hari, helm tertinggal di asrama. Hari ini tidak ada pekerjaan di tempat tinggi.",
          choices: [
            { text: "{上司|じょうし}に わすれた ことを {言|い}って、どう するか {聞|き}く。", textId: "Memberi tahu atasan bahwa helm tertinggal dan bertanya harus bagaimana.", grade: "best" },
            { text: "「{今日|きょう}は {高|たか}い ところが ないから」と、だまって {仕事|しごと}を する。", textId: "Diam-diam bekerja karena \"hari ini tidak ada tempat tinggi\".", grade: "ng", note: "{上|うえ}から {物|もの}が おちる ことも あります。きめるのは あなたでは ありません。" },
            { text: "だまって {寮|りょう}に とりに {帰|かえ}る。", textId: "Diam-diam pulang ke asrama untuk mengambilnya.", grade: "ng", note: "みんなが あなたを さがします。" },
            { text: "{友|とも}だちの よびの ヘルメットを、{上司|じょうし}に {言|い}わないで かりる。", textId: "Meminjam helm cadangan teman tanpa bilang atasan.", grade: "ok", note: "ヘルメットは かぶれます。でも、{上司|じょうし}にも {言|い}います。" }
          ],
          explainId: "Sampaikan kepada atasan dan tanyakan harus bagaimana. Barang bisa jatuh dari atas, dan bukan Anda yang memutuskan. Jangan diam-diam pulang ke asrama. Meminjam helm teman boleh, tetapi tetap beri tahu atasan.",
          teacherNote: ""
        },
        {
          id: "safe-c06", icon: "🚜🙅",
          text: "まだ こうしゅうを うけて いません。いそがしい {日|ひ}、{上司|じょうし}に「フォークリフトで これを はこんで。{今日|きょう}だけ」と {言|い}われました。",
          textId: "Belum mengikuti pelatihan. Pada hari yang sibuk, atasan berkata, \"Angkut ini dengan forklift. Hari ini saja.\"",
          choices: [
            { text: "「すみません、まだ こうしゅうを うけて いないので、うんてん できません」と {言|い}う。", textId: "Berkata, \"Maaf, saya belum mengikuti pelatihan, jadi tidak bisa mengemudikannya.\"", grade: "best" },
            { text: "「{今日|きょう}だけ」と {言|い}われたので、ゆっくり うんてんする。", textId: "Karena dikatakan \"hari ini saja\", mengemudikan pelan-pelan.", grade: "ng", note: "ゆっくりでも、たおれる ことが あります。" },
            { text: "「わかりません」とだけ {言|い}う。", textId: "Hanya berkata \"Tidak tahu\".", grade: "ng", note: "りゆうが つたわりません。" },
            { text: "{何度|なんど}も たのまれて こまったら、くみあいや IJFAに そうだんする。", textId: "Jika terus diminta dan bingung, berkonsultasi dengan kumiai atau IJFA.", grade: "best" }
          ],
          explainId: "Tolak dengan alasan yang jelas. Pelan-pelan pun forklift bisa terguling. Jika terus diminta, berkonsultasilah dengan kumiai atau IJFA.",
          teacherNote: "無資格者を就業制限業務に就かせるのは会社の違反、行うのは本人の違反でもある。"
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
        title: "つたえる かたち",
        lines: [
          ["h", "すみません ＋ {何|なに}が あったか ＋ {今|いま} どう なって いるか"],
          ["li", "「すみません。きかいから へんな {音|おと}が します。{今|いま}、{止|と}めて います。」"]
        ],
        textId: "Pola: \"Sumimasen\" + apa yang terjadi + keadaan sekarang. Contoh: \"Sumimasen. Kikai kara hen na oto ga shimasu. Ima, tomete imasu.\""
      },
      questions: [
        {
          id: "safe-t01", icon: "⚙️🛑",
          text: "きかいが {止|と}まって、うごきません。{上司|じょうし}に {言|い}います。",
          textId: "Mesin berhenti dan tidak bisa bergerak. Menyampaikan kepada atasan.",
          choices: [
            { text: "「すみません。3ばんの きかいが {止|と}まって、うごきません。{見|み}て いただけますか。」", textId: "\"Sumimasen. 3-ban no kikai ga tomatte, ugokimasen. Mite itadakemasu ka.\"", grade: "best" },
            { text: "「すみません、きかいが こわれます。」", textId: "\"Sumimasen, kikai ga kowaremasu.\"", grade: "ng", note: "「こわれます」は、これから こわれる いみです。どの きかいかも わかりません。" },
            { text: "{何|なに}も {言|い}わないで、ほかの {仕事|しごと}を する。", textId: "Tidak bilang apa-apa dan mengerjakan pekerjaan lain.", grade: "ng" }
          ],
          explainId: "Sebutkan mesin yang mana dan keadaannya. \"Kowaremasu\" berarti \"akan rusak\", bukan \"sedang rusak\", dan tidak jelas mesin yang mana.",
          teacherNote: "シラバス８のトークスクリプト（「故障します」→「故障しています」）。「〜ています」で今の状態を言う練習。"
        },
        {
          id: "safe-t02", icon: "🩸🗣️",
          text: "カッターで {左|ひだり}の {指|ゆび}を {切|き}りました。{血|ち}が {出|で}て います。{上司|じょうし}に {言|い}います。",
          textId: "Jari kiri teriris cutter dan berdarah. Menyampaikan kepada atasan.",
          choices: [
            { text: "「すみません。カッターで {左|ひだり}の {指|ゆび}を {切|き}りました。{血|ち}が {出|で}て います。」", textId: "\"Sumimasen. Kattaa de hidari no yubi o kirimashita. Chi ga dete imasu.\"", grade: "best" },
            { text: "「すみません、いたいです。」", textId: "\"Sumimasen, itai desu.\"", grade: "ng", note: "{何|なに}が あったか、どこを けがしたか わかりません。" },
            { text: "「だいじょうぶです。」", textId: "\"Daijoubu desu.\"", grade: "ng", note: "かくすと、わるく なります。" }
          ],
          explainId: "Sampaikan: penyebabnya + bagian mana + keadaan sekarang. \"Itai desu\" saja tidak menjelaskan apa yang terjadi dan di mana lukanya.",
          teacherNote: "シラバス３の事例（「手」と「手首」の言い違い）。体の部分の言葉を正確に。"
        },
        {
          id: "safe-t03", icon: "❓👨‍🏫",
          text: "{作業|さぎょう}の やり{方|かた}が わかりません。{上司|じょうし}に {聞|き}きます。",
          textId: "Tidak paham cara kerjanya. Bertanya kepada atasan.",
          choices: [
            { text: "「すみません、この ボタンを おす {前|まえ}に {何|なに}を するか、もう{一度|いちど} {教|おし}えて ください。」", textId: "\"Sumimasen, kono botan o osu mae ni nani o suru ka, mou ichido oshiete kudasai.\"", grade: "best" },
            { text: "「すみません、わかりません。」", textId: "\"Sumimasen, wakarimasen.\"", grade: "ng", note: "どこが わからないか、つたわりません。" },
            { text: "「はい、わかりました。」（ほんとうは わかりません）", textId: "\"Hai, wakarimashita.\" (padahal belum paham)", grade: "ng" }
          ],
          explainId: "Sebutkan bagian yang tidak dipahami. \"Wakarimasen\" saja tidak menjelaskan bagian mana. Jangan menjawab \"sudah paham\" padahal belum.",
          teacherNote: ""
        },
        {
          id: "safe-t04", icon: "⚙️🙅",
          text: "うごいて いる きかいに、「{手|て}を {入|い}れて」と {言|い}われました。ことわります。",
          textId: "Diminta memasukkan tangan ke mesin yang bergerak. Menolak.",
          choices: [
            { text: "「すみません、きかいを {止|と}めてから やっても いいですか。」", textId: "\"Sumimasen, kikai o tomete kara yatte mo ii desu ka.\"", grade: "best", note: "ことわる だけで なく、あんぜんな やり{方|かた}を {聞|き}きます。" },
            { text: "「いやです。」", textId: "\"Iya desu.\" (Tidak mau.)", grade: "ng", note: "りゆうが なく、つめたく {聞|き}こえます。" },
            { text: "「はい」と {言|い}って、そのまま やる。", textId: "Menjawab \"Hai\" lalu langsung mengerjakan.", grade: "ng" }
          ],
          explainId: "Tidak hanya menolak, tetapi tanyakan cara yang aman. \"Iya desu\" tanpa alasan terdengar kasar.",
          teacherNote: ""
        }
      ]
    },

    // ================= セット4　どこが あぶない？ =================
    {
      key: "find",
      title: "どこが あぶない？",
      titleId: "Mana yang berbahaya?",
      description: "3つの {中|なか}から、あぶない ものを 1つ えらびます。",
      find: true,
      intro: {
        title: "どこが あぶない？",
        lines: [
          "3つの こうどうの {中|なか}に、あぶない ものが 1つ あります。どれですか。"
        ],
        textId: "Di antara 3 tindakan, ada 1 yang berbahaya. Yang mana?"
      },
      summary: {
        lines: [
          "あぶない ときは、① {止|と}める ② {聞|き}く ③ つたえる。",
          "「みんな やって いる」「いそがしい」「{今日|きょう}だけ」は、りゆうに なりません。",
          "{小|ちい}さい けがや「ヒヤリ」も、かくさないで すぐ つたえます。"
        ],
        textId: "Saat berbahaya: hentikan, tanyakan, sampaikan. \"Semua orang juga begitu\", \"sedang sibuk\", atau \"hari ini saja\" bukan alasan. Luka kecil atau kejadian \"hampir celaka\" pun segera sampaikan, jangan disembunyikan."
      },
      questions: [
        {
          id: "safe-d01", icon: "⚙️❓",
          text: "きかいに {物|もの}が つまりました。",
          textId: "Ada barang tersangkut di mesin.",
          choices: [
            { text: "{止|と}める ボタンを おした。", textId: "Menekan tombol stop.", grade: "ng" },
            { text: "{上司|じょうし}に「{物|もの}が つまりました」と {言|い}った。", textId: "Berkata kepada atasan, \"Ada barang tersangkut.\"", grade: "ng" },
            { text: "「{止|と}めたから だいじょうぶ」と、{止|と}まったのを {見|み}ないで {手|て}を {入|い}れた。", textId: "Berpikir \"sudah dihentikan, jadi aman\" lalu memasukkan tangan tanpa melihat mesin berhenti.", grade: "best", note: "{止|と}まったのを {見|み}て いません。" }
          ],
          explainId: "A dan B adalah tindakan yang benar. C belum melihat mesin benar-benar berhenti.",
          teacherNote: ""
        },
        {
          id: "safe-d02", icon: "☀️❓",
          text: "なつの あつい {日|ひ}、{外|そと}で {仕事|しごと}を して います。",
          textId: "Bekerja di luar pada hari panas di musim panas.",
          choices: [
            { text: "{休|きゅう}けいの たびに、{水|みず}を のんだ。", textId: "Minum air setiap istirahat.", grade: "ng" },
            { text: "{頭|あたま}が いたいけど、「あと {少|すこ}しで {終|お}わるから」と がまんした。", textId: "Kepala sakit, tetapi menahan diri karena \"sebentar lagi selesai\".", grade: "best", note: "がまんは しません。{仕事|しごと}を {止|と}めて、{言|い}います。" },
            { text: "{友|とも}だちの {顔|かお}が {赤|あか}いので、「だいじょうぶ？」と {聞|き}いた。", textId: "Karena wajah teman merah, bertanya \"Kamu tidak apa-apa?\"", grade: "ng" }
          ],
          explainId: "Jangan menahan diri. Hentikan pekerjaan dan sampaikan. Minum air dan memperhatikan teman adalah tindakan yang baik.",
          teacherNote: ""
        },
        {
          id: "safe-d03", icon: "🚜❓",
          text: "そうこで、フォークリフトが うごいて います。",
          textId: "Di gudang, forklift sedang bergerak.",
          choices: [
            { text: "ちかみちなので、フォークリフトの うしろを {通|とお}った。", textId: "Karena jalan pintas, lewat di belakang forklift.", grade: "best", note: "フォークリフトは うしろにも うごきます。うんてんして いる {人|ひと}から {見|み}えません。" },
            { text: "{人|ひと}の あるく {道|みち}を {通|とお}った。", textId: "Lewat jalur pejalan kaki.", grade: "ng" },
            { text: "うんてんして いる {人|ひと}に {手|て}を {上|あ}げて、{気|き}づいて もらった。", textId: "Mengangkat tangan kepada pengemudi agar ia menyadari.", grade: "ng" }
          ],
          explainId: "Forklift juga bergerak mundur, dan pengemudi tidak bisa melihat Anda di belakangnya.",
          teacherNote: ""
        },
        {
          id: "safe-d04", icon: "🛁❓",
          text: "{寮|りょう}の おふろを そうじします。",
          textId: "Membersihkan kamar mandi asrama.",
          choices: [
            { text: "{手|て}ぶくろを して、まどを あけた。", textId: "Memakai sarung tangan dan membuka jendela.", grade: "ng" },
            { text: "つかう せんざいの なまえを {見|み}た。", textId: "Melihat nama deterjen yang dipakai.", grade: "ng" },
            { text: "よごれが とれないので、ちがう せんざいを {上|うえ}から かけた。", textId: "Karena kotorannya tidak hilang, menyemprotkan deterjen lain di atasnya.", grade: "best", note: "ちがう せんざいが まざると、どくの ガスが {出|で}る ことが あります。" }
          ],
          explainId: "Jika deterjen yang berbeda tercampur, bisa keluar gas beracun.",
          teacherNote: "塩素系と酸性の洗浄剤。寮の掃除でも起きる。"
        },
        {
          id: "safe-d05", icon: "🪜❓",
          text: "{高|たか}い たなの {上|うえ}の {物|もの}を とります。",
          textId: "Mengambil barang di atas rak yang tinggi.",
          choices: [
            { text: "きゃたつを つかった。", textId: "Memakai tangga lipat.", grade: "ng" },
            { text: "きゃたつの {上|うえ}で、{体|からだ}を のばして {遠|とお}くの {物|もの}を とった。", textId: "Di atas tangga, mencondongkan badan untuk mengambil barang yang jauh.", grade: "best", note: "{体|からだ}を のばすと、きゃたつごと たおれます。きゃたつを うごかしてから とります。" },
            { text: "{物|もの}が {重|おも}いので、{上司|じょうし}に {手|て}つだいを たのんだ。", textId: "Karena barangnya berat, meminta bantuan atasan.", grade: "ng" }
          ],
          explainId: "Jika badan dicondongkan, bisa jatuh bersama tangganya. Pindahkan tangga dulu, baru ambil.",
          teacherNote: ""
        }
      ]
    }
  ]
};
