import type { WikiId, WikiEntry } from "@/types"

/* ═════════════════════════════════════════════════════════════
   Genesis Vault 科学用語大全 — 神経科学 / 科学哲学 / 研究基盤
   ═════════════════════════════════════════════════════════════ */

export const WIKI_SCIENCE_MIND_FOUNDATIONS = [
  /* ── 神経科学 ── */
  {
    id: "sci-ブレイン・コンピュータインターフェース" as WikiId,
    name: "ブレイン・コンピュータインターフェース",
    nameEn: "Brain-computer interface (BCI)",
    category: "科学",
    subCategory: "神経科学",
    entityType: "装置・施設",
    description:
      "脳の信号を直接コンピュータと接続する技術。侵襲型（脳内電極、Neuralink の数千電極チップ、Utah array）は運動意図の高分解能読み取りが可能で、四肢麻痺患者が思考だけでカーソル操作・ロボットアーム制御・音声合成（50-70語/分の復言）を達成した実績がある。非侵襲型（EEG、MEG）は安全だが分解能が低い。運動皮質のデコード、感覚フィードバック（触覚の人工提示）、神経疾患（パーキンソン病の深部脳刺激）への応用が進む。データプライバシー（脳データの所有）、同意能力、長期生体適合性が倫理・工学の課題であり、「神経権利（neurorights）」という新しい法的概念が生まれている。",
    descriptionEn:
      "Technology connecting brain signals directly to computers. Invasive implants (Neuralink's thousands-of-electrode arrays, Utah array) have enabled paralyzed patients to control cursors, robotic arms and speech synthesis (50-70 words/min) by thought; non-invasive EEG offers safety at lower resolution. Brain-data privacy and long-term biocompatibility are driving new legal concepts like neurorights.",
    related: ["sci-意識の神経相関", "sci-シナプス可塑性"],
  },
  {
    id: "sci-シナプス可塑性" as WikiId,
    name: "シナプス可塑性",
    nameEn: "Synaptic plasticity",
    category: "科学",
    subCategory: "神経科学",
    entityType: "機構・効果",
    description:
      "シナプス（神経細胞間の接続）の伝達効率が活動履歴に応じて可逆的に変化する現象——学習と記憶の分子的基盤。「共に発火する細胞は結びつく」（ヘッブの法則、1949年）が基本原理で、長期増強（LTP、高頻度刺激で伝達が長期間増強）と長期抑制（LTD）が実験的に確立された。NMDA受容体、カルシウム、タンパク質合成によるシナプス構造の変化が記憶の痕跡（エングラム）を形成する。海馬（新しい記憶の形成）と大脳皮質（長期保存）の役割分担、睡眠中の記憶固定（強化と淘汰）もこの枠組みで理解される。学習アルゴリズム（バックプロパゲーション）との対比で、脳の可塑性の効率が AI 研究にも示唆を与える。",
    descriptionEn:
      "The activity-dependent, reversible change of synaptic strength — the molecular basis of learning and memory. Hebb's rule ('cells that fire together wire together'), long-term potentiation and depression, NMDA-receptor mechanisms and sleep-dependent consolidation describe how engrams form across hippocampus and cortex, also informing AI learning research.",
    related: ["sci-コネクトーム", "sci-ブレイン・コンピュータインターフェース"],
  },
  {
    id: "sci-コネクトーム" as WikiId,
    name: "コネクトーム",
    nameEn: "Connectome",
    category: "科学",
    subCategory: "神経科学",
    entityType: "現象・構造",
    description:
      "脳の全神経結合（ニューロン間のシナプス接続と脳領域間の結合）の完全な地図。線虫の302ニューロンの完全な結合地図（1986年）が最初の達成で、ショウジョウバエの全脳（約14万ニューロン、2023年達成）、マウスの全脳の切断面撮影（1立方mmごとの電子顕微鏡データ）が進行中。ヒトでは拡散MR画像による結合マップが非侵襲で得られ、「強く結合した脳領域群（ネットワーク）」が知能・性格・疾患リスクと相関することが分かってきた。ニューロンレベルの地図は機械学習による自動セグメンテーションが不可欠であり、脳の計算原理（構造が機能を決める）の解明の基盤である。",
    descriptionEn:
      "The complete map of neural connections. From C. elegans' 302 neurons (1986) to the full fly brain (~140,000 neurons, 2023) and ongoing mouse electron-microscopy volumes, connectomics — inseparable from machine-learning segmentation — reveals how structure shapes function, with human diffusion-MRI connectomes linking network organization to cognition and disease.",
    related: ["sci-シナプス可塑性", "sci-ネットワーク科学"],
  },
  {
    id: "sci-意識の神経相関" as WikiId,
    name: "意識の神経相関",
    nameEn: "Neural correlates of consciousness",
    category: "科学",
    subCategory: "神経科学",
    entityType: "概念",
    description:
      "「意識的な体験に対応する、脳の最小限の神経機構」（NCC）を同定する研究課題。全体ワークスペース理論（情報が全脳に放送される）、統合情報理論（IIT、システムの因果的統合度が意識の量を決める）、予測処理といった理論が競合し、2010年代後半から国際的な協同実験（Adversarial Collaboration）で対抗予測を直接比較している（意識の「後方」と「前方」での情報処理の検証）。麻酔学・昏睡状態の評価（意識レベルの指標）、無反応患者との対話実験に応用され、「意識を測る」ことが臨床的に可能になりつつある。哲学者と神経科学者の協働が、科学の最後の難問の一つに挑む分野である。",
    descriptionEn:
      "Identifying the minimal neural mechanisms sufficient for conscious experience (NCC). Global workspace theory, integrated information theory and predictive processing compete, with international adversarial collaborations testing their opposing predictions directly. Applications span anesthesia depth and unresponsive-patient assessment — making consciousness clinically measurable on one of science's last great questions.",
    related: ["sci-コネクトーム", "sci-ブレイン・コンピュータインターフェース"],
  },
  {
    id: "sci-予測符号化" as WikiId,
    name: "予測符号化",
    nameEn: "Predictive coding",
    category: "科学",
    subCategory: "神経科学",
    entityType: "理論",
    description:
      "「脳は世界の生成モデルを持ち、感覚入力を予測誤差の最小化で処理する」という、知覚・行動・認知の統一理論。上位層が予測を送り、下位層が予測誤差を返し、誤差が学習信号になる（階層的ベイズ推定の神経実装）。知覚錯誤、注意、運動制御、自閉スペクトラム（予測精度の設定の違い）まで、幅広い現象を一つの枠組みで説明しようとする。機械学習（生成モデル、self-supervised learning）との構造的類似が強く、脳とAIの学習原理の比較研究の中心にある。「脳は受動的な受信機ではなく、積極的な予測器である」というパラダイム転換を表す。",
    descriptionEn:
      "The unified theory that the brain holds a generative model of the world and processes sensation by minimizing prediction error — hierarchical Bayesian inference neurally implemented. It spans perception, attention, motor control and autism, structurally mirrors generative AI, and reframes the brain as an active predictor rather than a passive receiver.",
    related: ["sci-シナプス可塑性", "sci-意識の神経相関"],
  },

  /* ── 科学哲学 ── */
  {
    id: "sci-反証可能性" as WikiId,
    name: "反証可能性",
    nameEn: "Falsifiability",
    category: "科学",
    subCategory: "科学哲学",
    entityType: "概念",
    description:
      "「科学的理論は、反証（理論に反する観測）を許す検証可能な予言を持たねばならない」という、ポパーが定式化した科学の境界設定基準（1934年）。正例の積み重ねは理論を「証明」しない（ヘラの黒鳥問題）が、反例は理論を棄却できる。心理分析・マルクス主義を「反証不可能」と批判したことから、科学と疑似科学の境界（demarcation problem）の議論の中心となった。現代では、ドゥエン・クワインのテーゼ（理論は単独では反証されない、補助仮説で救える）、ラカトシュの研究プログラム（進歩的/退歩的）、ベイズ的確認理論などにより精緻化されている。統計的検定・モデル選択・臨床試験の設計に直接影響する、科学方法論の基礎概念である。",
    descriptionEn:
      "Popper's demarcation criterion (1934): scientific theories must make risky predictions that observation could refute; confirming instances cannot prove a theory, but refuting ones can eliminate it. Originating in the critique of psychoanalysis and Marxism, it shaped the science/pseudoscience debate and, refined by Duhem-Quine, Lakatos and Bayesian confirmation, still grounds statistical practice.",
    related: ["sci-パラダイムシフト", "sci-科学実在論"],
  },
  {
    id: "sci-パラダイムシフト" as WikiId,
    name: "パラダイムシフト",
    nameEn: "Paradigm shift",
    category: "科学",
    subCategory: "科学哲学",
    entityType: "概念",
    description:
      "クーンが『科学革命の構造』（1962年）で提起した、科学の発展モデル。通常科学（パラダイムの中でパズルを解く）→アノマリー（説明できない例外的現象の蓄積）→危機→革命（新しいパラダイムへの転換）というサイクルで科学は進む。ニュートン力学から相対性理論への転換、フロギストンから酸素説への転換などが例。「パラダイムが変わると世界の見え方そのものが変わる」という相対主義的な読みが議論を呼んだが、現在では「理論選択の合理性」を巡る科学哲学の中心的問題として精緻化されている。科学コミュニティの社会学（誰が理論を選ぶのか）と認識論（なぜ理論は正しいのか）を結ぶ概念である。",
    descriptionEn:
      "Kuhn's model of scientific development (1962): normal science, accumulating anomalies, crisis and revolution — as in the shifts from Newtonian mechanics to relativity or phlogiston to oxygen. The idea that seeing the world itself changes with paradigms sparked lasting debate on the rationality of theory choice, joining sociology and epistemology of science.",
    related: ["sci-反証可能性", "sci-科学実在論"],
  },
  {
    id: "sci-科学実在論" as WikiId,
    name: "科学実在論",
    nameEn: "Scientific realism",
    category: "科学",
    subCategory: "科学哲学",
    entityType: "概念",
    description:
      "「成功した科学理論は、観測不可能な実体（電子、時空曲率、遺伝子）についても、おおよそ真である」とする立場。根拠は「奇跡論証」——理論の驚異的な予言の成功（電子の異常磁能率の12桁一致など）は、理論が世界の実在的構造を捉えているからこそ合理的に説明できる、という論証。反対側の科学反実在論（道具主義）は、理論を「観測を整理する道具」と見る。パトナムとウォレルの「楽観的帰納」（過去の成功理論も後に誤りと判明した——エーテルなど）が主要な反論であり、現在は「構造実在論」（構造だけは保存される）が有力な中間立場となっている。科学が「何を知っているのか」の哲学的核心である。",
    descriptionEn:
      "The view that successful theories are approximately true even about unobservable entities (electrons, spacetime curvature), grounded in the 'no-miracles argument' from predictive success. Instrumentalism counters that theories are organizing tools; pessimistic meta-induction (past 'true' theories fell) drives the influential middle position of structural realism — the philosophical core of what science knows.",
    related: ["sci-反証可能性", "sci-模型と理想化"],
  },
  {
    id: "sci-還元と創発" as WikiId,
    name: "還元と創発",
    nameEn: "Reduction and emergence",
    category: "科学",
    subCategory: "科学哲学",
    entityType: "概念",
    description:
      "「高レベルの現象は低レベルの法則から説明できるか」という科学の縦断的な問い。熱力学は統計力学へ（分子の運動から温度が説明される）、遺伝学は分子生物学へと還元が成功した例がある一方、アンダーソンの「More is Different」（1972年）は、多体系の各スケールが固有の法則と概念（対称性の破れ、相転移）を持つと論じた。意識・生命・社会現象の還元可能性は未解決で、創発（弱い創発：原則的に還元可能だが実務的に新しい／強い創発：原理的に還元不可能）の区別が理論的な焦点である。学際研究（量子化学から生物学へ、神経科学から心理学へ）の設計原理としても実用的に重要である。",
    descriptionEn:
      "Can higher-level phenomena be explained by lower-level laws? Thermodynamics reduces to statistical mechanics; Anderson's 'More is Different' (1972) argued each organizational scale carries its own laws and concepts. Weak versus strong emergence frames the debate on life, mind and society — a practical design principle for interdisciplinary science.",
    related: ["sci-創発", "sci-模型と理想化"],
  },
  {
    id: "sci-模型と理想化" as WikiId,
    name: "模型と理想化",
    nameEn: "Models and idealization",
    category: "科学",
    subCategory: "科学哲学",
    entityType: "概念",
    description:
      "科学は「世界そのもの」ではなく、理想化された模型（無摩擦の振り子、完全気体、点粒子、完全合理的人間）を通じて世界を理解する。理想化は、複雑さを削ぎ落として本質を抽出する科学の基本操作であり、モデルの「嘘」がどう真理に寄与するかは科学哲学の中心的問題（理想化のパラドックス）。カルタライトの模型実在論（模型は「のめり込み」の単位）、マップのアナロジー（地図は正確さと簡潔さのトレードオフ）などが理論の展開例。数値シミュレーションと機械学習モデルの普及で、「計算可能な模型」が理論と実験に次ぐ第三の知識形態となり、その認識論的地位が新しい焦点となっている。",
    descriptionEn:
      "Science understands the world through idealized models — frictionless pendulums, point particles, perfect gases — making the contribution of models' falsehood to truth a central philosophical question (Cartwright's model realism, the map analogy). With simulation and machine-learning models, computable models now form a third kind of knowledge alongside theory and experiment.",
    related: ["sci-科学実在論", "sci-還元と創発", "sci-数値シミュレーション"],
  },

  /* ── 研究基盤 ── */
  {
    id: "sci-オープンサイエンス" as WikiId,
    name: "オープンサイエンス",
    nameEn: "Open science",
    category: "科学",
    subCategory: "研究基盤",
    entityType: "組織・計画",
    description:
      "「研究の成果と過程を可能な限り公開する」運動。オープンアクセス（論文の無料公開）、オープンデータ（研究データの公開）、オープンソース（コード公開）、オープンピアレビュー、プレプリント共有が柱。科学的知識は公共財であり、閉鎖的な出版システム（大手出版社の高額購読料）と非公開データが科学の効率と公平性を損なうという問題意識から拡大した。欧州の Plan S（助成金による論文はオープンアクセス義務化）、FAIR原則（データの公開・相互運用の指針）が制度化を推進。再現性の向上、研究者の多様性（資金の少ない機関・国の参加）、市民科学の推進に寄与する、21世紀の科学インフラの基盤である。",
    descriptionEn:
      "The movement to make research outputs and processes openly available: open access, open data, open code, open peer review and preprints. Driven by the view that knowledge is a public good, institutionalized by Plan S and the FAIR principles, it improves reproducibility, inclusion and citizen science — a foundation of 21st-century research infrastructure.",
    related: ["sci-プレプリント", "sci-再現性の危機"],
  },
  {
    id: "sci-プレプリント" as WikiId,
    name: "プレプリント",
    nameEn: "Preprint",
    category: "科学",
    subCategory: "研究基盤",
    entityType: "組織・計画",
    description:
      "査読前の論文を公開サーバー（arXiv、bioRxiv、medRxiv）で公開する実践。物理学では1991年のarXiv発足以降、プレプリントが事実上の標準となり（投稿と同時に公開）、COVID-19パンデミックでは医学でも medRxiv を中心に急速に普及した。査読の数ヶ月の遅延なしに知識が共有され、研究成果の優先権が確定し、フィードバックを早期に得られる。一方、未検証の情報の拡散（医学では誤情報のリスク）、版管理、ジャーナルとの関係（投稿規程）が課題。オープンサイエンスの中核的実践であり、「出版」の意味自体を変えつつある。",
    descriptionEn:
      "Publishing papers before peer review on servers like arXiv, bioRxiv and medRxiv. Standard practice in physics since 1991 and rapidly adopted in medicine during COVID-19, preprints eliminate months of delay, establish priority and enable early feedback — the core practice of open science, reshaping what 'publication' means.",
    related: ["sci-オープンサイエンス", "sci-再現性の危機"],
  },
  {
    id: "sci-再現性の危機" as WikiId,
    name: "再現性の危機",
    nameEn: "Replication crisis",
    category: "科学",
    subCategory: "研究基盤",
    entityType: "概念",
    description:
      "「公表された研究結果の多くが、独立な再試験で再現しない」という、2010年代に心理学・医学・社会科学で明確化された危機。心理学では大規模再現プロジェクト（2015年、100件のうち再現39%）、医学では多数の前臨床研究の再現失敗、がん研究のアノマリーが報告された。原因は、出版バイアス（陽性結果だけが出版される）、pハッキング（有意になるまで解析を試す）、低い統計的検出力、査読の限界。対策として、事前登録（解析計画の事前公開）、効果量と信頼区間の重視、大規模多施設共同研究、研究の透明性（データ・コード公開）が制度化されつつある。科学の信頼性を守るための方法論改革の象徴である。",
    descriptionEn:
      "The crisis, crystallized in the 2010s, that many published findings fail independent replication — 39% in psychology's Reproducibility Project (2015), with similar failures in preclinical cancer research. Root causes: publication bias, p-hacking, low statistical power. Preregistration, effect sizes, large consortia and open data are the institutional responses — the emblem of methodology reform.",
    related: ["sci-オープンサイエンス", "sci-プレプリント", "sci-研究倫理"],
  },
  {
    id: "sci-研究倫理" as WikiId,
    name: "研究倫理",
    nameEn: "Research ethics",
    category: "科学",
    subCategory: "研究基盤",
    entityType: "分野",
    description:
      "研究活動の正当性を支える規範の体系。捏造・改審・盗用の禁止、オーサーシップの公正、利益相反の開示、人体・動物実験の倫理審査（インフォームドコンセント、3R原則）、二重用途研究（悪用可能な知見）の管理が骨格。歴史的な事例——タスキギー梅毒研究（人体実験の違憲性）、韓国のES細胞捏造事件（2005年）、CRISPRベビー事件（2018年）——が規制と教育の転換点となった。AI時代には、データの偏り、アルゴリズムの透明性、著者の貢献の再定義（大規模共同研究、AIの役割）が新しい課題。研究の社会的信頼が科学の存立基盤である以上、倫理は方法論と一体の実践である。",
    descriptionEn:
      "The norms sustaining research integrity: prohibition of fabrication, falsification and plagiarism; fair authorship; conflict disclosure; human/animal-subject review (informed consent, the 3Rs) and dual-use governance. Landmark scandals (the 2005 stem-cell fraud, the 2018 CRISPR babies) reshaped regulation, while AI raises new questions of bias, transparency and authorship.",
    related: ["sci-CRISPR-Cas9", "sci-再現性の危機", "sci-オープンサイエンス"],
  },
  {
    id: "sci-ビッグサイエンス" as WikiId,
    name: "ビッグサイエンス",
    nameEn: "Big science",
    category: "科学",
    subCategory: "研究基盤",
    entityType: "組織・計画",
    description:
      "「大規模・多国間・長期の科学プロジェクト」という、20世紀後半以降の新しい科学の形態。マンハッタン計画とCERNの設立（1954年）が出発点で、LHC（10,000人以上の研究者、40か国）、ITER（7者）、国際宇宙ステーション（15か国）、ヒトゲノム計画、SKA などが現代の例。素粒子・宇宙論・核融合・ゲノム学は、もはや単一の研究室では前に進めない規模に達した。課題は、膨大なデータ処理（LHCの年間数万TB）、国際調整、費用対効果の説明責任、そして若手研究者のキャリア設計。「科学の産業化」への懐疑と、大規模装置が生む派生的イノベーション（ウェブ、MRI、超伝導技術）の両面で、科学政策の中心論題である。",
    descriptionEn:
      "Large-scale, multinational, long-horizon science — from the Manhattan Project and CERN's founding (1954) to the LHC (10,000+ researchers), ITER, the ISS, the Human Genome Project and SKA. Particle physics, cosmology, fusion and genomics have outgrown single labs; data processing, international coordination and derived innovation (the web, MRI) make big science the central topic of science policy.",
    related: ["sci-ITER", "sci-重力波望遠鏡", "sci-ジェームズ・ウェッブ宇宙望遠鏡"],
  },
] as const satisfies readonly WikiEntry[]
