import type { WikiId, WikiEntry } from "@/types"

/* ═════════════════════════════════════════════════════════════
   Genesis Vault 科学用語大全 — 宇宙開発 / 宇宙観測 / バイオ / 長寿科学
   ═════════════════════════════════════════════════════════════ */

export const WIKI_SCIENCE_SPACE_LIFE = [
  /* ── 宇宙開発 ── */
  {
    id: "sci-再使用ロケット" as WikiId,
    name: "再使用ロケット",
    nameEn: "Reusable rocket",
    category: "科学",
    subCategory: "宇宙開発",
    entityType: "装置・施設",
    description:
      "打ち上げ後に回収して再飛行できるロケット。SpaceXのファルコン9（2015年初回着陸成功）が実用化し、1基で10回以上の再使用を達成して打ち上げコストを桁違いに引き下げた。以前は「使い捨て」が常識だったロケットの経済性を根底から変え、衛星コンステレーションの大量展開、宇宙ステーション商業化、月・火星計画の現実性を高めた。スターシップは完全再使用・世界最大級の打ち上げ能力を目指し、軌道再使用の実証が進む。着陸制御、エンジン再点火、熱防護の再使用といった工学の集大成であり、宇宙アクセスの民主化の基盤技術である。",
    descriptionEn:
      "Rockets recovered and reflown after launch. SpaceX's Falcon 9 (first landing 2015) achieved 10+ reflights per booster, collapsing launch costs and enabling mega-constellations, commercial stations and lunar/Mars plans; Starship targets full reusability at unprecedented scale. Landing control and engine relight make reusable access the foundation of democratized spaceflight.",
    related: ["sci-衛星コンステレーション", "sci-火星有人探査"],
  },
  {
    id: "sci-宇宙ステーション" as WikiId,
    name: "宇宙ステーション",
    nameEn: "Space station",
    category: "科学",
    subCategory: "宇宙開発",
    entityType: "装置・施設",
    description:
      "低軌道に常設される有人研究施設。国際宇宙ステーション（ISS）は1998年から建設が始まり、15か国が参加する最大級の国際協力プロジェクトとして、20年以上にわたり恒久的な人類の宇宙滞在を維持してきた。微小重力実験（材料科学、流体物理、タンパク質結晶成長）、人体への長期滞在影響研究（骨密度低下、視覚障害）、技術実証（生命維持、水再生システム）を担う。運用はロシアのソユーズと民間宇宙船（Crew Dragon）が輸送を担う。後継として商業ステーション（Axiom、Orbital Reef など）の建設が計画され、月軌道ステーション Gateway も Artemis 計画の中核である。",
    descriptionEn:
      "Permanently crewed research facilities in low orbit. The International Space Station (assembly from 1998, 15 nations) has sustained human presence for over two decades, hosting microgravity science, long-duration human research and life-support demonstrations, resupplied by Soyuz and Crew Dragon. Commercial successors (Axiom, Orbital Reef) and the lunar-orbit Gateway are next.",
    related: ["sci-再使用ロケット", "sci-火星有人探査"],
  },
  {
    id: "sci-衛星コンステレーション" as WikiId,
    name: "衛星コンステレーション",
    nameEn: "Satellite constellation",
    category: "科学",
    subCategory: "宇宙開発",
    entityType: "組織・計画",
    description:
      "数百〜数千の衛星を低軌道に展開し、単一のシステムとして地球規模のサービスを提供する構想。SpaceXの Starlink がすでに数千機を運用し、リモート地域へのブロードバンドを商用提供する。地球観測（毎日全土撮影）、海洋監視、気象観測の高頻度化にも応用が広がる。一方で、低軌道の混雑（宇宙デブリ問題）、天文観測への干渉（光害）、軌道資源の管理（国際規律）が深刻な課題となっている。レーザー衛星間リンク、フェーズドアレイアンテナ、大規模自律運用（軌道回避の自動化）が技術の骨格であり、宇宙経済の最も急速に成長するセクターである。",
    descriptionEn:
      "Constellations of hundreds to thousands of low-orbit satellites acting as one system. Starlink already operates thousands of satellites providing global broadband; applications extend to daily whole-Earth imaging and ocean monitoring. Congestion (debris), astronomical light pollution and orbital governance are pressing concerns, with laser inter-satellite links and autonomous collision avoidance as core technologies.",
    related: ["sci-再使用ロケット", "sci-宇宙ステーション"],
  },
  {
    id: "sci-火星有人探査" as WikiId,
    name: "火星有人探査",
    nameEn: "Crewed Mars exploration",
    category: "科学",
    subCategory: "宇宙開発",
    entityType: "組織・計画",
    description:
      "人間を火星に送り、活動させる計画。NASAの Artemis 計画は月面再訪を火星への足がかりと位置づけ、SpaceXのスターシップは火星都市建設を明示的な目標とする。課題は、6〜9か月の往復航行（放射線被曝、心理的隔離）、火星表面での酸素・水・燃料の現地資源利用（ISRU、MOXIE実験が酸素生成を実証）、薄い大気と砂嵐、そして帰還のエネルギー。重力は地球の38%で、長期的な人体影響は未知数である。2020年代の無人探査（Perseverance など）が着陸・資源データを蓄積しており、2030〜40年代の有人着陸が国際的な目標となっている。",
    descriptionEn:
      "Sending humans to Mars. NASA's Artemis program treats the lunar return as a stepping stone, and SpaceX's Starship targets settlement explicitly. Key challenges: the 6-9 month round trip (radiation, isolation), in-situ resource use for oxygen and fuel (MOXIE demonstrated oxygen production), thin atmosphere and dust storms, and return-trip energy at 38% of Earth gravity.",
    related: ["sci-再使用ロケット", "sci-宇宙ステーション"],
  },
  {
    id: "sci-小惑星資源利用" as WikiId,
    name: "小惑星資源利用",
    nameEn: "Asteroid resource utilization",
    category: "科学",
    subCategory: "宇宙開発",
    entityType: "組織・計画",
    description:
      "小惑星に含まれる金属（白金族、鉄・ニッケル）、水（燃料用の水素・酸素の原料）を採掘・利用する構想。水は宇宙で最も貴重な資源の一つであり（ロケット燃料と生命維持）、小惑星の水を現地で抽出できれば宇宙輸送の経済性が根本から変わる。日本のはやぶさ2（2019年、リュウグウの試料採取と帰還）とNASAのOSIRIS-REx（2023年、ベヌの試料帰還）が、小惑星の構造・組成の精密知識をもたらした。商業採掘は技術・経済性の壁が高く、軌道での製錬・3Dプリンティング（宇宙製造）と組み合わせた長期構想として研究が続く。宇宙法（資源利用の権利）も並行して整備中である。",
    descriptionEn:
      "Mining metals (platinum-group, iron-nickel) and water (feedstock for propellant and life support) from asteroids. Water extraction in space would transform transportation economics. Hayabusa2 (2019, Ryugu samples) and OSIRIS-REx (2023, Bennu) delivered precise composition data; commercial extraction remains a long-horizon endeavor entwined with in-space manufacturing and evolving space law.",
    related: ["sci-衛星コンステレーション", "sci-再使用ロケット"],
  },

  /* ── 宇宙観測 ── */
  {
    id: "sci-ジェームズ・ウェッブ宇宙望遠鏡" as WikiId,
    name: "ジェームズ・ウェッブ宇宙望遠鏡",
    nameEn: "James Webb Space Telescope (JWST)",
    category: "科学",
    subCategory: "宇宙観測",
    entityType: "装置・施設",
    description:
      "NASA・ESA・CSAが2021年に打ち上げた、史上最大の宇宙望遠鏡。6.5 mの金コーティング分割主鏡を備え、赤外線で宇宙の深部を観測する。太陽-地球系のラグランジュ点L2で、遮光膜と極低温により自身の熱放射を抑える。科学目標は、最初の星と銀河（宇宙の夜明け）、銀河の形成進化、星・惑星系の誕生、系外惑星の大気分析。ビッグバンから数億年後の銀河の直接観測、系外惑星大気の分子（水、二酸化炭素、メタン）の検出に成功し、宇宙論・天文学の観測の最前線である。ハッブルの後継であり、初期宇宙の観測結果は宇宙論モデル（ラムダCDM）の検証を迫っている。",
    descriptionEn:
      "NASA/ESA/CSA's largest space telescope (launched 2021): a 6.5 m gold-coated segmented mirror observing in infrared from the L2 point behind a sunshield at cryogenic temperature. Its science — first galaxies, galactic evolution, star and planet formation, exoplanet atmospheres — has directly imaged galaxies from the universe's first few hundred million years and detected molecules in exoplanet atmospheres.",
    related: ["sci-宇宙マイクロ波背景放射", "sci-ダークエネルギー", "sci-ラムダCDMモデル"],
  },
  {
    id: "sci-重力波望遠鏡" as WikiId,
    name: "重力波望遠鏡",
    nameEn: "Gravitational-wave observatory",
    category: "科学",
    subCategory: "宇宙観測",
    entityType: "装置・施設",
    description:
      "「時空のさざ波」を直接観測する装置。LIGO（米国、4 kmレーザー干渉計2基）と Virgo（伊）が2015年にブラックホール合体（GW150914）の直接検出を達成し（2017年ノーベル賞、ワイス、バリッシュ、ソーン）、重力波天文学が始まった。検出原理は、重力波が通過する際のミリ秒オーダーの臂間距離変化をレーザー干渉で読み取ること（感度は水素原子直径の1万分の1）。KAGRA（日本、岐阜県、低温鏡）が加わり、検出器のネットワーク化で波源の方向決定が可能になった。ブラックホール・中性子星合体の統計、多メッセンジャー天文学（重力波+電磁波同時観測）、そして次世代装置（宇宙干渉計 LISA、地下三次元干渉計 Einstein Telescope）が未来を担う。",
    descriptionEn:
      "Instruments detecting ripples of spacetime directly. LIGO and Virgo achieved the first detection of a black-hole merger (GW150914, 2015; Nobel 2017), reading laser-interferometer arm-length changes of ~1/10,000 a proton diameter. KAGRA (Japan) joined the network for sky localization; merger statistics, multi-messenger astronomy and next-generation detectors (space-based LISA, underground Einstein Telescope) define the future.",
    related: ["sci-重力崩壊", "sci-事象の地平線", "sci-レーザー"],
  },
  {
    id: "sci-イベントホライズンテレスコープ" as WikiId,
    name: "イベントホライズンテレスコープ",
    nameEn: "Event Horizon Telescope (EHT)",
    category: "科学",
    subCategory: "宇宙観測",
    entityType: "装置・施設",
    description:
      "地球上の電波望遠鏡を結合して、地球サイズの仮想望遠鏡を作る VLBI プロジェクト。2019年、銀河 M87 中心の超大質量ブラックホール（約65億太陽質量）の「影」の史上初の撮影に成功し、2022年には天の川銀河中心の Sgr A*（約430万太陽質量）も撮影した。解像度はブラックホール地平線近傍の光子リングに達し、一般相対性理論が予言した影の形状・サイズが直接検証された。8基〜十数基の望遠鏡（ALMA、JCMT など）が水素メーザー時計で同期し、毎秒数 GB のデータをハードディスクに記録して物理輸送・相関処理するという「データを飛ばさない天文学」である。2020年代は動画撮影（地平線近傍のプラズマ流）と次世代拡張（ngEHT）が目標。",
    descriptionEn:
      "The VLBI project combining Earth's radio telescopes into one Earth-sized virtual dish. In 2019 it imaged the shadow of M87*'s supermassive black hole (~6.5 billion solar masses), then Sgr A* at our galaxy's center in 2022, directly verifying general relativity's predicted shadow. Atomic clocks synchronize sites; petabytes ship on disks — with movies of horizon plasma and the ngEHT expansion next.",
    related: ["sci-事象の地平線", "sci-VLBI"],
  },
  {
    id: "sci-VLBI" as WikiId,
    name: "VLBI",
    nameEn: "Very Long Baseline Interferometry",
    category: "科学",
    subCategory: "宇宙観測",
    entityType: "方法・指標",
    description:
      「超長基線干渉計」——離れた電波望遠鏡の信号を原子時計で時間同期し、干渉計として結合する技術。望遠鏡間距離が実効的な「鏡の直径」になるため、地球サイズの分解能（マイクロ秒角）が得られ、銀河中心ブラックホールの撮影（EHT）、超高精度の地球回転・プレート運動の測定（測地VLBI）、宇宙探査機の位置特定（デルタDOR）に使われる。信号はリアルタイムで結合できず、記録したデータを相関処理する「ソフトウェア干渉計」であり、時間同期（水素メーザー時計の数ピコ秒精度）が技術の核心。天文学・測地学・深宇宙航法を支える基盤技術である。",
    descriptionEn:
      "Very Long Baseline Interferometry: combining distant radio telescopes with atomic-clock synchronization into one interferometer whose effective aperture is Earth-sized, delivering microarcsecond resolution. It powers black-hole imaging (EHT), geodetic measurements of Earth's rotation and plate motion, and deep-space navigation — with hydrogen-maser clock sync as its technical heart.",
    related: ["sci-イベントホライズンテレスコープ"],
  },
  {
    id: "sci-宇宙線観測" as WikiId,
    name: "宇宙線観測",
    nameEn: "Cosmic-ray observation",
    category: "科学",
    subCategory: "宇宙観測",
    entityType: "観測・実験",
    description:
      "宇宙から飛来する高エネルギー素粒子（陽子、原子核、電子、ガンマ線、ニュートリノ）を観測する分野。超高エネルギー宇宙線（10^20 eV 級）の起源は未解決で、ピエール・オジェ天文台（アルゼンチン、3000 km²）や Telescope Array（米）が大気シャワーで観測している。氷底ニュートリノ観測（IceCube、南極、1 km³の検出体積）は2013年に超高エネルギー天体ニュートリノを初検出し、多メッセンジャー天文学を開いた。宇宙線はダークマター探索（ガンマ線過剰の探索）、素粒子物理の高エネルギー限界テスト、宇宙天気（太陽フレアの監視）にも直結する。地上・地下・宇宙の多層観測網が、宇宙の最も高エネルギーな現象を追う。",
    descriptionEn:
      "Observing high-energy particles from space — protons, nuclei, electrons, gamma rays and neutrinos. The origin of 10^20 eV cosmic rays remains unknown (Pierre Auger, Telescope Array watch extensive air showers), while IceCube's km³ neutrino detector achieved the first high-energy astrophysical neutrino detection (2013), opening multi-messenger astronomy tied to dark matter searches and space weather.",
    related: ["sci-ダークマター", "sci-アクシオン", "sci-素粒子標準模型"],
  },

  /* ── バイオテクノロジー ── */
  {
    id: "sci-CRISPR-Cas9" as WikiId,
    name: "CRISPR-Cas9",
    nameEn: "CRISPR-Cas9",
    category: "科学",
    subCategory: "バイオテクノロジー",
    entityType: "方法・指標",
    description:
      "細菌が獲得した免疫機構を応用した、任意のDNA配列を狙って切断するゲノム編集技術（2012年、ジャイネク、シャルパンティエ、ダウドナ、ノーベル化学賞2020）。ガイドRNAが標的配列を認識し、Cas9酵素が切断する仕組みで、従来の遺伝子工学より桁違いに簡単・安価・精密。農業（耐病性作物）、基礎研究（遺伝子機能の解析）、遺伝子治療（鎌状赤血球症の治療薬 Casgevy が2023年に承認、世界初のCRISPR治療薬）へ応用が広がる。オフターゲット編集（標的外の切断）と倫理問題（生殖細胞編集、2018年の「デザイナーベビー」事件が世界規模の規制議論を引き起こした）が課題で、塩基編集・プライム編集などより精密な後継技術が開発されている。",
    descriptionEn:
      "Genome editing repurposing bacterial immunity (2012; Nobel Chemistry 2020): guide RNA directs the Cas9 nuclease to any DNA sequence, making editing simple, cheap and precise. Applications span crops, research and therapy (Casgevy, the first approved CRISPR medicine, 2023); off-target effects and germline-editing ethics drive development of base and prime editing.",
    related: ["sci-合成生物学", "sci-遺伝子治療", "sci-研究倫理"],
  },
  {
    id: "sci-合成生物学" as WikiId,
    name: "合成生物学",
    nameEn: "Synthetic biology",
    category: "科学",
    subCategory: "バイオテクノロジー",
    entityType: "分野",
    description:
      "「生物の部品（遺伝子回路、代謝経路、細胞）を工学の原則で設計・組み立てる」分野。標準化された部品の思想から出発し、遺伝子回路の設計、ゲノムの全合成（ミコプラズマの合成ゲノム、2010年）、人工アミノ酸の導入、半人工光合成系の構築まで進んだ。応用は、医薬品（アルテミシニンの微生物生産）、材料（クモ糸タンパク質）、燃料、環境（CO2固定微生物）、農業に及ぶ。AI（タンパク質設計、RFdiffusion による新規構造の創出）との融合で、「設計した通りの生命」を作る能力が急速に拡大しており、バイオセーフティ（合成ゲノムの規制）と倫理が並行する最重要課題である。",
    descriptionEn:
      "Engineering life from standardized parts: genetic circuits, synthetic genomes (the 2010 mycoplasma genome), artificial amino acids and semi-synthetic photosynthesis. Applications span artemisinin production, spider-silk materials, biofuels and CO2-fixing microbes; fused with AI protein design (RFdiffusion), the ability to build designed biology grows fast — with biosafety and ethics as parallel imperatives.",
    related: ["sci-CRISPR-Cas9", "sci-タンパク質工学"],
  },
  {
    id: "sci-単細胞オミクス" as WikiId,
    name: "単細胞オミクス",
    nameEn: "Single-cell omics",
    category: "科学",
    subCategory: "バイオテクノロジー",
    entityType: "方法・指標",
    description:
      "「細胞一つ一つの遺伝子発現・クロマチン状態・変異を測定する」技術群（単細胞RNA-seq、単細胞ATAC-seq）。従来のバルク測定が組織の平均しか見えなかったのに対し、個々の細胞の同一性（アイデンティティ）と状態遷移を解像できる。がんの不均一性（治療耐性細胞の検出）、発生生物学（細胞が分化する経路の地図、トラジェクトリ推定）、免疫学（免疫細胞の多様性）、脳科学（細胞型の分類）を変革した。ヒト細胞アトラス（国際プロジェクト）は全人体の細胞型のカタログ化を目指す。実験・計算（次元削減、クラスタリング、RNA velocity）が一体となった、現代生物学の方法論の中心である。",
    descriptionEn:
      "Measuring gene expression, chromatin state and mutations in single cells (scRNA-seq, scATAC-seq). Resolving individual cellular identity and state transitions transformed cancer heterogeneity, developmental trajectories, immunology and brain cell-type taxonomy; the Human Cell Atlas project catalogs every cell type, with experiment and computation deeply fused.",
    related: ["sci-老化時計", "sci-CRISPR-Cas9"],
  },
  {
    id: "sci-タンパク質工学" as WikiId,
    name: "タンパク質工学",
    nameEn: "Protein engineering",
    category: "科学",
    subCategory: "バイオテクノロジー",
    entityType: "分野",
    description:
      "タンパク質の構造と機能を意図的に設計・改変する分野。進化工学（ランダム変異+スクリーニング、2018年ノーベル化学賞、アーノルド）により、酵素の触媒活性・耐熱性・基質特異性が向上された。AIの登場で設計は革命的に変わり、AlphaFold による構造予測に続き、RFdiffusion などが「目的の機能を持つ新しいタンパク質」をゼロから設計できるようにした。応用は酵素（工業触媒）、治療タンパク質（抗体、サイトカイン）、ワクチン（ナノ粒子提示）、材料（クモ糸）に及ぶ。生物の機能分子を「プログラムする」技術として、合成生物学・創薬・材料の基盤である。",
    descriptionEn:
      "Designing and engineering protein structure and function. Directed evolution (Nobel 2018, Arnold) improved enzyme catalysis, while AI — AlphaFold for prediction, RFdiffusion for de novo design — now creates novel functional proteins from scratch. Applications span industrial enzymes, therapeutic antibodies, nanoparticle vaccines and materials: programming biology's functional molecules.",
    related: ["sci-AlphaFold", "sci-合成生物学"],
  },
  {
    id: "sci-遺伝子治療" as WikiId,
    name: "遺伝子治療",
    nameEn: "Gene therapy",
    category: "科学",
    subCategory: "バイオテクノロジー",
    entityType: "方法・指標",
    description:
      "病気の原因となる遺伝子を補充・修正・沈黙させる治療戦略。ウイルスベクター（AAV）で正常遺伝子を運ぶ補充療法（脊髄性筋萎縮症 Zolgensma など）、CRISPRによる修正療法（鎌状赤血球症 Casgevy）、mRNAワクチン（COVID-19で実証された核酸送達技術）など、モダリティが急速に拡大している。課題は、送達（標的組織への特異的投入、体内全体のサイズ制限）、免疫反応、価格（数億円規模の療法）。インビボ編集（体内で直接編集する）と個別化医療（患者固有の変異への対応）が次の段階で、遺伝病・がん・神経変性疾患の治療パラダイムを変えつつある。",
    descriptionEn:
      "Therapies that replace, correct or silence disease genes: AAV-vector replacement (Zolgensma for SMA), CRISPR correction (Casgevy for sickle cell disease) and mRNA platforms proven by COVID-19 vaccines. Delivery, immune response and cost remain hurdles; in-vivo editing and personalized medicine are reshaping treatment paradigms for genetic, oncologic and neurodegenerative disease.",
    related: ["sci-CRISPR-Cas9"],
  },

  /* ── 長寿科学 ── */
  {
    id: "sci-テロメア" as WikiId,
    name: "テロメア",
    nameEn: "Telomere",
    category: "科学",
    subCategory: "長寿科学",
    entityType: "現象・構造",
    description:
      "染色体の末端を保護する反復配列（TTAGGG）の領域。DNA複製のたびに末端が削れる（末端複製問題）ため、体細胞分裂のたびにテロメアは短縮し、臨界長に達すると細胞は分裂停止（細胞老化）に入る——「分裂回数の時計」（ヘイフリック限界）の分子実体。テロメラーゼ（テロメアを伸ばす酵素）は幹細胞と生殖細胞で活性だが、がん細胞はこれを悪用して不死化するため、テロメラーゼ阻害は抗がん剤の標的でもある。テロメア長は加齢・ストレス・疾患リスクの生物学的指標として研究され、長寿科学・がん研究・幹細胞生物学の交差点である。",
    descriptionEn:
      "Repetitive caps (TTAGGG) protecting chromosome ends. DNA replication erodes them each division until cells enter senescence — the molecular clock of the Hayflick limit. Telomerase, active in stem and germline cells, is hijacked by cancer cells for immortality (making inhibitors drug targets), and telomere length tracks aging and disease risk.",
    related: ["sci-細胞老化", "sci-老化時計"],
  },
  {
    id: "sci-細胞老化" as WikiId,
    name: "細胞老化",
    nameEn: "Cellular senescence",
    category: "科学",
    subCategory: "長寿科学",
    entityType: "現象・構造",
    description:
      "損傷した細胞が死なずに永久的に分裂停止する状態。テロメア短縮、DNA損傷、がん遺伝子の活性化が引き金となり、老化関連分泌表現型（SASP）——炎症性サイトカイン・成長因子の放出——により周囲の組織に影響を広げる。若い頃は傷の治癒やがん抑制に役立つが、加齢に伴い蓄積した老化細胞が慢性炎症・組織機能低下・加齢疾患（動脈硬化、骨関節炎、神経変性）の駆動因となるとされる。老化細胞を選択的に除去するセンソリティック薬（senolytics）が動物実験で健康寿命を延長し、臨床試験が進行中。加齢医学（geroscience）の中心的ターゲットである。",
    descriptionEn:
      "The state where damaged cells permanently stop dividing — triggered by telomere shortening, DNA damage or oncogene activation — while secreting inflammatory factors (the SASP) that spread damage to surrounding tissue. Accumulated senescent cells drive chronic inflammation and age-related disease; senolytic drugs that clear them extend healthspan in animal models, advancing into clinical trials.",
    related: ["sci-テロメア", "sci-老化時計", "sci-部分リプログラミング"],
  },
  {
    id: "sci-老化時計" as WikiId,
    name: "老化時計",
    nameEn: "Biological age clock",
    category: "科学",
    subCategory: "長寿科学",
    entityType: "方法・指標",
    description:
      "DNAのメチル化パターンから生物学的年齢を推定するモデル（2013年、ホルバスのエピジェネティッククロック）。暦年齢（実際の歳）と生物学的年齢は乖離し、その乖離は健康状態・疾患リスク・死亡率と相関する。加齢に伴うメチル化の変化は、組織・細胞型ごとに特徴的で、ライフスタイル介入（運動、食事）による若返りの定量評価にも使われる。第2世代・第3世代のクロック（GrimAge、DunedinPACE）は疾患リスク予測の精度を高めた。老化の速度を「測る」ことを可能にした技術であり、抗加齢介入の臨床試験の主要評価項目（サロゲートマーカー）となりつつある。",
    descriptionEn:
      "Models estimating biological age from DNA methylation patterns (Horvath's epigenetic clock, 2013). Biological age diverges from chronological age in ways correlating with health, disease risk and mortality, and tracks lifestyle interventions; newer clocks (GrimAge, DunedinPACE) sharpen risk prediction — making aging rate itself a measurable trial endpoint.",
    related: ["sci-細胞老化", "sci-単細胞オミクス", "sci-部分リプログラミング"],
  },
  {
    id: "sci-部分リプログラミング" as WikiId,
    name: "部分リプログラミング",
    nameEn: "Partial reprogramming",
    category: "科学",
    subCategory: "長寿科学",
    entityType: "方法・指標",
    description:
      "「体細胞を初期化する山中因子（Oct4、Sox2、Klf4、c-Myc）を短時間だけ発現させ、老化した細胞を若い状態へ巻き戻す」技術。山中因子の完全な発現は細胞を iPS 細胞へ変える（アイデンティティ喪失・がん化リスク）が、短時間の部分的な発現では、細胞の同一性を保ったままエピゲノムだけが若返る（2016年の早老症モデルマウス実験で加齢指標の改善が示された）。Altos Labs などが大規模資金で研究を進め、加齢疾患の治療への応用が目標。がん化リスク、組織特異性、最適な因子の組み合わせ・投与計画が課題で、長寿科学の最も大胆なフロンティアである。",
    descriptionEn:
      "Briefly expressing Yamanaka factors (Oct4, Sox2, Klf4, c-Myc) to rewind aged cells toward youth without erasing identity — unlike full reprogramming into iPS cells. Partial reprogramming improved aging markers in the 2016 progeria mouse study; backed by major funding (Altos Labs), it is longevity science's boldest frontier, with cancer risk and tissue specificity as the hurdles.",
    related: ["sci-細胞老化", "sci-老化時計"],
  },
  {
    id: "sci-NAD代謝" as WikiId,
    name: "NAD代謝",
    nameEn: "NAD+ metabolism",
    category: "科学",
    subCategory: "長寿科学",
    entityType: "機構・効果",
    description:
      "NAD+（ニコチンアミドアデニンジヌクレオチド）——細胞の代謝・DNA修復・エピジェネティック制御の中核補酵素。濃度は加齢とともに低下し、DNA修復酵素（PARP）とサーツュイン（脱アセチル化酵素、代謝と寿命の制御）の活性低下につながる。NAD前駆体（ニコチンアミドリボシド NR、ニコチンアミドモノヌクレオチド NMN）の補充がマウスで代謝機能・運動能力を改善し、人間の臨床試験が進行中（効果の確立は途上）。CD38（NAD分解酵素）の阻害、サーツュイン活性化が治療標的として研究される。「加齢の分子的ドライバー」の一つとして、長寿科学・代謝学・創薬の交差点である。",
    descriptionEn:
      "NAD+ — the central coenzyme of metabolism, DNA repair and epigenetic control — declines with age, weakening PARP repair enzymes and sirtuins. NAD precursors (NR, NMN) improved metabolic function in mice with human trials ongoing, while CD38 inhibition and sirtuin activation are therapeutic targets: a molecular driver of aging at the crossroads of longevity and metabolism research.",
    related: ["sci-老化時計", "sci-細胞老化"],
  },
] as const satisfies readonly WikiEntry[]
