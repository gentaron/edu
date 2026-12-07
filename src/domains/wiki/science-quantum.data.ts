import type { WikiId, WikiEntry } from "@/types"

/* ═════════════════════════════════════════════════════════════
   Genesis Vault 科学用語大全 — 量子力学 / 量子計算 / 量子通信 /
   素粒子 / ダークマター
   ═════════════════════════════════════════════════════════════ */

export const WIKI_SCIENCE_QUANTUM = [
  /* ── 量子力学 ── */
  {
    id: "sci-シュレディンガー方程式" as WikiId,
    name: "シュレディンガー方程式",
    nameEn: "Schrodinger equation",
    category: "科学",
    subCategory: "量子力学",
    entityType: "方程式・法則",
    description:
      "量子力学の基本方程式で、波動関数の時間発展を記述する。iħ∂ψ/∂t = Hψ という形で書かれ、H は系のエネルギーを表すハミルトニアンである。ニュートンの運動方程式が古典力学の中心であるのと同様に、量子系のすべての挙動はこの方程式に従う。解は決定論的で可逆的（ユニタリ発展）であり、「測定」を含まない閉じた系を記述する。原子的な電子軌道、化学結合、半導体のバンド構造、レーザー、核反応など、物質のあらゆる性質がこの方程式から計算できる。1926年の提出から100年近く経つが、重力を含まない点と相対論的拡張（ディラック方程式）の必要性以外に破綻は観測されておらず、量子計算・量子通信もこの方程式の制御応用である。量子力学の実用上の成功の九割九分九厘はこの方程式に基づく。",
    descriptionEn:
      "The fundamental equation of quantum mechanics governing the time evolution of the wavefunction: ih-bar d(psi)/dt = H psi, with H the Hamiltonian. Deterministic and unitary, it describes closed systems without measurement. Atomic orbitals, chemical bonds, semiconductor band structures, lasers and nuclear reactions all follow from it. Nearly a century after 1926, no violation is observed; quantum computing and communication are its engineering applications.",
    related: ["sci-波動関数", "sci-量子重ね合わせ", "sci-測定問題", "sci-量子コンピュータ"],
  },
  {
    id: "sci-波動関数" as WikiId,
    name: "波動関数",
    nameEn: "Wavefunction",
    category: "科学",
    subCategory: "量子力学",
    entityType: "概念",
    description:
      "量子系の状態を完全に記述する複素数値の関数 ψ。その絶対値の二乗 |ψ|^2 が粒子を発見する確率密度を与える（ボルンの確率解釈、1926年）。重ね合わせの記述、干渉、量子もつれなど、量子のあらゆる特異性は波動関数の構造に由来する。複数粒子系では3次元空間の「場」ではなく高次元配置空間の関数になり、もつれはこれを因数分解できない形で現れる。波動関数が「実際に存在する物理的実体」なのか、それとも「知識の単なる表現」なのかは測定問題として百年間議論され続けている解釈問題の核心である。状態ベクトル、密度行列など数学的に等価な表現もあり、量子情報科学では状態ベクトルが中心概念となる。",
    descriptionEn:
      "The complex-valued function psi that fully describes a quantum state; its squared magnitude gives the probability density of finding a particle (Born's rule, 1926). Superposition, interference and entanglement all stem from its structure. For many particles it lives on a high-dimensional configuration space, entanglement appearing as non-factorizability. Whether the wavefunction is physically real or a representation of knowledge remains the core of the measurement problem.",
    related: ["sci-シュレディンガー方程式", "sci-測定問題", "sci-量子もつれ", "sci-量子重ね合わせ"],
  },
  {
    id: "sci-不確定性原理" as WikiId,
    name: "不確定性原理",
    nameEn: "Uncertainty principle",
    category: "科学",
    subCategory: "量子力学",
    entityType: "方程式・法則",
    description:
      「位置と運動量（あるいはエネルギーと時間など、互いに共役な物理量ペア）の同時確定精度には原理的な下限がある」という量子力学の根本法則（1927年、ハイゼンベルク）。Δx・Δp ≥ ħ/2 という不等式で表される。これは測定器の精度や擾乱の問題ではなく、量子状態そのものの構造（位置を絞った波は運動量の広がりを持つフーリエ的な関係）に由来する原理的な制約であり、古典的には矛盾しないように見える「粒子の軌道」が量子レベルでは定義できないことを意味する。電子の安定性、原子のサイズ、トンネル効果、零点エネルギーなどがこの原理から説明され、量子計算の資源（量子ビットの不可複製性）や量子暗号の安全性もこの原理に根ざす。物理学の世界観を変えた最も重要な原理の一つである。",
    descriptionEn:
      "The fundamental law (Heisenberg, 1927) that conjugate quantities cannot both be sharply defined: dx * dp >= h-bar/2. It arises from the structure of quantum states — a localized wave necessarily spreads in momentum, a Fourier relation — not from instrument imperfections, meaning classical trajectories cease to exist at quantum scales. Atomic stability, tunneling, zero-point energy and the no-cloning theorem behind quantum cryptography all follow from it.",
    related: ["sci-波動関数", "sci-量子重ね合わせ", "sci-量子鍵配送"],
  },
  {
    id: "sci-量子重ね合わせ" as WikiId,
    name: "量子重ね合わせ",
    nameEn: "Quantum superposition",
    category: "科学",
    subCategory: "量子力学",
    entityType: "現象・構造",
    description:
      "量子系が複数の状態を同時に「含む」ことができる現象。二つの状態 ψ1 と ψ2 の任意の線形結合もまた許される状態であり、シュレディンガー方程式の線形性の直接の帰結である。重ね合わせた状態は干渉を起こし、その干渉パターンが二重スリット実験で直接的に観測される。量子コンピュータの計算能力は、n量子ビットの重ね合わせが2^n個の基底状態を同時に表現できることに由来する。大きな物体でも重ね合わせは原理的に可能だが、環境との相互作用によるデコヒーレンス（重ね合わせの崩壊）が瞬時に起こるため観測が困難で、分子レベルでの量子干渉実験や巨大分子のトンネル実験が限界を押し広げている。量子と古典の境界を探る実験は量子力学の基礎研究の中心課題である。",
    descriptionEn:
      "The phenomenon whereby a quantum system can hold a linear combination of states at once — a direct consequence of the linearity of the Schrodinger equation. Superposed states interfere, seen directly in the double-slit experiment. Quantum computers exploit that n qubits span 2^n basis states simultaneously. In macroscopic objects decoherence rapidly destroys superposition; matter-wave experiments with ever larger molecules keep probing the quantum-classical boundary.",
    related: ["sci-波動関数", "sci-測定問題", "sci-量子ビット", "sci-量子コンピュータ"],
  },
  {
    id: "sci-量子もつれ" as WikiId,
    name: "量子もつれ",
    nameEn: "Quantum entanglement",
    category: "科学",
    subCategory: "量子力学",
    entityType: "現象・構造",
    description:
      "複数の量子系の状態が個々に記述できず、全体としてのみ記述できる非局所的な相関。EPR論文（1935年）でアインシュタインらが「不気味な遠隔作用」として指摘し、ベルの不等式（1964年）により局所実在論と量子力学が実験で区別できることが示された。アスペらの実験（1982年）以降、もつれは何度もの精密実験で確認され、2022年のノーベル賞（Aspect、Clauser、Zeilinger）がその確立を記念した。局所的な相互作用がなくても相関が現れるが、これを利用して情報を超光速で送ることは原理的にできない（因果構造は保存される）。量子テレポーテーション、量子鍵配送、量子計算の超多項式的な資源であり、もつれエントロピーが時空の幾何と結びつくという ER=EPR 推測へと発展中、現代物理学の最も深い概念である。",
    descriptionEn:
      "Nonlocal correlation in which a composite quantum state cannot be described by its parts. Flagged in the 1935 EPR paper, distinguished experimentally by Bell-inequality tests (Clauser, Aspect, Zeilinger — Nobel 2022). Entanglement carries no faster-than-light signaling, yet it is the resource of quantum teleportation, QKD and quantum computation, and via the ER=EPR conjecture may be woven into spacetime geometry itself.",
    related: ["sci-ベル不等式の検証実験", "sci-量子テレポーテーション", "sci-量子鍵配送", "sci-ホログラフィック原理"],
  },
  {
    id: "sci-測定問題" as WikiId,
    name: "測定問題",
    nameEn: "Measurement problem",
    category: "科学",
    subCategory: "量子力学",
    entityType: "概念",
    description:
      「シュレディンガー方程式に従うユニタリな発展だけでは、なぜ測定時に確定した結果が得られ、重ね合わせが消失するのか」を説明できないという、量子力学の基礎に残る最大の概念問題。観測者や測定装置が特別な地位を持つのは不自然であり、デコヒーレンス理論は干渉の消失を環境とのもつれで説明するが、「確定した一つの結果が選ばれる」こと自体は説明しない。主な解釈として、コペンハーゲン解釈（測定を追加公理とする）、多世界解釈（ユニタリ発展のみを信じ、全結果が分岐する）、ボーム力学（粒子の実在軌道を復活させる）、GRW等の客観的崩壊理論（発展方程式自体を修正する）があり、実験的に区別可能な予言を試みる研究も進行中である。量子計算・量子情報の工学化が進む今、「測定とは何か」は哲学を超えた実験科学の課題となっている。",
    descriptionEn:
      "The deepest conceptual puzzle of quantum mechanics: unitary evolution alone cannot explain why a single definite outcome emerges upon measurement. Decoherence explains the disappearance of interference through environmental entanglement but not the selection of one result. Main interpretations — Copenhagen (measurement as an additional axiom), many-worlds (all outcomes branch), Bohmian mechanics (real particle trajectories), objective collapse (GRW) — are being tested experimentally as quantum engineering matures.",
    related: ["sci-波動関数", "sci-量子重ね合わせ", "sci-シュレディンガー方程式"],
  },

  /* ── 量子計算 ── */
  {
    id: "sci-量子ビット" as WikiId,
    name: "量子ビット",
    nameEn: "Qubit",
    category: "科学",
    subCategory: "量子計算",
    entityType: "概念",
    description:
      "量子情報の基本単位。古典ビットが0か1のいずれかであるのに対し、量子ビットは |0> と |1> の重ね合わせ状態を取れる。物理的実装は超伝導回路（ジョセフソン接合）、イオントラップ、光子、中性原子、スピンなど多様である。重要な性質は、①観測すると重ね合わせが壊れて0か1に確定する、②複製不可能性（no-cloning定理、不確定性原理の帰結）、③環境との相互作用によるデコヒーレンスで状態が劣化する。n個の量子ビットの状態空間は2^n次元で、n=300なら宇宙の原子数を超える表現力を持つ。ただし計算の速度はアルゴリズムの構造次第であり、「重ね合わせがあるから速い」ではなく「干渉を設計して正解を増幅する」アルゴリズムだけが加速を得る。量子コンピュータ設計の中心概念である。",
    descriptionEn:
      "The basic unit of quantum information: unlike a classical bit, a qubit can hold a superposition of |0> and |1>. Physical realizations include superconducting circuits, trapped ions, photons, neutral atoms and spins. Key properties: measurement collapses the superposition, no-cloning forbids copying (a consequence of the uncertainty principle), and decoherence degrades states. n qubits span a 2^n-dimensional space, but speedups require algorithms that engineer interference to amplify correct answers.",
    related: ["sci-量子重ね合わせ", "sci-量子コンピュータ", "sci-量子誤り訂正", "sci-不確定性原理"],
  },
  {
    id: "sci-量子コンピュータ" as WikiId,
    name: "量子コンピュータ",
    nameEn: "Quantum computer",
    category: "科学",
    subCategory: "量子計算",
    entityType: "装置・施設",
    description:
      "量子重ね合わせ・量子もつれ・干渉を計算資源として使う計算機。理論は1980年代（ベニオフ、ファインマン、ドイッチュ）に遡り、1994年のショアのアルゴリズムが暗号破りの可能性を示して研究が爆発した。主要な実装方式は超伝導量子ビット（Google、IBM）、イオントラップ（Quantinuum）、光子（Xanadu）、中性原子（QuEra）などで、各方式はスケーラビリティと忠実度で一長一短を競う。2019年にGoogleが「古典計算では実質不可能なタスク」を量子計算で実行する量子優位性を報告し、以後エラー訂正の実装（論理量子ビット）が焦点になっている。分子のシミュレーション、材料設計、最適化、暗号解析への応用が期待されるが、実用的なアプリケーションには数十万〜数百万の物理量子ビットと誤り訂正が必要とされ、現段階は量子計算の「真空管時代」に相当するとされる。NISQデバイス・量子誤り訂正の進展が鍵である。",
    descriptionEn:
      "A computer exploiting superposition, entanglement and interference as computational resources. Theory dates to the 1980s (Benioff, Feynman, Deutsch); Shor's 1994 factoring algorithm ignited the field. Leading platforms — superconducting qubits (Google, IBM), trapped ions, photons, neutral atoms — trade off scale against fidelity. Google reported quantum advantage in 2019; the focus has since shifted to error-corrected logical qubits. Practical applications await error correction at scales of hundreds of thousands of physical qubits — roughly the vacuum-tube era of computing.",
    related: ["sci-量子ビット", "sci-ショアのアルゴリズム", "sci-量子誤り訂正", "sci-NISQデバイス", "sci-量子重ね合わせ"],
  },
  {
    id: "sci-ショアのアルゴリズム" as WikiId,
    name: "ショアのアルゴリズム",
    nameEn: "Shor's algorithm",
    category: "科学",
    subCategory: "量子計算",
    entityType: "方法・指標",
    description:
      "大きな合成数を素因数分解する量子アルゴリズム（1994年、ピーター・ショア）。古典的な最良既知アルゴリズムでは準指数時間かかるのに対し、量子コンピュータでは多項式時間で実行できる。この指数的な高速化は、素因数分解を「位数発見」問題に帰着させ、量子フーリエ変換の干渉で周期を抽出する構造による。RSA暗号の安全性が素因数分解の困難性に依存するため、このアルゴリズムは現代の暗号体系への根本的な脅威であり、「暗号関連量子安全」(post-quantum cryptography) の標準化競争を世界規模で引き起こした。実用化には数千の論理量子ビット（数百万の物理量子ビット）が必要とされ、当面の脅威ではないが、「今盗聴して後で解読する」戦略（harvest now, decrypt later）への警戒から、政府・企業の移行計画が進行中である。量子計算の社会的影響を決定づけたアルゴリズムである。",
    descriptionEn:
      "Peter Shor's 1994 quantum algorithm factoring large integers in polynomial time, versus sub-exponential classical algorithms. It reduces factoring to period finding and extracts the period via the quantum Fourier transform's interference. Because RSA security rests on factoring difficulty, it triggered the worldwide standardization of post-quantum cryptography. Practical use awaits thousands of logical qubits, but 'harvest now, decrypt later' strategies already drive migration plans.",
    related: ["sci-量子コンピュータ", "sci-量子フーリエ変換", "sci-量子鍵配送", "sci-量子ビット"],
  },
  {
    id: "sci-量子フーリエ変換" as WikiId,
    name: "量子フーリエ変換",
    nameEn: "Quantum Fourier transform",
    category: "科学",
    subCategory: "量子計算",
    entityType: "方法・指標",
    description:
      "フーリエ変換の量子版で、量子状態の振幅分布を周波数空間へ変換するユニタリ操作。古典の高速フーリエ変換が O(N log N) かかるのに対し、量子版では O((log N)^2) のゲート数で実行できるという指数的な加速を持つ。ただし「出力を全部読み出せる」わけではなく（測定は一つの結果しか返さない）、加速が生きるのはショアのアルゴリズムのように「測定値から十分な情報が得られる」構造の問題に限られる。ショアの素因数分解の核心であり、量子位相推定（固有値計算の量子版）の中核でもある。量子アルゴリズム設計における干渉の設計思想を体現する、最も重要な量子回路の一つである。",
    descriptionEn:
      "The quantum analogue of the Fourier transform, a unitary operation mapping amplitude distributions to frequency space. It needs only O((log N)^2) gates versus O(N log N) classically — an exponential speedup — but the measurement returns a single sample, so the acceleration pays off only when the outcome suffices, as in Shor's algorithm and quantum phase estimation. It embodies the design philosophy of engineered interference in quantum algorithms.",
    related: ["sci-ショアのアルゴリズム", "sci-量子コンピュータ", "sci-量子ビット"],
  },
  {
    id: "sci-グローバーのアルゴリズム" as WikiId,
    name: "グローバーのアルゴリズム",
    nameEn: "Grover's algorithm",
    category: "科学",
    subCategory: "量子計算",
    entityType: "方法・指標",
    description:
      "N個の未整列データから目的の項目を探す検索問題を、古典の O(N) に対して O(√N) 回の問い合わせで解く量子アルゴリズム（1996年、ロブ・グローバー）。仕組みは、正解を「振幅反転」と「平均値周りの反転」で増幅し、干渉で正解の確率を集中させる反復的な「振幅増幅」である。ショアのアルゴリズムのような指数的な加速ではなく二次的な加速だが、検索という極めて一般的な問題に適用できる普遍性を持つ。対称暗号（AES）の鍵探索への応用が理論的に検討されており、鍵長を2倍にすれば安全性は保たれるとされる。振幅増幅は多くの量子アルゴリズムの共通部品として再利用され、量子計算アルゴリズム設計の基本技術である。",
    descriptionEn:
      "Lov Grover's 1996 algorithm searching an unsorted database of N items with O(sqrt(N)) oracle calls instead of O(N) classically, by iteratively amplifying the amplitude of the marked item through reflections (amplitude amplification). The speedup is quadratic, not exponential, but applies to the most general problem class. Amplitude amplification is a reusable building block across quantum algorithms, and symmetric-cipher key search is analyzed under it.",
    related: ["sci-量子コンピュータ", "sci-量子ビット", "sci-ショアのアルゴリズム"],
  },
  {
    id: "sci-量子誤り訂正" as WikiId,
    name: "量子誤り訂正",
    nameEn: "Quantum error correction",
    category: "科学",
    subCategory: "量子計算",
    entityType: "方法・指標",
    description:
      「壊れやすい量子情報を、壊れない形で保護する」技術で、実用量子コンピュータ実現の最重点課題。古典の誤り訂正はビットをコピーすればよいが、量子ビットは no-cloning 定理によりコピーできず、かつ測定自体が状態を壊すため、全く別の発想が必要になる。解決策は、一つの論理量子ビットを多数の物理量子ビットにもつれで分散させ、エラーの「症状」だけを間接測定（シンドローム測定）して検出・修復すること。表面符号（surface code）が主流候補で、Googleが2024年に誤り訂正スケーリングの実証（物理量子ビットを増やすほど論理誤り率が下がる）を報告した。しきい値定理により物理誤り率が一定以下なら任意精度に拡張可能と証明されており、数十万〜数百万の物理量子ビットからなる誤り訂正後の論理量子ビットが実用機の必須条件である。量子情報の工学の勝負どころである。",
    descriptionEn:
      "The central technology for practical quantum computing: protecting fragile quantum information without cloning (forbidden) or measuring (destructive). One logical qubit is encoded in many entangled physical qubits, and error syndromes are detected by indirect measurements. The surface code is the leading scheme; Google demonstrated in 2024 that error rates fall as code distance grows. Below a threshold physical error rate, arbitrary accuracy is provably achievable — the decisive engineering battleground.",
    related: ["sci-量子ビット", "sci-量子コンピュータ", "sci-NISQデバイス", "sci-量子もつれ"],
  },
  {
    id: "sci-NISQデバイス" as WikiId,
    name: "NISQデバイス",
    nameEn: "NISQ devices",
    category: "科学",
    subCategory: "量子計算",
    entityType: "装置・施設",
    description:
      「Noisy Intermediate-Scale Quantum」の略で、誤り訂正を持たない、数十〜数百量子ビット程度の現世代の量子コンピュータ（2018年、プレスキルが命名）。ノイズが大きく、回路深度に厳しい制限があるため、長いアルゴリズムは実行できず、応用は「ノイズを織り込んだ」手法——変分量子アルゴリズム（VQE）、量子アニーリング、誤り緩和（error mitigation）——に限られる。量子化学の小規模シミュレーション、量子機械学習の実証などが試みられているが、古典計算に対する明確な実用的優位の実証には至っていない。NISQ時代は「量子計算の原理の工学的検証期」であり、次の段階（fault-tolerant quantum computing、誤り訂正付きの本格機）への移行が、量子計算研究の成敗を分ける焦点である。",
    descriptionEn:
      "'Noisy Intermediate-Scale Quantum' — today's 50-to-1000-qubit devices without error correction (Preskill, 2018). Deep circuits are impossible under noise, so applications use noise-aware methods: variational algorithms (VQE), annealing, error mitigation. Demonstrations of quantum chemistry and quantum machine learning exist, yet no clear practical advantage over classical computing has been established. NISQ is the engineering validation era before fault-tolerant quantum computing.",
    related: ["sci-量子コンピュータ", "sci-量子誤り訂正", "sci-量子ビット"],
  },

  /* ── 量子通信 ── */
  {
    id: "sci-量子鍵配送" as WikiId,
    name: "量子鍵配送",
    nameEn: "Quantum key distribution",
    category: "科学",
    subCategory: "量子通信",
    entityType: "方法・指標",
    description:
      「量子力学の物理法則そのものを、盗聴不可能な暗号鍵の共有に使う」技術。BB84プロトコル（1984年、ベネットとブラッシー）が代表で、光子の偏光などの量子状態でビットを送り、受信側は測定基底を選んで鍵を共有する。盗聴者は量子状態を複製できない（no-cloning定理）ため、測定は必ず状態を乱し、送受信者は誤り率から盗聴を検出できる。この安全性は「計算コストの仮定」ではなく物理法則に基づく（情報理論的安全性）。実用化が最も進んだ量子技術で、金融・政府向けの市販システムが存在し、中国の「墨子号」衛星や北京-上海幹線で大規模実装が行われた。課題は距離（光ファイバーで数百 km が限界）、速度、そして実装上の側チャネル攻撃への対策であり、量子インターネットの中継技術（量子リピータ）との接続が次の焦点である。",
    descriptionEn:
      "Technology that turns quantum-mechanical law itself into unconditionally secure key sharing. In BB84 (Bennett-Brassard, 1984), bits ride on photon states; eavesdropping necessarily disturbs them since quantum states cannot be cloned, revealing itself as elevated error rates. Security rests on physics, not computational assumptions. QKD is the most mature quantum technology — commercial systems and the Micius satellite link exist — with distance, speed and side-channel attacks as open engineering challenges.",
    related: ["sci-量子もつれ", "sci-量子インターネット", "sci-量子テレポーテーション", "sci-不確定性原理"],
  },
  {
    id: "sci-量子テレポーテーション" as WikiId,
    name: "量子テレポーテーション",
    nameEn: "Quantum teleportation",
    category: "科学",
    subCategory: "量子通信",
    entityType: "機構・効果",
    description:
      「量子状態そのものを、物質の移動なしに別の場所へ転送する」技術（1993年に理論提唱、1997年に実験実証）。共有した量子もつれペアと、古典チャネルでの2ビットの情報伝達、そして元の状態の測定（ベル測定）を組み合わせることで、送信側の量子状態を受信側で完全に再現する。不思議に聞こえるが、これは物理法則に完全に準拠しており、もつれだけでは情報は伝わらず（no-cloningと因果構造のため）、古典通信が必須であるため超光速通信にはならない。量子リピータ（遠距離量子通信の中継）、分散量子コンピュータ間の状態転送、量子ネットワークの基本プロトコルとして、量子インターネット実現の核心技術である。地上1,000 km 規模の衛星実験も実証済みで、実用ネットワークの構築が進行中である。",
    descriptionEn:
      "Transferring a quantum state to a distant location without moving matter (proposed 1993, demonstrated 1997). A shared entangled pair plus two classical bits and a Bell measurement on the original state reproduce it exactly. No faster-than-light signaling occurs — classical communication is required and states cannot be cloned. Teleportation is the core protocol of quantum repeaters and distributed quantum computers, demonstrated over 1,000 km via satellite.",
    related: ["sci-量子もつれ", "sci-量子インターネット", "sci-量子鍵配送"],
  },
  {
    id: "sci-ベル不等式の検証実験" as WikiId,
    name: "ベル不等式の検証実験",
    nameEn: "Bell inequality experiments",
    category: "科学",
    subCategory: "量子通信",
    entityType: "観測・実験",
    description:
      「局所実在論（量子もつれは事前に決まった局所変数で説明できる）と量子力学を実験で区別する」歴史的実験群。ベルの不等式（1964年、ジョン・ベル）は、局所実在論なら従うべき相関の上限を与えるが、量子力学はこれを超えると予言する。アスペらの実験（1982年）が決定的な結果を出し、その後の「ルーズ」（測定設定を光速で固定できないほど遠方に分離）、「ドリブンなし」（検出効率の問題の解消）の改良を経て、2015年に loophole-free 実験が達成された。2022年、アスペ、クラウザー、ツァイリンガーへのノーベル物理学賞がこの分野の確立を記念した。結果は明確に量子力学の側にあり、「自然は局所実在論に従わない」ことが実験的事実になった。量子情報科学の実験的基礎であり、装置非依存（device-independent）暗号の理論的基盤でもある。",
    descriptionEn:
      "The experimental program distinguishing local realism from quantum mechanics. Bell's 1964 inequality bounds correlations under local hidden variables, which quantum mechanics violates. Aspect's 1982 experiment was decisive; loophole-free tests arrived in 2015, and the 2022 Nobel Prize (Aspect, Clauser, Zeilinger) marked the field's establishment. Nature demonstrably violates local realism — the experimental foundation of quantum information science and device-independent cryptography.",
    related: ["sci-量子もつれ", "sci-量子鍵配送", "sci-量子テレポーテーション"],
  },
  {
    id: "sci-量子インターネット" as WikiId,
    name: "量子インターネット",
    nameEn: "Quantum internet",
    category: "科学",
    subCategory: "量子通信",
    entityType: "組織・計画",
    description:
      「量子状態をノード間で転送・共有できるネットワーク」構想。現行のインターネットが古典情報を運ぶのに対し、量子インターネットは量子もつれや量子状態をネットワーク資源として配布する。実現には、①量子メモリ（状態を保持する量子リピータ）、②もつれの遠距離生成（光子を介したノード間もつれ）、③高忠実度の状態転送（量子テレポーテーション）、という三つの技術が必要で、現在は単純な2〜3ノードの実験ネットワーク（オランダの Delft、中国の墨子号衛星網）が構築されている段階。実現すれば、世界中の誰もが情報理論的に安全な通信（量子鍵配送のネットワーク化）、分散量子計算、高精度の時刻同期・天文観測ネットワークを利用できる。各国政府が戦略技術として投資する、2030年代の最重要インフラ候補の一つである。",
    descriptionEn:
      "A proposed network distributing quantum states and entanglement between nodes, rather than classical data. Realization requires quantum memories (repeaters), long-distance entanglement generation over photons, and high-fidelity teleportation. Simple few-node experimental networks exist (Delft, the Micius satellite). A quantum internet would enable globally secure communication, distributed quantum computing and precision sensing networks — a strategic infrastructure investment across governments for the 2030s.",
    related: ["sci-量子鍵配送", "sci-量子テレポーテーション", "sci-量子もつれ", "sci-量子コンピュータ"],
  },

  /* ── 素粒子 ── */
  {
    id: "sci-素粒子標準模型" as WikiId,
    name: "素粒子標準模型",
    nameEn: "Standard Model of particle physics",
    category: "科学",
    subCategory: "素粒子",
    entityType: "理論",
    description:
      「既知のすべての物質と、重力以外の三つの力（電磁気力、弱い力、強い力）を記述する」現代素粒子物理の枠組み。構成要素はクォーク6種、レプトン6種、ゲージボソン（光子、W、Z、グルーオン）、ヒッグス boson で、量子場理論（電弱理論と量子色力学）として定式化される。1970年代に確立され、CERNのLHCをはじめ数十年の実験で精密に検証され、2012年のヒッグス boson 発見で最後のピースが埋まった。一方で、重力を含まない、ニュートリノ質量を説明できない、ダークマター・ダークエネルギーを説明できない、CP対称性の破れが宇宙の物質・反物質非対称性に対して小さすぎる、という既知の限界がある。「実験的に正しいが究極ではない」理論であり、超対称性、追加次元、コンポジットモデルなどの拡張が探索されている。人類が到達した最も精密な物質理論である。",
    descriptionEn:
      "The framework describing all known matter and three of the four forces (excluding gravity): six quarks, six leptons, gauge bosons and the Higgs boson, formulated as quantum field theory. Established in the 1970s and verified to exquisite precision at the LHC, completed by the 2012 Higgs discovery. Known limits: it excludes gravity, cannot explain neutrino masses, dark matter/energy, or the matter-antimatter asymmetry. Correct but incomplete — extensions like supersymmetry and extra dimensions are actively sought.",
    related: ["sci-ヒッグス機構", "sci-クォーク模型", "sci-ニュートリノ振動", "sci-ダークマター", "sci-超対称性"],
  },
  {
    id: "sci-ヒッグス機構" as WikiId,
    name: "ヒッグス機構",
    nameEn: "Higgs mechanism",
    category: "科学",
    subCategory: "素粒子",
    entityType: "機構・効果",
    description:
      「素粒子に質量が与えられる仕組み」。真空が満たす「ヒッグス場」という場が宇宙全体に一様に存在し、粒子はこの場との相互作用の強さに応じて質量を獲得する（抵抗の中を動くと重く感じる、という描像）。電弱理論では、場の自発的対称性の破れにより W・Z ボソンに質量が与えられ、光子は質量ゼロのまま保たれる。1964年にヒッグス、 Englert、 Kibble らが提唱し、2012年、CERNのLHCでヒッグス boson（質量約125 GeV）が発見されて機構の実在が確定した。物理学史上最も重要な発見の一つであり、2013年のノーベル賞（ Englert とヒッグス）がこれを記念した。ヒッグス場の自然性（その質量スケールが量子補正で破壊されない理由）は素粒子理論の最重要の未解決問題であり、LHCの後継加速器（FCC等）の主要目標である。",
    descriptionEn:
      "The mechanism giving elementary particles mass: a ubiquitous Higgs field interacts with particles in proportion to their masses, like a medium resisting motion. Its spontaneous symmetry breaking gives W and Z bosons mass while photons remain massless. Proposed in 1964 (Higgs, Englert, Kibble), confirmed by the 125-GeV Higgs boson discovery at the LHC in 2012. Why the Higgs scale survives quantum corrections (naturalness) drives future collider physics.",
    related: ["sci-素粒子標準模型", "sci-超対称性", "sci-超弦理論"],
  },
  {
    id: "sci-クォーク模型" as WikiId,
    name: "クォーク模型",
    nameEn: "Quark model",
    category: "科学",
    subCategory: "素粒子",
    entityType: "理論",
    description:
      「ハドロン（陽子、中性子、パイ中間子など強い力で結ばれた粒子）は、より基本的なクォークの複合体である」とする理論（1964年、ゲルマンとツヴァイク）。クォークは上(up)、下(down)、 charm、 strange、 top、 bottom の6種（フレーバー）が知られ、それぞれに反粒子が存在する。陽子は uud、中性子は udd の三つのクォークで構成される。クォークは単独で観測されない（カラー閉じ込め）ため、存在証明はディープインエラスティック散乱（1970年代、SLAC）やハドロンのスペクトルの分類による。三つの「色」电荷が強い相互作用（量子色力学）の荷であり、素粒子標準模型の物質の側を構成する基礎である。ヒッグス機構・ニュートリノ振動と並ぶ、現代素粒子物理の確立された基礎理論である。",
    descriptionEn:
      "The theory (Gell-Mann and Zweig, 1964) that hadrons are composites of more fundamental quarks. Six flavors (up, down, charm, strange, top, bottom) plus antiquarks are known; the proton is uud, the neutron udd. Quarks are never seen alone (color confinement); evidence comes from deep inelastic scattering and hadron spectroscopy. Their three color charges are the charges of the strong interaction — the matter side of the Standard Model.",
    related: ["sci-素粒子標準模型", "sci-カラー閉じ込め", "sci-ヒッグス機構"],
  },
  {
    id: "sci-ニュートリノ振動" as WikiId,
    name: "ニュートリノ振動",
    nameEn: "Neutrino oscillation",
    category: "科学",
    subCategory: "素粒子",
    entityType: "現象・構造",
    description:
      「ニュートリノが飛行中に種類（フレーバー）を変える」現象。電子型、ミュー型、タウ型の三種のニュートリノが、質量固有の状態（質量固有状態）の重ね合わせとして振る舞うことで、飛距離とエネルギーに応じて相互に変換される。太陽ニュートリノ問題（観測される太陽ニュートリノが理論の3分の1しかない）の解決として1998年、スーパーカミオカンデと SNO が確定的な証拠を出し、2015年のノーベル賞（梶田隆章、 McDonald ）がこれを記念した。ニュートリノに質量があることの直接的証拠であり、素粒子標準模型の唯一の確定した拡張を意味する。CP対称性の破れ（ニュートリノと反ニュートリノの振動確率の違い）の探索は次世代実験（T2K、DUNE）の焦点で、宇宙の物質・反物質非対称性（バリオン数生成）の説明候補の一つである。",
    descriptionEn:
      "The phenomenon of neutrinos changing flavor in flight: the three flavor states are superpositions of mass eigenstates, converting with distance and energy. Resolving the solar neutrino problem, Super-Kamiokande and SNO established it in 1998 (Nobel 2015: Kajita, McDonald). It is direct evidence of neutrino mass — the confirmed extension of the Standard Model — and the search for CP violation in oscillations (T2K, DUNE) may explain the cosmic matter-antimatter asymmetry.",
    related: ["sci-素粒子標準模型", "sci-ヒッグス機構", "sci-ダークマター"],
  },
  {
    id: "sci-カラー閉じ込め" as WikiId,
    name: "カラー閉じ込め",
    nameEn: "Color confinement",
    category: "科学",
    subCategory: "素粒子",
    entityType: "機構・効果",
    description:
      「色荷を持つクォークやグルーオンは単独で観測されず、常に色荷が消える組み合わせ（ハドロン）としてしか存在できない」という量子色力学（QCD）の核心的性質。強い相互作用の結合定数は距離が離れるほど強くなる（漸近自由性の逆）ため、クォークを引き離そうとすると結合エネルギーが新しいクォーク対の生成に使われ、単独のクォークは永遠に取り出せない。この機構により、陽子や中性子などのハドロンが安定に存在できる。直接の理論的証明は格子上QCDの数値計算と理論的解析が進行中であり、ヤン・ミルズ質量ギャップ問題はミレニアム懸賞問題の一つである。クォーク・グルーオンプラズマ（高温高密度で閉じ込めが解かれる状態）はLHCやRHICで実際に生成・研究されている。素粒子物理と計算物理の境界領域の最重要課題である。",
    descriptionEn:
      'The core property of quantum chromodynamics: quarks and gluons cannot be isolated, appearing only in color-neutral hadrons. The strong coupling grows with distance (inverse of asymptotic freedom), so pulling quarks apart spends energy creating new pairs. Proving confinement rigorously is part of the Millennium Prize Yang-Mills mass-gap problem; lattice QCD computes it numerically, and quark-gluon plasma (deconfined matter) is produced at the LHC and RHIC.',
    related: ["sci-クォーク模型", "sci-ヤンミルズ理論", "sci-素粒子標準模型"],
  },

  /* ── ダークマター ── */
  {
    id: "sci-ダークマター" as WikiId,
    name: "ダークマター",
    nameEn: "Dark matter",
    category: "科学",
    subCategory: "ダークマター",
    entityType: "概念",
    description:
      「光を出さず、光を吸わず、しかし重力で確実に存在が示される」未知の物質成分。ラムダCDMモデルによれば宇宙の約27%を占める（通常物質は約5%）。存在の証拠は多方面から独立に与えられる。銀河の回転曲線が予測より外側まで平坦であること（銀河回転曲線問題）、銀河団の重力レンズ効果、宇宙マイクロ波背景放射の音響ピーク構造、銀河団衝突（バレット銀河団）でガスと重力中心が分離した観測、などである。候補は理論側から複数提案されており、WIMP（弱く相互作用する重い粒子）、アクシオン、ステライルニュートリノ、原始ブラックホールなどがある。数十年の直接検出実験（XENON、 LZ 、 PandaX 等）は感度を驚異的に向上させながら未検出であり、「モデルに縛られない探索」への転換が進行中の、現代物理の最重要の未解決問題の一つである。",
    descriptionEn:
      "The unknown matter component — emitting no light yet revealed gravitationally — about 27% of the universe. Independent evidence: flat galaxy rotation curves (the galaxy rotation problem), cluster lensing, CMB acoustic peaks, and the Bullet Cluster's separation of gas from the gravitational center. Candidates include WIMPs, axions, sterile neutrinos and primordial black holes. Decades of direct-detection experiments (XENON, LZ, PandaX) have found nothing, shifting the field toward model-agnostic searches.",
    related: ["sci-WIMP", "sci-アクシオン", "sci-銀河回転曲線問題", "sci-ラムダCDMモデル", "sci-ダークマター直接検出実験"],
  },
  {
    id: "sci-WIMP" as WikiId,
    name: "WIMP",
    nameEn: "Weakly interacting massive particle",
    category: "科学",
    subCategory: "ダークマター",
    entityType: "概念",
    description:
      「弱い相互作用をする重い素粒子」という、ダークマターの最有力候補の一つ。質量は数十 GeV から数 TeV 程度で、弱い力と重力を通じてのみ通常物質と相互作用すると想定される。魅力は「WIMP miracle」と呼ばれる一致である——素粒子理論で自然に予言される質量・相互作用強度の範囲が、初期宇宙の熱平衡からの湧出（freeze-out）で観測されるダークマター密度を再現する点である。LHCでの直接生成、地下の液体キセノン検出器（XENONnT、 LZ ）での直接検出、ガンマ線観測での間接検出の三方向から集中的に探索されたが、現時点で検出実績はない。未検出は理論を「より軽い、より弱い相互作用の領域」へ押し広げており、次世代検出器（ DARWIN 等の数トン規模検出器）とモデル非依存探索が次の段階である。ダークマター研究の中心概念である。",
    descriptionEn:
      "A leading dark matter candidate: a massive particle interacting only via weak force and gravity, typically tens of GeV to a few TeV. Its appeal is the 'WIMP miracle' — naturally predicted masses and couplings reproduce the observed relic density via thermal freeze-out. Direct searches (XENONnT, LZ), LHC production and indirect gamma-ray searches have found nothing, pushing theory toward lighter, feebler scenarios and ton-scale detectors like DARWIN.",
    related: ["sci-ダークマター", "sci-アクシオン", "sci-ダークマター直接検出実験", "sci-素粒子標準模型"],
  },
  {
    id: "sci-アクシオン" as WikiId,
    name: "アクシオン",
    nameEn: "Axion",
    category: "科学",
    subCategory: "ダークマター",
    entityType: "概念",
    description:
      「強い力のCP対称性問題の解決策として理論的に予言され、ダークマター候補にもなった」仮説的素粒子（1977年、ペチェイとキン）。量子色力学には「なぜ強い力が電荷パリティ（CP）を破らないのか」という理論的な微調整問題（強CP問題）があり、アクシオンという追加の場を導入するとこれが自然に解決される。質量は非常に軽く（マイクロ eV からミリ eV 程度）、通常物質との相互作用は極めて弱い。初期宇宙で生成されたアクシオン場の凝集がコールドダークマターとして振る舞うため、WIMP探索の空白を埋める有力候補である。ADMX のようなマイクロ波共振器による探索、ライトシャイニング実験（強磁場中で光子↔アクシオン変換）、星の冷却観測（恒星の光度制約）など多様な探索が進行中である。理論的必然性とダークマター候補性を兼ね備えた、現代物理の最重要の探索対象である。",
    descriptionEn:
      "A hypothetical particle predicted to solve the strong CP problem of QCD (Peccei-Quinn, 1977) that also became a leading dark matter candidate. Ultralight (micro- to milli-eV) and feebly interacting, axion-field condensates behave as cold dark matter, filling the gap left by WIMP null results. Searches include microwave cavity experiments (ADMX), light-shining-through-walls, and stellar-cooling constraints — a uniquely motivated dark matter target.",
    related: ["sci-ダークマター", "sci-WIMP", "sci-ダークマター直接検出実験", "sci-素粒子標準模型"],
  },
  {
    id: "sci-銀河回転曲線問題" as WikiId,
    name: "銀河回転曲線問題",
    nameEn: "Galaxy rotation curve problem",
    category: "科学",
    subCategory: "ダークマター",
    entityType: "現象・構造",
    description:
      「銀河の外縁部の星々は、観測される物質の重力では説明できないほど速く回転している」という、ダークマター存在の最初の証拠となった観測事実。ニュートン力学では、銀河の可視物質（星とガス）が作る重力から予想される回転速度は外縁で減衰するはずだが、1970年代のルービンとフォードの精密観測により、回転曲線は外縁までほぼ平坦であることが判明した。この矛盾を説明するには、銀河を包み込むように見えない物質（ダークハロー）が数倍の質量を持つ必要がある。現代的な代替説として、モンディ（MOND、極小加速度では重力法則が変わる）や修正重力理論があるが、銀河団の重力レンズや宇宙マイクロ波背景放射を同時に説明するには、ダークマターの説明が優勢である。天文学史上最も影響力の大きい観測的発見の一つであり、ダークマター研究の起点である。",
    descriptionEn:
      "The observational fact that stars in galactic outskirts rotate too fast for the visible matter's gravity — the first evidence of dark matter. Rubin and Ford's 1970s measurements showed flat rotation curves where Newtonian predictions decay. A dark halo of several times the visible mass explains it. Alternatives like MOND exist but struggle with cluster lensing and the CMB, leaving dark matter the leading explanation and the origin of the dark-matter program.",
    related: ["sci-ダークマター", "sci-宇宙マイクロ波背景放射", "sci-ラムダCDMモデル"],
  },
  {
    id: "sci-ダークマター直接検出実験" as WikiId,
    name: "ダークマター直接検出実験",
    nameEn: "Dark matter direct detection",
    category: "科学",
    subCategory: "ダークマター",
    entityType: "観測・実験",
    description:
      「地球を通過するダークマター粒子が原子核に衝突する瞬間を、地下の検出器で直接観測する」実験計画。宇宙線を遮るため、深い地下（XENONnT はイタリアのグランサッソ地下1,400 m、 LZ は米国サンフォード地下1,500 m）に液体キセノンや液体アルゴンを用いた大質量検出器を設置する。感度は20年間で指数関数的に向上し、相互作用断面積の上限は10^-46 cm^2 まで迫ったが、現時点で確定的な検出はない。この「空白」は理論を WIMP より軽い・弱い相互作用領域（アクシオン、 sub-GeV ダークマター）へ押し広げ、検出方法の多様化（電子反跳、原子核反跳の両方の探索）が進む。検出実験、加速器実験、天文観測（間接検出）の三方向の探索が相互補完する、現代実験物理の最前線である。",
    descriptionEn:
      'Experiments observing dark matter particles scattering off nuclei, deep underground to shield from cosmic rays — liquid-xenon detectors like XENONnT (1,400 m at Gran Sasso) and LZ (1,500 m at Sanford). Sensitivity improved exponentially for decades, probing cross sections down to ~10^-46 cm^2 without a confirmed detection. The null results push theory toward lighter, feebler scenarios (axions, sub-GeV dark matter) and diversified detection channels.',
    related: ["sci-ダークマター", "sci-WIMP", "sci-アクシオン"],
  },
] as const satisfies readonly WikiEntry[]
