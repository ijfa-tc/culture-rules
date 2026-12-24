// =====================================================================
// テーマ「電車・お店のルール」の問題データ
// ・形は data_dorm.js と同じ（OK／ダメ、◎○✖）
// ・ふりがなは {漢字|かんじ} と書く
// ・セット1の絵は trn_b01.jpg〜trn_b06.jpg、trn_s07.jpg〜trn_s14.jpg（ChatGPTで作成、900×600）
// ・teacherNote は先生用のメモ（生徒の画面には出ない）
// ・元の案：claude/quiz_draft_train_garbage_v1.md、調査 claude/research_train_shop_2026-12.md
// =====================================================================
window.IJFA_THEMES = window.IJFA_THEMES || {};
window.IJFA_THEMES.train = {
  key: "train",
  title: "{電車|でんしゃ}・お{店|みせ}のルール",
  titleId: "Aturan Kereta & Toko",
  intro: "お{金|かね}は、ただしく はらいます。「{少|すこ}しだけ」「{一回|いっかい}だけ」でも、ダメな ことは ダメです。わからない ときは、{駅員|えきいん}や {店員|てんいん}に {聞|き}きます。",
  introId: "Bayar dengan benar. Walaupun \"sedikit saja\" atau \"sekali saja\", yang tidak boleh tetap tidak boleh. Jika tidak tahu, tanyakan kepada petugas stasiun atau pegawai toko.",
  sets: [
    // ================= セット1　きほん（OK／ダメ） =================
    {
      key: "basic",
      title: "きほん",
      titleId: "Dasar",
      description: "OKですか、ダメですか。よく {読|よ}んで、{考|かんが}えます。",
      questions: [
        {
          id: "trn-b01", image: "trn_b01.jpg", imageAlt: "駅のせいさんきに、お金を入れる人",
          text: "{電車|でんしゃ}で のりこしました。{改札|かいさつ}を {出|で}る {前|まえ}に、せいさんきで たりない お{金|かね}を はらいます。",
          textId: "Naik kereta melewati stasiun tujuan tiket. Sebelum keluar gerbang tiket, membayar kekurangan di mesin penyesuaian tarif.",
          answer: "ok", tag: null,
          explain: [
            ["ポイント", "のりこしは わるい ことでは ありません。{出|で}る {前|まえ}に はらえば いいです。"]
          ],
          explainId: "Melewati stasiun bukan hal buruk. Cukup bayar kekurangannya sebelum keluar.",
          teacherNote: ""
        },
        {
          id: "trn-b02", image: "trn_b02.jpg", imageAlt: "駅で、友だちに小さい声で話しかけられながら、きっぷを持つ人",
          text: "{友|とも}だちに やり{方|かた}を {教|おし}えて もらって、{安|やす}い きっぷで {遠|とお}くまで {乗|の}ります。",
          textId: "Diajari teman caranya, lalu naik kereta jauh dengan tiket murah.",
          answer: "dame", tag: ["law", "danger"],
          explain: [
            ["なぜ？", "お{金|かね}を はらわないで {乗|の}るのは、ほうりつ いはんです。"],
            ["ほんとうに あった {話|はなし}", "{友|とも}だちに {聞|き}いた やり{方|かた}で {何回|なんかい}も {乗|の}って、{見|み}つかった {人|ひと}が います。けいさつの もんだいに なり、{国|くに}に {帰|かえ}る ことに なりました。"],
            ["どうする？", "{教|おし}えられても、やりません。"]
          ],
          explainId: "Naik tanpa membayar penuh melanggar hukum. Ada orang yang berkali-kali naik dengan cara yang diajarkan teman lalu ketahuan; urusannya sampai ke polisi dan ia dipulangkan ke Indonesia. Walaupun diajari, jangan lakukan.",
          teacherNote: "シラバス７の事例（キセル・無賃乗車を繰り返し、警察沙汰の後に途中帰国）。鉄道会社の規則で増運賃（JR東日本は普通運賃＋2倍）、鉄道営業法29条でも処罰対象。具体的な方法は教えない。"
        },
        {
          id: "trn-b04", image: "trn_b04.jpg", imageAlt: "駅の改札で、前の人のすぐうしろを歩く人",
          text: "{改札|かいさつ}が しまりました。{前|まえ}の {人|ひと}の うしろに ついて、いっしょに {通|とお}ります。",
          textId: "Gerbang tiket tertutup. Ikut lewat di belakang orang di depan.",
          answer: "dame", tag: "rule",
          explain: [
            ["なぜ？", "お{金|かね}を はらわないで {通|とお}る ことに なります。{前|まえ}の {人|ひと}にも めいわくです。"],
            ["どうする？", "むりに {通|とお}らないで、{駅員|えきいん}に {聞|き}きます。"]
          ],
          explainId: "Itu sama dengan lewat tanpa membayar, dan mengganggu orang di depan. Jangan memaksa lewat; tanyakan petugas stasiun.",
          teacherNote: ""
        },
        {
          id: "trn-b03", image: "trn_b03.jpg", imageAlt: "しまった改札をゆびさして、駅員と話す人",
          text: "{改札|かいさつ}が しまりました。{駅員|えきいん}の いる {所|ところ}へ {行|い}って、{聞|き}きます。",
          textId: "Gerbang tiket tertutup. Pergi ke tempat petugas stasiun dan bertanya.",
          answer: "ok", tag: null,
          explain: [
            ["ポイント", "{駅員|えきいん}が いない {駅|えき}では、インターホンで よびます。"]
          ],
          explainId: "Di stasiun tanpa petugas, panggil lewat interkom.",
          teacherNote: ""
        },
        {
          id: "trn-b06", image: "trn_b06.jpg", imageAlt: "カードをおいたせいさんきに、お金を入れる人",
          text: "ICカードの お{金|かね}が たりません。せいさんきで チャージしてから、{改札|かいさつ}を {出|で}ます。",
          textId: "Saldo kartu IC tidak cukup. Mengisi saldo di mesin penyesuaian dulu, baru keluar gerbang.",
          answer: "ok", tag: null,
          explain: [
            ["ポイント", "わからない ときは、{駅員|えきいん}に {聞|き}きます。"]
          ],
          explainId: "Jika tidak tahu caranya, tanyakan petugas stasiun.",
          teacherNote: ""
        },
        {
          id: "trn-b05", image: "trn_b05.jpg", imageAlt: "改札の前で、カードを友だちにわたす人",
          text: "{自分|じぶん}の {名前|なまえ}が {入|はい}った ICカードを、{友|とも}だちに かして、{電車|でんしゃ}に {乗|の}って もらいます。",
          textId: "Meminjamkan kartu IC yang bertuliskan nama sendiri kepada teman untuk naik kereta.",
          answer: "dame", tag: "rule",
          explain: [
            ["なぜ？", "{名前|なまえ}が {入|はい}った カードは、その {人|ひと}だけが つかえます。"],
            ["どうする？", "{友|とも}だちは、{自分|じぶん}の カードか きっぷを つかいます。"]
          ],
          explainId: "Kartu yang bertuliskan nama hanya boleh dipakai orang itu sendiri. Teman harus memakai kartu atau tiket sendiri.",
          teacherNote: "記名式ICカード・定期券は本人のみ。無記名の大人用カードは持ち主の了解があれば他人も使えるが、途中で受け渡すのはダメ。「ICカードの貸し借りは全部違法」とは教えない。"
        },
        {
          id: "trn-s08", image: "trn_s08.jpg", imageAlt: "スーパーで、店員から小さい食べ物をもらう人",
          text: "スーパーの ししょくコーナーで、{店員|てんいん}に「どうぞ」と {言|い}われた {物|もの}を {一|ひと}つ {食|た}べます。",
          textId: "Di sudut cicip supermarket, makan satu yang ditawarkan pegawai dengan \"silakan\".",
          answer: "ok", tag: null,
          explain: [
            ["ポイント", "{食|た}べられるか わからない ときは、{食|た}べる {前|まえ}に {何|なに}が {入|はい}って いるか {聞|き}きます。"]
          ],
          explainId: "Jika tidak tahu apakah bisa dimakan, tanyakan isinya sebelum makan.",
          teacherNote: ""
        },
        {
          id: "trn-s07", image: "trn_s07.jpg", imageAlt: "スーパーのパン売り場で、ふくろをあけてパンを食べる人",
          text: "スーパーで、お{金|かね}を はらう {前|まえ}に、パンの {袋|ふくろ}を あけて {食|た}べます。あとで レジで はらう つもりです。",
          textId: "Di supermarket, sebelum membayar, membuka bungkus roti lalu memakannya. Berniat membayar nanti di kasir.",
          answer: "dame", tag: "rule",
          explain: [
            ["なぜ？", "はらう {前|まえ}の {商品|しょうひん}は、まだ お{店|みせ}の {物|もの}です。お{店|みせ}の {人|ひと}は、ぬすんだと {思|おも}います。"],
            ["どうする？", "はらって から、あけます。"]
          ],
          explainId: "Barang yang belum dibayar masih milik toko, dan pegawai bisa mengira Anda mencurinya. Buka setelah membayar.",
          teacherNote: "「開けたら必ず窃盗罪」とは教えない。トラブル防止の店のルールとして。"
        },
        {
          id: "trn-s10", image: "trn_s10.jpg", imageAlt: "セルフレジで、商品を持って手をあげる人",
          text: "セルフレジで、{一|ひと}つの {商品|しょうひん}が よみとれません。{店員|てんいん}を よびます。",
          textId: "Di kasir mandiri, satu barang tidak bisa dipindai. Memanggil pegawai.",
          answer: "ok", tag: null,
          explain: [
            ["ポイント", "さいごに「はらい おわった」ことを たしかめてから、{出|で}ます。"]
          ],
          explainId: "Pastikan pembayaran sudah selesai sebelum keluar.",
          teacherNote: ""
        },
        {
          id: "trn-s09", image: "trn_s09.jpg", imageAlt: "セルフレジの前で、商品をふくろに入れる人",
          text: "セルフレジで、{一|ひと}つの {商品|しょうひん}が よみとれませんでした。めんどうなので、そのまま {袋|ふくろ}に {入|い}れて {出|で}ます。",
          textId: "Di kasir mandiri, satu barang tidak terpindai. Karena repot, langsung dimasukkan ke kantong lalu keluar.",
          answer: "dame", tag: ["law", "danger"],
          explain: [
            ["なぜ？", "はらって いない {物|もの}を もって {出|で}るのは、まんびきと {同|おな}じです。{少|すこ}しの お{金|かね}でも ダメです。"],
            ["どうする？", "{店員|てんいん}を よびます。"]
          ],
          explainId: "Membawa keluar barang yang belum dibayar sama dengan mencuri, walaupun harganya kecil. Panggil pegawai.",
          teacherNote: "万引きは窃盗罪（10年以下の拘禁刑または50万円以下の罰金）。「見つかったら払えばいい」は誤り。精算漏れを全て故意と断定する教材にはしない。"
        },
        {
          id: "trn-s11", image: "trn_s11.jpg", imageAlt: "店のかべのコンセントに、スマホをつなぐ人",
          text: "お{店|みせ}の かべに コンセントが ありました。スマホの でんちが ないので、だまって じゅうでんします。",
          textId: "Ada stopkontak di dinding toko. Karena baterai HP habis, diam-diam mengisi daya.",
          answer: "dame", tag: "law",
          explain: [
            ["なぜ？", "{電気|でんき}も お{店|みせ}の {物|もの}です。だまって つかうと、どろぼうと {同|おな}じに なる ことが あります。"],
            ["どうする？", "つかって いいか、{店員|てんいん}に {聞|き}きます。"]
          ],
          explainId: "Listrik juga milik toko. Memakainya diam-diam bisa dianggap sama dengan mencuri. Tanyakan pegawai apakah boleh dipakai.",
          teacherNote: "刑法245条（電気は財物とみなす）。シラバス４「レストランで勝手に充電は盗電」。"
        },
        {
          id: "trn-s12", image: "trn_s12.jpg", imageAlt: "コンセントの絵があるテーブルで、スマホをじゅうでんする人",
          text: "「じゅうでん できます」と {書|か}いて ある {席|せき}で、スマホを じゅうでんします。",
          textId: "Mengisi daya HP di kursi yang bertuliskan \"bisa mengisi daya\".",
          answer: "ok", tag: null,
          explain: [
            ["ポイント", "{時間|じかん}や、{何|なに}か {買|か}う ことなど、きまりが ある ことも あります。"]
          ],
          explainId: "Kadang ada aturan, misalnya batas waktu atau harus membeli sesuatu.",
          teacherNote: ""
        },
        {
          id: "trn-s14", image: "trn_s14.jpg", imageAlt: "へやで、おかしのふくろのラベルを見る人",
          text: "あけて いない おかしです。しょうみきげんが きのうでした。{自分|じぶん}で ようすを たしかめて、{食|た}べます。",
          textId: "Camilan yang belum dibuka. Batas \"shoumi kigen\" (paling enak sebelum) adalah kemarin. Memeriksa sendiri keadaannya, lalu memakannya.",
          answer: "ok", tag: null,
          explain: [
            ["なぜ？", "「しょうみきげん」は、おいしく {食|た}べられる きげんです。すぎても、すぐに あぶない わけでは ありません。"],
            ["ポイント", "あけた あとや、れいぞうこに {入|い}れなかった ときは、ちがいます。"]
          ],
          explainId: "\"Shoumi kigen\" adalah batas paling enak dimakan; lewat sedikit belum tentu langsung berbahaya. Namun berbeda jika sudah dibuka atau tidak disimpan di kulkas.",
          teacherNote: "賞味期限・消費期限とも「未開封で表示どおり保存した場合」。"
        },
        {
          id: "trn-s13", image: "trn_s13.jpg", imageAlt: "へやで、おべんとうを食べる人",
          text: "コンビニの おべんとうです。しょうひきげんが きのうでした。もったいないので {食|た}べます。",
          textId: "Bento minimarket. Batas \"shouhi kigen\" (batas aman dimakan) adalah kemarin. Karena sayang, tetap dimakan.",
          answer: "dame", tag: "danger",
          explain: [
            ["なぜ？", "「しょうひきげん」は、あんぜんに {食|た}べられる きげんです。すぎた おべんとうは、おなかを こわす ことが あります。"],
            ["どうする？", "しょうひきげんが すぎた {物|もの}は {食|た}べません。"]
          ],
          explainId: "\"Shouhi kigen\" adalah batas aman untuk dimakan. Bento yang sudah lewat batas itu bisa membuat sakit perut. Jangan makan yang sudah lewat shouhi kigen.",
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
          id: "trn-c01", icon: "🏷️❓",
          text: "スーパーで、パンの げんざいりょうを {見|み}ました。「ぶたにく」は ありませんが、「ショートニング」「にゅうかざい」など、わからない ことばが あります。",
          textId: "Di supermarket, melihat komposisi roti. Tidak ada tulisan \"daging babi\", tetapi ada kata yang tidak dimengerti seperti \"shortening\" dan \"pengemulsi\".",
          choices: [
            { text: "{店員|てんいん}に {聞|き}く。わからなければ、{自分|じぶん}で {食|た}べるか きめる。", textId: "Bertanya kepada pegawai. Jika tetap tidak jelas, memutuskan sendiri apakah mau memakannya.", grade: "best" },
            { text: "アレルギーの ところに「ぶたにく」が ないので、{入|はい}って いないと きめる。", textId: "Karena di bagian alergi tidak ada \"daging babi\", menyimpulkan tidak mengandung babi.", grade: "ng", note: "アレルギーの {表示|ひょうじ}に、ぶたにくを {書|か}かなくても いい ことに なって います。" },
            { text: "わからないので、{買|か}わない。", textId: "Karena tidak jelas, tidak membeli.", grade: "ok", note: "あなたが きめて いいです。" }
          ],
          explainId: "Tanyakan pegawai, dan jika tetap tidak jelas, putuskan sendiri. Daging babi tidak wajib dicantumkan di label alergi, jadi tidak ada tulisan bukan berarti tidak mengandung babi. Tidak membeli juga keputusan Anda.",
          teacherNote: "豚肉・ゼラチンはアレルギー表示の「推奨」項目。乳化剤・ショートニングは名前だけでは由来がわからない。シラバス７「アレルギー表記で豚肉を確認」は、この点を補って教える。"
        },
        {
          id: "trn-c02", icon: "🚉❓",
          text: "のりこしました。お{金|かね}が たりません。おりた {駅|えき}には、{駅員|えきいん}が いません。",
          textId: "Melewati stasiun tujuan tiket dan uangnya kurang. Di stasiun tempat turun tidak ada petugas.",
          choices: [
            { text: "インターホンで {駅員|えきいん}を よんで、どう するか {聞|き}く。", textId: "Memanggil petugas lewat interkom dan bertanya harus bagaimana.", grade: "best" },
            { text: "だれも {見|み}て いないので、そのまま {出|で}る。", textId: "Karena tidak ada yang melihat, langsung keluar.", grade: "ng", note: "{見|み}て いなくても、ルールは {同|おな}じです。" },
            { text: "{友|とも}だちの ICカードを かりて {出|で}る。", textId: "Meminjam kartu IC teman untuk keluar.", grade: "ng", note: "{記録|きろく}を ごまかす ことに なります。" }
          ],
          explainId: "Panggil petugas lewat interkom dan tanyakan. Walaupun tidak ada yang melihat, aturannya sama. Meminjam kartu teman untuk keluar berarti memalsukan catatan perjalanan.",
          teacherNote: "無人駅・簡易改札・QR乗車券は路線ごとに方法が違う。配属先の路線で練習させる。"
        },
        {
          id: "trn-c03", icon: "🤫🚃",
          text: "{先|せん}ぱいに「この やり{方|かた}なら、{電車|でんしゃ}が {安|やす}く なるよ」と、お{金|かね}を ごまかす やり{方|かた}を {教|おし}えられました。",
          textId: "Senior mengajari cara curang, \"Kalau begini, kereta jadi lebih murah.\"",
          choices: [
            { text: "「わたしは やりません」と ことわる。", textId: "Menolak, \"Saya tidak mau melakukannya.\"", grade: "best" },
            { text: "{一回|いっかい}だけ、ためして みる。", textId: "Mencobanya sekali saja.", grade: "ng", note: "{一回|いっかい}でも ほうりつ いはんです。{何回|なんかい}も して {国|くに}に {帰|かえ}った {人|ひと}も、はじめは {一回|いっかい}でした。" },
            { text: "{先|せん}ぱいが {言|い}うので、やる。", textId: "Melakukannya karena disuruh senior.", grade: "ng", note: "{見|み}つかって こまるのは、あなたです。" }
          ],
          explainId: "Tolak. Sekali pun tetap melanggar hukum; orang yang akhirnya dipulangkan juga awalnya hanya sekali. Jika ketahuan, Anda sendiri yang akan kesulitan.",
          teacherNote: "シラバス７の事例（別の実習生からやり方を聞いて繰り返していた）。"
        },
        {
          id: "trn-c04", icon: "🧾😨",
          text: "お{店|みせ}を {出|で}たあと、セルフレジで {一|ひと}つ はらって いなかった ことに {気|き}づきました。",
          textId: "Setelah keluar dari toko, sadar ada satu barang yang belum dibayar di kasir mandiri.",
          choices: [
            { text: "すぐ お{店|みせ}に もどって、{店員|てんいん}に {言|い}って はらう。", textId: "Segera kembali ke toko, memberi tahu pegawai, lalu membayar.", grade: "best" },
            { text: "つぎに {来|き}た とき、はらう。", textId: "Membayar saat datang lagi lain kali.", grade: "ng", note: "その {間|あいだ}は、はらって いない {物|もの}を もって いる ことに なります。" },
            { text: "{少|すこ}しの お{金|かね}なので、そのままに する。", textId: "Karena jumlahnya kecil, dibiarkan saja.", grade: "ng", note: "{少|すこ}しでも、はらって いない ことは {同|おな}じです。" }
          ],
          explainId: "Segera kembali dan bayar. Jika menunggu lain kali, berarti selama itu Anda membawa barang yang belum dibayar. Walaupun kecil, tetap belum dibayar.",
          teacherNote: "間違えたら隠さず、すぐ店員に伝える。"
        },
        {
          id: "trn-c05", icon: "🚃📹",
          text: "{電車|でんしゃ}の {中|なか}で、インドネシアの {家族|かぞく}から ビデオ{電話|でんわ}が {来|き}ました。",
          textId: "Di dalam kereta, keluarga di Indonesia melakukan panggilan video.",
          choices: [
            { text: "{出|で}ないで「あとで かけるね」と メッセージを {送|おく}り、おりてから かける。", textId: "Tidak mengangkat, mengirim pesan \"nanti saya telepon\", lalu menelepon setelah turun.", grade: "best" },
            { text: "{小|ちい}さい {声|こえ}で、みじかく {話|はな}す。", textId: "Bicara singkat dengan suara pelan.", grade: "ng", note: "{日本|にほん}の {電車|でんしゃ}では、{電話|でんわ}で {話|はな}さないのが ルールです。" },
            { text: "スピーカーで {話|はな}す。", textId: "Bicara dengan speaker.", grade: "ng" }
          ],
          explainId: "Di kereta Jepang, aturannya adalah tidak berbicara di telepon. Kirim pesan dulu dan telepon setelah turun.",
          teacherNote: "車内の通話は鉄道会社のルール・マナー（特急のデッキなど例外あり）。"
        }
      ]
    },

    // ================= セット3　つたえる（◎○✖） =================
    {
      key: "tsutaeru",
      title: "つたえる",
      titleId: "Menyampaikan",
      description: "{駅員|えきいん}や {店員|てんいん}に {言|い}う {言|い}い{方|かた}を えらびます。",
      summary: {
        lines: [
          "お{金|かね}は ただしく はらう。「{少|すこ}しだけ」「{一回|いっかい}だけ」も ダメ。",
          "まちがえたら、かくさないで、すぐ {駅員|えきいん}や {店員|てんいん}に {言|い}う。",
          "{食|た}べ{物|もの}は「{表示|ひょうじ}を {見|み}る → わからなければ {聞|き}く → {自分|じぶん}で きめる」。"
        ],
        textId: "Bayar dengan benar; \"sedikit saja\" atau \"sekali saja\" pun tidak boleh. Jika salah, jangan sembunyikan; segera beri tahu petugas atau pegawai. Untuk makanan: lihat label → jika tidak jelas tanyakan → putuskan sendiri."
      },
      questions: [
        {
          id: "trn-t01", icon: "🏪🗣️",
          text: "お{店|みせ}で、パンに ぶたにくが {入|はい}って いるか {聞|き}きます。",
          textId: "Di toko, bertanya apakah roti mengandung babi.",
          choices: [
            { text: "「すみません、これに ぶたにくや ぶたの あぶらは {入|はい}って いますか。」", textId: "\"Sumimasen, kore ni butaniku ya buta no abura wa haitte imasu ka.\"", grade: "best" },
            { text: "「ハラールですか。」", textId: "\"Haraaru desu ka.\"", grade: "ng", note: "{日本|にほん}の {店員|てんいん}には、わからない ことが {多|おお}いです。" },
            { text: "「これ、ぶた？」", textId: "\"Kore, buta?\"", grade: "ng", note: "ていねいでは ありません。" }
          ],
          explainId: "Tanyakan dengan sopan dan jelas tentang daging dan lemak babi. Banyak pegawai Jepang tidak paham \"halal\". \"Kore, buta?\" tidak sopan.",
          teacherNote: ""
        },
        {
          id: "trn-t02", icon: "🚉🗣️",
          text: "{駅|えき}で、のりこしの お{金|かね}を はらいたいです。{駅員|えきいん}に {言|い}います。",
          textId: "Di stasiun, ingin membayar kekurangan tarif karena melewati tujuan. Menyampaikan kepada petugas.",
          choices: [
            { text: "「すみません、○○{駅|えき}から {乗|の}りました。お{金|かね}が たりないので、せいさん したいです。」", textId: "\"Sumimasen, (nama stasiun)-eki kara norimashita. Okane ga tarinai node, seisan shitai desu.\"", grade: "best" },
            { text: "「すみません、カードが だめです。」", textId: "\"Sumimasen, kaado ga dame desu.\"", grade: "ng", note: "{何|なに}が だめか、わかりません。" },
            { text: "{何|なに}も {言|い}わないで、カードを {見|み}せる。", textId: "Tidak bilang apa-apa, hanya menunjukkan kartu.", grade: "ng" }
          ],
          explainId: "Sebutkan stasiun asal dan bahwa Anda ingin membayar kekurangan. \"Kaado ga dame desu\" tidak menjelaskan masalahnya.",
          teacherNote: ""
        }
      ]
    }
  ]
};
