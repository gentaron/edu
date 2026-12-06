import type { WikiId, WikiEntry } from "@/types"

/* ═════════════════════════════════════════════════════════════
   Genesis Vault 科学用語大全 — 量子力学 / 量子計算 / 量子通信
   1用語 = 1エントリ。すべて人物・生命体ではなく概念・理論・装置であり、
   related で相互接続する。
   ═════════════════════════════════════════════════════════════ */

export const WIKI_SCIENCE_QUANTUM = [
  /* ── 量子力学 ── */
  {
    id: "sci-量子力学" as WikiId,
    name: "量子力学",
    nameEn: "Quantum mechanics",
    category: "科学",
    subCategory: "量子力学",
    entityType: "理論",
    description:
      "原子・電子・光子など微小スケールの物理を記述する基礎理論。1900年のプランクの量子仮説、1905年のアインシュタインの光量子説、1925〜27年のハイゼンベルク・シュレディンガー・ボルン・ディラックらによる定式化を経て確立された。状態は状態ベクトル（波動関数）で表され、時間発展はシュレディンガー方程式に従い、観測確率はボルンの規則で与えられる。古典物理と根本的に異なる三本柱——重ね合わせ、量子もつれ、不確定性原理——は、半導体・レーザー・MRI・原子時計など現代技術の全域を支えると同時に、測定問題という解釈上の大問題（コペンハーゲン解釈、多世界解釈、ボーム力学など）を抱える。量子場理論への拡張により素粒子物理の基盤となり、量子計算・量子通信の土台でもある、20世紀以降の物理学の根幹である。",
    descriptionEn:
      "The fundamental theory of matter and light at atomic scales, established by Planck's quantum hypothesis (1900), Einstein's light quanta (1905) and the formulations of Heisenberg, Schrödinger, Born and Dirac (1925-27). States are state vectors evolving unitarily under the Schrödinger equation, with probabilities given by the Born rule. Superposition, entanglement and uncertainty underpin semiconductors, lasers, MRI and atomic clocks, while the measurement problem still divides interpretations.",
    related: ["sci-シュレディンガー方程式", "sci-不確定性原理", "sci-量子もつれ", "sci-重ね合わせの原理", "sci-量子場理論"],
  },
  {
    id: "sci-シュレディンガー方程式" as WikiId,
    name: "シュレディンガー方程式",
    nameEn: "Schrödinger equation",
    category: "科学",
    subCategory: "量子力学",
    entityType: "方程式・法則",
    description:
      "量子状態の時間発展を記述する基本方程式（1926年、シュレディンガー）。iħ ∂ψ/∂t = Ĥψ の形で書かれ、Ĥ は系のハミルトニアン（エネルギー演算子）、ψ は状態を表す波動関数である。ニュートン方程式の量子版に相当し、線形で時間反転対称なユニタリ発展を課すのが特徴。定常状態では時間に依存しない方程式になり、水素原子のスペクトルが精密に再現されたことが理論受容の決め手となった。化学結合・物性計算・原子核物理の全計算の出自であり、量子化学の Hartree-Fock 法や密度汎関数法もこの方程式の近似解法である。波動関数が何を表すのか（確率振幅か、実在か）は測定問題として解釈論争が続くが、方程式そのものの予測力は10^-15オーダーまで検証され、量子力学の計算的中核である。",
    descriptionEn:
      "The fundamental evolution equation of quantum mechanics (Schrödinger, 1926): iħ ∂ψ/∂t = Ĥψ, the quantum analogue of Newton's second law. Linear, unitary and time-reversal symmetric, its stationary form reproduced the hydrogen spectrum exactly. It underlies quantum chemistry methods and all computational material science, while the meaning of the wavefunction remains the measurement problem.",
    related: ["sci-量子力学", "sci-重ね合わせの原理", "sci-不確定性原理", "sci-量子場理論"],
  },
  {
    id: "sci-不確定性原理" as WikiId,
    name: "不確定性原理",
    nameEn: "Uncertainty principle",
    category: "科学",
    subCategory: "量子力学",
    entityType: "方程式・法則",
    description:
      "位置と運動量など、相补律従（共役）な物理量の組は同時に任意精度で確定できないという原理（1927年、ハイゼンベルク）。ΔxΔp ≥ ħ/2 として表される。誤解されがちだが「測定が系を乱すから」ではなく、位置と運動量の演算子が可換でない（[x,p] = iħ）という量子状態の本質的性質からくる制約である。フーリエ変換の数学的同一物であり、時間と周波数、エネルギーと寿命にも同型の制約が働く。真空が「厳密な無」になれないこと（零点揺らぎ、カシミール効果）、原子が潰れずに存在する最小スケール、量子計算におけるノイズの根本由来など、量子現象の広範な帰結を持つ。オイラーの等式やブラックホールのプランク長極限など、量子力学と重力の接点でも原理的な役割を果たす。",
    descriptionEn:
      "Conjugate quantities such as position and momentum cannot be simultaneously sharp (Heisenberg, 1927): ΔxΔp ≥ ħ/2. This is a property of non-commuting operators — the Fourier-duality of the state — not measurement disturbance. It explains zero-point fluctuations, atomic stability and fundamental noise in quantum technologies.",
    related: ["sci-量子力学", "sci-シュレディンガー方程式", "sci-量子ビット"],
  },
  {
    id: "sci-量子もつれ" as WikiId,
    name: "量子もつれ",
    nameEn: "Quantum entanglement",
    category: "科学",
    subCategory: "量子力学",
    entityType: "機構・効果",
    description:
      "複数粒子の量子状態が個々の状態に還元できない形で結びつき、片方の測定結果が空間的に離れたもう片方と相関する現象。EPR論文（1935年）でアインシュタインらが「不気味な遠隔作用」として理論の不完全さの証拠とみなしたのに対し、ベルの不等式（1964年）は局所実在論と量子力学のどちらが正しいかを実験で判定できることを示し、アスペクト（1982年）以降の実験が量子力学側を完全に支持した（2022年ノーベル物理学賞）。もつれは計算資源として動員できる：量子テレポーテーション・量子鍵配送・量子計算の高速化・量子誤り訂正のすべてがもつれを燃料とする。宇宙マイクロ波背景放射ゆらぎの起源ともなり、熱力学的時間の矢、ホログラフィック原理（もつれエントロピーと時空幾何の関係）へと接続する、量子情報時代の最重要資源である。",
    descriptionEn:
      "The non-classical correlation in which quantum states of separated particles cannot be described independently. The EPR paradox (1935) was answered by Bell's theorem (1964) and definitive experiments (Aspect 1982 onward, Nobel 2022). Entanglement powers teleportation, QKD, quantum computing and error correction, and links quantum information to spacetime geometry in holography.",
    related: ["sci-量子テレポーテーション", "sci-量子鍵配送", "sci-量子コンピュータ", "sci-量子力学", "sci-ホログラフィック原理"],
  },
  {
    id: "sci-重ね合わせの原理" as WikiId,
    name: "重ね合わせの原理",
    nameEn: "Quantum superposition",
    category: "科学",
    subCategory: "量子力学",
    entityType: "概念",
    description:
      "量子系が「ありうる状態の線形結合」を同時に表現できるという原理。α|0⟩ + β|1⟩ の形で、係数（確率振幅）の絶対値が観測確率、位相差が干渉パターンを決める。二重スリット実験の干渉縞はその最も純粋な顕現であり、位相という情報が物理的効果を持つ点が古典確率と根本的に異なる。シュレディンガーの猫の思考実験は重ね合わせを巨視的世界へ引き延ばしたパラドックスだが、実際には環境との相互作用で位相情報が急速に流出するデコヒーレンスにより巨視的重ね合わせは消える——この機構の理解が量子計算の障壁であり克服対象である。量子ビットの並列性、量子干渉計量（重力波検出）、分子の量子化学計算など、量子技術の本質はすべて「重ね合わせをいかに保持し、干渉させ、読み出すか」に集約される。",
    descriptionEn:
      "The principle that quantum systems can exist as linear combinations of possible states, α|0⟩ + β|1⟩, where amplitudes set probabilities and relative phases produce interference — the double-slit experiment in its purest form. Decoherence destroys macroscopic superpositions; preserving, interfering and reading out superposition is the essence of quantum technology.",
    related: ["sci-量子力学", "sci-シュレディンガー方程式", "sci-量子ビット", "sci-量子コンピュータ"],
  },

  /* ── 量子計算 ── */
  {
    id: "sci-量子コンピュータ" as WikiId,
    name: "量子コンピュータ",
    nameEn: "Quantum computer",
    category: "科学",
    subCategory: "量子計算",
    entityType: "装置・施設",
    description:
      "重ね合わせともつれを計算資源として用いる計算装置。起源はファインマンの「量子系のシミュレーションは古典計算機では指数関数的に高価になる。ならば量子系自身で計算させよ」という着想（1981〜82年）に遡る。代表的手法は超伝導量子ビット（Google・IBM）、イオントラップ（IonQ・Quantinuum）、光子（Xanadu）、中性原子（QuEra）などで、物理実装ごとに強みが分かれる。目標は段階的に据えられ、NISQ（ノイズあり中規模量子）時代を経て、誤り訂正による「論理量子ビット」の構築が現在の主戦場。暗号解読（Shor法）・量子化学シミュレーション・最適化・機械学習への応用が期待される一方、万能高速化ではない点（優位性が証明された問題クラスは限定的）が専門的合意である。量子誤り訂正の閾値達成が実用化の分水嶺とみなされている。",
    descriptionEn:
      "A computer using superposition and entanglement as computational resources, tracing to Feynman's 1981-82 proposal to simulate quantum systems with quantum hardware. Implementations include superconducting qubits (Google, IBM), trapped ions, photonics and neutral atoms. The frontier is fault-tolerant logical qubits via quantum error correction, targeting cryptanalysis, quantum chemistry simulation and optimization.",
    related: ["sci-量子ビット", "sci-量子アルゴリズム", "sci-量子誤り訂正", "sci-量子優位性", "sci-高性能計算", "sci-量子力学"],
  },
  {
    id: "sci-量子ビット" as WikiId,
    name: "量子ビット",
    nameEn: "Quantum bit (qubit)",
    category: "科学",
    subCategory: "量子計算",
    entityType: "概念",
    description:
      "量子計算の情報単位。|0⟩ と |1⟩ の重ね合わせ α|0⟩ + β|1⟩ をとれ、ブロッホ球面上の点として可視化される。古典ビットとの決定的な違いは二つ：（1）連続的な状態空間を持つが測定すると 0/1 に崩壊する、（2）もつれにより n 量子ビットの状態空間が 2^n 次元になり、古典記述が指数爆発する。物理実装は超伝導回路（ジョセフソン接合）、イオンの内部状態、光子の偏光、中性原子のラビ状態など多様で、コヒーレンス時間・ゲート精度・接続性・スケーラビリティがトレードオフをなす。no-cloning 定理により単純コピーが不可能なため、古典計算機のようなバックアップ戦略が使えず、量子誤り訂正という独立した技術体系を生んだ。量子コンピュータの性能は「良質な量子ビットをいくつ物理的・論理的に持てるか」に集約される。",
    descriptionEn:
      "The information unit of quantum computing: a two-level system in superposition α|0⟩ + β|1⟩, visualized on the Bloch sphere. n qubits span a 2^n-dimensional state space, and the no-cloning theorem forbids simple backups, giving rise to quantum error correction. Implementations span superconducting circuits, trapped ions, photons and neutral atoms.",
    related: ["sci-量子コンピュータ", "sci-重ね合わせの原理", "sci-量子もつれ", "sci-量子誤り訂正", "sci-不確定性原理"],
  },
  {
    id: "sci-量子アルゴリズム" as WikiId,
    name: "量子アルゴリズム",
    nameEn: "Quantum algorithm",
    category: "科学",
    subCategory: "量子計算",
    entityType: "方法・指標",
    description:
      "量子ビットの重ね合わせ・干渉・もつれを設計的に利用して古典計算より速く解を得るアルゴリズム。二つの金字塔が Shor の素因数分解法（1994年、RSA暗号を多項式時間で破る——公開鍵暗号社会に戦略的衝撃）と Grover の探索法（1996年、未整列データ探索を √N に高速化）である。このほか量子フーリエ変換、量子位相推定、VQE（変分量子固有値法）、QAOA、HHL線形方程式解法など、化学・材料・最適化・機械学習向けのアルゴリズム群が発展中。設計の鍵は「正解の振幅を干渉で強め、誤答を打ち消す」インターフェース構造にあり、単純な並列性（全状態を同時に計算する）では加速しないという点は正確に理解される必要がある。量子優位性の理論的基盤であり、アルゴリズムの発見が量子計算の応用地図を直接広げる。",
    descriptionEn:
      "Algorithms exploiting superposition, interference and entanglement for speedups over classical computation. Landmarks are Shor's factoring algorithm (1994, threatening RSA) and Grover's √N search (1996), alongside quantum simulation, VQE, QAOA and quantum phase estimation. The design art is amplifying correct amplitudes through interference.",
    related: ["sci-量子コンピュータ", "sci-量子優位性", "sci-量子ビット", "sci-高性能計算"],
  },
  {
    id: "sci-量子誤り訂正" as WikiId,
    name: "量子誤り訂正",
    nameEn: "Quantum error correction",
    category: "科学",
    subCategory: "量子計算",
    entityType: "方法・指標",
    description:
      "no-cloning 定理のため古典的バックアップが使えない量子情報を、複数の物理量子ビットへ分散エンコードしてノイズから守る技術。Shor の9量子ビット符号（1995年）以来、スタビライザー符号の理論が体系化され、現在は表面符号（surface code）が主流である。核心は閾値定理：物理量子ビットの誤り率が閾値（表面符号で約1%）未満なら、符号のスケール拡大により論理エラー率を指数関数的に抑えられる。1論理量子ビットに数百〜千以上の物理量子ビットを要する overhead が実用化の最大障壁だったが、近年は閾値以下の運転で論理量子ビットが物理単体より長寿命になることが実験実証され、分水嶺を越えたとする見方が強まっている。デコーディング（MLの応用含む）、量子ビット間接続、キャリブレーション自動化など、量子計算工学の中核技術である。",
    descriptionEn:
      "The technique of protecting quantum information by distributing it across many physical qubits (Shor's 9-qubit code, 1995; now dominated by the surface code). The threshold theorem guarantees exponential suppression of logical errors below ~1% physical error rate, and recent experiments demonstrated logical qubits outliving their physical constituents — the watershed toward fault tolerance.",
    related: ["sci-量子コンピュータ", "sci-量子ビット", "sci-量子優位性"],
  },
  {
    id: "sci-量子優位性" as WikiId,
    name: "量子優位性",
    nameEn: "Quantum advantage",
    category: "科学",
    subCategory: "量子計算",
    entityType: "概念",
    description:
      「ある具体的計算タスクを、量子計算機が最良の古典アルゴリズムより有意に高速に実行できる」という概念的境界線。2019年にGoogleの53量子ビット超伝導チップがランダム回路サンプリングで初めて主張し、2020年に中国の光子計算機がボーズサンプリングで追従した。しかし「優位性の証明」は攻防が続く研究領域である——主張のたびに改良された古典シミュレーションが追い上げ、タスクの実用性も問われる。現在の専門的合意は、（1）原理的優位性は理論的に確からしい、（2）実用的な問題での優位性は未達、（3）達成の鍵は誤り訂正後の論理量子ビット、である。意味論的には「量子卓越性」から「量子優位性」への用語変更（社会文脈への配慮）も行われた。ベンチマーク設計、古典アルゴリズムとの競争、検証可能性は、量子計算の科学的方法論そのものを鍛える場となっている。",
    descriptionEn:
      "The demonstration that a quantum computer performs a specific task infeasible for the best classical algorithms — first claimed in 2019 with random circuit sampling and in 2020 with boson sampling. Claims invite improved classical simulations, so the consensus is: theoretical advantage is plausible, practical advantage awaits error-corrected logical qubits.",
    related: ["sci-量子コンピュータ", "sci-量子アルゴリズム", "sci-高性能計算", "sci-量子誤り訂正"],
  },

  /* ── 量子通信 ── */
  {
    id: "sci-量子テレポーテーション" as WikiId,
    name: "量子テレポーテーション",
    nameEn: "Quantum teleportation",
    category: "科学",
    subCategory: "量子通信",
    entityType: "現象・構造",
    description:
      「未知の量子状態を、その物質的担体を移動させずに遠隔地へ再現する」プロトコル（理論提案1993年、実験1997年）。送信者と受信者があらかじめ共有したもつれ対と、送信者が行うベル測定、そして古典チャネル経由の2ビット通信を組み合わせ、受信側がユニタリ変換で状態を再構成する。重要な制約が二つ：no-cloning 定理により元の状態は必ず破壊される（複製ではなく転送）、古典通信が不可欠のため情報伝送は光速を超えない。したがってSFの瞬間移動ではなく、量子情報の「安全な転送プロトコル」である。2017年には衛星「墨子号」により地上・衛星間1400kmのテレポーテーションが実現。量子インターネットの基本処理であり、量子誤り訂正や分散量子計算の構成要素でもある。同期（もつれ共有）と同定（ベル測定結果の伝送）の役割分担が本質である。",
    descriptionEn:
      "The protocol reproducing an unknown quantum state at a distant site without moving its carrier (proposed 1993, demonstrated 1997), using a shared entangled pair, a Bell measurement and a classical 2-bit channel. The original state is destroyed (no cloning) and no faster-than-light signaling occurs; the 2017 Micius satellite achieved ground-to-satellite teleportation over 1400 km.",
    related: ["sci-量子もつれ", "sci-量子インターネット", "sci-量子鍵配送", "sci-量子力学"],
  },
  {
    id: "sci-量子鍵配送" as WikiId,
    name: "量子鍵配送",
    nameEn: "Quantum key distribution (QKD)",
    category: "科学",
    subCategory: "量子通信",
    entityType: "方法・指標",
    description:
      "量子力学の物理法則そのものを安全性の根拠とする暗号鍵共有技術。BB84プロトコル（1984年）は偏光した単一光子をランダムな基底で送り、盗聴者の測定が不可避に状態を乱す（不確定性原理）ため、誤り率の監視だけで傍受を検出できる。E91（1991年）はもつれとベル不等式検証を用いる。計算困難性（RSAの素因数分解など）に頼らない点が根本的に異なり、量子計算機が現行暗号を破る未来でも安全な「量子耐性」技術として戦略的価値を持つ。実用化では光ファイバー網（100km級）と衛星リンク（墨子号、7600km級）が補完し、東京QKDネットワークなどの実証も行われた。残る課題は伝送損失に対する量子リピータ（まだ実用段階にない）、実装側の脆弱性（デバイス非完荘性攻撃）、鍵レートであり、測定デバイス非依存型（MDI-QKD）などの強化が進む。",
    descriptionEn:
      "Key sharing whose security rests on physical law rather than computational hardness: in BB84 (1984) eavesdropping unavoidably disturbs single-photon states, betraying itself through elevated error rates; E91 (1991) uses entanglement. Fiber links (100 km class) and satellite links (Micius, 7600 km class) complement each other, with device-independent variants closing implementation loopholes.",
    related: ["sci-量子もつれ", "sci-量子テレポーテーション", "sci-量子インターネット", "sci-不確定性原理"],
  },
  {
    id: "sci-量子インターネット" as WikiId,
    name: "量子インターネット",
    nameEn: "Quantum internet",
    category: "科学",
    subCategory: "量子通信",
    entityType: "装置・施設",
    description:
      「量子もつれをノード間で分配し、量子情報そのものをやりとりできるネットワーク」の構想（キンブルの展望論文2008年が原型的）。現行インターネットが古典ビットを送るのに対し、量子インターネットは重ね合わせともつれを遠隔ノード間で共有し、量子テレポーテーション・分散量子計算・安全な鍵配送・高感度センサネットワークを可能にする。技術的柱は三つ：量子もつれ源（自在にペアを生成）、量子メモリ（もつれを保存する原子系エンタングルメンタップドメモリ）、量子リピータ（光ファイバーの指数損失を、もつれスワッピングと量子精製で乗り越える中継器）。2021年にオランダ・デルフトで3ノード network のもつれ分配が実証されたのが最初期の里程碑であり、衛星リンクとのハイブリッド構成も探索されている。古典インターネットの発展史（ARPA-NETから40年）を鑑みると、量子インターネットは段階的な成長（第0〜第7世代の段階論）を辿ると予測される。",
    descriptionEn:
      "The vision of a network distributing entanglement between nodes (Kimble's 2008 blueprint), enabling teleportation, distributed quantum computing, QKD and sensor networks. Three pillars — entanglement sources, quantum memories and quantum repeaters overcoming fiber loss via entanglement swapping — were joined in 2021 by the first three-node entanglement network (Delft).",
    related: ["sci-量子テレポーテーション", "sci-量子鍵配送", "sci-量子もつれ", "sci-量子コンピュータ"],
  },
] as const satisfies readonly WikiEntry[]
