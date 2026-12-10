// =====================================================================
// テーマ「ひょうしき・マーク」の問題データ
// ・セット1はえらぶ（4つ）、セット2はOK／ダメ、セット3は◎○✖
// ・セット3は plate（絵のかわりに、ふりがなのない漢字の札を出す）
// ・絵は sign_01.jpg〜sign_15.jpg（ChatGPTで作成、600×600）
// ・ふりがなは {漢字|かんじ} と書く
// ・teacherNote は先生用のメモ（生徒の画面には出ない）
// ・元の案：claude/quiz_draft_signs_v1.md
// =====================================================================
window.IJFA_THEMES = window.IJFA_THEMES || {};
window.IJFA_THEMES.signs = {
  key: "signs",
  title: "ひょうしき・マーク",
  titleId: "Rambu & Simbol",
  intro: "マークを {見|み}たら、どう する？ {名前|なまえ}を おぼえるより、{見|み}て すぐ うごける ことが {大事|だいじ}です。",
  introId: "Kalau melihat tanda, apa yang dilakukan? Lebih penting bisa langsung bertindak saat melihatnya daripada menghafal namanya.",
  sets: [
    // ================= セット1　いろと かたち（えらぶ） =================
    {
      key: "katachi",
      title: "いろと かたち",
      titleId: "Warna & Bentuk",
      description: "マークの いみを えらびます。",
      options: [
        { key: "shinai", label: "しては いけない", labelId: "Dilarang", color: "red", icon: "🚫" },
        { key: "abunai", label: "あぶない・{気|き}をつける", labelId: "Bahaya / Hati-hati", color: "orange", icon: "⚠️" },
        { key: "kanarazu", label: "かならず する", labelId: "Wajib dilakukan", color: "blue", icon: "🔵" },
        { key: "nigeru", label: "にげる・たすける ばしょ", labelId: "Tempat evakuasi / pertolongan", color: "green", icon: "🟩" }
      ],
      intro: {
        title: "いろと かたちで わかる",
        lines: [
          ["li", "{赤|あか}い まると ななめの {線|せん} ＝ しては いけない"],
          ["li", "{黄色|きいろ}い さんかく ＝ あぶない・{気|き}をつける"],
          ["li", "{青|あお}い まる ＝ かならず する"],
          ["li", "{緑|みどり}の しかく ＝ にげる・たすける ばしょ"],
          ["li", "はじめて {見|み}る マークでも、いろと かたちを {見|み}れば わかります。"]
        ],
        textId: "Lingkaran merah dengan garis miring = dilarang. Segitiga kuning = bahaya, hati-hati. Lingkaran biru = wajib dilakukan. Persegi hijau = tempat evakuasi/pertolongan. Tanda yang baru pertama kali dilihat pun bisa dipahami dari warna dan bentuknya."
      },
      summary: {
        lines: [
          "{赤|あか}い まる ＝ しない／{黄色|きいろ}い さんかく ＝ あぶない／{青|あお}い まる ＝ かならず する／{緑|みどり}の しかく ＝ にげる・たすける。",
          "わからない マークは、{使|つか}う まえ・{入|はい}る まえに {聞|き}きます。"
        ],
        textId: "Lingkaran merah = jangan. Segitiga kuning = bahaya. Lingkaran biru = wajib. Persegi hijau = evakuasi/pertolongan. Tanda yang tidak dimengerti, tanyakan sebelum memakai atau masuk."
      },
      questions: [
        {
          id: "sign-k01", image: "sign_01.jpg", imageAlt: "赤い丸と斜線、歩く人",
          text: "この マークの いみは？",
          textId: "Apa arti tanda ini?",
          answer: "shinai",
          explain: [
            ["ポイント", "{赤|あか}い まると ななめの {線|せん}は「しては いけない」。ここは {入|はい}っては いけません。"]
          ],
          explainId: "Lingkaran merah dengan garis miring berarti \"dilarang\". Tidak boleh masuk ke sini.",
          teacherNote: "立入禁止。名前は問わない。セット2で「用があるときは担当者に聞く」を扱う。"
        },
        {
          id: "sign-k02", image: "sign_12.jpg", imageAlt: "赤い丸と斜線、たばこ",
          text: "この マークの いみは？",
          textId: "Apa arti tanda ini?",
          answer: "shinai",
          explain: [
            ["ポイント", "たばこを すっては いけません。{外|そと}でも、この マークが あれば すいません。"]
          ],
          explainId: "Dilarang merokok. Walaupun di luar ruangan, kalau ada tanda ini, jangan merokok.",
          teacherNote: "禁煙。"
        },
        {
          id: "sign-k03", image: "sign_02.jpg", imageAlt: "黄色い三角、びっくりマーク",
          text: "この マークの いみは？",
          textId: "Apa arti tanda ini?",
          answer: "abunai",
          explain: [
            ["ポイント", "{黄色|きいろ}い さんかくは「あぶない」。まわりを よく {見|み}て、ゆっくり うごきます。"]
          ],
          explainId: "Segitiga kuning berarti \"bahaya\". Perhatikan sekitar dengan baik dan bergerak pelan-pelan.",
          teacherNote: "一般的な注意。"
        },
        {
          id: "sign-k04", image: "sign_06.jpg", imageAlt: "黄色い三角、熱い面から上がる湯気",
          text: "この マークの いみは？",
          textId: "Apa arti tanda ini?",
          answer: "abunai",
          explain: [
            ["ポイント", "あつくて、やけどを します。さわりません。きかいを {止|と}めた あとも、しばらく あついです。"]
          ],
          explainId: "Panas dan bisa menyebabkan luka bakar. Jangan disentuh. Setelah mesin dihentikan pun, masih panas untuk beberapa saat.",
          teacherNote: "高温注意。"
        },
        {
          id: "sign-k05", image: "sign_07.jpg", imageAlt: "黄色い三角、いなずま",
          text: "この マークの いみは？",
          textId: "Apa arti tanda ini?",
          answer: "abunai",
          explain: [
            ["ポイント", "{電気|でんき}が きて います。ちかづきません。ぬれた {手|て}で さわりません。"]
          ],
          explainId: "Ada aliran listrik. Jangan mendekat. Jangan menyentuh dengan tangan basah.",
          teacherNote: "感電注意。"
        },
        {
          id: "sign-k06", image: "sign_08.jpg", imageAlt: "黄色い三角、ローラーにはさまれそうな手",
          text: "この マークの いみは？",
          textId: "Apa arti tanda ini?",
          answer: "abunai",
          explain: [
            ["ポイント", "{手|て}が はさまれます。うごいて いる ところに {手|て}を {入|い}れません。"]
          ],
          explainId: "Tangan bisa terjepit. Jangan memasukkan tangan ke bagian yang sedang bergerak.",
          teacherNote: "はさまれ注意。止め方の手順は仕事の安全編で扱う。"
        },
        {
          id: "sign-k07", image: "sign_09.jpg", imageAlt: "黄色い三角、頭の上に物が落ちてくる",
          text: "この マークの いみは？",
          textId: "Apa arti tanda ini?",
          answer: "abunai",
          explain: [
            ["ポイント", "{上|うえ}から {物|もの}が {落|お}ちて きます。{上|うえ}を {見|み}て、ヘルメットを かぶります。"]
          ],
          explainId: "Ada benda yang bisa jatuh dari atas. Lihat ke atas dan pakai helm.",
          teacherNote: "頭上注意。"
        },
        {
          id: "sign-k08", image: "sign_10.jpg", imageAlt: "黄色い三角、フォークリフト",
          text: "この マークの いみは？",
          textId: "Apa arti tanda ini?",
          answer: "abunai",
          explain: [
            ["ポイント", "フォークリフトが {通|とお}ります。うしろや よこは、{運転|うんてん}する {人|ひと}から {見|み}えません。"]
          ],
          explainId: "Forklift lewat di sini. Bagian belakang dan samping tidak terlihat oleh pengemudi.",
          teacherNote: "フォークリフト注意。"
        },
        {
          id: "sign-k09", image: "sign_03.jpg", imageAlt: "青い丸、ヘルメットをかぶった人",
          text: "この マークの いみは？",
          textId: "Apa arti tanda ini?",
          answer: "kanarazu",
          explain: [
            ["ポイント", "{青|あお}い まるは「かならず する」。ここでは かならず ヘルメットを かぶります。"]
          ],
          explainId: "Lingkaran biru berarti \"wajib dilakukan\". Di sini wajib memakai helm.",
          teacherNote: "保護帽着用。"
        },
        {
          id: "sign-k10", image: "sign_11.jpg", imageAlt: "青い丸、保護めがねをかけた人",
          text: "この マークの いみは？",
          textId: "Apa arti tanda ini?",
          answer: "kanarazu",
          explain: [
            ["ポイント", "かならず {保護|ほご}めがねを かけます。"]
          ],
          explainId: "Wajib memakai kacamata pelindung.",
          teacherNote: "保護めがね着用。"
        },
        {
          id: "sign-k11", image: "sign_04.jpg", imageAlt: "緑の四角、ドアへ走って出る人",
          text: "この マークの いみは？",
          textId: "Apa arti tanda ini?",
          answer: "nigeru",
          explain: [
            ["ポイント", "{緑|みどり}の しかくは「にげる・たすける ばしょ」。ここから にげます。ばしょを おぼえて おきます。"]
          ],
          explainId: "Persegi hijau berarti \"tempat evakuasi/pertolongan\". Dari sini kita keluar menyelamatkan diri. Ingat tempatnya.",
          teacherNote: "非常口。"
        },
        {
          id: "sign-k12", image: "sign_14.jpg", imageAlt: "緑の四角、白いハートといなずま",
          text: "この マークの いみは？",
          textId: "Apa arti tanda ini?",
          answer: "nigeru",
          explain: [
            ["ポイント", "{人|ひと}を たすける きかい（AED）の ばしょです。{人|ひと}が たおれたら、119と AEDを たのみます。"]
          ],
          explainId: "Ini tempat alat untuk menolong orang (AED). Kalau ada orang pingsan, minta tolong telepon 119 dan ambilkan AED.",
          teacherNote: "AED。使い方はここでは扱わない。倒れた人を見たら「119とAEDを頼む」まで。"
        }
      ]
    },

    // ================= セット2　こんな とき どうする？（OK／ダメ） =================
    {
      key: "basic",
      title: "こんな とき どうする？",
      titleId: "Kalau begini, bagaimana?",
      description: "OKですか、ダメですか。マークを よく {見|み}て、{考|かんが}えます。",
      questions: [
        {
          id: "sign-b01", image: "sign_01.jpg", imageAlt: "立入禁止のマーク",
          text: "{近道|ちかみち}なので、だれも {見|み}て いない ときに、この マークの {中|なか}を {通|とお}ります。",
          textId: "Karena jalan pintas, saat tidak ada yang melihat, lewat ke dalam area bertanda ini.",
          answer: "dame", tag: "danger",
          explain: [
            ["なぜ？", "{中|なか}に、あぶない {物|もの}や きかいが あるかも しれません。だれも {見|み}て いなくても、ダメです。"],
            ["どうする？", "まわって {通|とお}ります。"]
          ],
          explainId: "Mungkin ada benda atau mesin berbahaya di dalam. Walaupun tidak ada yang melihat, tetap tidak boleh. Ambil jalan memutar.",
          teacherNote: ""
        },
        {
          id: "sign-b02", image: "sign_01.jpg", imageAlt: "立入禁止のマーク",
          text: "この マークの {中|なか}に {用|よう}が あります。たんとうの {人|ひと}に {聞|き}いてから {入|はい}ります。",
          textId: "Ada keperluan di dalam area bertanda ini. Masuk setelah bertanya kepada orang yang bertanggung jawab.",
          answer: "ok",
          explain: [
            ["ポイント", "{会社|かいしゃ}の {人|ひと}でも、だれでも {入|はい}れる わけでは ありません。{用|よう}が あるときは、{聞|き}いてから です。"]
          ],
          explainId: "Walaupun karyawan perusahaan, tidak semua orang boleh masuk. Kalau ada keperluan, tanyakan dulu.",
          teacherNote: ""
        },
        {
          id: "sign-b03", image: "sign_05.jpg", imageAlt: "赤い四角、消火器",
          text: "{赤|あか}い マークなので、ちかづいては いけません。",
          textId: "Karena tandanya merah, tidak boleh mendekat.",
          answer: "dame",
          explain: [
            ["なぜ？", "{赤|あか}い しかくは「{消火器|しょうかき}の ばしょ」です。{赤|あか}は ぜんぶ「しては いけない」では ありません。"],
            ["どうする？", "{火事|かじ}の ときは、ここから {消火器|しょうかき}を {持|も}って きます。ばしょを おぼえて おきます。"]
          ],
          explainId: "Persegi merah berarti \"tempat alat pemadam api (APAR)\". Tidak semua warna merah berarti \"dilarang\". Saat kebakaran, ambil APAR dari sini. Ingat tempatnya.",
          teacherNote: "引っかけ。赤い四角＝防火・消火設備の場所。赤い丸＋斜線（禁止）と比べさせる。"
        },
        {
          id: "sign-b04", image: "sign_05.jpg", imageAlt: "赤い四角、消火器",
          text: "この マークの {前|まえ}に、にもつを おきません。",
          textId: "Tidak menaruh barang di depan tanda ini.",
          answer: "ok",
          explain: [
            ["ポイント", "{火事|かじ}の とき、すぐ {消火器|しょうかき}を とれる ように します。"]
          ],
          explainId: "Supaya saat kebakaran APAR bisa langsung diambil.",
          teacherNote: ""
        },
        {
          id: "sign-b05", image: "sign_04.jpg", imageAlt: "非常口のマーク",
          text: "{非常口|ひじょうぐち}の ドアの {前|まえ}に、あいた はこを しばらく おきます。",
          textId: "Menaruh kotak kosong sebentar di depan pintu darurat.",
          answer: "dame", tag: "danger",
          explain: [
            ["なぜ？", "{火事|かじ}や {地震|じしん}の とき、みんなが ここから にげます。はこが あると、にげられません。"],
            ["どうする？", "「しばらく」でも おきません。{非常口|ひじょうぐち}の {前|まえ}は、いつも あけて おきます。"]
          ],
          explainId: "Saat kebakaran atau gempa, semua orang keluar dari sini. Kalau ada kotak, tidak bisa keluar. Walaupun \"sebentar\", jangan ditaruh. Depan pintu darurat selalu dibiarkan kosong.",
          teacherNote: ""
        },
        {
          id: "sign-b06", image: "sign_04.jpg", imageAlt: "非常口のマーク",
          text: "はじめて {来|き}た {工場|こうじょう}で、まず {非常口|ひじょうぐち}の ばしょを {見|み}て おきます。",
          textId: "Di pabrik yang baru pertama kali didatangi, lebih dulu melihat letak pintu darurat.",
          answer: "ok",
          explain: [
            ["ポイント", "{地震|じしん}や {火事|かじ}は、いつ {来|く}るか わかりません。{先|さき}に ばしょを {知|し}って いれば、すぐ にげられます。"]
          ],
          explainId: "Gempa dan kebakaran tidak tahu kapan datang. Kalau sudah tahu tempatnya, bisa langsung menyelamatkan diri.",
          teacherNote: ""
        },
        {
          id: "sign-b07", image: "sign_03.jpg", imageAlt: "保護帽着用のマーク",
          text: "すぐ {終|お}わる {仕事|しごと}なので、ヘルメットは かぶりません。",
          textId: "Karena pekerjaannya cepat selesai, tidak memakai helm.",
          answer: "dame", tag: "danger",
          explain: [
            ["なぜ？", "{物|もの}が {落|お}ちて くるのは、{一|いっ}しゅんです。みじかい {時間|じかん}でも、けがを します。"],
            ["どうする？", "{青|あお}い まるの マークが ある ところでは、かならず かぶります。"]
          ],
          explainId: "Benda jatuh hanya dalam sekejap. Walaupun waktunya singkat, bisa terluka. Di tempat yang ada tanda lingkaran biru, wajib memakainya.",
          teacherNote: ""
        },
        {
          id: "sign-b08", image: "sign_03.jpg", imageAlt: "保護帽着用のマーク",
          text: "あついけれど、あごひもを しめて、ヘルメットを かぶります。",
          textId: "Walaupun panas, memakai helm dengan mengencangkan tali dagu.",
          answer: "ok",
          explain: [
            ["ポイント", "あごひもを しめないと、ころんだ とき ヘルメットが とれて しまいます。{正|ただ}しく かぶって いみが あります。"]
          ],
          explainId: "Kalau tali dagu tidak dikencangkan, helm bisa lepas saat jatuh. Helm baru berguna kalau dipakai dengan benar.",
          teacherNote: ""
        },
        {
          id: "sign-b09", image: "sign_11.jpg", imageAlt: "保護めがね着用のマーク",
          text: "ふつうの めがねを かけて いるので、{保護|ほご}めがねは いりません。",
          textId: "Karena sudah memakai kacamata biasa, kacamata pelindung tidak perlu.",
          answer: "dame", tag: "danger",
          explain: [
            ["なぜ？", "ふつうの めがねは、よこから {入|はい}る {物|もの}を ふせげません。われる ことも あります。"],
            ["どうする？", "{保護|ほご}めがねを かけます。めがねの {上|うえ}から かけられる {物|もの}も あります。わからなければ {聞|き}きます。"]
          ],
          explainId: "Kacamata biasa tidak bisa menahan benda yang masuk dari samping, dan bisa pecah. Pakai kacamata pelindung. Ada juga yang bisa dipakai di atas kacamata biasa. Kalau tidak tahu, tanyakan.",
          teacherNote: ""
        },
        {
          id: "sign-b10", image: "sign_12.jpg", imageAlt: "禁煙のマーク",
          text: "{寮|りょう}の {前|まえ}に この マークが あります。{外|そと}だから、すっても いいです。",
          textId: "Di depan asrama ada tanda ini. Karena di luar ruangan, boleh merokok.",
          answer: "dame", tag: "rule",
          explain: [
            ["なぜ？", "{外|そと}でも、この マークが ある ところでは すえません。"],
            ["どうする？", "きめられた きつえんじょで すいます。"]
          ],
          explainId: "Walaupun di luar ruangan, tidak boleh merokok di tempat yang ada tanda ini. Merokok di tempat merokok yang ditentukan.",
          teacherNote: "寮編の喫煙の問題とつながる。"
        },
        {
          id: "sign-b11", image: "sign_13.jpg", imageAlt: "喫煙所のマーク",
          text: "たばこは、この マークの ある ばしょで すいます。",
          textId: "Merokok di tempat yang ada tanda ini.",
          answer: "ok",
          explain: [
            ["ポイント", "これは「きつえんじょ」の マークです。たばこは ここで すいます。"]
          ],
          explainId: "Ini tanda \"tempat merokok\". Merokoklah di sini.",
          teacherNote: ""
        },
        {
          id: "sign-b12", image: "sign_15.jpg", imageAlt: "「まぜるな危険」と書いた洗剤のボトル",
          text: "トイレの よごれが ひどいので、2つの せんざいを まぜて {使|つか}います。",
          textId: "Karena kotoran toilet parah, mencampur dua jenis deterjen.",
          answer: "dame", tag: "danger",
          explain: [
            ["なぜ？", "「まぜるな{危険|きけん}」の せんざいを ほかの せんざいと まぜると、{毒|どく}の ガスが {出|で}ます。いのちに かかわります。"],
            ["どうする？", "1つだけ {使|つか}います。ラベルが {読|よ}めない ときは、{使|つか}う まえに {聞|き}きます。"]
          ],
          explainId: "Kalau deterjen bertuliskan \"まぜるな危険\" (berbahaya jika dicampur) dicampur dengan deterjen lain, keluar gas beracun. Bisa mengancam nyawa. Pakai satu saja. Kalau tidak bisa membaca labelnya, tanyakan sebelum memakai.",
          teacherNote: "塩素系と酸性タイプを混ぜると塩素ガスが出る。続けて使うのも危ない。寮のトイレ・台所掃除で起きる。"
        },
        {
          id: "sign-b13", image: "sign_15.jpg", imageAlt: "「まぜるな危険」と書いた洗剤のボトル",
          text: "この せんざいを {使|つか}う ときは、まどを あけて、ほかの せんざいと まぜません。",
          textId: "Saat memakai deterjen ini, membuka jendela dan tidak mencampurnya dengan deterjen lain.",
          answer: "ok",
          explain: [
            ["ポイント", "{空気|くうき}を {入|い}れかえて、1つだけ {使|つか}います。これで {安全|あんぜん}に そうじが できます。"]
          ],
          explainId: "Buka jendela agar udara berganti, dan pakai satu jenis saja. Dengan begitu bisa membersihkan dengan aman.",
          teacherNote: ""
        },
        {
          id: "sign-b14", image: "sign_10.jpg", imageAlt: "フォークリフト注意のマーク",
          text: "フォークリフトを {運転|うんてん}する {人|ひと}と {目|め}を あわせてから、{前|まえ}を {通|とお}ります。",
          textId: "Lewat di depan forklift setelah bertatap mata dengan pengemudinya.",
          answer: "ok",
          explain: [
            ["ポイント", "{運転|うんてん}する {人|ひと}が あなたに {気|き}づいて いるか、たしかめてから {通|とお}ります。うしろは {通|とお}りません。"]
          ],
          explainId: "Pastikan pengemudi menyadari keberadaan Anda sebelum lewat. Jangan lewat di belakangnya.",
          teacherNote: ""
        }
      ]
    },

    // ================= セット3　かんじの けいじ（◎○✖） =================
    {
      key: "kanji",
      title: "かんじの けいじ",
      titleId: "Tulisan Kanji",
      description: "{読|よ}めますか？ いちばん いい ものを えらびます。",
      questions: [
        {
          id: "sign-p01", plate: "故障中",
          text: "{寮|りょう}の せんたくきに、この {紙|かみ}が はって あります。",
          textId: "Di mesin cuci asrama ditempel kertas ini.",
          choices: [
            { text: "{使|つか}わないで、{寮|りょう}の たんとうの {人|ひと}に {知|し}らせる。", textId: "Tidak memakainya, lalu memberi tahu penanggung jawab asrama.", grade: "best" },
            { text: "{使|つか}わない。", textId: "Tidak memakainya.", grade: "ok", note: "{使|つか}わないのは いいです。{知|し}らせると、はやく なおります。" },
            { text: "ボタンを おして、うごくか ためす。", textId: "Menekan tombol untuk mencoba apakah bisa jalan.", grade: "ng", note: "「{故障中|こしょうちゅう}」は こわれて いる、という いみです。ためすと、もっと こわれたり、けがを したり します。" }
          ],
          explainId: "\"故障中 (koshouchuu)\" artinya sedang rusak. Jangan dipakai, dan beri tahu penanggung jawab supaya cepat diperbaiki.",
          teacherNote: "故障中（こしょうちゅう）。"
        },
        {
          id: "sign-p02", plate: "使用中",
          text: "シャワーしつの ドアに、この {字|じ}が {出|で}て います。",
          textId: "Di pintu kamar mandi shower tertulis ini.",
          choices: [
            { text: "{出|で}て くるまで {待|ま}つ。いそぐ ときは ノックして {聞|き}く。", textId: "Menunggu sampai orangnya keluar. Kalau terburu-buru, ketuk dan tanyakan.", grade: "best" },
            { text: "{待|ま}つ。", textId: "Menunggu.", grade: "ok", note: "{待|ま}つのは いいです。" },
            { text: "すぐ {終|お}わるから、あけて {入|はい}る。", textId: "Karena sebentar saja, membuka pintu dan masuk.", grade: "ng", note: "「{使用中|しようちゅう}」は、いま だれかが {使|つか}って いる、という いみです。" }
          ],
          explainId: "\"使用中 (shiyouchuu)\" artinya sedang dipakai orang. Tunggu, atau ketuk dan tanyakan.",
          teacherNote: "使用中（しようちゅう）。"
        },
        {
          id: "sign-p03", plate: "関係者以外立入禁止",
          text: "{工場|こうじょう}の {中|なか}の、はじめて {見|み}る ドアに、この {紙|かみ}が はって あります。",
          textId: "Di pintu dalam pabrik yang baru pertama kali dilihat, ditempel kertas ini.",
          choices: [
            { text: "{入|はい}らない。{用|よう}が あれば、たんとうの {人|ひと}に {聞|き}く。", textId: "Tidak masuk. Kalau ada keperluan, bertanya kepada penanggung jawab.", grade: "best" },
            { text: "{入|はい}らない。", textId: "Tidak masuk.", grade: "ok", note: "{入|はい}らないのは いいです。" },
            { text: "{自分|じぶん}は この {会社|かいしゃ}の {人|ひと}だから、{入|はい}って いい。", textId: "Karena saya orang perusahaan ini, boleh masuk.", grade: "ng", note: "{会社|かいしゃ}の {人|ひと}でも、きめられた {人|ひと}しか {入|はい}れません。" }
          ],
          explainId: "\"関係者以外立入禁止\" artinya selain petugas dilarang masuk. Walaupun karyawan, hanya orang yang ditentukan yang boleh masuk.",
          teacherNote: "関係者以外立入禁止（かんけいしゃいがい たちいりきんし）。"
        },
        {
          id: "sign-p04", plate: "危険",
          text: "{工事|こうじ}を して いる ところに、この {字|じ}と テープが あります。",
          textId: "Di tempat yang sedang ada pekerjaan konstruksi, ada tulisan ini dan pita pembatas.",
          choices: [
            { text: "ちかづかない。{通|とお}れなければ、ほかの {道|みち}を {通|とお}る。", textId: "Tidak mendekat. Kalau tidak bisa lewat, lewat jalan lain.", grade: "best" },
            { text: "ちかづかない。", textId: "Tidak mendekat.", grade: "ok", note: "ちかづかないのは いいです。" },
            { text: "{気|き}を つければ、{通|とお}っても いい。", textId: "Kalau hati-hati, boleh lewat.", grade: "ng", note: "「{危険|きけん}」は あぶない、という いみです。{気|き}を つけても、あぶないです。" }
          ],
          explainId: "\"危険 (kiken)\" artinya bahaya. Walaupun hati-hati, tetap berbahaya. Jangan mendekat.",
          teacherNote: "危険（きけん）。"
        },
        {
          id: "sign-p05", plate: "撮影禁止",
          text: "{工場|こうじょう}の {中|なか}に、この {紙|かみ}が はって あります。",
          textId: "Di dalam pabrik ditempel kertas ini.",
          choices: [
            { text: "しゃしんを とらない。SNSにも {出|だ}さない。", textId: "Tidak memotret. Tidak mengunggah ke media sosial juga.", grade: "best" },
            { text: "しゃしんを とらない。", textId: "Tidak memotret.", grade: "ok", note: "とらないのは いいです。" },
            { text: "{自分|じぶん}だけ {見|み}るなら、とっても いい。", textId: "Kalau hanya untuk dilihat sendiri, boleh memotret.", grade: "ng", note: "「{撮影|さつえい}{禁止|きんし}」は しゃしんを とっては いけない、という いみです。{自分|じぶん}だけでも ダメです。" }
          ],
          explainId: "\"撮影禁止 (satsuei kinshi)\" artinya dilarang memotret. Walaupun hanya untuk sendiri, tetap tidak boleh.",
          teacherNote: "撮影禁止（さつえいきんし）。「禁止」の字を覚える。スマホ・SNS編とつながる。"
        },
        {
          id: "sign-p06", plate: "？？？禁止",
          text: "{読|よ}めない {漢字|かんじ}が ある {紙|かみ}が、はって あります。",
          textId: "Ada kertas yang ditempel dengan kanji yang tidak bisa dibaca.",
          choices: [
            { text: "{使|つか}う まえ・{入|はい}る まえに、{会社|かいしゃ}の {人|ひと}に {聞|き}く。", textId: "Bertanya kepada orang perusahaan sebelum memakai atau masuk.", grade: "best" },
            { text: "スマホの ほんやくで しらべてから うごく。", textId: "Bergerak setelah mencari arti dengan aplikasi terjemahan di HP.", grade: "ok", note: "しらべるのは いいです。わからなければ {聞|き}きます。" },
            { text: "{読|よ}めないから、{自分|じぶん}には かんけい ない。", textId: "Karena tidak bisa dibaca, tidak ada hubungannya dengan saya.", grade: "ng", note: "「{禁止|きんし}」が あれば、なにかを しては いけません。{読|よ}めなくても、{気|き}に します。" }
          ],
          explainId: "Ada \"禁止 (kinshi)\" artinya ada sesuatu yang dilarang. Walaupun tidak bisa dibaca semuanya, jangan diabaikan. Tanyakan sebelum memakai atau masuk.",
          teacherNote: "読めない部分は？？？で示す。「禁止」だけ読めれば、行動が変わることを確認する。"
        }
      ]
    }
  ]
};
