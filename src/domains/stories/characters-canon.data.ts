/**
 * 正典人物台帳 — Canon Character Registry (C001〜C186)
 *
 * 典拠: gentaron/edutext — character-birthdays_JP.txt / character-birthdays_EN.txt（歴史資料）
 *   ・誕生日（月日）と種別（誕生日 / 記念日 / 原作優先・未設定）は character-birthdays を正とする。
 *   ・生年は正典上未確定の人物がほとんど（確定しているのは C002 の E499 のみ）。
 *   ・人物台帳（character-society）には性別列がなく、C001〜C186 の自己認識欄は未設定のため、
 *     性別は正典の役職（皇帝・皇后・女王・少女など）と姓名に基づく推定値を収める。
 *     正典で確定できない人物は「不明」とする。
 *
 * このモジュールは表示専用データであり、三相動態観測所の数値計算には使われない。
 */

export type CanonGender = "女性" | "男性" | "不明"
export type CanonBirthdayKind = "birthday" | "commemoration" | "unset"

export interface CanonCharacterProfile {
  cid: string
  nameJa: string
  nameEn: string
  gender: CanonGender
  monthDay: string | null
  birthEra: string | null
  kind: CanonBirthdayKind
  note?: string
}

export const CANON_CHARACTERS: CanonCharacterProfile[] = [
  { cid: "C001", nameJa: "レイラ・ヴィレル・ノヴァ", nameEn: "Layla Virel Nova", gender: "女性", monthDay: "07-07", birthEra: null, kind: "birthday", note: "コールドスリープ経験があり、暦上の年齢と肉体年齢は独立" },
  { cid: "C002", nameJa: "ヴィルヘルミナ・エウレカ・アーネスト", nameEn: "Wilhelmina Eureka Ernest", gender: "女性", monthDay: "08-16", birthEra: "E499", kind: "birthday", note: "生年E499（E528時点で29歳）" },
  { cid: "C003", nameJa: "キャサリン・クラウディア・パットン", nameEn: "Katherine Claudia Patton", gender: "女性", monthDay: "03-21", birthEra: null, kind: "birthday", note: "初代ケイト（第二世代とは別人）" },
  { cid: "C004", nameJa: "キャサリン・エレノア・パットン", nameEn: "Katherine Eleanor Patton", gender: "女性", monthDay: "09-23", birthEra: null, kind: "birthday", note: "第二世代ケイト（初代の生年は継承しない）" },
  { cid: "C005", nameJa: "リリー・シュタイナー", nameEn: "Lily Steiner", gender: "女性", monthDay: "05-01", birthEra: null, kind: "birthday", note: "初代Lillie Ardentの出生名" },
  { cid: "C006", nameJa: "リリアン・アーデント", nameEn: "Lillian Ardent", gender: "女性", monthDay: "05-02", birthEra: null, kind: "birthday", note: "第二世代Lillie Ardent（初代とは別人）" },
  { cid: "C007", nameJa: "アントニーナ・オッフェンバッハ", nameEn: "Antonina Offenbach", gender: "女性", monthDay: "02-14", birthEra: null, kind: "birthday", note: "クローン継承につき当代個体の登録誕生日" },
  { cid: "C008", nameJa: "瀬名弦太郎", nameEn: "Gentaro Sena", gender: "男性", monthDay: "02-17", birthEra: null, kind: "birthday", note: "作中人物の設定であり、現実の個人情報ではない" },
  { cid: "C009", nameJa: "ジェンティアン・ルシアン・レヴェリス", nameEn: "Gentian Lucian Reveris", gender: "不明", monthDay: "11-11", birthEra: null, kind: "birthday" },
  { cid: "C010", nameJa: "ミュロン・セレニディス", nameEn: "Myron Selenidis", gender: "男性", monthDay: "04-18", birthEra: null, kind: "birthday" },
  { cid: "C011", nameJa: "水瀬ジュン", nameEn: "Jun Minase", gender: "不明", monthDay: "06-12", birthEra: null, kind: "birthday", note: "E340時点で33歳。後続物語に年齢逆転があり生年未確定" },
  { cid: "C012", nameJa: "グウェナエル・ル・ゴフ", nameEn: "Gwenaëlle Le Goff", gender: "女性", monthDay: "03-01", birthEra: null, kind: "birthday" },
  { cid: "C013", nameJa: "クリスティーナ・ヴァレッティ", nameEn: "Cristina Valletti", gender: "女性", monthDay: "10-09", birthEra: null, kind: "birthday" },
  { cid: "C014", nameJa: "アイリス・ヴェルメール", nameEn: "Iris Vermeer", gender: "女性", monthDay: "03-06", birthEra: null, kind: "birthday" },
  { cid: "C015", nameJa: "フィオナ・クラウス", nameEn: "Fiona Klaus", gender: "女性", monthDay: "10-01", birthEra: null, kind: "birthday" },
  { cid: "C016", nameJa: "ゲオルグ・ジーマ", nameEn: "Georg Zima", gender: "男性", monthDay: "02-15", birthEra: null, kind: "birthday" },
  { cid: "C017", nameJa: "レヴィリア・サーペンティナ", nameEn: "Revillia Serpentina", gender: "女性", monthDay: "07-02", birthEra: null, kind: "birthday" },
  { cid: "C018", nameJa: "ガレス・ヴァンダール", nameEn: "Gareth Vandal", gender: "男性", monthDay: "11-16", birthEra: null, kind: "birthday" },
  { cid: "C019", nameJa: "リア・カーター", nameEn: "Leah Carter", gender: "女性", monthDay: "04-04", birthEra: null, kind: "birthday" },
  { cid: "C020", nameJa: "アルフレッド・ジュース", nameEn: "Alfred Juice", gender: "男性", monthDay: "08-17", birthEra: null, kind: "birthday" },
  { cid: "C021", nameJa: "ミカエル・ガブリエリ", nameEn: "Michael Gabrieli", gender: "男性", monthDay: "12-24", birthEra: null, kind: "birthday" },
  { cid: "C022", nameJa: "セバスチャン・ヴァレリウス", nameEn: "Sebastian Valerius", gender: "男性", monthDay: "05-18", birthEra: null, kind: "birthday" },
  { cid: "C023", nameJa: "シェロン・ジェラス", nameEn: "Sheron Jealous", gender: "不明", monthDay: "10-02", birthEra: null, kind: "birthday" },
  { cid: "C024", nameJa: "ワドリナ・レヴェルズ", nameEn: "Wadrina Revels", gender: "女性", monthDay: "02-16", birthEra: null, kind: "birthday" },
  { cid: "C025", nameJa: "ニニギス・カラス", nameEn: "Ninigis Karas", gender: "男性", monthDay: "07-03", birthEra: null, kind: "birthday" },
  { cid: "C026", nameJa: "フレデリック・ギャビー", nameEn: "Frederick Gaby", gender: "男性", monthDay: "11-17", birthEra: null, kind: "birthday" },
  { cid: "C027", nameJa: "アイナ・フォン・リースフェルト", nameEn: "Aina von Riesfeld", gender: "女性", monthDay: "02-08", birthEra: null, kind: "birthday" },
  { cid: "C028", nameJa: "ピアトリーノ・ベッリーニ", nameEn: "Piatrino Bellini", gender: "男性", monthDay: "08-18", birthEra: null, kind: "birthday" },
  { cid: "C029", nameJa: "エレナ・ヴァレンティ", nameEn: "Elena Valenti", gender: "女性", monthDay: "01-02", birthEra: null, kind: "birthday" },
  { cid: "C030", nameJa: "イルミーゼ・ラヴェル", nameEn: "Ilumise Ravel", gender: "女性", monthDay: "05-20", birthEra: null, kind: "birthday" },
  { cid: "C031", nameJa: "レオン・ハルトマン", nameEn: "Leon Hartmann", gender: "男性", monthDay: "08-23", birthEra: null, kind: "birthday" },
  { cid: "C032", nameJa: "イェシバトー・ナラン", nameEn: "Yeshivato Naran", gender: "不明", monthDay: "03-17", birthEra: null, kind: "birthday" },
  { cid: "C033", nameJa: "マリーナ・ボビン", nameEn: "Marina Bobbin", gender: "女性", monthDay: "07-04", birthEra: null, kind: "birthday" },
  { cid: "C034", nameJa: "アイザック・ロペス", nameEn: "Isaac Lopez", gender: "男性", monthDay: "09-12", birthEra: null, kind: "birthday" },
  { cid: "C035", nameJa: "橘イズミ", nameEn: "Izumi Tachibana", gender: "不明", monthDay: "05-05", birthEra: null, kind: "birthday" },
  { cid: "C036", nameJa: "ヨニック・ヴァレク", nameEn: "Yonik Varek", gender: "男性", monthDay: "08-19", birthEra: null, kind: "birthday" },
  { cid: "C037", nameJa: "ラザルス・ヴェイン", nameEn: "Lazarus Vane", gender: "男性", monthDay: "10-31", birthEra: null, kind: "birthday" },
  { cid: "C038", nameJa: "ギルバート・ハーグリーヴス", nameEn: "Gilbert Hargreaves", gender: "男性", monthDay: "05-21", birthEra: null, kind: "birthday" },
  { cid: "C039", nameJa: "アザゼル・ヘクトパス", nameEn: "Azazel Hectopas", gender: "男性", monthDay: "10-30", birthEra: null, kind: "birthday" },
  { cid: "C040", nameJa: "カスチーナ・テンペスト", nameEn: "Castina Tempest", gender: "女性", monthDay: "02-18", birthEra: null, kind: "birthday" },
  { cid: "C041", nameJa: "アウレリア・チューン", nameEn: "Aurelia Tune", gender: "女性", monthDay: "07-05", birthEra: null, kind: "birthday" },
  { cid: "C042", nameJa: "ヴィヴィアーナ・ロセッティ", nameEn: "Viviana Rossetti", gender: "女性", monthDay: "06-22", birthEra: null, kind: "birthday" },
  { cid: "C043", nameJa: "カタリナ・カール", nameEn: "Catalina Karl", gender: "女性", monthDay: "04-05", birthEra: null, kind: "birthday" },
  { cid: "C044", nameJa: "カキザキ・レイド", nameEn: "Raid Kakizaki", gender: "男性", monthDay: "08-20", birthEra: null, kind: "birthday" },
  { cid: "C045", nameJa: "ジェイコブ・ガートナー", nameEn: "Jacob Gartner", gender: "男性", monthDay: "08-10", birthEra: null, kind: "birthday" },
  { cid: "C046", nameJa: "ヴィクトル・フォン・オーガスタ", nameEn: "Victor von Augusta", gender: "男性", monthDay: "05-22", birthEra: null, kind: "birthday" },
  { cid: "C047", nameJa: "セレナ・ヴァレリア", nameEn: "Serena Valeria", gender: "女性", monthDay: "10-05", birthEra: null, kind: "birthday" },
  { cid: "C048", nameJa: "ヨハネス・シュトルム", nameEn: "Johannes Sturm", gender: "男性", monthDay: "12-21", birthEra: null, kind: "birthday" },
  { cid: "C049", nameJa: "アリフ・アル＝ファティマ", nameEn: "Arif al-Fatima", gender: "男性", monthDay: "09-14", birthEra: null, kind: "birthday" },
  { cid: "C050", nameJa: "ジョセフィーン・ハートウェル", nameEn: "Josephine Hartwell", gender: "女性", monthDay: "11-20", birthEra: null, kind: "birthday" },
  { cid: "C051", nameJa: "エリサ・モレッティ", nameEn: "Elisa Moretti", gender: "女性", monthDay: "04-06", birthEra: null, kind: "birthday" },
  { cid: "C052", nameJa: "ヴァネッサ・ブラックソーン", nameEn: "Vanessa Blackthorne", gender: "女性", monthDay: "08-21", birthEra: null, kind: "birthday" },
  { cid: "C053", nameJa: "アイリーン・ウィットモア", nameEn: "Irene Whitmore", gender: "女性", monthDay: "01-05", birthEra: null, kind: "birthday" },
  { cid: "C054", nameJa: "カリン・リンドホルム", nameEn: "Karin Lindholm", gender: "女性", monthDay: "01-19", birthEra: null, kind: "birthday" },
  { cid: "C055", nameJa: "メナス・ヴォスク", nameEn: "Menas Vosk", gender: "男性", monthDay: "10-06", birthEra: null, kind: "birthday" },
  { cid: "C056", nameJa: "ナクセン・ヴェイラー", nameEn: "Naxen Veyler", gender: "男性", monthDay: "02-20", birthEra: null, kind: "birthday" },
  { cid: "C057", nameJa: "カロリーナ・ヴェント", nameEn: "Carolina Vento", gender: "女性", monthDay: "07-08", birthEra: null, kind: "birthday" },
  { cid: "C058", nameJa: "ローラ・ウィンスロー", nameEn: "Laura Winslow", gender: "女性", monthDay: "11-21", birthEra: null, kind: "birthday" },
  { cid: "C059", nameJa: "ヴァイラ・ソーン", nameEn: "Vaira Thorne", gender: "女性", monthDay: "04-07", birthEra: null, kind: "birthday" },
  { cid: "C060", nameJa: "ヨルミ・サーリネン", nameEn: "Yormi Saarinen", gender: "不明", monthDay: "07-06", birthEra: null, kind: "birthday" },
  { cid: "C061", nameJa: "マクシム・デルヴォー", nameEn: "Maxime Delvaux", gender: "男性", monthDay: "01-06", birthEra: null, kind: "birthday" },
  { cid: "C062", nameJa: "ナクシーン・ヴェスペル", nameEn: "Naxine Vesper", gender: "女性", monthDay: "05-23", birthEra: null, kind: "birthday" },
  { cid: "C063", nameJa: "レイモンド・アシュフォード", nameEn: "Raymond Ashford", gender: "男性", monthDay: "10-07", birthEra: null, kind: "birthday" },
  { cid: "C064", nameJa: "ザラ・ハディド", nameEn: "Zara Hadid", gender: "女性", monthDay: "03-16", birthEra: null, kind: "birthday" },
  { cid: "C065", nameJa: "アリソン・フェアチャイルド", nameEn: "Alison Fairchild", gender: "女性", monthDay: "07-09", birthEra: null, kind: "birthday" },
  { cid: "C066", nameJa: "ジェシカ・マーロウ", nameEn: "Jessica Marlowe", gender: "女性", monthDay: "11-22", birthEra: null, kind: "birthday" },
  { cid: "C067", nameJa: "マリーナ・デラクール", nameEn: "Marina Delacour", gender: "女性", monthDay: "04-08", birthEra: null, kind: "birthday" },
  { cid: "C068", nameJa: "エリーザベト・フォン・アーレン", nameEn: "Elisabeth von Ahren", gender: "女性", monthDay: "05-19", birthEra: null, kind: "birthday" },
  { cid: "C069", nameJa: "カール・ベルクマン", nameEn: "Karl Bergmann", gender: "男性", monthDay: "06-06", birthEra: null, kind: "birthday" },
  { cid: "C070", nameJa: "シトラセレス・アウレリウス・ヴァルカニス", nameEn: "Sitra-Celes Aurelius Vulcanis", gender: "男性", monthDay: "05-28", birthEra: null, kind: "birthday", note: "E14頃28歳。場面の月日がなく出生年未確定" },
  { cid: "C071", nameJa: "エレジア・ヴァルカニス", nameEn: "Elegia Vulcanis", gender: "女性", monthDay: "05-29", birthEra: null, kind: "birthday" },
  { cid: "C072", nameJa: "リリア・ヴァレンヌ", nameEn: "Lilia Varennes", gender: "女性", monthDay: "02-22", birthEra: null, kind: "birthday" },
  { cid: "C073", nameJa: "マリア・セヴェリーニ", nameEn: "Maria Severini", gender: "女性", monthDay: "12-25", birthEra: null, kind: "birthday" },
  { cid: "C074", nameJa: "メデューサ", nameEn: "Medusa", gender: "女性", monthDay: "11-23", birthEra: null, kind: "commemoration", note: "神話由来。誕生日でなく記念日" },
  { cid: "C075", nameJa: "カステリア・エレオノーラ・グレンヴェルト", nameEn: "Casteria Eleonora Grenvelt", gender: "女性", monthDay: "04-09", birthEra: null, kind: "birthday" },
  { cid: "C076", nameJa: "ペレシア・セロ・タリンコフ", nameEn: "Peresia Sero Talinkov", gender: "女性", monthDay: "08-24", birthEra: null, kind: "birthday" },
  { cid: "C077", nameJa: "赤津信二", nameEn: "Shinji Akatsu", gender: "男性", monthDay: "01-08", birthEra: null, kind: "birthday" },
  { cid: "C078", nameJa: "明石悠馬", nameEn: "Yuma Akashi", gender: "男性", monthDay: "05-25", birthEra: null, kind: "birthday" },
  { cid: "C079", nameJa: "上西菫", nameEn: "Sumire 上西", gender: "女性", monthDay: "10-10", birthEra: null, kind: "birthday" },
  { cid: "C080", nameJa: "矢崎善", nameEn: "Zen Yazaki", gender: "男性", monthDay: "02-23", birthEra: null, kind: "birthday" },
  { cid: "C081", nameJa: "城田淳", nameEn: "Jun Shirota", gender: "男性", monthDay: "07-10", birthEra: null, kind: "birthday" },
  { cid: "C082", nameJa: "コフーリエ・エヴァンハルトハイム", nameEn: "Kofourie Evanhardtheim", gender: "不明", monthDay: "11-24", birthEra: null, kind: "birthday" },
  { cid: "C083", nameJa: "テルキンス・ホワイトバーグ", nameEn: "Telkins Whiteberg", gender: "男性", monthDay: "04-11", birthEra: null, kind: "birthday" },
  { cid: "C084", nameJa: "ヤン・ヴォルシェ", nameEn: "Jan Wolsche", gender: "男性", monthDay: "08-25", birthEra: null, kind: "birthday" },
  { cid: "C085", nameJa: "セバストレス・カーヴァ", nameEn: "Sebastres Carva", gender: "男性", monthDay: "01-09", birthEra: null, kind: "birthday" },
  { cid: "C086", nameJa: "グアラド・ブレイ", nameEn: "Guarado Bray", gender: "男性", monthDay: "05-26", birthEra: null, kind: "birthday" },
  { cid: "C087", nameJa: "トーマス・レズジア", nameEn: "Thomas Leszia", gender: "男性", monthDay: "10-11", birthEra: null, kind: "birthday" },
  { cid: "C088", nameJa: "マリー＝テレジア・ヴァルクール", nameEn: "Marie-Thérèse Valcourt", gender: "女性", monthDay: "02-24", birthEra: null, kind: "birthday" },
  { cid: "C089", nameJa: "テルル・エルミート", nameEn: "Tellur Hermite", gender: "不明", monthDay: "07-11", birthEra: null, kind: "birthday" },
  { cid: "C090", nameJa: "クルル・カーヴァ", nameEn: "Kururu Carva", gender: "女性", monthDay: "11-25", birthEra: null, kind: "birthday" },
  { cid: "C091", nameJa: "ノルマ・エーベルハルト", nameEn: "Norma Eberhardt", gender: "女性", monthDay: "04-12", birthEra: null, kind: "birthday" },
  { cid: "C092", nameJa: "真理ユイ", nameEn: "Yui 真理", gender: "女性", monthDay: "08-26", birthEra: null, kind: "birthday" },
  { cid: "C093", nameJa: "西宮アカリ", nameEn: "Akari Nishinomiya", gender: "女性", monthDay: "01-10", birthEra: null, kind: "birthday" },
  { cid: "C094", nameJa: "イリヤ・ファデーエフ", nameEn: "Ilya Fadeyev", gender: "男性", monthDay: "05-30", birthEra: null, kind: "birthday" },
  { cid: "C095", nameJa: "ダイアナ・インモータリス", nameEn: "Diana Immortalis", gender: "女性", monthDay: null, birthEra: null, kind: "unset", note: "外部作品由来。EDU独自の誕生日は付けない" },
  { cid: "C096", nameJa: "アルブレヒト・フォン・リンデン", nameEn: "Albrecht von Linden", gender: "男性", monthDay: "02-25", birthEra: null, kind: "birthday" },
  { cid: "C097", nameJa: "アテナ・ダイアナ・インモータリス", nameEn: "Athena Diana Immortalis", gender: "女性", monthDay: "11-30", birthEra: null, kind: "birthday" },
  { cid: "C098", nameJa: "レオナ・アルテミシア・ダイアナ", nameEn: "Leona Artemisia Diana", gender: "女性", monthDay: "05-07", birthEra: null, kind: "birthday" },
  { cid: "C099", nameJa: "フリードリヒ・ファルケンシュタイン", nameEn: "Friedrich Falkenstein", gender: "男性", monthDay: "06-17", birthEra: null, kind: "birthday" },
  { cid: "C100", nameJa: "アルフレート・レオン・ケイン", nameEn: "Alfred Leon Kane", gender: "男性", monthDay: "01-01", birthEra: null, kind: "birthday" },
  { cid: "C101", nameJa: "アレン・クロフォード", nameEn: "Allen Crawford", gender: "男性", monthDay: "01-11", birthEra: null, kind: "birthday" },
  { cid: "C102", nameJa: "セリア・ドミニクス", nameEn: "Celia Dominicus", gender: "女性", monthDay: "09-09", birthEra: null, kind: "birthday" },
  { cid: "C103", nameJa: "ロナン・アーサ", nameEn: "Ronan Artha", gender: "男性", monthDay: "10-12", birthEra: null, kind: "birthday" },
  { cid: "C104", nameJa: "エリオット・シュトラス", nameEn: "Elliott Strass", gender: "男性", monthDay: "04-14", birthEra: null, kind: "birthday" },
  { cid: "C105", nameJa: "カトリーナ・ヴェイロス", nameEn: "Katrina Veiros", gender: "女性", monthDay: "07-13", birthEra: null, kind: "birthday" },
  { cid: "C106", nameJa: "アイリス・ノヴァ", nameEn: "Iris Nova", gender: "女性", monthDay: "11-27", birthEra: null, kind: "birthday" },
  { cid: "C107", nameJa: "アーサー・グリム", nameEn: "Arthur Grimm", gender: "男性", monthDay: "04-13", birthEra: null, kind: "birthday" },
  { cid: "C108", nameJa: "ヘリオス・ヴォラ", nameEn: "Helios Vora", gender: "男性", monthDay: "06-21", birthEra: null, kind: "birthday" },
  { cid: "C109", nameJa: "レイモンド・ヴァンデルト", nameEn: "Raymond Vandelt", gender: "男性", monthDay: "01-12", birthEra: null, kind: "birthday" },
  { cid: "C110", nameJa: "ダリウス・セヴァン", nameEn: "Darius Sevan", gender: "男性", monthDay: "03-20", birthEra: null, kind: "birthday" },
  { cid: "C111", nameJa: "ネイサン・コリンド", nameEn: "Nathan Corind", gender: "男性", monthDay: "10-13", birthEra: null, kind: "birthday" },
  { cid: "C112", nameJa: "エリオス・ヴァルト", nameEn: "Elios Walt", gender: "男性", monthDay: "02-28", birthEra: null, kind: "birthday" },
  { cid: "C113", nameJa: "アルゼン・カーリーン", nameEn: "Arzen Carleen", gender: "男性", monthDay: "07-14", birthEra: null, kind: "birthday" },
  { cid: "C114", nameJa: "カルロス・ヴァンダム", nameEn: "Carlos Vandam", gender: "男性", monthDay: "11-28", birthEra: null, kind: "birthday" },
  { cid: "C115", nameJa: "エリザベス・リンドバーグ", nameEn: "Elizabeth Lindberg", gender: "女性", monthDay: "04-15", birthEra: null, kind: "birthday" },
  { cid: "C116", nameJa: "クロノ・ヴァーレント", nameEn: "Chrono Varent", gender: "不明", monthDay: "08-29", birthEra: null, kind: "birthday" },
  { cid: "C117", nameJa: "アドリアン・ラング", nameEn: "Adrian Lang", gender: "男性", monthDay: "01-13", birthEra: null, kind: "birthday" },
  { cid: "C118", nameJa: "ラファエル・ドレイク", nameEn: "Rafael Drake", gender: "男性", monthDay: "05-31", birthEra: null, kind: "birthday" },
  { cid: "C119", nameJa: "グリム・ダルゴス", nameEn: "Grimm Dargos", gender: "男性", monthDay: "10-14", birthEra: null, kind: "birthday" },
  { cid: "C120", nameJa: "マクシム・ヴェルド", nameEn: "Maxim Verd", gender: "男性", monthDay: "03-02", birthEra: null, kind: "birthday" },
  { cid: "C121", nameJa: "アゼル・ダルト", nameEn: "Azel Dalt", gender: "男性", monthDay: "07-16", birthEra: null, kind: "birthday" },
  { cid: "C122", nameJa: "リアナ・ソリス", nameEn: "Liana Solis", gender: "女性", monthDay: "11-29", birthEra: null, kind: "birthday" },
  { cid: "C123", nameJa: "グレイモンド・ハウザー", nameEn: "Greymond Hauser", gender: "男性", monthDay: "04-16", birthEra: null, kind: "birthday" },
  { cid: "C124", nameJa: "マドリス・カーネル", nameEn: "Madris Kernel", gender: "不明", monthDay: "08-30", birthEra: null, kind: "birthday" },
  { cid: "C125", nameJa: "ライラ・ヴァーシティ", nameEn: "Lyla Varsity", gender: "女性", monthDay: "01-14", birthEra: null, kind: "birthday" },
  { cid: "C126", nameJa: "サムエル・ジョーンズ", nameEn: "Samuel Jones", gender: "男性", monthDay: "08-02", birthEra: null, kind: "birthday" },
  { cid: "C127", nameJa: "ダリア・ケラルディ", nameEn: "Dahlia Gheraldi", gender: "女性", monthDay: "10-15", birthEra: null, kind: "birthday" },
  { cid: "C128", nameJa: "リアム・クレイン", nameEn: "Liam Crane", gender: "男性", monthDay: "03-03", birthEra: null, kind: "birthday" },
  { cid: "C129", nameJa: "サイラ・エルマン", nameEn: "Saira Ellman", gender: "女性", monthDay: "12-09", birthEra: null, kind: "birthday" },
  { cid: "C130", nameJa: "カリム・ヴァルガス", nameEn: "Karim Vargas", gender: "男性", monthDay: "12-01", birthEra: null, kind: "birthday" },
  { cid: "C131", nameJa: "タレス・アルティオス", nameEn: "Thales Altios", gender: "男性", monthDay: "04-17", birthEra: null, kind: "birthday" },
  { cid: "C132", nameJa: "イザベラ・カーン", nameEn: "Isabella Khan", gender: "女性", monthDay: "09-08", birthEra: null, kind: "birthday" },
  { cid: "C133", nameJa: "ヴァイロン・デアクス", nameEn: "Vairon Deax", gender: "男性", monthDay: "01-15", birthEra: null, kind: "birthday" },
  { cid: "C134", nameJa: "クインシアス・ヴァレリオン", nameEn: "Quincius Valerion", gender: "男性", monthDay: "06-01", birthEra: null, kind: "birthday" },
  { cid: "C135", nameJa: "ヴェルナ・カイラス", nameEn: "Verna Kailas", gender: "女性", monthDay: "02-27", birthEra: null, kind: "birthday" },
  { cid: "C136", nameJa: "ティムール・シャー", nameEn: "Timur Shah", gender: "男性", monthDay: "04-10", birthEra: null, kind: "birthday" },
  { cid: "C137", nameJa: "リリス・ヴェイン", nameEn: "Lilith Vane", gender: "女性", monthDay: "07-17", birthEra: null, kind: "birthday" },
  { cid: "C138", nameJa: "エルマー・フォルハウス", nameEn: "Elmar Forlhaus", gender: "男性", monthDay: "12-02", birthEra: null, kind: "birthday" },
  { cid: "C139", nameJa: "エラナ・セレス", nameEn: "Elana Celes", gender: "女性", monthDay: "04-21", birthEra: null, kind: "birthday" },
  { cid: "C140", nameJa: "シルヴィア・クロウ", nameEn: "Sylvia Crow", gender: "女性", monthDay: "09-01", birthEra: null, kind: "birthday" },
  { cid: "C141", nameJa: "アリア・ソル", nameEn: "Aria Sol", gender: "女性", monthDay: "01-16", birthEra: null, kind: "birthday" },
  { cid: "C142", nameJa: "マリア・フォルハウス", nameEn: "Maria Forlhaus", gender: "女性", monthDay: "06-02", birthEra: null, kind: "birthday" },
  { cid: "C143", nameJa: "アヤカ・リン", nameEn: "Ayaka Lin", gender: "女性", monthDay: "11-03", birthEra: null, kind: "birthday" },
  { cid: "C144", nameJa: "カーラ・ヴェルム", nameEn: "Karla Verm", gender: "女性", monthDay: "03-04", birthEra: null, kind: "birthday" },
  { cid: "C145", nameJa: "エリオス・ウォルド", nameEn: "Elios Wold", gender: "男性", monthDay: "07-18", birthEra: null, kind: "birthday" },
  { cid: "C146", nameJa: "オーローン・ヴァルガード", nameEn: "Orolan Valgard", gender: "男性", monthDay: "12-07", birthEra: null, kind: "birthday" },
  { cid: "C147", nameJa: "タルダー・アイゼンヴォルフ", nameEn: "Taldar Eisenwolf", gender: "男性", monthDay: "04-26", birthEra: null, kind: "birthday" },
  { cid: "C148", nameJa: "アーパ・ヴァーラ", nameEn: "Arpa Vaara", gender: "女性", monthDay: "09-02", birthEra: null, kind: "birthday" },
  { cid: "C149", nameJa: "桐生アヤカ", nameEn: "Ayaka Kiryu", gender: "女性", monthDay: "01-17", birthEra: null, kind: "birthday" },
  { cid: "C150", nameJa: "イライジャ・ヘイル", nameEn: "Elijah Hale", gender: "男性", monthDay: "12-08", birthEra: null, kind: "birthday" },
  { cid: "C151", nameJa: "ミユシャリ・アストレア", nameEn: "Miyushari Astrea", gender: "不明", monthDay: "07-15", birthEra: null, kind: "birthday" },
  { cid: "C152", nameJa: "ファリエル・セレスティ", nameEn: "Fariel Celesti", gender: "女性", monthDay: "04-24", birthEra: null, kind: "birthday" },
  { cid: "C153", nameJa: "ヨハン・ヴァイスハルト", nameEn: "Johann Weisshardt", gender: "男性", monthDay: "07-19", birthEra: null, kind: "birthday" },
  { cid: "C154", nameJa: "ローワン・ヘイル", nameEn: "Rowan Hale", gender: "不明", monthDay: "12-03", birthEra: null, kind: "birthday" },
  { cid: "C155", nameJa: "レイリア・ヴォスクレール", nameEn: "Raylia Vauclaire", gender: "女性", monthDay: "04-19", birthEra: null, kind: "birthday" },
  { cid: "C156", nameJa: "ライラ・ベラミー", nameEn: "Lyla Bellamy", gender: "女性", monthDay: "09-03", birthEra: null, kind: "birthday" },
  { cid: "C157", nameJa: "ジャマル・ハキーム", nameEn: "Jamal Hakim", gender: "男性", monthDay: "01-18", birthEra: null, kind: "birthday" },
  { cid: "C158", nameJa: "マーカス・ウィットロック", nameEn: "Marcus Whitlock", gender: "男性", monthDay: "06-04", birthEra: null, kind: "birthday" },
  { cid: "C159", nameJa: "アルフェル・リンド", nameEn: "Alfer Lind", gender: "不明", monthDay: "10-19", birthEra: null, kind: "birthday" },
  { cid: "C160", nameJa: "リンダ・エックハルト", nameEn: "Linda Eckhardt", gender: "女性", monthDay: "03-05", birthEra: null, kind: "birthday" },
  { cid: "C161", nameJa: "佐伯ヨシロウ", nameEn: "Yoshiro Saeki", gender: "男性", monthDay: "07-20", birthEra: null, kind: "birthday" },
  { cid: "C162", nameJa: "クレメンタイン・ヴォス", nameEn: "Clementine Voss", gender: "女性", monthDay: "12-04", birthEra: null, kind: "birthday" },
  { cid: "C163", nameJa: "ユリシス", nameEn: "Ulysses", gender: "男性", monthDay: "04-22", birthEra: null, kind: "commemoration", note: "次元的存在のため出生でなく記念日" },
  { cid: "C164", nameJa: "エリーザベト・アドラー", nameEn: "Elisabeth Adler", gender: "女性", monthDay: "10-18", birthEra: null, kind: "birthday" },
  { cid: "C165", nameJa: "セラフィナ・ヴェール", nameEn: "Seraphina Veil", gender: "女性", monthDay: "01-20", birthEra: null, kind: "birthday" },
  { cid: "C166", nameJa: "イシュロス", nameEn: "Ishros", gender: "女性", monthDay: "06-03", birthEra: null, kind: "commemoration", note: "女神のため出生でなく記念日" },
  { cid: "C167", nameJa: "ヴァルファ", nameEn: "Valfa", gender: "不明", monthDay: "05-27", birthEra: null, kind: "birthday" },
  { cid: "C168", nameJa: "クヴァリス", nameEn: "Quvaris", gender: "不明", monthDay: "04-20", birthEra: null, kind: "commemoration", note: "J13系の出生暦が未設定。記念日のみ採用" },
  { cid: "C169", nameJa: "ジュリアン・ヴェスク", nameEn: "Julian Vesque", gender: "男性", monthDay: "07-21", birthEra: null, kind: "birthday" },
  { cid: "C170", nameJa: "フロイド・マーサー", nameEn: "Floyd Mercer", gender: "男性", monthDay: "12-05", birthEra: null, kind: "birthday" },
  { cid: "C171", nameJa: "タイタス・フェラム", nameEn: "Titus Ferrum", gender: "男性", monthDay: "04-23", birthEra: null, kind: "birthday" },
  { cid: "C172", nameJa: "アリアドネ・ヴェイル", nameEn: "Ariadne Vale", gender: "女性", monthDay: "09-05", birthEra: null, kind: "birthday" },
  { cid: "C173", nameJa: "オーロラ", nameEn: "Aurora", gender: "女性", monthDay: "03-19", birthEra: null, kind: "commemoration", note: "次元管理者。記念日であり誕生日ではない" },
  { cid: "C174", nameJa: "アリスタス", nameEn: "Aristas", gender: "男性", monthDay: "06-07", birthEra: null, kind: "birthday" },
  { cid: "C175", nameJa: "ケイン", nameEn: "Kane", gender: "男性", monthDay: "10-21", birthEra: null, kind: "birthday" },
  { cid: "C176", nameJa: "シグナス", nameEn: "Cygnus", gender: "不明", monthDay: "03-07", birthEra: null, kind: "birthday" },
  { cid: "C177", nameJa: "エリシオン", nameEn: "Elysion", gender: "不明", monthDay: "07-22", birthEra: null, kind: "birthday" },
  { cid: "C178", nameJa: "オメガ", nameEn: "Omega", gender: "不明", monthDay: "12-06", birthEra: null, kind: "birthday" },
  { cid: "C179", nameJa: "カリスト", nameEn: "Callisto", gender: "女性", monthDay: "04-25", birthEra: null, kind: "birthday" },
  { cid: "C180", nameJa: "Mari Takasugi", nameEn: "Mari Takasugi", gender: "女性", monthDay: "09-06", birthEra: null, kind: "birthday" },
  { cid: "C181", nameJa: "ボブリスティ・ヴェスカー", nameEn: "Bobristi Veskar", gender: "不明", monthDay: "01-21", birthEra: null, kind: "birthday" },
  { cid: "C182", nameJa: "ニコ・ロビン", nameEn: "Robin Nico", gender: "女性", monthDay: null, birthEra: null, kind: "unset", note: "客演のため原作優先。未設定" },
  { cid: "C183", nameJa: "ナミ", nameEn: "Nami", gender: "女性", monthDay: null, birthEra: null, kind: "unset", note: "客演のため原作優先。未設定" },
  { cid: "C184", nameJa: "春野サクラ", nameEn: "Sakura Haruno", gender: "女性", monthDay: null, birthEra: null, kind: "unset", note: "客演のため原作優先。未設定" },
  { cid: "C185", nameJa: "松本乱菊", nameEn: "Rangiku Matsumoto", gender: "女性", monthDay: null, birthEra: null, kind: "unset", note: "客演のため原作優先。未設定" },
  { cid: "C186", nameJa: "ボア・ハンコック", nameEn: "Hancock Boa", gender: "女性", monthDay: null, birthEra: null, kind: "unset", note: "客演のため原作優先。未設定" },
]

