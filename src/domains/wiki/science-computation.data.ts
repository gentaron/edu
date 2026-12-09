import type { WikiId, WikiEntry } from "@/types"

/* ═════════════════════════════════════════════════════════════
   Genesis Vault 科学用語大全 — AI / AI for Science / HPC / ロボティクス
   ═════════════════════════════════════════════════════════════ */

export const WIKI_SCIENCE_COMPUTATION = [
  /* ── AI ── */
  {
    id: "sci-機械学習" as WikiId,
    name: "機械学習",
    nameEn: "Machine learning",
    category: "科学",
    subCategory: "AI",
    entityType: "分野",
    description:
      "データから規則を自動的に学習し、未知の入力に対して予測や判断を行うアルゴリズムの体系。教師あり学習（ラベル付きデータからの分類・回帰）、教師なし学習（クラスタリング、次元削減）、強化学習（試行錯誤による方策の最適化）に大別される。1950年代のパーセプトロンに起源を持ち、統計学・最適化・計算機科学の融合として発展した。画像認識、音声認識、機械翻訳、推薦システム、創薬、気象予報など、現代技術の広範な基盤であり、深層学習の成功（2010年代以降）によって科学・産業の構造を変えた。バイアス・プライバシー・説明可能性といった倫理的課題も、技術と並行して研究される分野となっている。",
    descriptionEn:
      "Algorithms that learn patterns from data to predict and decide: supervised learning, unsupervised learning and reinforcement learning. From the 1950s perceptron to today's foundations of vision, speech, translation, recommendation, drug discovery and forecasting, machine learning — turbocharged by deep learning — has restructured science and industry.",
    related: ["sci-深層学習", "sci-強化学習", "sci-AlphaFold"],
  },
  {
    id: "sci-深層学習" as WikiId,
    name: "深層学習",
    nameEn: "Deep learning",
    category: "科学",
    subCategory: "AI",
    entityType: "方法・指標",
    description:
      "多層のニューラルネットワークで特徴を階層的に学習する機械学習の手法。2012年のAlexNetによる画像認識の躍進を契機に爆発的に普及し、畳み込みネットワーク（画像）、再帰ネットワーク（系列）、そしてTransformer（2017年、注意機構）へと発展した。成功の要因は、大規模データ、GPUによる並列計算、誤差逆伝播法に基づく効率的な学習の三つの揃いで、モデルのスケーリング（パラメータ・データ・計算量を増やすほど能力が向上するスケーリング則）が発見された。画像認識から生成AI（拡散モデル）、科学計算（AlphaFold）まで応用は全域に及ぶが、膨大な計算資源の消費、データの偏り、説明可能性が課題として残る。",
    descriptionEn:
      "Learning hierarchical features with multi-layer neural networks — exploding after AlexNet's 2012 breakthrough, evolving through CNNs, recurrent networks and the Transformer (2017). Its success rested on big data, GPU compute and backpropagation, with scaling laws governing capability growth; applications span vision, generative AI and scientific computing (AlphaFold).",
    related: ["sci-機械学習", "sci-トランスフォーマー", "sci-大規模言語モデル", "sci-スーパーコンピュータ"],
  },
  {
    id: "sci-トランスフォーマー" as WikiId,
    name: "トランスフォーマー",
    nameEn: "Transformer (deep learning architecture)",
    category: "科学",
    subCategory: "AI",
    entityType: "概念",
    description:
      "「注意機構（attention）だけを使い、再帰や畳み込みを排したニューラルネットワークアーキテクチャ」（2017年、Googleの論文 Attention Is All You Need）。系列の全要素が互いに直接参照できるため並列計算が可能で、長距離依存関係を効率的に捉える。この単純な設計が、大規模言語モデル（GPT、BERT）、画像認識（ViT）、音声、タンパク質構造予測（AlphaFold 2）、拡散モデルの条件付けなど、現代AIのほぼすべての基盤アーキテクチャとなった。スケーリング則と組み合わせ、「モデルを大きくするほど能力が伸びる」AI時代の技術的・経済的な起点である。",
    descriptionEn:
      "The architecture using only attention (Vaswani et al., 2017, 'Attention Is All You Need'), discarding recurrence and convolution. Its parallelism and long-range dependencies made it the foundation of nearly all modern AI — large language models, vision transformers, AlphaFold 2 and diffusion conditioning — the technical and economic starting point of the scaling era.",
    related: ["sci-深層学習", "sci-大規模言語モデル"],
  },
  {
    id: "sci-大規模言語モデル" as WikiId,
    name: "大規模言語モデル",
    nameEn: "Large language model",
    category: "科学",
    subCategory: "AI",
    entityType: "概念",
    description:
      "ウェブ規模のテキストを学習し、次のトークンを予測するだけで言語能力・推論能力・世界知識が創発する、数千億パラメータ規模のTransformerモデル（GPT-4、Claude、Gemini など）。Few-shot学習（例示だけで新しいタスクを遂行する）、指示追従、コード生成、多段階推論など、訓練時に明示教えていない能力がスケールとともに出現する（創発的能力）。人間のフィードバックによる強化学習（RLHF）により有用性と安全性が調整される。科学（文献理解、仮説生成、コード生成）、教育、業務のあらゆる場面に波及する一方、幻覚（もっともらしい誤り）、バイアス、著作権、エネルギー消費が社会的課題となっている。AI研究の現在の中心であり、AI for Science の基盤技術でもある。",
    descriptionEn:
      "Transformer models with hundreds of billions of parameters trained on web-scale text (GPT-4, Claude, Gemini), where language, reasoning and world knowledge emerge from next-token prediction. Emergent abilities — few-shot learning, instruction following, code generation — scale with compute, tuned by RLHF. They transform science, education and work while raising hallucination, bias and energy concerns.",
    related: ["sci-トランスフォーマー", "sci-深層学習", "sci-スーパーコンピュータ"],
  },
  {
    id: "sci-強化学習" as WikiId,
    name: "強化学習",
    nameEn: "Reinforcement learning",
    category: "科学",
    subCategory: "AI",
    entityType: "方法・指標",
    description:
      "「エージェントが環境と相互作用し、報酬を最大化する行動方策を試行錯誤で学習する」機械学習の枠組み（マルコフ決定過程、ベルマン方程式、Q学習）。チェスや囲碁では、AlphaGo（2016年、イ・セドルを破る）が、教師なしの自己対戦とモンテカルロ木探索で人間の直観を超える手を発見し、世界に衝撃を与えた。ロボティクスの運動制御、自動運転、資源探索、さらには大規模言語モデルのアライメント（RLHF）にも使われる。課題は報酬設計（報酬ハッキング）、サンプル効率、安全性であり、「目標を正しく与えることの難しさ」はAI安全性研究の核心でもある。",
    descriptionEn:
      "The framework where agents learn behavior policies maximizing reward through trial and error (Markov decision processes, Bellman equations, Q-learning). AlphaGo's 2016 victory over Lee Sedol via self-play and tree search stunned the world; applications span robot control, autonomous driving and the RLHF alignment of language models. Reward design and safety remain the core challenges.",
    related: ["sci-機械学習", "sci-深層学習"],
  },
  {
    id: "sci-汎用人工知能" as WikiId,
    name: "汎用人工知能",
    nameEn: "Artificial general intelligence (AGI)",
    category: "科学",
    subCategory: "AI",
    entityType: "概念",
    description:
      "「人間ができるほぼすべての認知的作業を、人間と同等以上の水準で遂行できる」人工知能という、AI研究の最終目標とされる概念。現在のAIは特定領域に特化する傾向があり（狭義AI）、汎用性は大規模言語モデルの創発的能力によって部分的に近づきつつあるが、長期的計画、物理的世界との接地（embodiment）、真の因果理解などのギャップは大きい。AGIの実現時期予測は専門家でも数年から数十年にわたり大きく割れ、それがもたらす経済・社会・安全保障の変化への備え（AI安全性、アライメント研究）が国際的な課題となっている。技術的にはスケーリングの継続、新アーキテクチャ、世界モデル、神経記号システムの統合が候補経路として議論されている。",
    descriptionEn:
      "The hypothesized end-goal of AI research: systems performing nearly all cognitive tasks at or above human level. Today's models approach generality partially through emergent LLM abilities, yet long-horizon planning, grounding and causal understanding remain gaps; expert timelines range from years to decades, making alignment and safety research an international priority.",
    related: ["sci-大規模言語モデル", "sci-機械学習"],
  },

  /* ── AI for Science ── */
  {
    id: "sci-AlphaFold" as WikiId,
    name: "AlphaFold",
    nameEn: "AlphaFold",
    category: "科学",
    subCategory: "AI for Science",
    entityType: "組織・計画",
    description:
      "DeepMindが開発した、アミノ酸配列からタンパク質の三次元構造を予測するAIシステム。第2版（2021年）は実験による構造決定と同等の精度を達成し、構造生物学の50年間の難問（タンパク質折り畳み問題）を事実上解決した（2024年ノーベル化学賞、ハスピスとジャンパー）。予測構造のデータベース（2億以上のタンパク質）は公開され、創薬、酵素設計、生物学研究の基盤となった。後継のAlphaFold 3はタンパク質-DNA-リガンド複合体など分子間相互作用まで予測する。AIが科学の発見プロセスそのものを変えた最初の記念碑であり、AI for Science の象徴である。",
    descriptionEn:
      "DeepMind's AI predicting 3-D protein structures from amino-acid sequences. AlphaFold 2 (2021) matched experimental accuracy, effectively solving the 50-year protein-folding problem (Nobel Chemistry 2024: Hassabis and Jumper); its public database of 200+ million structures underpins drug discovery and biology, and AlphaFold 3 extends to molecular complexes — the monument of AI for Science.",
    related: ["sci-深層学習", "sci-タンパク質工学", "sci-機械学習原子間ポテンシャル"],
  },
  {
    id: "sci-機械学習原子間ポテンシャル" as WikiId,
    name: "機械学習原子間ポテンシャル",
    nameEn: "Machine-learned interatomic potential",
    category: "科学",
    subCategory: "AI for Science",
    entityType: "方法・指標",
    description:
      "量子力学計算（DFTなど）の精度を保ちながら、分子動力学を数桁速くするAIポテンシャル。原子配置からエネルギーと力を学習するニューラルネットワーク（Behler-Parrinello神経ネットワークポテンシャル、2007年に始まり、グラフニューラルネットワークポテンシャル NequIP、MACE などへ発展）で、第一原理計算のデータから原子間相互作用を学ぶ。数百万原子のシミュレーションが可能になり、材料探索、触媒反応、相転移の研究が加速した。化学精度を保つ汎用性（転移学習、不確実性定量化）が現在の研究焦点であり、材料・化学のシミュレーションを根本から変える技術である。",
    descriptionEn:
      "AI potentials learning energies and forces from first-principles data (DFT), accelerating molecular dynamics by orders of magnitude at quantum accuracy — from Behler-Parrinello neural network potentials (2007) to modern graph-neural-network models (NequIP, MACE). They enable million-atom simulations for materials discovery and catalysis, with transferability and uncertainty quantification as the current frontier.",
    related: ["sci-AlphaFold", "sci-数値シミュレーション", "sci-深層学習"],
  },
  {
    id: "sci-自動科学発見" as WikiId,
    name: "自動科学発見",
    nameEn: "Automated scientific discovery",
    category: "科学",
    subCategory: "AI for Science",
    entityType: "概念",
    description:
      "「仮説の生成、実験の設計、実行、解析、論文執筆までをAIが行う」科学の自動化という、AI for Science の次段階。機械学習による法則の発見（データから微分方程式を復元するSINDy）、ロボティック実験室（自律的に実験を繰り返す自己駆動ラボ）、大規模言語モデルによる文献統合と仮説生成、ベイズ最適化・能動学習による実験効率化が組み合わさる。材料の自動探索、合成経路計画、天文学の異常検知など、すでに実績が積み上がっている。科学者の役割は「問いの設定と解釈」へ移行し、科学の方法論自体が再定義されつつある。再現性・検証可能性・責任の所在が、新しい科学論の課題である。",
    descriptionEn:
      "The next stage of AI for Science: AI generating hypotheses, designing and running experiments and interpreting results — law discovery from data (SINDy), self-driving laboratories, LLM-based literature synthesis and Bayesian optimization for experiment efficiency. Already proven in materials screening, synthesis planning and astronomical anomaly detection, it is redefining scientific method itself.",
    related: ["sci-AlphaFold", "sci-大規模言語モデル", "sci-機械学習気象予報"],
  },
  {
    id: "sci-機械学習気象予報" as WikiId,
    name: "機械学習気象予報",
    nameEn: "Machine-learning weather forecasting",
    category: "科学",
    subCategory: "AI for Science",
    entityType: "方法・指標",
    description:
      "数値気象予報（スーパーコンピュータで大気の物理方程式を解く従来法）を、深層学習で置き換える・加速する技術。GraphCast（DeepMind、2023年）は10日先の全球予報を1分以内で計算し、世界最高の数値モデル（ECMWF）を多くの指標で上回った。Pangu-Weather（華為）、FourCastNet（NVIDIA）などが競合し、現在は気象機関の業務予報に組み込まれつつある。強い能力を示す一方、極端現象の予測の信頼性、不確実性の定量化（アンサンブル）、気候変動シナリオへの外挿が課題。数十年にわたる観測データ（再解析データ）が学習の基盤であり、物理モデルとAIモデルの融合（ハイブリッド予報）が次の段階である。",
    descriptionEn:
      "Deep learning replacing or accelerating numerical weather prediction: GraphCast (DeepMind, 2023) produces 10-day global forecasts in under a minute, beating the best physical models on many metrics; Pangu-Weather and FourCastNet compete and are entering operational use. Challenges include extreme events, uncertainty quantification and climate extrapolation, with hybrid physics-AI forecasting as the next stage.",
    related: ["sci-数値シミュレーション", "sci-自動科学発見"],
  },

  /* ── HPC ── */
  {
    id: "sci-スーパーコンピュータ" as WikiId,
    name: "スーパーコンピュータ",
    nameEn: "Supercomputer",
    category: "科学",
    subCategory: "HPC",
    entityType: "装置・施設",
    description:
      "科学技術計算の最高性能を追求する計算機システム。性能はFLOPS（1秒あたりの浮動小数点演算数）で測られ、TOP500ランキングが世界的な指標となる。地球規模の気候モデル、宇宙のシミュレーション、核融合プラズマ、創薬、格子QCDなど、実験では扱えないスケールの科学を支える。富岳（理研、2020年世界1位）はAI・ビッグデータ・シミュレーションの統合を目指した設計が特徴。近年はGPUアクセラレータの導入（Frontier、El Capitan などエクサスケール機）が主流で、消費電力（数万kW）と冷却が運用の鍵。量子コンピュータとのハイブリッド（量子-古典連携）が次世代の方向性である。",
    descriptionEn:
      "Systems pursuing the highest scientific-computing performance, measured in FLOPS (the TOP500 list). They power climate models, cosmological simulation, fusion plasma, drug discovery and lattice QCD; Fugaku (RIKEN) led the world in 2020 with an AI-bigdata-simulation co-design. Exascale machines (Frontier, El Capitan) now use GPU acceleration, and quantum-classical hybridization marks the next generation.",
    related: ["sci-並列計算", "sci-数値シミュレーション", "sci-ITER"],
  },
  {
    id: "sci-並列計算" as WikiId,
    name: "並列計算",
    nameEn: "Parallel computing",
    category: "科学",
    subCategory: "HPC",
    entityType: "方法・指標",
    description:
      "「一つの計算を多数のプロセッサで同時実行して速くする」ための原理と技術。データ並列（同じ演算を大量のデータに適用）、タスク並列（独立したタスクを分散）、パイプライン並列などの方式があり、MPI（メッセージパッシング）、OpenMP（共有メモリ）、CUDA（GPU）が標準的なプログラミングモデル。アルゴリズムの並列化可能性は「スピードアップの限界」（アムダールの法則：直列部分が全体速度を律速）と「スケーラビリティ」（グスタフソンの法則：問題を大きくすれば並列効率が上がる）で評価される。深層学習の学習は本質的に並列計算であり、GPU・TPUのようなアクセラレータの発達がAI革命の物質的基盤となった。",
    descriptionEn:
      "Executing one computation across many processors — data, task and pipeline parallelism with MPI, OpenMP and CUDA as standard models. Amdahl's law bounds speedup by the serial fraction; Gustafson's law favors scaling the problem. Deep learning is inherently parallel, and GPU/TPU accelerators became the material foundation of the AI revolution.",
    related: ["sci-スーパーコンピュータ", "sci-数値シミュレーション", "sci-分散深層学習"],
  },
  {
    id: "sci-数値シミュレーション" as WikiId,
    name: "数値シミュレーション",
    nameEn: "Numerical simulation",
    category: "科学",
    subCategory: "HPC",
    entityType: "方法・指標",
    description:
      "連続な物理法則（偏微分方程式）を、計算機で扱える離散問題に置き換えて解く技術体系。空間の格子化・離散化（差分法、有限要素法、スペクトル法）、時間発展の積分（陽解法・陰解法、時間刻みの安定性 CFL条件）、乱流や小スケールのモデル化（乱流モデル、サブグリッドモデル）が骨格である。天気予報、気候モデル、流体力学（航空機・車の設計）、構造解析、宇宙の大規模構造、核融合プラズマなど、現代工学と科学の設計・理解の中心手段。検証（Verification）と妥当性確認（Validation）、そして機械学習ポテンシャルやAI気象モデルとの融合が現在の前沿である。",
    descriptionEn:
      "Solving continuous physical laws by discretizing them — finite difference/element/spectral methods, time-integration stability (the CFL condition) and subgrid modeling for turbulence. Weather, climate, aerodynamics, structural analysis, cosmology and fusion plasma all run on it, with verification, validation and hybridization with machine learning as today's frontiers.",
    related: ["sci-スーパーコンピュータ", "sci-並列計算", "sci-機械学習原子間ポテンシャル"],
  },
  {
    id: "sci-分散深層学習" as WikiId,
    name: "分散深層学習",
    nameEn: "Distributed deep learning",
    category: "科学",
    subCategory: "HPC",
    entityType: "方法・指標",
    description:
      "数千のGPUにまたがって大規模ニューラルネットワークを学習させる技術体系。モデルを複数装置に分割するモデル並列（パイプライン並列、テンソル並列）、データを分割するデータ並列、両者の混合（3D並列）、さらにメモリ節約技術（混合精度、勾配チェックポイント、ZeRO）で構成される。大規模言語モデルの訓練は数ヶ月・数千万ドル規模の計算であり、通信効率（All-Reduce）と耐障害性が工学の鍵。スケーリング則に従う訓練の計画、データとモデルのバランス最適化、省エネルギー化が課題であり、最先端AIの経済と戦略を決める実装技術である。",
    descriptionEn:
      "Training large neural networks across thousands of GPUs: model parallelism (pipeline, tensor), data parallelism, 3-D hybrids and memory techniques (mixed precision, activation checkpointing, ZeRO). LLM training runs cost months and tens of millions of dollars, making communication efficiency and fault tolerance decisive — the engineering that determines the economics of frontier AI.",
    related: ["sci-深層学習", "sci-スーパーコンピュータ", "sci-大規模言語モデル"],
  },

  /* ── ロボティクス ── */
  {
    id: "sci-SLAM" as WikiId,
    name: "SLAM",
    nameEn: "SLAM (Simultaneous Localization and Mapping)",
    category: "科学",
    subCategory: "ロボティクス",
    entityType: "方法・指標",
    description:
      「自己位置推定と地図作成の同時実行」——未知の環境で、センサー情報だけから自分の位置と環境の地図を同時に構築する技術。GPSの効かない屋内・地下・宇宙で、ロボット自律移動の中核となる。視覚SLAM（カメラ、ORB-SLAM）、LiDAR SLAM、ループ閉じ込み（一度訪れた場所を認識して誤差を矯正）、因子グラフ最適化が技術の骨格。自動運転、ドローン、掃除ロボット、AR（空間認識）に広く実装され、再訪認識・動的環境・長期運用（ライフロングSLAM）が現在の研究課題である。確率ロボティクス（ベイズ推定）の成功例としても重要。",
    descriptionEn:
      "Simultaneous Localization and Mapping: building a map and tracking one's position at once in GPS-denied environments — the core of autonomous robot navigation. Visual SLAM (ORB-SLAM), LiDAR SLAM, loop closure and factor-graph optimization underpin autonomous driving, drones and AR, with dynamic environments and lifelong operation as open challenges.",
    related: ["sci-群ロボット", "sci-機械学習"],
  },
  {
    id: "sci-ソフトロボティクス" as WikiId,
    name: "ソフトロボティクス",
    nameEn: "Soft robotics",
    category: "科学",
    subCategory: "ロボティクス",
    entityType: "分野",
    description:
      「柔らかい材料（エラストマー、繊維、流体）で作るロボット」。金属とモーターで構成される従来型と異なり、変形・適応・安全な接触が本質的特徴で、繊細な物体の把持、人間との共生、狭所探索、水中遊泳（ソフトロボット魚）に適する。駆動は空気圧、形状記憶合金、誘電エラストマーなど多様で、デザインの多くは生物模倣（タコの腕、イモムシの運動）に着想を得る。制御は無限自由度（連続体）を扱うため理論的に難しく、材料・構造・制御の一体設計が鍵。医療（カテーテル、装着用支援具）、農業、ハンドリングでの実用化が進む。",
    descriptionEn:
      "Robots built from compliant materials — elastomers, fabrics, fluids — whose defining traits are deformation, adaptation and safe contact, inspired by octopus arms and caterpillars. Pneumatic actuators, shape-memory alloys and dielectric elastomers drive them; controlling infinite-degree-of-freedom bodies is the theoretical challenge. Applications advance in medicine, agriculture and delicate handling.",
    related: ["sci-人間ロボットインタラクション"],
  },
  {
    id: "sci-群ロボット" as WikiId,
    name: "群ロボット",
    nameEn: "Swarm robotics",
    category: "科学",
    subCategory: "ロボティクス",
    entityType: "分野",
    description:
      「多数のシンプルなロボットが、局所的な相互作用だけで集合的な能力を発揮する」システム。鳥の群れ、蟻のコロニー、魚の群泳といった生物の集団行動に着想を得て、分散制御・自己組織化・ロバスト性（1体が壊れても全体は機能する）を設計原理とする。建設（群による大型構造物の組立）、探索救助、環境モニタリング、農業（ドローン群）、輸送（ドローン群編隊）への応用が研究され、セルオートマトンや創発の理論が設計の基盤となる。通信なしの暗黙協調、スケーラビリティ、検証可能性（群の振る舞いの保証）が技術課題である。",
    descriptionEn:
      "Many simple robots exhibiting collective capability through local interactions alone — inspired by flocks, ant colonies and fish schools, designed on decentralized control, self-organization and robustness. Applications span construction, search and rescue, environmental monitoring and drone swarms, with emergent-behavior theory as the design base; implicit coordination and verifiability are open challenges.",
    related: ["sci-SLAM", "sci-創発"],
  },
  {
    id: "sci-人間ロボットインタラクション" as WikiId,
    name: "人間ロボットインタラクション",
    nameEn: "Human-robot interaction",
    category: "科学",
    subCategory: "ロボティクス",
    entityType: "分野",
    description:
      「人間とロボットが同じ空間で、安全かつ自然に協働する」ための技術と設計の分野。産業ロボットが安全柵の中で動いていた時代から、コボット（協働ロボット）が人間の隣で作業する時代へ移行した。力・触覚センシングによる安全確保（ISO/TS 15066）、意図推定（人の動作から次の行動を予測）、ジェスチャー・音声・視線によるインターフェース、ソーシャルロボット（介護・教育・接客）の人間中心設計が骨格。心理学・倫理学・アクセシビリティとの学際が強く、「ロボットの信頼と透明性」はAI倫理の一部としても研究される。",
    descriptionEn:
      "The field of humans and robots collaborating safely and naturally in shared spaces — from caged industrial robots to collaborative cobots. Force sensing for safety (ISO/TS 15066), intention estimation, gesture and voice interfaces and human-centered social-robot design form its core, at the interdisciplinary meeting point of psychology, ethics and accessibility.",
    related: ["sci-ソフトロボティクス", "sci-SLAM"],
  },
] as const satisfies readonly WikiEntry[]
