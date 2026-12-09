import type { WikiId, WikiEntry } from "@/types"

/* ═════════════════════════════════════════════════════════════
   Genesis Vault 科学用語大全 — 数学 / 数理物理 / カオス・複雑系
   ═════════════════════════════════════════════════════════════ */

export const WIKI_SCIENCE_MATH = [
  /* ── 数学 ── */
  {
    id: "sci-ガロア理論" as WikiId,
    name: "ガロア理論",
    nameEn: "Galois theory",
    category: "科学",
    subCategory: "数学",
    entityType: "理論",
    description:
      "「代数方程式が根の公式を持つかどうか」を、方程式の対称性（対称群）の構造で判定する理論（1830年頃、ガロア）。5次以上の一般方程式に解の公式が存在しない理由を初めて説明した。中心アイデアは「根の間の対称性を群として捉え、体の拡張の構造と対応させる」ことで、群論・体論・表現論を貫く「対称性による分類」の原型となった。ガロアは20歳で決闘に散る前夜にこの理論を書き残し、現代数学と物理学（対称性と保存則、ゲージ理論）の基礎を築いた。「難しさの正体を対称性で説明する」という発想は、数学と物理を結ぶ最も強力な架け橋の一つである。",
    descriptionEn:
      "The theory (Galois, c. 1830) deciding whether an algebraic equation is solvable by radicals through the structure of its symmetry group, explaining why general equations of degree five and higher have no solution formula. Its idea — capture symmetry as a group and relate it to field extensions — founded modern algebra and underlies physics' link between symmetry and conservation laws.",
    related: ["sci-群論", "sci-ミレニアム懸賞問題"],
  },
  {
    id: "sci-群論" as WikiId,
    name: "群論",
    nameEn: "Group theory",
    category: "科学",
    subCategory: "数学",
    entityType: "分野",
    description:
      "対称性を数学的に扱うための枠組み。「ある変換をしても不変に保たれる操作の集まり」を群として定義し、その構造（部分群、商群、準同型）で分類する。ガロア理論から出発し、結晶の分類、量子力学の角運動量、素粒子の分類、ゲージ理論の対称群まで、物理・化学・情報理論の全域で「対称性の言語」として機能する。群の表現論（群を行列で実現する理論）は量子力学の計算の実務言語であり、有限単純群の分類（数万ページに及ぶ証明）のような壮大な協同研究も生んだ。「対称性が法則を決める」という現代科学の原則の数学的基盤である。",
    descriptionEn:
      "The mathematical framework for symmetry: transformations preserving structure form groups, classified through subgroups, quotient groups and homomorphisms. From Galois theory to crystallography, angular momentum, particle classification and gauge groups, group theory is the universal language of symmetry, with representation theory as the working calculus of quantum physics.",
    related: ["sci-ガロア理論", "sci-ヤン・ミルズ理論", "sci-圏論"],
  },
  {
    id: "sci-リーマン予想" as WikiId,
    name: "リーマン予想",
    nameEn: "Riemann hypothesis",
    category: "科学",
    subCategory: "数学",
    entityType: "概念",
    description:
      "「リーマンゼータ関数の非自明なゼロ点は、すべて実部が1/2の直線上にある」という、数学で最も有名な未解決問題（1859年、リーマン）。ゼータ関数のゼロ点の分布は素数の分布を精密に支配しており、予想が正しければ素数は予想より遥かに規則的に並ぶことになる。数百万件の数値検証、関連するL関数への一般化、ランダム行列理論との深い対応（ゼロ点の間隔統計が一致する）などの証拠が蓄積されているが、証明は未だない。素数定理の誤差項、暗号の安全性評価の理論的基盤など、数論・計算数学への影響は計り知れず、ミレニアム懸賞問題の一つである。",
    descriptionEn:
      "The most famous unsolved problem in mathematics (Riemann, 1859): all non-trivial zeros of the Riemann zeta function lie on the line Re(s) = 1/2. The zeros govern the distribution of primes; evidence includes massive numerical verification and striking connections to random matrix theory, yet a proof remains elusive — one of the Millennium Prize Problems.",
    related: ["sci-ミレニアム懸賞問題"],
  },
  {
    id: "sci-ポアンカレ予想" as WikiId,
    name: "ポアンカレ予想",
    nameEn: "Poincare conjecture",
    category: "科学",
    subCategory: "数学",
    entityType: "概念",
    description:
      "「閉じた3次元多様体で、すべてのループが一点に収縮できるもの（単連結）は、3次元球面と同じ形である」という、位相幾何学の中心的問題（1904年、ポアンカレ）。高次元版は1960年代に解決されたが、3次元だけが100年間残り、ペレルマンが2002〜03年にリッチフロー（幾何が熱方程式のように平滑化されていく流れ）を用いて証明した（ミレニアム懸賞問題で唯一の解決例）。ペレルマンは賞金とフィールズ賞を辞退し、数学史の伝説となった。リッチフローは幾何解析の金字塔であり、3次元多様体の分類を完成させ、低次元トポロジーの風景を一変させた。",
    descriptionEn:
      "The central problem of topology (Poincare, 1904): every closed, simply connected 3-manifold is the 3-sphere. Higher-dimensional analogues fell in the 1960s; the 3-D case resisted for a century until Perelman's 2002-03 proof via Ricci flow — the only solved Millennium Prize Problem, whose prize and Fields Medal Perelman declined.",
    related: ["sci-ミレニアム懸賞問題"],
  },
  {
    id: "sci-ミレニアム懸賞問題" as WikiId,
    name: "ミレニアム懸賞問題",
    nameEn: "Millennium Prize Problems",
    category: "科学",
    subCategory: "数学",
    entityType: "組織・計画",
    description:
      "クレイ数学研究所が2000年に設定した、各問に100万ドルの懸賞金を付けた7つの未解決問題。①リーマン予想、②P対NP問題、③ナビエ・ストークス方程式の解の存在と滑らかさ、④ヤン・ミルズ理論の質量ギャップ、⑤ポアンカレ予想（2003年にペレルマンが解決、唯一）、⑥ホッジ予想、⑦バーチとスウィンナートン・デイヤー予想。理論計算機科学、流体力学、量子場理論、代数幾何など数学と物理の核心を跨ぐ問題選定が特徴で、「現代数学のフロンティア地図」として機能している。25年経って解決は1問のみであり、残る6問は21世紀数学の最重要の目標である。",
    descriptionEn:
      "Seven unsolved problems established by the Clay Mathematics Institute in 2000, each with a $1 million prize: the Riemann hypothesis, P versus NP, Navier-Stokes existence and smoothness, the Yang-Mills mass gap, the Poincare conjecture (solved by Perelman — the only one), the Hodge conjecture and the Birch-Swinnerton-Dyer conjecture — a frontier map of 21st-century mathematics.",
    related: ["sci-リーマン予想", "sci-ポアンカレ予想", "sci-ヤン・ミルズ理論"],
  },
  {
    id: "sci-圏論" as WikiId,
    name: "圏論",
    nameEn: "Category theory",
    category: "科学",
    subCategory: "数学",
    entityType: "分野",
    description:
      "「数学的構造と構造を保つ対応（射）」を最も抽象的なレベルで統一的に扱う数学の言語（1940年代、アイルランドとマックレーン）。対象そのものより「対象間の対応」を主役に置く発想で、群・環・位相空間など異なる分野の構造を同一の枠組みで比較できる。関手・自然変換・普遍性・随伴関手などの道具は、代数幾何（グロタンディークの宇宙）、論理と計算機科学（型理論、関数型プログラミングの基礎）、物理学（量子場理論の形式化、TQFT）に波及した。「構造の構造を扱う」メタ言語として、現代数学の共通言語となりつつある。関数型プログラミングのモナドは圏論からの輸入である。",
    descriptionEn:
      "The unifying language of mathematics (Eilenberg and Mac Lane, 1940s) treating objects together with structure-preserving maps: functors, natural transformations and adjunctions let algebra, topology, logic and computer science be compared in one framework. Its influence spans Grothendieck's algebraic geometry, type theory and functional programming (monads), and the formalization of quantum field theory.",
    related: ["sci-群論"],
  },

  /* ── 数理物理 ── */
  {
    id: "sci-経路積分" as WikiId,
    name: "経路積分",
    nameEn: "Path integral",
    category: "科学",
    subCategory: "数理物理",
    entityType: "方法・指標",
    description:
      "「粒子は可能なすべての経路を同時に通る。その寄与の総和が遷移確率を与える」という、ファインマンが定式化した量子力学・量子場理論の形式（作用積分）。ラグランジアンの時間積分（作用）を exp(iS/hbar) の重みで全経路にわたって積分する。シュレディンガー方程式と等価だが、対称性・摂動論・無限次元系の扱いに圧倒的に有利で、量子場理論（ファインマン図）、統計力学（ユークリッド経路積分）、量子重力（宇宙の波動関数、ホログラフィー）、格子QCDの数値計算まで、現代物理の計算の共通言語となった。「歴史の総和」直観は、量子力学の最も深い描像の一つである。",
    descriptionEn:
      "Feynman's formulation of quantum mechanics and quantum field theory: a particle explores all possible paths at once, each weighted by the exponential of its action, and their sum gives the transition amplitude. Equivalent to the Schrodinger equation yet far more powerful for symmetries, perturbation theory and infinite-dimensional systems, it is the common computational language of QFT, statistical mechanics and quantum gravity.",
    related: ["sci-ヤン・ミルズ理論", "sci-可解模型", "sci-量子重力理論"],
  },
  {
    id: "sci-ヤン・ミルズ理論" as WikiId,
    name: "ヤン・ミルズ理論",
    nameEn: "Yang-Mills theory",
    category: "科学",
    subCategory: "数理物理",
    entityType: "理論",
    description:
      "局所対称性（ゲージ対称性）から力を導く、非可換ゲージ理論の原型（1954年、楊振寧とミルズ）。対称性を局所化すると、それを補償する場（ゲージ場）とその量子（ゲージボソン）が必然的に現れる——電磁気学のU(1)をSU(2)やSU(3)に拡張する枠組みで、現代素粒子標準模型（電弱理論、量子色力学）の数学的骨格である。漸近的自由性（1973年、グルース、ウィルチェック、ポリツァー、ノーベル賞2004）により強い力の距離依存性が説明され、格子QCDによる非摂動計算がカラー閉じ込めを数値的に裏付ける。一方、質量ギャップの厳密な数学的証明は未解決で、ミレニアム懸賞問題の一つである。ファイバー束の幾何と直結し、ドナルドソン理論など4次元トポロジーに革命を起こした点でも数学史的に重要。",
    descriptionEn:
      "The prototype of non-abelian gauge theory (Yang and Mills, 1954): localizing a symmetry necessarily produces gauge fields and bosons — the mathematical backbone of the Standard Model's electroweak theory and quantum chromodynamics. Asymptotic freedom (Nobel 2004) explains the strong force; confinement is confirmed numerically by lattice QCD, while the rigorous mass gap remains an open Millennium Prize Problem.",
    related: ["sci-素粒子標準模型", "sci-カラー閉じ込め", "sci-ミレニアム懸賞問題", "sci-群論"],
  },
  {
    id: "sci-可解模型" as WikiId,
    name: "可解模型",
    nameEn: "Integrable model",
    category: "科学",
    subCategory: "数理物理",
    entityType: "方法・指標",
    description:
      "「厳密に解ける」統計力学・量子多体系の特別な模型群（Ising模型、六頂点模型、ハイゼンベルグ模型など）。無限の相互作用自由度を持つ多体系でも、対称性と可積分構造（Bethe方程式、ヤン・バスター方程式、R行列）により、自由エネルギーや相関関数が厳密に計算できる。二次元Ising模型の厳密解（1944年、オンサーガー）は相転移の理論的理解を革命化した。得られた構造（量子群、ヤンギアン、共形場理論との対応）は、超弦理論、アンプリチュヘドロン研究、量子シミュレーションへ波及する、数学物理の中心的な方法論である。",
    descriptionEn:
      "Exactly solvable models of statistical mechanics and quantum many-body systems (Ising, six-vertex, Heisenberg chains): despite infinitely many interacting degrees of freedom, integrable structure (Bethe ansatz, Yang-Baxter equations, R-matrices) yields exact free energies and correlations. Onsager's 1944 solution of the 2-D Ising model revolutionized the theory of phase transitions; the underlying structures ripple into conformal field theory, string theory and amplitude research.",
    related: ["sci-N=4超対称ヤンミルズ理論", "sci-ヤン・ミルズ理論"],
  },
  {
    id: "sci-シンプレクティック幾何" as WikiId,
    name: "シンプレクティック幾何",
    nameEn: "Symplectic geometry",
    category: "科学",
    subCategory: "数理物理",
    entityType: "分野",
    description:
      "ハミルトン力学の数学的ホームグラウンド。力学系の相空間が持つ「面積を保つ構造」（シンプレクティック形式）を扱う幾何学で、ニュートン力学・ラグランジュ力学・ハミルトン力学を統一的に記述する。ノーター定理（対称性と保存則の対応）の厳密な舞台であり、可積分系・摂動論・天体力学の理論的基盤である。1980年代以降、グロモフの擬正則曲線の導入により劇的に発展し、アーノルド予想（ハミルトン系の固定点の数の下限）やフローコホモロジーといった、位相幾何と力学系を結ぶ深い理論が生まれた。「力学系の形」を直接扱う、現代数学の主要分野の一つである。",
    descriptionEn:
      "The mathematical home of Hamiltonian mechanics: symplectic geometry studies the area-preserving structure of phase space, the rigorous stage for Noether's theorem and integrable systems. Gromov's pseudo-holomorphic curves (1980s) transformed the field, producing the Arnold conjecture and Floer homology — deep bridges between dynamics and topology.",
    related: ["sci-経路積分"],
  },

  /* ── カオス・複雑系 ── */
  {
    id: "sci-決定論的カオス" as WikiId,
    name: "決定論的カオス",
    nameEn: "Deterministic chaos",
    category: "科学",
    subCategory: "カオス・複雑系",
    entityType: "現象・構造",
    description:
      "「方程式は完全に決定論的なのに、初期値のごく微小な差が時間とともに指数的に拡大し、長期的予測が原理的に不可能になる」現象。ローレンツが1963年に気象モデルで発見し（蝶の羽ばたきが竜巻を呼ぶ、バタフライ効果）、ポアンカレの三体問題研究（19世紀末）に遡る。リャプノフ指数（予測可能時間の尺度）、ストレンジアトラクタ、フラクタル次元といった概念で定量化される。太陽系の長期安定性、心臓の律動、生態系——カオスは秩序と無秩序の中間にある自然の普遍的な振る舞いであり、「決定論」と「予測可能性」が別物であることを科学に教えた。現在の気象予報が「確率論的予報」であるのは、カオスの存在を認めた結果である。",
    descriptionEn:
      "Deterministic equations whose tiny initial differences grow exponentially, making long-term prediction impossible — discovered by Lorenz in a weather model (1963), with roots in Poincare's three-body work. Quantified by Lyapunov exponents and strange attractors, chaos pervades weather, celestial mechanics, cardiology and ecosystems, teaching science that determinism and predictability are distinct things.",
    related: ["sci-ローレンツアトラクタ", "sci-セルオートマトン"],
  },
  {
    id: "sci-ローレンツアトラクタ" as WikiId,
    name: "ローレンツアトラクタ",
    nameEn: "Lorenz attractor",
    category: "科学",
    subCategory: "カオス・複雑系",
    entityType: "現象・構造",
    description:
      "ローレンツが1963年に導出した3変数の単純な流体対流モデルが描く、決して繰り返されない軌道が吸い寄せられていく「奇妙な吸引子」。蝶の羽のような形のフラクタル構造を持ち、軌道は2枚の翼の間を不規則に往復する。次元はわずか3（フラクタル次元は約2.06）であり、「単純な方程式が無限に複雑な振る舞いを生む」ことの決定的な実例となった。カオス研究のアイコンであり、ストレンジアトラクタ・フラクタル幾何・予測可能性の限界といった概念の原点である。数学的には、アトラクタの存在証明は2000年代にようやく完成し、純粋数学の厳密性の問題ともなった。",
    descriptionEn:
      "The strange attractor of Lorenz's 1963 three-variable convection model: butterfly-shaped, fractal (dimension ~2.06), with trajectories switching irregularly between two wings, never repeating. The decisive example that simple equations generate infinite complexity — the icon of chaos theory and the origin of strange-attractor and predictability-limit concepts.",
    related: ["sci-決定論的カオス"],
  },
  {
    id: "sci-セルオートマトン" as WikiId,
    name: "セルオートマトン",
    nameEn: "Cellular automaton",
    category: "科学",
    subCategory: "カオス・複雑系",
    entityType: "方法・指標",
    description:
      "格子上のセルが「近傍の状態に応じて決まった規則で次状態に更新する」という離散的な力学系。フォン・ノイマンによる自己複製機械の研究（1940年代）に始まり、ライフゲーム（コンウェイ、1970年）が「単純な規則からチューリング完全な計算が生まれる」ことを示して有名になった。ウォルフラムは1次元セルオートマトンの分類により、「単純さからの複雑性」を体系化した。流体のラティス・ボルツマン法、群ロボットの制御、そして物理法則そのものが離散的な計算かもしれないという「デジタル物理」の仮説まで、計算・物理・生物の境界を問う枠組みである。",
    descriptionEn:
      "Discrete dynamical systems where lattice cells update by fixed rules from their neighbors. From von Neumann's self-replicating machines to Conway's Game of Life (Turing-complete from trivial rules) and Wolfram's classification of elementary rules, cellular automata show complexity emerging from simplicity — informing lattice-gas fluid dynamics, swarm control and the digital-physics hypothesis.",
    related: ["sci-決定論的カオス", "sci-創発"],
  },
  {
    id: "sci-創発" as WikiId,
    name: "創発",
    nameEn: "Emergence",
    category: "科学",
    subCategory: "カオス・複雑系",
    entityType: "概念",
    description:
      "「部分の性質の単純な総和では説明できない、システム全体の性質が現れる」こと。水分子からは「濡れ」が、ニューロンの集合からは意識が、複雑な経済からは市場価格が現れるように、上位レベルの法則は下位レベルの法則から「演繹できるとは限らない」。アンダーソンの「More is Different」（1972年）は、多体問題のそれぞれのスケールが固有の法則を持つと主張し、還元主義に対する現代科学の最も重要な哲学的宣言となった。相転移・超伝導・生命・意識・社会現象はすべて創発系であり、複雑系科学・システム生物学・集団行動の研究の核心概念である。還元（分解して理解する）と創発（全体から現れる）の緊張関係は、科学の方法論の中心問題であり続けている。",
    descriptionEn:
      "The emergence of system-level properties irreducible to the sum of parts — wetness from water molecules, consciousness from neurons, prices from markets. Anderson's 'More is Different' (1972) declared that each scale of organization carries its own laws, the modern manifesto against naive reductionism; phase transitions, superconductivity, life and mind are all emergent phenomena.",
    related: ["sci-ネットワーク科学", "sci-還元と創発", "sci-決定論的カオス"],
  },
  {
    id: "sci-ネットワーク科学" as WikiId,
    name: "ネットワーク科学",
    nameEn: "Network science",
    category: "科学",
    subCategory: "カオス・複雑系",
    entityType: "分野",
    description:
      "社会関係網、インターネット、代謝経路、脳の結合、電力網——「ノードとリンク」で表現できるあらゆるシステムの構造と動力学を研究する分野。バラバシとアルバートが発見したスケールフリーネットワーク（次数分布がべき乗に従い、ハブが支配する）と、ワッツとストロガッツのスモールワールドネットワーク（「6次の隔たり」の数学化）が、1998年前後の現代的な出発点である。流行の伝播、銀行システムのシステミックリスク、脳のコネクトーム、インターネットの耐障害性など、実世界の問題に普遍的な法則を与える。グラフ理論・統計物理・データ科学の融合領域であり、「ネットワークの形がその機能を決める」という視点を確立した。",
    descriptionEn:
      "The study of systems expressible as nodes and links — social networks, the internet, metabolic pathways, brain connectomes, power grids. Scale-free networks (Barabasi-Albert) and small-world networks (Watts-Strogatz, the mathematics of six degrees) founded the modern field, explaining epidemic spreading, systemic financial risk, brain organization and infrastructure resilience: structure determines function.",
    related: ["sci-創発", "sci-コネクトーム"],
  },
] as const satisfies readonly WikiEntry[]