/** 人物台帳外の物語登場者（WikiローカルIDに対応。edutext wiki-supplemental.json 参照） */
export const SLIME_WOMAN_PROFILE: CanonCharacterProfile = {
  cid: "W0003",
  nameJa: "スライム・ウーマン",
  nameEn: "Slime Woman",
  gender: "女性",
  monthDay: null,
  birthEra: null,
  kind: "unset",
  note: "高次元生命体（E340出現）・人物台帳外",
}

const CANON_BY_ID = new Map<string, CanonCharacterProfile>(
  CANON_CHARACTERS.map((p) => [p.cid, p])
)

/** ストーリー relatedEntries の表示名 → 正典人物IDの対応 */
const STORY_PROFILE_IDS: Record<string, string[]> = {
  アイリス: ["C014"],
  Diana: ["C095"],
  "Kate Claudia": ["C003"],
  "Lily Steiner": ["C005"],
  "レイラ・ヴィレル・ノヴァ": ["C001"],
  "カステリア・グレンヴェルト": ["C075"],
  "シトラ・セレス": ["C070"],
  ミュー: ["C010"],
  Jen: ["C009"],
  "Tina/Gue": ["C013", "C012"],
  "アルファ・ケイン": ["C100"],
  "セリア・ドミニクス": ["C102"],
  弦太郎: ["C008"],
  ジュン: ["C011"],
  "Kate Patton": ["C004"],
  "Lillie Ardent": ["C006"],
  "ミナ・エウレカ・エルンスト": ["C002"],
  "Ninny Offenbach": ["C007"],
}

/** ストーリーに紐づく人物の正典プロフィール（性別・誕生日）を返す */
export function getProfilesForEntry(entryName: string): CanonCharacterProfile[] {
  if (entryName === "Slime_Woman") return [SLIME_WOMAN_PROFILE]
  const ids = STORY_PROFILE_IDS[entryName]
  if (!ids) return []
  return ids
    .map((id) => CANON_BY_ID.get(id))
    .filter((p): p is CanonCharacterProfile => Boolean(p))
}

const MONTHS_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const

/** "07-07" → "7月7日" / "Jul 7" */
export function formatMonthDay(monthDay: string, lang: "ja" | "en"): string {
  const [m, d] = monthDay.split("-")
  const mi = Number(m)
  const di = Number(d)
  if (!mi || !di || mi < 1 || mi > 12) return monthDay
  return lang === "ja" ? `${mi}月${di}日` : `${MONTHS_EN[mi - 1] ?? monthDay} ${di}`
}

/** 性別ラベル: ja「女性 / 男性 / —」 en "Female / Male / —" */
export function genderLabel(gender: CanonGender, lang: "ja" | "en"): string {
  if (gender === "不明") return "—"
  return lang === "ja" ? gender : gender === "女性" ? "Female" : "Male"
}
