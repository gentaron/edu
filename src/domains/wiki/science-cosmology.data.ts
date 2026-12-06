import type { WikiId, WikiEntry } from "@/types"

/* ═════════════════════════════════════════════════════════════
   Genesis Vault 科学用語大全 — 宇宙論 / 量子重力 / アンプリチュヘドロン /
   超弦理論 / ブラックホール
   1用語 = 1エントリ。すべて人物・生命体ではなく概念・理論・現象であり、
   related で相互接続する。
   ═════════════════════════════════════════════════════════════ */

export const WIKI_SCIENCE_COSMOLOGY = [
  /* ── 宇宙論 ── */
  {
    id: "sci-ビッグバン宇宙論" as WikiId,
    name: "ビッグバン宇宙論",
    nameEn: "Big Bang cosmology",
    category: "科学",
    subCategory: "宇宙論",
    entityType: "理論",
    description:
      "現代宇宙論の標準的枠組みで、宇宙は約138億年前、極高温・極高密度の状態から膨張を始めたとする理論。観測的支柱は三本あり、銀河の後退を示すハッブルの法則（宇宙膨張の直接証拠）、約2.7 Kの黒体放射として観測される宇宙マイクロ波背景放射、そして水素約75%・ヘリウム約25%という元素存在比を正確に再現する原始核合成である。一般相対性理論と「宇宙はどの方向にも均質」という宇宙原理を組み合わせたフリードマン方程式が理論的骨格を与え、1998年の遠方超新星観測により膨張が減速ではなく加速していることが判明した。重要なのは、ビッグバンが時空そのものの「爆発」であり、空のある一点で起きたのではなく空間全体が一斉に膨張したという点である。初期宇宙の直接の窓である宇宙マイクロ波背景放射、加速膨張の起源であるダークエネルギー問題と結びつき、宇宙論研究全体の土台となっている。",
    descriptionEn:
      "The standard framework of modern cosmology: the universe began expanding about 13.8 billion years ago from an extremely hot, dense state. Its three observational pillars are Hubble's law of galactic recession, the cosmic microwave background seen as a ~2.7 K blackbody, and primordial nucleosynthesis reproducing the ~75% hydrogen / ~25% helium abundances. General relativity plus the cosmological principle yields the Friedmann equations, and distant supernovae showed in 1998 that the expansion is accelerating. The Big Bang was an expansion of space itself, not an explosion at a point within pre-existing space.",
    related: ["sci-宇宙マイクロ波背景放射", "sci-ダークエネルギー", "sci-ラムダCDMモデル", "sci-宇宙インフレーション理論"],
  },
  {
    id: "sci-宇宙インフレーション理論" as WikiId,
    name: "宇宙インフレーション理論",
    nameEn: "Cosmic inflation",
    category: "科学",
    subCategory: "宇宙論",
    entityType: "理論",
    description:
      "ビッグバン直後の一瞬（約10^-35秒程度）、宇宙が指数関数的に急膨張したとする理論（1980年代、アラン・グースらが提唱）。この間に宇宙は10^26倍以上に引き伸ばされ、初期の曲率や温度むらが均されて「なぜ宇宙はこれほど均質で空間的に平坦なのか」を説明する。さらにインフレーション中の量子ゆらぎが重力で増幅されて銀河や銀河団の「種」になり、その予言——ゆらぎのスペクトルがほぼスケール不変でほぼガウス的——は宇宙マイクロ波背景放射の精密観測によって裏付けられた。駆動源とされる「インフレトン場」の正体は未解決で、インフレーションが残す一次重力波によるBモード偏光の検出は次世代観測の最重要目標の一つ。エターナルインフレーションやマルチバース論への拡張は、理論の検証可能性を巡る活発な議論を呼んでいる。",
    descriptionEn:
      "The theory that the very early universe underwent a brief exponential expansion (proposed by Alan Guth and others in the 1980s), stretching space by at least a factor of 10^26 and smoothing curvature and inhomogeneities. Quantum fluctuations during inflation, amplified by gravity, seeded galaxies and clusters, and their nearly scale-invariant, nearly Gaussian spectrum matches CMB observations. The identity of the inflaton field is unknown, and detection of primordial B-mode polarization is a key goal of next-generation surveys.",
    related: ["sci-ビッグバン宇宙論", "sci-宇宙マイクロ波背景放射", "sci-ラムダCDMモデル"],
  },
  {
    id: "sci-宇宙マイクロ波背景放射" as WikiId,
    name: "宇宙マイクロ波背景放射",
    nameEn: "Cosmic microwave background (CMB)",
    category: "科学",
    subCategory: "宇宙論",
    entityType: "観測・実験",
    description:
      "ビッグバン約38万年後、電子と陽子が結合して宇宙が電磁波に対して透明になった「再結合」の時代に放たれた光が、宇宙膨張による赤方偏移でマイクロ波領域まで冷えた熱的残照。温度は約2.725 Kで、10万分の1オーダーの微細な温度むらが銀河形成の種である。COBEがゆらぎの存在を検出し、WMAPとPlanckが高分解能化して宇宙論パラメータを数パーセントの精度で決定した。ゆらぎの角度分布に現れる音響ピークの位置から空間曲率がほぼ平坦であること、バリオン密度やダークマター密度が分かるなど、現代宇宙論の精密測定器の中核をなす。偏光（Eモード・Bモード）観測はインフレーションの一次重力波検証と重力レンズ効果の地図作成へと展開中であり、大規模構造観測（銀河サーベイ）とのクロス相関で宇宙論の整合性をさらに高めている。",
    descriptionEn:
      "Relic radiation released about 380,000 years after the Big Bang when the universe became transparent, now cooled to ~2.725 K in the microwave band. Its temperature anisotropies at the 10^-5 level are the seeds of galaxies. COBE detected the fluctuations; WMAP and Planck pinned down cosmological parameters to percent level, with acoustic peak positions revealing near-flat geometry and precise matter densities. Polarization studies target primordial B-modes from inflation and CMB lensing.",
    related: ["sci-ビッグバン宇宙論", "sci-宇宙インフレーション理論", "sci-ラムダCDMモデル", "sci-ダークマター"],
  },
  {
    id: "sci-ラムダCDMモデル" as WikiId,
    name: "ラムダCDMモデル",
    nameEn: "Lambda-CDM model",
    category: "科学",
    subCategory: "宇宙論",
    entityType: "理論",
    description:
      "現在の標準宇宙モデル。宇宙のエネルギー収支を、約5%の通常物質（バリオン）、約27%のダークマター（Cold Dark Matter）、約68%のダークエネルギー（宇宙定数Λ）に分解する。わずか六つの基本パラメータ（ハッブル定数、バリオン密度、ダークマター密度、ゆらぎ振幅、スペクトル指数、再電離光学的深さ）で、宇宙マイクロ波背景放射・超新星・銀河大規模構造という独立した観測を同時に整合的に記述する驚異的な成功を収めている。一方で深刻な緊張も抱える。初期宇宙と局所測定で得られるハッブル定数が有意に食い違う「ハッブルテンション」、そして量子場理論が予言する真空エネルギーと観測値の間の120桁の不一致（宇宙定数問題）である。構成要素の正体が未同定のまま「パラメータで書かれた模型」であることこそ、次世代の物理学が攻めるべき最前線である。",
    descriptionEn:
      "The standard cosmological model: ~5% baryonic matter, ~27% cold dark matter, and ~68% dark energy (a cosmological constant). Six basic parameters consistently describe CMB, supernovae and galaxy surveys with remarkable precision. Yet it carries deep tensions: the Hubble tension between early- and late-universe measurements of H0, and the 120-orders-of-magnitude mismatch between theoretical vacuum energy and the observed cosmological constant. Its components remain unidentified — precisely why it defines the frontier of physics.",
    related: ["sci-ダークエネルギー", "sci-ダークマター", "sci-宇宙マイクロ波背景放射", "sci-ビッグバン宇宙論"],
  },
  {
    id: "sci-ダークエネルギー" as WikiId,
    name: "ダークエネルギー",
    nameEn: "Dark energy",
    category: "科学",
    subCategory: "宇宙論",
    entityType: "概念",
    description:
      "宇宙の加速膨張を駆動するとされる未知のエネルギー成分。最も単純な候補は、アインシュタインが静的宇宙のために導入し後に「生涯最大の過ち」と呼んだ宇宙定数Λで、真空そのものが持つエネルギー密度として振る舞う。負の圧力を持つ流体として描かれ、物質の密度が希釈されるのに対してほぼ一定に保たれるため、宇宙の遠未来を支配する。ラムダCDMモデルによれば宇宙の約68%を占める。しかし量子場理論が予言する真空エネルギーとの120桁の不一致（宇宙定数問題）は現代物理学最大の未解決問題であり、DESI（ダークエネルギー分光装置）などの次世代観測は状態方程式 w(z) を精密測定して「Λは本当に定数か」を試している。クインテッセンス（動的場）、修正重力、観測選択効果の見直しなど代替理論が競合する、宇宙論の最重要研究課題である。",
    descriptionEn:
      "The unknown energy component driving the accelerated expansion of the universe. The simplest candidate is the cosmological constant, behaving as vacuum energy with negative pressure, constituting about 68% of the universe in the Lambda-CDM model. The 120-orders-of-magnitude mismatch with quantum-field predictions of vacuum energy (the cosmological constant problem) is the deepest unsolved puzzle in physics; DESI and other surveys are measuring the equation of state w(z) to test whether the cosmological constant is truly constant.",
    related: ["sci-ラムダCDMモデル", "sci-ビッグバン宇宙論", "sci-宇宙マイクロ波背景放射"],
  },
  {
    id: "sci-ホログラフィック原理" as WikiId,
    name: "ホログラフィック原理",
    nameEn: "Holographic principle",
    category: "科学",
    subCategory: "宇宙論",
    entityType: "概念",
    description:
      "「ある領域内の物理は、その境界面上の理論で完全に記述できる」という量子重力への深い洞察。出発点は、ブラックホールエントロピーが体積ではなく事象の地平線の面積に比例するという発見（ベッケンシュタイン・ホーキングの公式）であり、情報の最大容量が面積に比例するという逆説的な結論を導く。AdS/CFT対応（マルダセナ、1997年）はその具体的実例で、重力を含む高次元の反ド・ジッター空間の物理が、低次元の境界上の共形場理論と完全に等価になることを示した。時空そのものが境界の量子理論から「浮かび上がる」創発的構造かもしれないという発想は、量子もつれと幾何を結ぶ研究（もつれエントロピーと曲率の関係、Ryu-Takayanagi公式）へ発展し、量子重力研究の中心的パラダイムとなっている。ラムダCDMモデルが記述するわれわれの宇宙がどうホログラフィックに書けるかは、ホットな研究課題である。",
    descriptionEn:
      "The insight that physics inside a region can be fully described by a theory on its boundary. It originates from black-hole entropy being proportional to horizon area rather than volume. AdS/CFT correspondence (Maldacena, 1997) is its concrete realization: gravity in a higher-dimensional AdS space equals a conformal field theory on the boundary. Spacetime itself may be emergent from boundary quantum information, linking entanglement entropy with geometry and making holography the central paradigm of quantum gravity.",
    related: ["sci-ブラックホールエントロピー", "sci-AdS-CFT対応", "sci-超弦理論", "sci-ブラックホール情報パラドックス"],
  },

  /* ── 量子重力 ── */
  {
    id: "sci-量子重力理論" as WikiId,
    name: "量子重力理論",
    nameEn: "Quantum gravity",
    category: "科学",
    subCategory: "量子重力",
    entityType: "分野",
    description:
      "一般相対性理論（重力と時空の古典理論）と量子力学を単一の枠組みに統合しようとする物理学の最終目標の一つ。ブラックホール内部の特異点や宇宙の初期など、両理論が同時に不可欠になる状況では現在の物理は破綻し、矛盾なく記述できる理論が必須である。主な候補は超弦理論（時空の幾何を弦の量子振動として導く）とループ量子重力（時空幾何そのものを量子化する）であり、ほかに漸近的安全性、因果ダイナミカル三角分割、非可換幾何なども探索されている。直接実験はプランクスケール（約10^-35 m）の極端な困難さを伴うが、ブラックホール情報問題、宇宙の初期条件、ホログラフィック原理といった理論的検証場が前進を支えている。「重力を量子化すると時間とは何か」という根源的問いへの答えが期待される分野である。",
    descriptionEn:
      "The endeavor to unify general relativity with quantum mechanics. Where both are essential — inside black holes, at the Big Bang — current physics breaks down. Main candidates are string theory (quantizing the modes of strings) and loop quantum gravity (quantizing spacetime geometry itself), alongside asymptotic safety, causal dynamical triangulations and noncommutative geometry. Direct experiments are forbiddingly hard at the Planck scale (~10^-35 m), but black-hole information, early-universe cosmology and holography provide theoretical testing grounds.",
    related: ["sci-超弦理論", "sci-ループ量子重力理論", "sci-ホログラフィック原理", "sci-重力子", "sci-特異点"],
  },
  {
    id: "sci-ループ量子重力理論" as WikiId,
    name: "ループ量子重力理論",
    nameEn: "Loop quantum gravity",
    category: "科学",
    subCategory: "量子重力",
    entityType: "理論",
    description:
      "時空の幾何そのものを量子化する量子重力アプローチ。弦を前提とせず、一般相対性理論をゲージ理論の形式で書き直し、 Wilson ループ変数で幾何を展開する。結果として得られるスピンネットワークは、面積や体積が離散的な値しか取れないことを示唆し、空間の最小粒（プランク長オーダー）という量子幾何を与える。この離散性から、ビッグバンがビッグバウンス（収縮が反転し再膨張する）へ置き換わるループ量子宇宙論が導かれる。背景独立性を設計段階から保つ理論構成が美点である一方、ローレンツ不変性の回復、重力子との接続、動的な散乱過程の定式化など、解決すべき課題が残る。超弦理論と対をなす量子重力の主要候補である。",
    descriptionEn:
      "An approach to quantum gravity that quantizes spacetime geometry itself. Rewriting general relativity as a gauge theory in Wilson-loop variables yields spin networks, implying discrete spectra for area and volume — a granular quantum geometry near the Planck length. Loop quantum cosmology replaces the Big Bang with a Big Bounce. It maintains background independence by construction, while recovering Lorentz invariance, gravitons and dynamics remain open challenges.",
    related: ["sci-量子重力理論", "sci-スピンネットワーク", "sci-超弦理論", "sci-特異点"],
  },
  {
    id: "sci-スピンネットワーク" as WikiId,
    name: "スピンネットワーク",
    nameEn: "Spin network",
    category: "科学",
    subCategory: "量子重力",
    entityType: "現象・構造",
    description:
      "ループ量子重力で量子化された幾何の状態を表すグラフ構造。頂点と辺からなり、辺には角運動量量子数（スピン）のラベル、頂点には SU(2) 不変量であるインターツィイナーが割り当てられる。辺は量子化された面積要素、頂点は量子化された体積要素に対応し、ネットワーク全体が「量子化された空間の一断面」を表す。時間発展を含めるとスピンフォームへ拡張され、時空の量子ヒストリーを与える。幾何そのものがグラフとして創発するという描像は、量子情報論のテンソルネットワークやホログラフィック原理の幾何とも深く共鳴し、離散幾何・組合せ論・表現論との交流が盛んな研究領域である。",
    descriptionEn:
      "The graph structure representing quantum geometry states in loop quantum gravity. Edges carry spin labels corresponding to quantized area elements; vertices carry intertwiners corresponding to quantized volume elements. Its time evolution, spin foam, gives quantum histories of spacetime. The picture that geometry itself emerges from a graph resonates with tensor networks in quantum information theory and with holography.",
    related: ["sci-ループ量子重力理論", "sci-ホログラフィック原理", "sci-量子重力理論"],
  },
  {
    id: "sci-背景独立性" as WikiId,
    name: "背景独立性",
    nameEn: "Background independence",
    category: "科学",
    subCategory: "量子重力",
    entityType: "概念",
    description:
      「時空の構造を固定した舞台（背景）の上で物理を記述する」のではなく、時空幾何そのものが理論の動的変数であるべきだという要求。一般相対性理論の中核的特徴であり、量子重力理論が満たすべき重要な性質とみなされている。ループ量子重力は設計段階から背景独立性を保つ。一方、超弦理論の標準的な定式化は固定背景上の弦の伝播から出発するため背景独立性の回復が課題であったが、AdS/CFT対応が「背景を指定しない境界理論から重力を導く」形で一つの解決例を与えた。「物理法則は時空に書かれるのではなく、時空を自ら生み出す」という発想の転換を表す、量子重力の指導原理的概念である。",
    descriptionEn:
      "The requirement that spacetime geometry itself be a dynamical variable rather than a fixed stage, inherited from general relativity and expected of quantum gravity. Loop quantum gravity maintains it by construction; standard string theory starts from strings on a fixed background, and AdS/CFT offers a resolution by deriving gravity from a boundary theory defined without a spacetime bulk.",
    related: ["sci-量子重力理論", "sci-ループ量子重力理論", "sci-AdS-CFT対応"],
  },
  {
    id: "sci-重力子" as WikiId,
    name: "重力子",
    nameEn: "Graviton",
    category: "科学",
    subCategory: "量子重力",
    entityType: "概念",
    description:
      "重力の量子的存在と考えられる粒子。電磁力の量子が光子であるように、重力波（時空の波動）を量子化すると自旋2・質量ゼロ・光速で伝播する量子＝重力子が現れる。摂動的な量子重力では重力子を入れたファインマン図が高エネルギーで発散し、これが量子重力が通常の量子場理論として書けない理由である。重力子そのものの直接検出は原理的に極めて困難（単一重力子の検出には銀河系規模の検出器が必要と見積もられる）だが、重力波天文学により古典的な重力波は実測され、量子重力子の存在は強く支持されている。超弦理論では閉じた弦の最低励起が自然に重力子として現れる点が大きな強みであり、量子重力理論の中心的概念である。",
    descriptionEn:
      "The hypothetical quantum of gravitation: quantizing gravitational waves yields a spin-2, massless particle traveling at light speed. Perturbative gravity with gravitons diverges at high energy — the reason quantum gravity is not an ordinary quantum field theory. A single graviton would be practically undetectable, yet classical gravitational waves are now observed, and in string theory the graviton appears automatically as the lowest mode of a closed string.",
    related: ["sci-量子重力理論", "sci-超弦理論", "sci-重力波望遠鏡"],
  },

  /* ── アンプリチュヘドロン ── */
  {
    id: "sci-アンプリチュヘドロン" as WikiId,
    name: "アンプリチュヘドロン",
    nameEn: "Amplituhedron",
    category: "科学",
    subCategory: "アンプリチュヘドロン",
    entityType: "現象・構造",
    description:
      "素粒子の散乱確率（散乱振幅）を、ファインマン図の無限和によらず、幾何学的対象「アンプリチュヘドロン」の体積として一挙に計算する新しい枠組み（2013年、アーカニ・ハミッド・トラスコフ）。名前は amplitudo（振幅）と hedron（多面体）に由来する。N=4超対称ヤンミルズ理論で厳密に構成されており、局所性とユニタリティという量子理論の基本原理が幾何から「結果」として浮かび上がる点が革命的である。時空の中の点過程というファインマン図の前提を棄て、散乱を高次元の正性幾何の体積問題へ変える発想は、量子場理論の再構築と「時空は基本的か」という問いへの挑戦として注目されている。散乱振幅研究・正性幾何・トロピカル幾何との接続が研究の中心であり、一般の量子場理論への拡張が最大の目標である。",
    descriptionEn:
      "A geometric object whose volume directly gives particle scattering amplitudes, bypassing the infinite sum of Feynman diagrams (Arkani-Hamed and Trnka, 2013). Constructed rigorously in N=4 supersymmetric Yang-Mills theory, it reveals locality and unitarity as consequences of geometry. By replacing spacetime point-particle processes with volume problems in positive geometry, it reframes quantum field theory and challenges the fundamentality of spacetime.",
    related: ["sci-散乱振幅", "sci-N=4超対称ヤンミルズ理論", "sci-正性幾何", "sci-素粒子標準模型"],
  },
  {
    id: "sci-散乱振幅" as WikiId,
    name: "散乱振幅",
    nameEn: "Scattering amplitude",
    category: "科学",
    subCategory: "アンプリチュヘドロン",
    entityType: "方法・指標",
    description:
      "素粒子実験で「衝突した粒子がどの粒子に、どの確率で、どの方向へ飛び出すか」を決定する複素数値の関数。量子場理論の観測可能な核心であり、加速器の実験結果と理論を結ぶ橋である。ファインマン図展開は直観的だが高次摂動で項数が爆発する（数千〜数万図）ため、現代ではユニタリティ法、BCFW再帰公式、幾何・代数的構造を用いた直接構成が主流になりつつある。散乱振幅の対称性・特異点構造・正性を調べる「振幅研究」は独立した研究分野として発展し、アンプリチュヘドロン、クラスターアルジェブラ、弦理論のワールドシート、さらに重力波の波形計算まで接続する、素粒子論の最前線である。",
    descriptionEn:
      "The complex-valued function determining the probabilities and directions of particles emerging from a collision — the observable core of quantum field theory linking accelerators to theory. Feynman diagrams become explosively numerous at higher orders, so modern amplitude methods (unitarity cuts, BCFW recursion, geometric structures) construct amplitudes directly. The amplitudes program connects the amplituhedron, cluster algebras, string worldsheets and even gravitational-wave waveform calculations.",
    related: ["sci-アンプリチュヘドロン", "sci-素粒子標準模型", "sci-正性幾何"],
  },
  {
    id: "sci-正性幾何" as WikiId,
    name: "正性幾何",
    nameEn: "Positive geometry",
    category: "科学",
    subCategory: "アンプリチュヘドロン",
    entityType: "概念",
    description:
      「すべての座標が正」または特定の不等式を満たすという条件で定義される幾何空間の総称（正グラスマン多様体、正トロピカル幾何など）。アンプリチュヘドロンはその一種であり、散乱振幅が正性空間の体積として現れる。不等式で定義される境界構造（ファセット）が、物理的な極（粒子の on-shell 状態）や因子化チャネルに対応する。組合せ論、多対数、ホッジ理論など純粋数学との交流が活発で、「物理法則は不等式で定義された幾何の上で自動的に立ち上がる」可能性を探る、21世紀の数学物理の最前線の一つである。クラスターアルジェブラとの同型性（N=4 SYMの振幅）は数学側でも大きな話題となった。",
    descriptionEn:
      "Geometric spaces defined by positivity conditions — inequalities on coordinates (positive Grassmannian, positive tropical geometry). The amplituhedron is one instance, with scattering amplitudes appearing as volumes, and boundary facets corresponding to physical poles and factorization channels. Its deep ties to cluster algebras, polylogarithms and Hodge theory make it a frontier of 21st-century mathematical physics.",
    related: ["sci-アンプリチュヘドロン", "sci-散乱振幅", "sci-N=4超対称ヤンミルズ理論"],
  },
  {
    id: "sci-N=4超対称ヤンミルズ理論" as WikiId,
    name: "N=4超対称ヤンミルズ理論",
    nameEn: "N=4 supersymmetric Yang-Mills theory",
    category: "科学",
    subCategory: "アンプリチュヘドロン",
    entityType: "理論",
    description:
      "4次元時空で最大量の超対称性（N=4）を持つゲージ理論。物理的に実在する理論ではないが（超対称パートナーが観測されていないため）、「量子場理論の理論的実験室」として散乱振幅・可積分性・AdS/CFT対応の研究で中心的役割を果たす。対称性が最大限に強いため計算が劇的に単純化され、アンプリチュヘドロンや全ループ精度の振幅公式など、一般の量子場理論では見えない構造が露わになる。ベータ関数がゼロで結合定数が走らない共形不変性も特徴で、強結合と弱結合を双対性で結ぶ「精度の物理学」の試験台である。アンプリチュヘドロン研究の母体であり、弦理論・数学物理双方に影響を与える理論である。",
    descriptionEn:
      "A gauge theory in four dimensions with maximal supersymmetry (N=4). Though not realized in nature, it serves as the theoretical laboratory of quantum field theory: maximal symmetry dramatically simplifies calculations, exposing structures like the amplituhedron and all-loop amplitude formulas. Its vanishing beta function (conformal invariance) makes it the testbed of precision dualities between strong and weak coupling.",
    related: ["sci-アンプリチュヘドロン", "sci-AdS-CFT対応", "sci-超対称性", "sci-散乱振幅"],
  },

  /* ── 超弦理論 ── */
  {
    id: "sci-超弦理論" as WikiId,
    name: "超弦理論",
    nameEn: "Superstring theory",
    category: "科学",
    subCategory: "超弦理論",
    entityType: "理論",
    description:
      "粒子を点ではなく「弦」の微小な振動とみなす、重力を含む統一理論の候補。弦の固有振動モードそれぞれが異なる粒子に対応し、必ず自旋2の無質量モード＝重力子が含まれるため、量子重力が「自動的に」含まれる。閉じた弦が重力を、開いた弦がゲージ力を担うとされ、10次元時空を前提とし、余剰次元はコンパクト化で隠される。ファインマン図が「弦の分裂・合体」で滑らかに置き換わるため摂動論が発散しない強みを持つ。5つの超弦理論がM理論によって統一的に理解されることが双対性ネットワークから明らかになった。一方で、背景の選択肢が膨大な「弦ランドスケープ」問題、現実の粒子や定数との具体的対応、実験的検証可能性が未解決の課題であり、それでも数学（ミラー対称性・トポロジー・表現論）への影響は甚大で、量子重力の最有力候補であり続けている。",
    descriptionEn:
      "A candidate unified theory treating particles as vibrational modes of strings. Each mode corresponds to a particle, and the massless spin-2 mode is always a graviton — quantum gravity is automatic. Closed strings carry gravity, open strings gauge forces, in ten dimensions with extra dimensions compactified. String interactions smooth out divergences, and the five string theories are unified by M-theory through duality. Landscape choices, contact with observed particles and testability remain open questions, yet its mathematical impact is immense.",
    related: ["sci-M理論", "sci-重力子", "sci-余次元のコンパクト化", "sci-AdS-CFT対応", "sci-量子重力理論"],
  },
  {
    id: "sci-M理論" as WikiId,
    name: "M理論",
    nameEn: "M-theory",
    category: "科学",
    subCategory: "超弦理論",
    entityType: "理論",
    description:
      "5つの超弦理論を統合するとされる11次元の理論（1995年、ウィッテンらがその存在を論証）。タイプIIA弦理論の強結合極限が11次元の理論に写り、そこにはM2ブレーン・M5ブレーンという膜（ブレーン）の存在が示唆される。文字 M の意味は Membrane、Mystery、Magic など諸説あり、意図的に定義を保留された名前である。11次元超重力、行列模型、AdS/CFTのブレーン描写など複数のアプローチから同一の構造が浮かび上がることが「存在」の強い証拠とされる。しかし非摂動的な完全な定式化（「M理論の方程式」）はまだ書かれておらず、弦理論研究の最大の未踏峰である。ブレーン宇宙論やホログラフィーへの応用も展開中であり、超弦理論と一体で理解されるべき理論である。",
    descriptionEn:
      "The proposed 11-dimensional theory unifying the five string theories (Witten, 1995). The strong-coupling limit of type IIA string theory maps to an 11-dimensional theory containing M2 and M5 branes. The meaning of 'M' is deliberately left open. Matrix models, 11-dimensional supergravity and brane descriptions all point to the same structure, but a complete non-perturbative formulation — the equations of M-theory — has not yet been written.",
    related: ["sci-超弦理論", "sci-AdS-CFT対応", "sci-余次元のコンパクト化"],
  },
  {
    id: "sci-AdS-CFT対応" as WikiId,
    name: "AdS/CFT対応",
    nameEn: "AdS/CFT correspondence",
    category: "科学",
    subCategory: "超弦理論",
    entityType: "理論",
    description:
      "反ド・ジッター空間（負の宇宙定数を持つ時空）内の重力理論と、その境界上の共形場理論が完全に等価であるという双対性（1997年、マルダセナ）。Dブレーンの低エネルギー物理から導かれた。重力を含む高次元の量子重力が、重力を含まない量子場理論で定義できるため、量子重力の定義そのものを与えるホログラフィック原理の具体的実例として最も精密に研究されている。応用は広く、クォーク・グルーオンプラズマの粘性（強結合QCDの双対記述）、奇妙な金属や高温超伝導の凝縮系物理、量子情報（もつれエントロピーと幾何の関係、Ryu-Takayanagi公式）に及ぶ。「境界の理論から内部の時空が創発する」という描像は、時空の本質が量子情報かもしれないという現代的洞察の源泉であり、背景独立性の実現例としても重要である。",
    descriptionEn:
      "The duality (Maldacena, 1997) equating gravity in anti-de Sitter space with a conformal field theory on its boundary, derived from D-brane physics. It defines quantum gravity holographically and is studied most precisely among such dualities. Applications span quark-gluon plasma viscosities, strongly correlated condensed matter, and quantum information (entanglement entropy and the Ryu-Takayanagi formula). It shows spacetime emerging from boundary theory — a cornerstone of modern quantum gravity.",
    related: ["sci-ホログラフィック原理", "sci-超弦理論", "sci-N=4超対称ヤンミルズ理論", "sci-背景独立性"],
  },
  {
    id: "sci-余次元のコンパクト化" as WikiId,
    name: "余次元のコンパクト化",
    nameEn: "Compactification",
    category: "科学",
    subCategory: "超弦理論",
    entityType: "概念",
    description:
      "超弦理論やM理論が10〜11次元を要求するのに対し、観測される宇宙は3+1次元であるため、余剰次元を小さく「折りたたまれた」空間に巻き取る仕組み。余剰次元の幾何（カラビ・ヤウ多様体など）の選択が、残る4次元で見える粒子の種類・質量・相互作用を決定するため、「幾何が物理学を決める」極めて数学的な構造になる。この研究から生まれたミラー対称性（異なるカラビ・ヤウ多様体が同じ物理を与える対応）は純粋数学の大発見となった。コンパクト化の選択肢が膨大にある「弦ランドスケープ」問題は、なぜこの宇宙の定数がこの値なのかという根源的問い（アントロピック原理か、動的機構か）に接続する、超弦理論の中心的課題である。",
    descriptionEn:
      "The mechanism by which extra dimensions of string/M-theory are curled up into tiny compact spaces. The geometry of the compactification (e.g. Calabi-Yau manifolds) determines the particle content, masses and interactions of the remaining four dimensions. Mirror symmetry, a major mathematical discovery, arose from this study. The vast number of possible compactifications — the string landscape — raises deep questions about why our constants take their observed values.",
    related: ["sci-超弦理論", "sci-M理論", "sci-超対称性"],
  },
  {
    id: "sci-超対称性" as WikiId,
    name: "超対称性",
    nameEn: "Supersymmetry",
    category: "科学",
    subCategory: "超弦理論",
    entityType: "概念",
    description:
      "ボソン（力を運ぶ粒子）とフェルミオン（物質を構成する粒子）を互いに変換する、時空対称性を拡張した仮説的対称性。各粒子に「超対称パートナー」（光子とフォティーノ、電子とセレクトロンなど）を対応させる。数学的にはコルマン・マンドゥラム代数により、相対論的量子場理論が持ちうる最大の対称性として特徴づけられ、高エネルギー発散を劇的に緩和する性質を持つ。ヒッグス質量の自然性問題の解決策としてLHCで集中的に探索されたが、現時点で超対称パートナーは発見されていない。それでも理論構成の道具（N=4超対称ヤンミルズ理論）、超弦理論の必須要素、数学（表現論・指数定理・ミラー対称性）への寄与として、基礎物理で中心的重要性を保つ概念である。",
    descriptionEn:
      "A hypothetical symmetry transforming bosons into fermions and vice versa, assigning each particle a superpartner. Mathematically the largest possible spacetime symmetry of relativistic quantum field theory (the Coleman-Mandula extension), it tames high-energy divergences. Sought intensively at the LHC as a solution to naturalness, no superpartners have been found; it remains central as a theoretical tool, a prerequisite of string theory and a rich source of mathematics.",
    related: ["sci-N=4超対称ヤンミルズ理論", "sci-超弦理論", "sci-素粒子標準模型"],
  },

  /* ── ブラックホール ── */
  {
    id: "sci-事象の地平線" as WikiId,
    name: "事象の地平線",
    nameEn: "Event horizon",
    category: "科学",
    subCategory: "ブラックホール",
    entityType: "現象・構造",
    description:
      "ブラックホールの境界で、「内側で起きた出来事は外部宇宙に決して影響を与えない」という因果の膜。半径はシュヴァルツシルト半径 r_s = 2GM/c^2 で与えられ、質量だけで決まる単純さを持つ（「ブラックホールに髪はない」）。光速で飛んでも外へ届かないため、外部の観測者にとっては「何も起こらない面」として振る舞い、落ちる側は局所的には何も異変を感じないまま通り抜ける（一般相対性理論の予言）。動径方向と時間方向の役割が入れ替わる特異な幾何であり、ホーキング放射や情報パラドックスの舞台となる。イベントホライズンテレスコープによるM87*と銀河中心ブラックホールSgr A*の影の撮影で、地平線近傍の実像が初めて得られた。ブラックホール物理の最も基本的な構造である。",
    descriptionEn:
      "The boundary of a black hole: the causal membrane beyond which events cannot influence the outside universe. Its radius is the Schwarzschild radius r_s = 2GM/c^2 — a striking simplicity ('no hair'). Locally nothing special is felt when crossing, yet radially and temporally the roles of space and time interchange. The Event Horizon Telescope imaged the shadows of M87* and Sgr A*, the first direct portraits of horizon-scale physics.",
    related: ["sci-ブラックホール情報パラドックス", "sci-ホーキング放射", "sci-イベントホライズンテレスコープ", "sci-重力崩壊"],
  },
  {
    id: "sci-特異点" as WikiId,
    name: "特異点",
    nameEn: "Singularity",
    category: "科学",
    subCategory: "ブラックホール",
    entityType: "現象・構造",
    description:
      "一般相対性理論の方程式が物理的に意味を失う点。ブラックホール中心では物質密度と時空曲率が無限大に発散すると予測され、ペンローズの特異点定理により、摂動や対称性の仮定によらず一般的に起こることが証明された。宇宙創成期にも同様の初期特異点が存在する。特異点は「物理法則の破綻」であり「新たな物理の入口」である——そこでは量子重力効果が支配的になると考えられ、重力を量子化した完全な理論が特異点を解消する（例: ループ量子重力ではビッグバウンス）と期待される。特異点が事象の地平線に覆われて外部から見えないという宇宙検閲仮説は、時空の因果構造を守る自然の防御機構として議論されており、量子重力理論の最重要の試金石である。",
    descriptionEn:
      "The point where general relativity loses physical meaning: density and curvature diverge at a black hole's center, guaranteed generally by the Penrose singularity theorem, and at the Big Bang. Singularities mark the breakdown of known physics where quantum gravity should take over — e.g. loop quantum gravity replaces the Big Bang with a bounce. The cosmic censorship conjecture holds that singularities stay hidden behind horizons.",
    related: ["sci-量子重力理論", "sci-事象の地平線", "sci-ループ量子重力理論", "sci-重力崩壊"],
  },
  {
    id: "sci-ホーキング放射" as WikiId,
    name: "ホーキング放射",
    nameEn: "Hawking radiation",
    category: "科学",
    subCategory: "ブラックホール",
    entityType: "機構・効果",
    description:
      "ブラックホールが量子効果により微弱な熱放射を発する現象（1974年、スティーブン・ホーキング）。地平線近傍での量子場の揺らぎにより粒子対が生成され、一方だけが外へ逃げ、ブラックホールはエネルギーを失って蒸発していく。温度は質量に反比例し（太陽質量級ではほぼ絶対零度で実測不可能）、スペクトルはほぼ完全な黒体放射。古典的には「何も出ないはずのブラックホールが放射する」こと自体が、量子論と重力の融合が生む最初の具体的予言であり、量子重力理論の試金石である。蒸発の最終段階や、放射に情報が載るか否か（ブラックホール情報パラドックス）は現代物理の最重要問題であり、Bose-Einstein凝縮を用いたアナログ重力系での模擬実験も進行中である。",
    descriptionEn:
      "The faint thermal radiation emitted by black holes through quantum effects (Hawking, 1974): particle pairs form near the horizon, one escapes, and the black hole slowly evaporates. Its temperature is inversely proportional to mass with an almost perfect blackbody spectrum — unobservable for stellar-mass holes. As the first concrete prediction fusing quantum theory and gravity, it is the touchstone of quantum gravity, and whether it carries information defines the information paradox.",
    related: ["sci-ブラックホール情報パラドックス", "sci-ブラックホールエントロピー", "sci-事象の地平線"],
  },
  {
    id: "sci-ブラックホールエントロピー" as WikiId,
    name: "ブラックホールエントロピー",
    nameEn: "Black hole entropy",
    category: "科学",
    subCategory: "ブラックホール",
    entityType: "概念",
    description:
      "ブラックホールのエントロピーが事象の地平線の面積に比例するという法則（ベッケンシュタイン・ホーキング）。S = kc^3 A / (4Għ) で与えられ、熱力学第二法則との整合性から導かれた。この公式が意味するのは「体積ではなく面積が情報容量を決める」という逆説であり、ホログラフィック原理の直接的な起源である。超弦理論では、Dブレーンの状態数を数えることで極端なブラックホールでこの公式が正確に再現され、弦理論の大きな成功実績とされる。エントロピーの微視的起源（何がどのように数えられているのか）の完全な理解は、量子重力と「時空の創発的理解」への鍵であり、近年は島公式（island formula）により放射エントロピーの時間発展も計算されるようになった。",
    descriptionEn:
      "The law (Bekenstein-Hawking) that black hole entropy is proportional to horizon area, S = kc^3 A / (4Għ). It implies that information capacity scales with area, not volume — the direct origin of the holographic principle. String theory reproduces the formula exactly for extremal black holes by counting D-brane states. Understanding the microscopic origin of this entropy is a key to emergent spacetime, now extended by the island formula for radiation entropy.",
    related: ["sci-ホログラフィック原理", "sci-ホーキング放射", "sci-事象の地平線"],
  },
  {
    id: "sci-ブラックホール情報パラドックス" as WikiId,
    name: "ブラックホール情報パラドックス",
    nameEn: "Black hole information paradox",
    category: "科学",
    subCategory: "ブラックホール",
    entityType: "概念",
    description:
      "量子力学は「情報は失われない」（ユニタリティ）ことを要求するが、ブラックホールがホーキング放射で完全に蒸発すると、落ち込んだ物質の量子状態の情報が宇宙から消えてしまう——という量子力学と一般相対性理論の正面衝突（1976年、ホーキング提起）。ホーキングは当初情報喪失を主張したが、AdS/CFT対応などの証拠から情報は保存されるという側に2004年に降参した。近年は「情報は保存されるが機構は不明」という立場が主流になり、Page curveの再現、エントロピーの島公式、ER=EPR推測など、量子情報と時空幾何を結ぶ劇的な進展が続いている。解決は「時空の創発的理解」への扉とみなされており、量子重力研究の中心課題である。",
    descriptionEn:
      "Quantum mechanics demands unitarity — information is never lost — yet a black hole evaporating via Hawking radiation appears to erase the quantum state of everything that fell in (Hawking, 1976). Hawking conceded in 2004 that information is preserved, and recent breakthroughs reproduce the Page curve via the island formula and the ER=EPR conjecture, welding quantum information to spacetime geometry. Its resolution is seen as the doorway to emergent spacetime.",
    related: ["sci-ホーキング放射", "sci-AdS-CFT対応", "sci-ホログラフィック原理", "sci-事象の地平線"],
  },
  {
    id: "sci-重力崩壊" as WikiId,
    name: "重力崩壊",
    nameEn: "Gravitational collapse",
    category: "科学",
    subCategory: "ブラックホール",
    entityType: "現象・構造",
    description:
      "大質量星が核融合燃料を使い果たした後、自らの重力に抗えず内側へ潰れる過程。チャンドラセカール限界（約1.4太陽質量）を超えた白色矮星は電子縮退圧に勝てず、超新星爆発や中性子星への道を辿り、さらに重い恒星（トールマン・オッピェンハイマー・ヴォルコフ限界、約2〜3太陽質量）では中性子縮退圧も打ち勝てずブラックホールへ落ちる。圧力支持のあらゆる手段が尽きるため崩壊は不可逆で、数十ミリ秒の劇的な過程として超新星爆発・ガンマ線バースト・重力波（2015年のGW150914はブラックホール合体の重力波）として観測される。恒星進化の終着点であると同時に、重元素の合成と銀河の化学進化を駆動する重要なイベントであり、事象の地平線と特異点の誕生現場である。",
    descriptionEn:
      "The collapse of massive stars under their own gravity once fusion fuel is spent. White dwarfs exceeding the Chandrasekhar limit (~1.4 solar masses) cannot resist electron degeneracy pressure; stars above the TOV limit (~2-3 solar masses) collapse beyond neutron degeneracy into black holes. The irreversible, millisecond-scale process powers supernovae, gamma-ray bursts and gravitational waves (GW150914 was a black hole merger), forging heavy elements and birthing horizons.",
    related: ["sci-事象の地平線", "sci-重力波望遠鏡", "sci-特異点"],
  },
] as const satisfies readonly WikiEntry[]
