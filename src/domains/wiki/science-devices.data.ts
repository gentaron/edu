import type { WikiId, WikiEntry } from "@/types"

/* ═════════════════════════════════════════════════════════════
   Genesis Vault 科学用語大全 — 半導体 / フォトニクス / 核融合
   ═════════════════════════════════════════════════════════════ */

export const WIKI_SCIENCE_DEVICES = [
  /* ── 半導体 ── */
  {
    id: "sci-バンドギャップ" as WikiId,
    name: "バンドギャップ",
    nameEn: "Band gap",
    category: "科学",
    subCategory: "半導体",
    entityType: "概念",
    description:
      "固体中で電子が占有できるエネルギー帯（価電子帯）と、伝導に寄与できる帯（伝導帯）の間のエネルギーの隙間。半導体の電気的性質の根源であり、この幅が「金属・半導体・絶縁体」の分類を決める。シリコンは約1.1 eV、窒化ガリウムは約3.4 eVで、発光の色や耐圧・高温動作性がギャップの幅で決まる。バンドギャップの設計（ヘテロ構造、量子井戸）は、半導体レーザー、LED、高電子移動度トランジスタを可能にした現代エレクトロニクスの基本操作である。さらに、バンド構造の「形」にトポロジカルな性質が書き込まれることが発見され、バンド理論は物性物理の中心枠組みであり続けている。",
    descriptionEn:
      "The energy gap between the valence and conduction bands of a solid — the root of semiconductor behavior and the dividing line between metals, semiconductors and insulators (silicon ~1.1 eV, GaN ~3.4 eV). Gap engineering via heterostructures enabled lasers, LEDs and high-mobility transistors, while the geometry of band structures now encodes topological properties central to modern condensed matter.",
    related: ["sci-トランジスタ", "sci-量子ドット"],
  },
  {
    id: "sci-トランジスタ" as WikiId,
    name: "トランジスタ",
    nameEn: "Transistor",
    category: "科学",
    subCategory: "半導体",
    entityType: "装置・施設",
    description:
      "電気信号を増幅・スイッチングする半導体素子で、現代情報文明の最も基本的な部品（1947年、ベル研究所のバーディーン、ブラッテン、ショックレー、ノーベル賞1956）。微小な電流で大きな電流を制御でき、集積回路として数十億個が一つのチップに搭載される。論理演算・メモリ・増幅のすべてを担い、コンピュータ、通信、センサー、AIアクセラレータの基盤である。ムーアの法則に従う微細化は、フォトリソグラフィの進歩とデバイス構造（FinFET、GAA）の革新によって数十年続いてきた。計算能力が物理法則と製造技術の限界でどう伸びるかは、現代社会の経済と科学の成長曲線を直接決める最重要の工学課題である。",
    descriptionEn:
      "The semiconductor device amplifying and switching electrical signals — the most basic component of the information age (Bell Labs, 1947; Nobel 1956). Billions integrate onto a chip to perform logic, memory and amplification for computers, communications and AI accelerators. Decades of miniaturization (Moore's law) via photolithography and device engineering (FinFET, gate-all-around) underpin modern economic and scientific growth curves.",
    related: ["sci-バンドギャップ", "sci-ムーアの法則", "sci-フォトリソグラフィ"],
  },
  {
    id: "sci-ムーアの法則" as WikiId,
    name: "ムーアの法則",
    nameEn: "Moore's law",
    category: "科学",
    subCategory: "半導体",
    entityType: "方法・指標",
    description:
      "「集積回路のトランジスタ数は約2年で2倍になる」という経験則（1965年、ゴードン・ムーア）。厳密な物理法則ではないが、半導体産業の技術ロードマップと投資計画を半世紀にわたって方向づけた「自己実現的な予言」として機能した。微細化はフォトリソグラフィ、材料（High-kゲート絶縁膜）、デバイス構造（FinFET、GAA）の相次ぐ革新で実現され、計算コストの爆発的な低減がAI革命を含む現代の情報社会を支えた。ただし原子スケール（数ナノメートル）への接近により微細化は限界に近づいており、3次元積層、チップレット、新材料（二次元材料）、新計算パラダイム（量子計算、ニューロモルフィック）への移行が現在の焦点である。",
    descriptionEn:
      "The empirical rule (Gordon Moore, 1965) that transistor counts double roughly every two years — less a law than a self-fulfilling roadmap that steered the semiconductor industry for half a century. Photolithography, materials and device innovations delivered the compute explosion behind modern information society and AI, though approaching atomic scales now shifts the frontier to 3D stacking, chiplets, new materials and alternative computing paradigms.",
    related: ["sci-トランジスタ", "sci-フォトリソグラフィ", "sci-量子コンピュータ"],
  },
  {
    id: "sci-フォトリソグラフィ" as WikiId,
    name: "フォトリソグラフィ",
    nameEn: "Photolithography",
    category: "科学",
    subCategory: "半導体",
    entityType: "方法・指標",
    description:
      "光を使って半導体基板上に微細な回路パターンを転写する、チップ製造の中核技術。感光樹脂（レジスト）を介してマスクのパターンを光で焼き付け、エッチングで回路を彫り込む。微細化の鍵は「波長の短い光」であり、深紫外（DUV、248/193 nm）から極端紫外（EUV、13.5 nm）への移行が数ナノメートル世代のデバイスを可能にした。EUV装置は金属スズをプラズマ化して13.5 nmの光を得るという巨大科学であり、世界で ASML だけが製造できる。チップの性能・消費電力・コストを決める最重要の製造技術であり、地政学的な戦略物資でもある。",
    descriptionEn:
      "The core patterning technology of chipmaking: light transfers circuit patterns through photoresist onto wafers, followed by etching. Miniaturization rode shorter wavelengths — from 248/193 nm DUV to 13.5 nm EUV, produced by vaporizing tin droplets in plasma, a feat only ASML manufactures at scale. Photolithography determines chip performance, power and cost, and has become a strategic geopolitical asset.",
    related: ["sci-トランジスタ", "sci-ムーアの法則"],
  },

  /* ── フォトニクス ── */
  {
    id: "sci-レーザー" as WikiId,
    name: "レーザー",
    nameEn: "Laser",
    category: "科学",
    subCategory: "フォトニクス",
    entityType: "装置・施設",
    description:
      "「誘導放出による光増幅」を原理とする、位相の揃った（コヒーレントな）単色光を発生する装置（1960年、メイマンによる初の実証）。光共振器の中で反転分布にある媒質に光が往復し、誘導放出が連鎖して鋭い単色ビームが生まれる。光ファイバー通信、レーザー加工、医療、計測、さらには重力波望遠鏡（LIGO）や核融合（レーザー核融合）まで、現代科学技術の全域を支える基盤技術である。半導体レーザーは光通信の中核であり、フェムト秒パルスレーザーは超高速分光と精密加工を可能にした。量子光学・フォトニクス・精密計測の共通の土台であり、2018年のノーベル賞（光ピンセットと高強度パルスレーザー）がその広がりを示している。",
    descriptionEn:
      "Devices producing coherent, monochromatic light via stimulated emission (Maiman, 1960). Light bouncing in a resonator amplifies through an inverted medium into a sharp beam underpinning optical communications, manufacturing, medicine, metrology, gravitational-wave detectors and laser fusion. Semiconductor lasers power telecom; femtosecond pulses enable ultrafast spectroscopy — the common foundation of quantum optics and precision measurement.",
    related: ["sci-慣性閉じ込め核融合", "sci-重力波望遠鏡", "sci-フォトニック結晶"],
  },
  {
    id: "sci-フォトニック結晶" as WikiId,
    name: "フォトニック結晶",
    nameEn: "Photonic crystal",
    category: "科学",
    subCategory: "フォトニクス",
    entityType: "現象・構造",
    description:
      "屈折率を波長スケールで周期的に変調した構造で、光に対して「バンド構造」を作る。電子が結晶の周期ポテンシャルでバンドギャップを持つように、光も特定の周波数帯（フォトニックバンドギャップ）の伝播が禁止される。このギャップを利用すると、光を閉じ込める欠陥モード（光共振器）、光を曲げる導波路、無閾値レーザーなどが設計できる。電子工学の光学版を目指すフォトニクスの理論的基盤であり、光子の制御を物質の原子構造ではなく人工構造で行う発想の転換である。フォトニック結晶ファイバー、メタマテリアル、トポロジカル光子学への展開が進む。",
    descriptionEn:
      "Structures with wavelength-scale periodic modulation of refractive index, creating band structures for light: photonic band gaps forbid propagation in chosen frequency ranges, enabling defect-mode resonators, waveguides and thresholdless lasers. The optical analogue of electronic band theory — controlling photons with artificial periodicity rather than atoms — it underlies photonic-crystal fibers, metamaterials and topological photonics.",
    related: ["sci-メタマテリアル", "sci-レーザー", "sci-単一光子源"],
  },
  {
    id: "sci-シリコンフォトニクス" as WikiId,
    name: "シリコンフォトニクス",
    nameEn: "Silicon photonics",
    category: "科学",
    subCategory: "フォトニクス",
    entityType: "分野",
    description:
      "半導体製造技術で光回路をシリコンチップ上に作る、エレクトロニクスとフォトニクスの融合分野。光導波路、変調器、検出器、波長分割多重器をCMOS互換プロセスで集積し、電気配線の代わりに光でデータを運ぶ。データセンターの電力消費と帯域の壁に対する最重要の解決策として、光インターコネクトが実用化されている。将来は、量子情報処理（光子ベースの量子コンピュータ）、光ニューラルネットワーク（光でAI計算）、LiDAR への展開が進む。半導体産業の製造技術とフォトニクスの物理を橋渡しする、情報技術の次世代インフラ分野である。",
    descriptionEn:
      "The fusion of electronics and photonics: fabricating optical circuits — waveguides, modulators, detectors, WDM filters — on silicon with CMOS-compatible processes, replacing copper interconnects with light. Already key to data-center bandwidth and power walls, it extends toward photonic quantum computing, optical neural networks and LiDAR, bridging semiconductor manufacturing and photonics physics.",
    related: ["sci-フォトニック結晶", "sci-単一光子源", "sci-トランジスタ"],
  },
  {
    id: "sci-単一光子源" as WikiId,
    name: "単一光子源",
    nameEn: "Single-photon source",
    category: "科学",
    subCategory: "フォトニクス",
    entityType: "装置・施設",
    description:
      "一度に正確に一つの光子を、要請に応じて発生する光源で、量子情報技術の基本素子。量子鍵配送、光子ベースの量子コンピュータ、量子テレポーテーションはすべて、単一光子の確定的な供給を前提とする。実装は、量子ドット（半導体中の人工原子）、色中心（ダイヤモンドのNV中心）、単一原子・イオン、非線形過程（SPDC）など多様である。性能指標は「単一性」（二光子を同時に出さない度合い）、収集効率、同一光子間の干渉度であり、フォトニック構造で収集効率を高める研究が進む。量子インターネットとフォトニック量子計算の実現を左右する、量子光学の最重要の工学課題である。",
    descriptionEn:
      "Devices emitting exactly one photon on demand — the elementary component of quantum communication, photonic quantum computing and teleportation. Implementations include quantum dots, diamond color centers, single atoms and spontaneous parametric down-conversion. Performance is judged by single-photon purity, collection efficiency and indistinguishability — engineering questions that decide the quantum internet's feasibility.",
    related: ["sci-量子ドット", "sci-量子鍵配送", "sci-シリコンフォトニクス"],
  },

  /* ── 核融合 ── */
  {
    id: "sci-核融合" as WikiId,
    name: "核融合",
    nameEn: "Nuclear fusion",
    category: "科学",
    subCategory: "核融合",
    entityType: "現象・構造",
    description:
      "軽い原子核（重水素、三重水素）が合体して重い核（ヘリウム）になる反応で、質量欠損がエネルギーとして放出される（E = mc^2）。太陽と恒星のエネルギー源であり、同じ質量あたりのエネルギーは核分裂の約4倍に達する。燃料（重水素は海水から、三重水素はリチウムから）が豊富で、CO2を出さず、メルトダウンの概念がなく、長寿命放射性廃棄物も少ないという、理想的なエネルギー源の条件を備える。課題はプラスのエネルギー収支の実現で、プラズマを1億度以上に加熱し、ローソン条件を満たす閉じ込めを維持する必要がある。2022年、NIFがレーザー核融合で初めて点火（放出エネルギーが投入レーザーエネルギーを上回る）を達成し、ITERの建設が進行中、民間企業も数十億ドル規模の投資を集めて開発競争が進む。",
    descriptionEn:
      "Fusion of light nuclei (deuterium, tritium) into helium releases energy from mass deficit (E = mc^2) — the power of stars, about four times fission per unit mass. Fuel is abundant and carbon-free with no meltdown risk, but net energy gain requires heating plasma beyond 100 million degrees while satisfying the Lawson criterion. NIF achieved first ignition in 2022; ITER is under construction and private ventures have raised billions, making fusion the decade's defining energy race.",
    related: ["sci-トカマク", "sci-ローソン条件", "sci-ITER", "sci-慣性閉じ込め核融合"],
  },
  {
    id: "sci-トカマク" as WikiId,
    name: "トカマク",
    nameEn: "Tokamak",
    category: "科学",
    subCategory: "核融合",
    entityType: "装置・施設",
    description:
      "ドーナツ形（トロイダル）の真空容器の中で、強い磁場で高温プラズマを閉じ込める核融合装置。ソ連で1950年代に発明され、現在も核融合研究の主流方式である。トロイダル電流が作る磁場と外部コイルの磁場を組み合わせて螺旋状の磁力線を作り、プラズマが容器壁に触れないよう閉じ込める。プラズマの不安定性（ディスラプション）、閉じ込め性能の物理限界、そして超伝導磁石の工学が技術課題であり、JT-60SA（日本）、EAST（中国）などの装置で研究が進む。ITERはトカマク方式の最大級の国際計画であり、高温超伝導磁石（REBCOテープ）の導入で小型化・高性能化する次世代設計（SPARC など）も登場している。",
    descriptionEn:
      "The dominant magnetic-confinement fusion device, invented in the Soviet Union in the 1950s: a doughnut-shaped vessel where helical magnetic fields confine hundred-million-degree plasma away from walls. Disruptions, confinement physics and superconducting magnet engineering are the core challenges; ITER is the flagship tokamak, and REBCO high-field magnets now enable compact designs like SPARC.",
    related: ["sci-核融合", "sci-ITER", "sci-ローソン条件"],
  },
  {
    id: "sci-慣性閉じ込め核融合" as WikiId,
    name: "慣性閉じ込め核融合",
    nameEn: "Inertial confinement fusion",
    category: "科学",
    subCategory: "核融合",
    entityType: "方法・指標",
    description:
      "燃料ペレットを極短時間（ナノ秒以下）で激しく圧縮・加熱し、プラズマが飛び散るより速く核融合を起こさせる方式。強力なレーザー（または粒子ビーム）をペレットに集中照射し、一瞬の慣性の間に高温高密度状態を作る。2022年12月、米国の National Ignition Facility (NIF) が192本のレーザーで燃料カプセルを圧縮し、投入レーザーエネルギー（約2 MJ）を上回る核融合出力（約3.15 MJ）を得て、史上初の「点火」を達成した（2023年には再現と向上）。科学的実現可能性の証明としては歴史的だが、レーザーの壁効率と繰り返し照射速度が発電には依然として大きな課題である。磁気閉じ込め（トカマク）と並ぶ核融合の二大方式である。",
    descriptionEn:
      "Fusion by compressing a fuel pellet faster than it can fly apart, using intense laser pulses. In December 2022 the National Ignition Facility achieved first ignition: 2 MJ of laser input yielded about 3.15 MJ of fusion output, repeated and exceeded in 2023 — a historic proof of scientific feasibility, though wall-plug efficiency and shot rate remain the hurdles for power generation alongside magnetic confinement.",
    related: ["sci-レーザー", "sci-核融合", "sci-ローソン条件"],
  },
  {
    id: "sci-ローソン条件" as WikiId,
    name: "ローソン条件",
    nameEn: "Lawson criterion",
    category: "科学",
    subCategory: "核融合",
    entityType: "方程式・法則",
    description:
      "核融合がプラスのエネルギー収支に達するために必要な、プラズマの密度・温度・閉じ込め時間の積の条件（1957年、ローソン）。n・T・τ（密度、温度、エネルギー閉じ込め時間）の積が一定値を超えると、核融合出力が入力を上回る。重水素-三重水素反応では温度約1億度（10 keV）以上で、三重積は10^21 keV・s/m^3 程度が目安とされる。この単一の指標が核融合研究の羅針盤であり、磁気閉じ込め（長時間・低密度）と慣性閉じ込め（超短時間・超高密度）は、同じ条件の異なる解き方である。点火条件の達成状況を測る共通言語として、核融合開発の進捗を定量的に比較する役割を果たしている。",
    descriptionEn:
      "The criterion (Lawson, 1957) for net fusion energy: the product of plasma density, temperature and confinement time must exceed a threshold — about 10^21 keV·s/m^3 for deuterium-tritium near 10 keV. Magnetic confinement (long time, low density) and inertial confinement (instantaneous, extreme density) are two ways of satisfying the same condition, making it the common yardstick of fusion progress.",
    related: ["sci-核融合", "sci-トカマク", "sci-慣性閉じ込め核融合"],
  },
  {
    id: "sci-ITER" as WikiId,
    name: "ITER",
    nameEn: "ITER",
    category: "科学",
    subCategory: "核融合",
    entityType: "組織・計画",
    description:
      "フランスのサン・ポール・レ・デュランスで建設中の、世界最大の核融合実験装置。国際熱核融合実験炉（International Thermonuclear Experimental Reactor）で、日本、EU、米国、ロシア、中国、韓国、インドの7者が共同で進める人類最大級の国際科学計画。目標は、入力50 MWに対して核融合出力500 MW（Q = 10）を400秒間維持することで、発電を目的とせず「燃焼プラズマ」の科学と工学を実証する。トカマク方式で、超伝導磁石（Nb3Sn）を用いた世界最大級の装置であり、重水素-三重水素実験は2030年代後半に予定される。工期の遅延と費用の増大が課題だが、核融合の工学基盤（大型超伝導磁石、トリチウム増殖、材料）の確立という意義は代替不能であり、実証炉 DEMO への橋渡しとして位置づけられる。",
    descriptionEn:
      "The largest fusion experiment ever built, under construction at Saint-Paul-les-Durance, France — an international tokamak project of Japan, the EU, the US, Russia, China, Korea and India. Target: 500 MW fusion output from 50 MW heating (Q = 10) for 400 seconds, proving burning-plasma science and engineering without generating electricity. DT experiments are planned for the late 2030s; despite delays and cost growth, ITER remains the irreplaceable engineering bridge toward DEMO reactors.",
    related: ["sci-トカマク", "sci-ローソン条件", "sci-高温超伝導", "sci-スーパーコンピュータ"],
  },
] as const satisfies readonly WikiEntry[]
