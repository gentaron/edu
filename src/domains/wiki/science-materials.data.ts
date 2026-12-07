import type { WikiId, WikiEntry } from "@/types"

/* ═════════════════════════════════════════════════════════════
   Genesis Vault 科学用語大全 — トポロジカル物性 / 超伝導 / ナノ材料
   ═════════════════════════════════════════════════════════════ */

export const WIKI_SCIENCE_MATERIALS = [
  /* ── トポロジカル物性 ── */
  {
    id: "sci-トポロジカル絶縁体" as WikiId,
    name: "トポロジカル絶縁体",
    nameEn: "Topological insulator",
    category: "科学",
    subCategory: "トポロジカル物性",
    entityType: "現象・構造",
    description:
      "「内部は絶縁体なのに、表面だけが電気をよく流す」というバンド理論の常識を超えた物質相。電子の波動関数に書き込まれた幾何学的な位相構造（トポロジカル不変量）が、バルクと真空の「境目」で対称性を破ることなく保護された金属状態を強制する。表面状態は後戻り散乱が禁止され、不純物や欠陥に強いという特徴を持つ。2005年前後の理論予言（Kane、Mele、張首晟ら）と Bi2Se3 系での実験確認により分野が開かれた。量子ホール効果と同じ数学的基盤（ベリー位相とチャーン数）を持ち、スピントロニクス、マヨラナ粒子の実現、トポロジカル量子計算への応用が期待される、現代物性論の最重要フロンティアの一つである。",
    descriptionEn:
      "A phase of matter where the bulk insulates but the surface conducts, forced by topological invariants of the band structure. Surface states resist backscattering from impurities and defects. Predicted around 2005 (Kane, Mele, Zhang) and confirmed in Bi2Se3, it shares the Berry-phase mathematics of the quantum Hall effect and enables spintronics, Majorana physics and topological quantum computing.",
    related: ["sci-ベリー位相", "sci-量子ホール効果", "sci-グラフェン"],
  },
  {
    id: "sci-ベリー位相" as WikiId,
    name: "ベリー位相",
    nameEn: "Berry phase",
    category: "科学",
    subCategory: "トポロジカル物性",
    entityType: "概念",
    description:
      "量子系のパラメータをゆっくり一周させたとき、波動関数に蓄積される幾何学的な位相（ベリー、1984年）。力学的な過程ではなく「パラメータ空間の形（幾何）」だけが決める位相であり、アハラノフ・ボーム効果はその特殊例である。固体物理では、バンド構造に書き込まれたベリー位相がチャーン数などのトポロジカル不変量として現れ、量子ホール効果やトポロジカル絶縁体の理論的基盤となった。さらに固体の電気分極や異常ホール効果までもがベリー位相で書けることが発見され、「バンド理論の幾何学化」と呼ばれる現代物性論のパラダイムシフトをもたらした。物理量の幾何学的起源を示す、数学と物理の結晶である。",
    descriptionEn:
      "The geometric phase a quantum state accumulates when its parameters are slowly cycled around a loop (Berry, 1984), determined only by the geometry of parameter space — the Aharonov-Bohm effect being a special case. In solids, Berry phases define topological invariants (Chern numbers) underlying the quantum Hall effect and topological insulators, and even express polarization and anomalous Hall responses — the geometrization of band theory.",
    related: ["sci-トポロジカル絶縁体", "sci-量子ホール効果"],
  },
  {
    id: "sci-量子ホール効果" as WikiId,
    name: "量子ホール効果",
    nameEn: "Quantum Hall effect",
    category: "科学",
    subCategory: "トポロジカル物性",
    entityType: "現象・構造",
    description:
      "強磁場下の二次元電子系で、ホール伝導度が基本量子 e^2/h の正確な整数倍（または分数倍）に量子化される現象。整数効果（1980年、フォン・クリッツィング、ノーベル賞1985）と分数量子ホール効果（1982年、崔崎、シュトルマー、ノーベル賞1998）がある。この正確さは電子状態のトポロジカル不変量（チャーン数）が離散値しか取れないことによるもので、抵抗の量子標準として計量の基準にも使われる。分数効果では、電子相互作用が分数電荷の準粒子や任意子（非可換統計）という新しい物質相を生み、トポロジカル量子計算の物理的基盤として注目される。グラフェンの量子ホール効果（2005年）は相対論的ディラック電子の決定的な証拠となった。",
    descriptionEn:
      "In strong magnetic fields, the Hall conductance of two-dimensional electron systems is quantized to exact multiples of e^2/h — the integer effect (von Klitzing, 1980, Nobel 1985) and the fractional effect (Tsui, Stormer, 1982, Nobel 1998). The precision reflects discrete topological invariants (Chern numbers), now the resistance standard. The fractional regime hosts fractional-charge quasiparticles and anyons with non-Abelian statistics — the basis of topological quantum computing.",
    related: ["sci-トポロジカル絶縁体", "sci-ベリー位相", "sci-グラフェン"],
  },
  {
    id: "sci-マヨラナ粒子" as WikiId,
    name: "マヨラナ粒子",
    nameEn: "Majorana fermion",
    category: "科学",
    subCategory: "トポロジカル物性",
    entityType: "概念",
    description:
      "「自分自身が反粒子である」フェルミオン（マヨラナ、1937年の予言）。素粒子物理ではニュートリノがその候補とされるが未確定であり、固体物理では「マヨラナゼロモード」として人工的な実現が試みられている。トポロジカル超伝導体の端やボルテックス芯に現れるマヨラナゼロモードは、非可換統計（任意子）に従い、その交換操作（ブレイディング）がトポロジカルに保護された量子ゲートを与える。これは環境ノイズに本質的に強い「トポロジカル量子計算」の基盤であり、Microsoft をはじめとする熱烈な研究対象である。2012年以降、半導体-超伝導ヘテロ構造での実験的証拠が相次いで報告されているが、決定的な確認には依然議論があり、物性実験の最重要目標の一つである。",
    descriptionEn:
      "A fermion that is its own antiparticle (Majorana, 1937). In solids, Majorana zero modes at the ends or vortices of topological superconductors obey non-Abelian statistics, and exchanging them (braiding) implements topologically protected quantum gates — the basis of fault-tolerant topological quantum computing pursued by Microsoft. Experimental evidence in semiconductor-superconductor devices since 2012 remains under intense debate.",
    related: ["sci-トポロジカル絶縁体", "sci-超伝導", "sci-量子コンピュータ"],
  },

  /* ── 超伝導 ── */
  {
    id: "sci-超伝導" as WikiId,
    name: "超伝導",
    nameEn: "Superconductivity",
    category: "科学",
    subCategory: "超伝導",
    entityType: "現象・構造",
    description:
      "ある臨界温度以下で電気抵抗が正確にゼロになり、磁場を内部から追い出す（マイスナー効果）現象（1911年、オンネス）。電子がクーパー対を組み凝縮した量子状態として散乱なしに流れることに由来し、量子現象が巨視的スケールで現れる数少ない例である。MRIの磁石、リニアモーターカー、核融合炉の閉じ込め磁石、超伝導量子ビットなど、現代技術の要所を支える。臨界温度は長く約23Kが上限だったが、1986年の銅酸化物高温超伝導の発見（BCS理論では説明できない機構）で状況が一変し、高圧下の水素化物では200K級の報告もある。常温常圧での超伝導実現は物理・工学双方の夢の目標であり、送電・輸送・計算を根底から変える潜在力を持つ。",
    descriptionEn:
      "Below a critical temperature, electrical resistance becomes exactly zero and magnetic fields are expelled (the Meissner effect; Onnes, 1911). Electrons form Cooper pairs condensing into a dissipationless quantum state — a rare macroscopic quantum phenomenon powering MRI magnets, maglev, fusion magnets and superconducting qubits. After the 1986 cuprate discovery, critical temperatures leapt; ambient-pressure room-temperature superconductivity remains the dream goal.",
    related: ["sci-BCS理論", "sci-クーパー対", "sci-高温超伝導", "sci-ジョセフソン効果", "sci-量子ビット"],
  },
  {
    id: "sci-BCS理論" as WikiId,
    name: "BCS理論",
    nameEn: "BCS theory",
    category: "科学",
    subCategory: "超伝導",
    entityType: "理論",
    description:
      "超伝導の微視的理論（1957年、バーディーン、クーパー、シュリーファー、ノーベル賞1972）。格子の振動（フォノン）を媒介に電子が弱く引き合ってクーパー対を組み、それが凝縮することで超伝導が起こることを示した。超伝導ギャップ、臨界温度、同位体効果など従来の超伝導体の実験事実を定量的に再現する優れた理論であり、場の理論の方法が物性物理に持ち込まれた最初の大成功例でもある。その数学的構造（自発的対称性の破れ、ゴールドストン粒子）は素粒子論へ逆輸入され、物理全体に影響を与えた。銅酸化物高温超伝導の機構はBCSでは説明できないとされ、超伝導理論の現状の最重要の未解決問題である。",
    descriptionEn:
      "The microscopic theory of conventional superconductivity (Bardeen, Cooper, Schrieffer, 1957, Nobel 1972): electrons bind via lattice vibrations into Cooper pairs that condense. It quantitatively reproduces gaps, critical temperatures and isotope effects, and imported field-theory methods (spontaneous symmetry breaking) into condensed matter — and back into particle physics. The cuprate mechanism remains outside BCS: the field's central open problem.",
    related: ["sci-超伝導", "sci-クーパー対", "sci-高温超伝導"],
  },
  {
    id: "sci-クーパー対" as WikiId,
    name: "クーパー対",
    nameEn: "Cooper pair",
    category: "科学",
    subCategory: "超伝導",
    entityType: "現象・構造",
    description:
      "伝導電子がフォノン（格子振動）を媒介に弱く結びついた対。単独の電子はフェルミオンだが、対を組むとボゾン的な振る舞いを示し、すべてのクーパー対が同じ量子状態に凝縮する。これが超伝導の電気抵抗ゼロと、磁束の量子化（磁束量子 h/2e）の直接の起源である。対を維持できる温度が臨界温度であり、対の結合エネルギー（超伝導ギャップ）が熱で壊れない限り、電流は散乱なしに流れ続ける。ジョセフソン効果もクーパー対のトンネル効果として理解され、超伝導の微視的描像の中心概念である。",
    descriptionEn:
      "Pairs of conduction electrons weakly bound through lattice vibrations. Although single electrons are fermions, pairs behave bosonically and all condense into one quantum state — the direct origin of zero resistance and flux quantization (h/2e). The pairing energy (superconducting gap) sets the critical temperature, and the Josephson effect is Cooper-pair tunneling.",
    related: ["sci-BCS理論", "sci-超伝導", "sci-ジョセフソン効果"],
  },
  {
    id: "sci-高温超伝導" as WikiId,
    name: "高温超伝導",
    nameEn: "High-temperature superconductivity",
    category: "科学",
    subCategory: "超伝導",
    entityType: "現象・構造",
    description:
      "BCS理論の予測を超える高温で起こる超伝導群。1986年、ベドノルツとミュラーによる銅酸化物の発見（ノーベル賞1987）が転機となり、臨界温度は一気に液体窒素温度（77K）を超え、実用性が飛躍的に高まった。その後、鉄系超伝導（2008年）、超高圧下の水素化物（2015年以降、200K級の報告）など新しい材料群が相次いで発見されている。銅酸化物の機構はBCS理論では説明できず、電子相互作用が強い強相関電子系の物理が鍵とされる。機構の解明は物性理論の最重要の未解決問題であり、実用面では核融合炉やNMR用の強磁石、送電線、超伝導エレクトロニクスへの応用が進んでいる。",
    descriptionEn:
      "Superconductivity above the BCS-predicted range. The 1986 cuprate discovery (Bednorz and Muller, Nobel 1987) pushed critical temperatures past liquid-nitrogen temperature, followed by iron-based superconductors (2008) and hydrides near 200 K under extreme pressure. Cuprates defy the BCS mechanism — strongly correlated electron physics is key — making the mechanism the central open problem, while applications advance in magnets, power transmission and electronics.",
    related: ["sci-超伝導", "sci-BCS理論", "sci-ITER"],
  },
  {
    id: "sci-ジョセフソン効果" as WikiId,
    name: "ジョセフソン効果",
    nameEn: "Josephson effect",
    category: "科学",
    subCategory: "超伝導",
    entityType: "機構・効果",
    description:
      "二つの超伝導体を薄い絶縁体で挟むと、クーパー対がトンネル効果で流れ、電圧ゼロのまま直流電流が流れる現象（1962年、ジョセフソンの予言、ノーベル賞1973）。磁場をかけると電流が干渉縞を示し、極微小磁場の測定（SQUID）が可能になる。交流ジョセフソン効果は電圧を周波数に正確に変換するため、電圧標準（ボルトの定義）として計量に使われ、量子計量の礎となった。超伝導量子ビットの基本素子（ジョセフソン接合）であり、量子コンピュータ・量子計量・超伝導エレクトロニクスの技術的基盤である。",
    descriptionEn:
      "Cooper pairs tunnel through a thin insulator between two superconductors, sustaining a DC current at zero voltage (predicted 1962, Nobel 1973). With magnetic fields the current shows interference fringes, enabling ultra-sensitive magnetometry (SQUID), and the AC Josephson effect converts voltage to frequency so precisely that it defines the volt — the foundation of quantum metrology and the Josephson junctions of superconducting qubits.",
    related: ["sci-超伝導", "sci-クーパー対", "sci-量子ビット"],
  },

  /* ── ナノ材料 ── */
  {
    id: "sci-グラフェン" as WikiId,
    name: "グラフェン",
    nameEn: "Graphene",
    category: "科学",
    subCategory: "ナノ材料",
    entityType: "現象・構造",
    description:
      "炭素原子が蜂の巣状に並んだ、原子一層の二次元シート。2004年、ゲイムとノボセロフが粘着テープで黒鉛を剥がす機械的方法で単離し、2010年のノーベル賞がこれを記念した。電子は相対論的なディラック方程式に従って動く（有効質量ゼロ）ため、超高速の電子移動度、整数量子ホール効果、クライン・トンネリングなど通常の半導体では見られない物理を示す。透明性・柔軟性・熱伝導・強度（鋼の約200倍）という性質の組み合わせは驚異的で、電子デバイス、センサー、複合材料への応用が研究される。二次元材料研究の端緒を開いた発見であり、二次元物質（TMD、hBN、マジックアングル超伝導）研究の母体である。",
    descriptionEn:
      "A single atomic layer of carbon in a honeycomb lattice, isolated by mechanical exfoliation in 2004 (Geim and Novoselov, Nobel 2010). Electrons move as massless Dirac particles, giving ultra-high mobility, quantum Hall effects and Klein tunneling. Combined transparency, flexibility, thermal conductivity and strength (~200x steel) drive device and composite research, and it launched the entire two-dimensional materials field.",
    related: ["sci-カーボンナノチューブ", "sci-トポロジカル絶縁体", "sci-量子ホール効果"],
  },
  {
    id: "sci-カーボンナノチューブ" as WikiId,
    name: "カーボンナノチューブ",
    nameEn: "Carbon nanotube",
    category: "科学",
    subCategory: "ナノ材料",
    entityType: "現象・構造",
    description:
      "グラフェンを円筒状に巻いた、直径数ナノメートルの炭素チューブ（1991年、飯島澄男の発見）。巻き方（カイラリティ）により金属と半導体の性質が決まるという幾何学的な規則を持ち、電流密度は銅の千倍以上、引張強度は鋼の数十倍と、極限的な物性を示す。電子デバイス（CNTトランジスタ）、電界放出源、複合材料の強化材、エネルギー貯蔵への応用が研究され、ナノテクノロジーの象徴的材料である。一次元量子輸送の研究の場としても重要で、ナノスケールで量子の性質を工学に結びつけた初期の成功例である。",
    descriptionEn:
      "Cylinders of graphene a few nanometers wide (Iijima, 1991). Chirality determines metallic versus semiconducting behavior; current density exceeds copper by three orders of magnitude and tensile strength rivals steel's manyfold. Used in nanotube transistors, field emitters, composites and energy storage, it is the emblematic nanomaterial and an early bridge between one-dimensional quantum transport and engineering.",
    related: ["sci-グラフェン"],
  },
  {
    id: "sci-量子ドット" as WikiId,
    name: "量子ドット",
    nameEn: "Quantum dot",
    category: "科学",
    subCategory: "ナノ材料",
    entityType: "現象・構造",
    description:
      "電子を数ナノメートルの閉じ込め空間に閉じ込めた「人工的な原子」。エネルギー準位が離散化し、サイズに応じて発光色が変わる量子閉じ込め効果を示す。同じ材料でも大きさを変えるだけで青から赤まで色を制御でき、QLEDディスプレイの発光材料として実用化されている（2023年ノーベル化学賞、バウエンディック、ブルス、エキモフ）。単一光子源として量子通信の素子になり、単電子トランジスタやスピン量子ビットの固体実装候補としても研究される。ナノ構造で量子の性質を設計的に制御する、ナノテクノロジーの成功例である。",
    descriptionEn:
      "Artificial atoms confining electrons in nanometer-scale spaces, with discrete energy levels whose emission color shifts with size — enabling QLED displays (Bawendi, Brus, Ekimov, Nobel Chemistry 2023). They serve as single-photon sources for quantum communication and platforms for spin qubits and single-electron transistors: engineered quantum behavior in nanostructures.",
    related: ["sci-単一光子源", "sci-バンドギャップ"],
  },
  {
    id: "sci-メタマテリアル" as WikiId,
    name: "メタマテリアル",
    nameEn: "Metamaterial",
    category: "科学",
    subCategory: "ナノ材料",
    entityType: "現象・構造",
    description:
      "物質そのものではなく、サブ波長構造を意図的に配列して、自然の物質に存在しない性質を実現する人工材料。負の屈折率（光を「逆に」曲げる）、回折限界を超える超レンズ、電磁波を迂回させるクローキングなど、従来の光学の常識を覆う機能が設計できる。構造設計により電磁気・音響・熱・力学の性質を自在に制御する発想は、「構造そのものが性質を決める」という新材料のパラダイムである。フォトニック結晶・トポロジカル光子学・メタサーフェス（平面光学素子）への展開が進み、レンズ・センサー・通信への実用化が始まっている。",
    descriptionEn:
      "Artificial media built from sub-wavelength structures designed to exhibit properties absent in natural materials: negative refraction, super-resolution lenses beyond the diffraction limit, and cloaking. By programming electromagnetic, acoustic, thermal and mechanical responses through geometry alone, they define a new paradigm, now commercializing as flat metasurface optics for lenses, sensors and communications.",
    related: ["sci-フォトニック結晶"],
  },
] as const satisfies readonly WikiEntry[]
