import type { WikiId, WikiEntry } from "@/types"

/* ═════════════════════════════════════════════════════════════
   Genesis Vault 科学用語大全 — 素粒子 / ダークマター
   1用語 = 1エントリ。すべて人物・生命体ではなく概念・理論・装置であり、
   related で相互接続する。
   ═════════════════════════════════════════════════════════════ */

export const WIKI_SCIENCE_PARTICLES = [
  /* ── 素粒子 ── */
  {
    id: "sci-素粒子標準模型" as WikiId,
    name: "素粒子標準模型",
    nameEn: "Standard Model of particle physics",
    category: "科学",
    subCategory: "素粒子",
    entityType: "理論",
    description:
      "現在判明している物質の最小構成要素と、その間に働く三つの力（電磁・弱・強）を記述する量子場理論の体系（1960〜70年代に構築）。物質粒子はクォーク6種・レプトン6種の三世代、力を運ぶ粒子は光子・W/Zボソン・グルーオン、さらに質量の起源を与えるヒッグス粒子を含む計17種。SU(3)×SU(2)×U(1)のゲージ対称性に基づき、実験データを0.1%以下の精度で再現する、物理学史上最も成功した理論である。一方で、重力の不在、ニュートリノ質量の起源、ダークマター、物質と反物質の非対称性などは説明できず、「標準模型を超える物理」の探索がLHCや地下実験で続けられている。アンプリチュヘドロンやホログラフィーなど、その数学的再構築自体が現代の研究課題でもある。",
    descriptionEn:
      "The quantum-field-theoretic framework describing the known elementary particles and three of the four forces: six quarks and six leptons in three generations, force carriers (photon, W/Z bosons, gluons) and the Higgs boson — 17 particles in total. Based on SU(3)×SU(2)×U(1) gauge symmetry, it reproduces data to sub-percent precision, yet leaves gravity, neutrino masses, dark matter and the matter-antimatter asymmetry unexplained.",
    related: ["sci-クォーク", "sci-ヒッグス機構", "sci-ゲージ理論", "sci-量子場理論", "sci-大型ハドロン衝突型加速器", "sci-ダークマター"],
  },
  {
    id: "sci-量子場理論" as WikiId,
    name: "量子場理論",
    nameEn: "Quantum field theory",
    category: "科学",
    subCategory: "素粒子",
    entityType: "理論",
    description:
      "粒子を「場の励起」として記述する、量子力学と特殊相対性理論を融合した枠組み。電子場・光子場などの場が空間全体に広がり、その量子化から粒子の生成・消滅が自然に導かれる。粒子数が変化する反応（対生成・対消滅）を記述できる唯一の枠組みであり、素粒子標準模型の言語である。摂動論はファインマン図で直観化され、くりこみにより無限大を処理して驚異的精度の予言（電子の異常磁能率は実験と12桁一致）を可能にした。くりこみ群・対称性の自発的破れ・ゲージ理論といった概念は凝縮系物理や統計力学にも波及し、アンプリチュヘドロンなどの振幅研究はこの理論の幾何学的再構築を目指す、現代数学物理の中心である。",
    descriptionEn:
      "The framework fusing quantum mechanics with special relativity, describing particles as excitations of fields permeating space. Particle creation and annihilation emerge naturally, making QFT the language of the Standard Model. Renormalization tames infinities, yielding twelve-digit agreement (electron g-2), while its concepts — renormalization group, spontaneous symmetry breaking, gauge theory — permeate condensed matter and statistical physics.",
    related: ["sci-素粒子標準模型", "sci-ゲージ理論", "sci-散乱振幅", "sci-量子力学", "sci-アンプリチュヘドロン"],
  },
  {
    id: "sci-ゲージ理論" as WikiId,
    name: "ゲージ理論",
    nameEn: "Gauge theory",
    category: "科学",
    subCategory: "素粒子",
    entityType: "理論",
    description:
      "局所対称性（ゲージ対称性）を理論構成の原理とする枠組み。電磁力学のU(1)、弱い力のSU(2)、強い力のSU(3)のように、各力はそれぞれのゲージ群に対応し、力を運ぶ粒子（ゲージボソン）は対称性の要求から必然的に現れる。ヤン・ミルズ理論（1954年）が非可換ゲージ群への拡張を確立し、現代物理学の共通言語となった。素粒子標準模型は三つのゲージ理論の統合であり、一般相対性理論も局所座標対称性という意味でゲージ構造を持つ。数学側ではファイバー束の理論と同一視され、ヤン・ミルズ方程式の解の分類は4次元多様体のトポロジー（ドナルドソン理論）に革命を起こした。「対称性が力を生む」という発想は、現代物理の最も深い原則の一つである。",
    descriptionEn:
      "The framework built on local (gauge) symmetries: each force corresponds to a gauge group — U(1) electromagnetism, SU(2) weak force, SU(3) strong force — with gauge bosons arising necessarily from the symmetry. Yang-Mills theory (1954) extended this to non-abelian groups, making gauge theory the common language of modern physics and, mathematically, the theory of fiber bundles that revolutionized 4-manifold topology (Donaldson theory).",
    related: ["sci-素粒子標準模型", "sci-量子場理論", "sci-ヤン・ミルズ理論", "sci-ヒッグス機構"],
  },
  {
    id: "sci-クォーク" as WikiId,
    name: "クォーク",
    nameEn: "Quark",
    category: "科学",
    subCategory: "素粒子",
    entityType: "概念",
    description:
      "ハドロン（陽子・中性子など）を構成する物質の基本単位（1964年、ゲルマンとツヴァイクが提唱）。アップ・ダウン・チャーム・ストレンジ・トップ・ボトムの6種（フレーバー）があり、電荷は+2/3か−1/3の分数値を持つ。単独では決して観測されず（クォーク閉じ込め）、常に2個（メソン）か3個（バリオン）の束縛状態として現れる。この閉じ込めは量子色力学（QCD）の非摂動的性質で、格子QCDの数値計算により理論的に裏付けられている。高エネルギーでは漸近的自由度によりほぼ自由粒子のように振る舞い、深非弾性散乱実験で内部構造が直接確認された。陽子の質量の約99%はクォークの静止質量ではなくグルーオン場の結合エネルギーに由来し、「質量の大部分はエネルギーである」という現代物質観の核心をなす。",
    descriptionEn:
      "The fundamental constituents of hadrons (protons, neutrons), proposed in 1964 by Gell-Mann and Zweig. Six flavors carry fractional charges of +2/3 or −1/3 and are forever confined — never observed alone, only as bound states of two (mesons) or three (baryons), a nonperturbative property of QCD confirmed by lattice calculations. At high energy they behave nearly freely (asymptotic freedom), and ~99% of the proton's mass comes from gluon-field energy.",
    related: ["sci-素粒子標準模型", "sci-大型ハドロン衝突型加速器", "sci-ゲージ理論"],
  },
  {
    id: "sci-ヒッグス機構" as WikiId,
    name: "ヒッグス機構",
    nameEn: "Higgs mechanism",
    category: "科学",
    subCategory: "素粒子",
    entityType: "機構・効果",
    description:
      "ゲージ対称性を破らずに素粒子に質量を与える仕組み（1964年、ヒッグス・englertら）。ヒッグス場が真空のあらゆる点でゼロでない値を取る（対称性の自発的破れ）ことで、粒子がこの場との相互作用を通じて慣性質量を獲得する。光子は質量ゼロのまま、W/Zボソンは重くなる——電磁力と弱い力を統一する電弱理論の成功の鍵である。予言から48年後の2012年、LHCのATLAS・CMS実験が質量約125 GeVのヒッグス粒子を発見し、2013年のノーベル物理学賞に結実した。ヒッグス場の真空安定性（観測値ではメタ安定の可能性が指摘される）、そして自然性の問題から見て異常に軽い質量値は、標準模型を超える物理への重要な手がかりとされる。",
    descriptionEn:
      "The mechanism (1964, Higgs, Englert et al.) giving elementary particles mass without breaking gauge symmetry: the Higgs field takes a non-zero value everywhere (spontaneous symmetry breaking), and particles acquire inertia through coupling to it — photons stay massless while W/Z bosons become heavy, the key to electroweak unification. The ~125 GeV Higgs boson was discovered at the LHC in 2012, 48 years after the prediction, earning the 2013 Nobel Prize.",
    related: ["sci-素粒子標準模型", "sci-大型ハドロン衝突型加速器", "sci-ゲージ理論", "sci-超対称性"],
  },
  {
    id: "sci-大型ハドロン衝突型加速器" as WikiId,
    name: "大型ハドロン衝突型加速器",
    nameEn: "Large Hadron Collider (LHC)",
    category: "科学",
    subCategory: "素粒子",
    entityType: "装置・施設",
    description:
      "スイス・フランス国境の地下27km周回トンネルで陽子を光速の99.9999991%まで加速して正面衝突させる、世界最大の粒子加速器（CERN運営、2008年運転開始）。衝突エネルギーは13.6 TeVに達し、ATLAS・CMSなどの巨大検出器が毎秒最大10億回の衝突を記録する。2012年のヒッグス粒子発見をはじめ、超対称性粒子・ダークマター候補・余剰次元など「標準模型を超える物理」の探索の主戦場である。年間数万TBに及ぶデータは世界分散コンピューティング GRID で処理され、ビッグデータ科学の先駆けともなった。高輝度化計画（HL-LHC、2029年運転開始予定）と後継機構想（円形衝突型加速器 FCC）が次世代の物理実験を担う。",
    descriptionEn:
      "The world's largest particle accelerator (CERN, operating since 2008): a 27-km underground ring accelerating protons to 99.9999991% of light speed, colliding them at 13.6 TeV, with detectors like ATLAS and CMS recording up to a billion collisions per second. It discovered the Higgs boson in 2012 and remains the main battlefield for beyond-Standard-Model physics; its tens of petabytes of data are processed by the worldwide computing GRID.",
    related: ["sci-素粒子標準模型", "sci-ヒッグス機構", "sci-超対称性", "sci-散乱振幅", "sci-クォーク"],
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
      "光を出さず重力だけで存在が示される未知の物質成分。銀河の回転曲線が外縁で減衰しない観測（1970年代、ルービンら）から本格的に認識され、銀河団の運動・重力レンズ・宇宙マイクロ波背景放射・銀河大規模構造の形成のすべてが、全物質の約85%（宇宙の全エネルギーの約27%）をダークマターが占めることを要求する。素粒子標準模型の粒子では説明できず、WIMPやアクシオンなどの新粒子候補が理論・実験の両面で探索されている。銀河が最初に集まる「骨格」を形成する構造形成の主役であり、ダークエネルギーと並ぶ現代宇宙論最大の未解決問題である。正体が判明するまで、その名の通り宇宙の大半は「暗黒」のままである。",
    descriptionEn:
      "The unseen matter revealed only through gravity: flat galaxy rotation curves (Rubin, 1970s), cluster dynamics, gravitational lensing, the CMB and structure formation all require dark matter — about 85% of all matter and ~27% of the universe's energy content. No Standard Model particle fits, driving searches for WIMPs, axions and other candidates. It forms the gravitational skeleton that seeds galaxies, standing alongside dark energy as cosmology's deepest unsolved puzzle.",
    related: ["sci-ラムダCDMモデル", "sci-重力レンズ効果", "sci-直接探索実験", "sci-ダークエネルギー", "sci-WIMP"],
  },
  {
    id: "sci-重力レンズ効果" as WikiId,
    name: "重力レンズ効果",
    nameEn: "Gravitational lensing",
    category: "科学",
    subCategory: "ダークマター",
    entityType: "機構・効果",
    description:
      "質量が時空を湾曲させるため、手前の質量天体が奥の天体の光を曲げて増光・変形・複像させる現象（一般相対性理論の予言、1919年の皆既日食観測でエディントンが最初に実証）。複像や弧を生む強レンズ、銀河形状の微細な歪みを統計的に読む弱レンズ、増光イベントを捉えるマイクロレンズに分類される。弱レンズ統計はダークマターの三次元分布を直接写像する最強の手法で、銀河サーベイ（DES、HSC、ユークリッド、ルービン天文台）の中核科学目標である。系外惑星発見、ブラックホール質量測定、時間遅延レンズによるハッブル定数の独立測定にも応用され、観測宇宙論の基幹技術となっている。",
    descriptionEn:
      "The bending, magnification and distortion of light from distant sources by foreground mass — general relativity's prediction, first confirmed by the 1919 eclipse expedition. Strong lensing (multiple images, arcs), weak lensing (statistical shape distortions) and microlensing serve as precision tools: weak lensing maps the 3-D dark matter distribution in surveys (DES, HSC, Euclid, Rubin), and time-delay lensing yields an independent Hubble constant.",
    related: ["sci-ダークマター", "sci-一般相対性理論", "sci-ジェームズ・ウェッブ宇宙望遠鏡", "sci-ラムダCDMモデル"],
  },
  {
    id: "sci-WIMP" as WikiId,
    name: "WIMP",
    nameEn: "Weakly Interacting Massive Particle (WIMP)",
    category: "科学",
    subCategory: "ダークマター",
    entityType: "概念",
    description:
      "Weakly Interacting Massive Particle——ダークマターの有力候補の一つ。電弱スケール（約100 GeV〜数TeV）の質量を持ち、弱い力程度の強さでしか物質と相互作用しない。素粒子論的に自然な質量を仮定すると、ビッグバン時の熱的生成で残存するWIMPの密度が観測されるダークマター密度とほぼ一致する（WIMPミラクル）——独立な二つの数字が整合する偶然が、長年支持の理由だった。しかし超対称性のLHC探索や直接探索がnull結果を重ねるにつれ、WIMPなきダークマターのシナリオ（アクシオン、原始ブラックホール、暗黒セクター）が相対的に台頭し、探索戦略は多様化している。それでも「実験的に追い詰められる候補」という点で、いまだ最重要ターゲットである。",
    descriptionEn:
      "A Weakly Interacting Massive Particle — a leading dark matter candidate with mass near the electroweak scale (~100 GeV to TeV) interacting only weakly. Thermal production in the early universe naturally yields the observed abundance (the 'WIMP miracle'). Decades of null results at the LHC and in direct searches have diversified the landscape toward axions, primordial black holes and hidden sectors, yet WIMPs remain the most experimentally tractable target.",
    related: ["sci-ダークマター", "sci-直接探索実験", "sci-大型ハドロン衝突型加速器", "sci-超対称性"],
  },
  {
    id: "sci-直接探索実験" as WikiId,
    name: "ダークマター直接探索実験",
    nameEn: "Direct dark matter detection",
    category: "科学",
    subCategory: "ダークマター",
    entityType: "観測・実験",
    description:
      "銀河系内を満たすダークマターの流れ（地球は秒速約220kmで通過中）が検出物質の原子核と稀に衝突する「核反跳」を直接観測する実験。XENONnT（イタリア・グランサッソ地下1400m）やPandaX（中国・錦屏山地下2400m）などが深地下に置かれるのは、宇宙線のバックグラウンドを百万分の1以下に遮蔽するため。液体キセノン・液体アルゴン・超純水の大型検出器が感度記録を更新し続け、相互作用断面積の上限は10^-47 cm²オーダーまで迫った。未検出のまま理論的に想定可能な領域の多くが除外され、太陽・大気ニュートリノが不可避のバックグラウンドとなる「ニュートリノ床」への接近が次世代実験の課題である。間接探索（宇宙線観測）と衝突型加速器での生成探索と合わせ、三位一体の探索体制をなす。",
    descriptionEn:
      "Experiments directly observing 'nuclear recoils' from dark matter particles streaming through the galaxy (Earth moves through it at ~220 km/s). XENONnT (1,400 m underground at Gran Sasso) and PandaX (2,400 m) suppress cosmic rays a million-fold; liquid-xenon and -argon detectors have pushed cross-section limits to ~10^-47 cm², approaching the neutrino floor where solar and atmospheric neutrinos become the unavoidable background.",
    related: ["sci-ダークマター", "sci-WIMP", "sci-大型ハドロン衝突型加速器"],
  },
] as const satisfies readonly WikiEntry[]
