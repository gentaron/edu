/**
 * 正典整合ストーリーガイド — Canon-consistent story guides
 *
 * 典拠: gentaron/edutext
 *   ・正典整合裁定（canon-consistency-rulings）整合性原則⑥〜⑳・確定修正①〜③
 *   ・確定年表（裁定書第4部）／ iris-era-history ／ edu-scripture
 *
 * 各ストーリーの紹介文を原典の裁定に沿って整えたもの。
 * 物語本文の解釈が上位典拠と食い違う場合は、出来事を保全し年代・制度の読みを上位に合わせる（原則⑥補則）。
 * 表記は人物台帳の正式名に揃える（アルファ・ケイン / Celia Dominicus など）。
 */

export const CANON_STORY_GUIDES: Record<string, readonly [string, string]> = {
  "diana-world": [
    "E260〜E280。移民後まもないE16を舞台に、研究者ダイアナが人目を離れた環境で独自の研究を続ける。まだ基盤の定まらない新天地を、一人の研究者の視点からたどる物語。",
    "In the E16 system shortly after settlement (E260–E280), Diana continues her own research away from public view. A story of the unsettled founding years, told through a single researcher's eyes.",
  ],
  "kate-lily": [
    "E270〜E400。AURALIS Protoの発足（E270）から第一世代の正式な組織化（E290頃）、エヴァトロンによる解散（E400）まで。ケイト・クラウディアとリリー・スタイナーが支えた時代は、名の継承制度で第二世代に名を受け継ぐ二人の原点となる。",
    "From the founding of AURALIS Proto (E270) through the first generation's formal organization (c.E290) to the dissolution by Evatron (E400). The era Kate Claudia and Lillie Steiner upheld is the origin of the names later inherited by the second generation under name succession.",
  ],
  nebura: [
    "E318〜E370。ZAMLT時代の終焉（E318 ギガポリス解放戦）と反乱期を経て、セリア黄金期（E335〜E370）へ。アルファ・ケインとセリア・ドミニクスという対照的な二人の足跡を、後代から見た記録とともにたどる。",
    "From the end of the ZAMLT era (the Battle for the Liberation of Gigapolis, E318) through the rebellion years to the Celia Golden Age (E335–E370). The contrasting paths of Alpha Kane and Celia Dominicus, read alongside later records.",
  ],
  "jen-story-1": [
    "E319、ジェンはValoria宮殿を掌握する。三部作の第一話は、反乱期以降のギガポリスを舞台に、ジェンの視点から物語が始まる。",
    "In E319, Jen seizes the Valoria palace. The first episode of the trilogy opens the story from Jen's point of view in the Gigapolis of the rebellion era.",
  ],
  "jen-story-2": [
    "ジェン三部作の第二話。Valoria連合圏の主導者として歩む道程を、第一話から引き継いで描く。",
    "The second episode of Jen's trilogy, carrying on the path of Valoria's leading figure from the opening episode.",
  ],
  "jen-story-3": [
    "ジェン三部作の第三話。E319以降のギガポリスを舞台にした連作は、ここで一区切りを迎える。",
    "The third episode concludes the trilogy set in the Gigapolis of the years from E319 onward.",
  ],
  "layla-story": [
    "E319以降、レイラ・ヴィレル・ノヴァは反乱期にギガポリスの守護者として覚醒し、E325にAURALIS第一世代へ参加する。E380〜E400のスライム危機で活動したのち、エヴァトロン弾圧期に冷凍保存され、ポスト・エヴァトロン期に復活。E514からは復興を主導し、E522頃に正式発足した第二世代にも加わる。二つの時代をつなぐ人物の物語。",
    "From E319, Layla Virel Nova awakens as a guardian of Gigapolis in the rebellion era and joins the first generation of AURALIS in E325. After the Slime Crisis (E380–E400) she is cryopreserved during the Evatron repression and revived in the post-Evatron period. From E514 she leads the revival and joins the second generation formally launched around E522. A story bridging two eras.",
  ],
  "layla-battle-1": [
    "E325〜E400のレイラの戦闘記録（前編）。第一世代の時代の補足記録として、本編と並行して読める。",
    "The first half of Layla's combat records (E325–E400), a companion to her main story in the first-generation era.",
  ],
  "layla-battle-2": [
    "レイラの戦闘記録の後編。冷凍保存に至るまでの第一世代時代の記録を収める。",
    "The second half of Layla's combat records, covering the first-generation era up to her cryopreservation.",
  ],
  "gentaro-world": [
    "E325、ゲンタロウ（瀬名弦太郎）がE16星系に出現する。起源は正典上も未裁定の謎とされる来訪者。覚醒編を弦太郎の側から描き、ジェンやレイラと同じ時代を別の視点で見渡せる。",
    "In E325, Gentaro (Gentaro Sena) appears in the E16 system — a visitor whose origin remains an unruled canon mystery. The Awakening era seen from Gentaro's side, alongside Jen and Layla's.",
  ],
  "jun-slime": [
    "E340、高次元生命体スライム・ウーマンが出現し、水瀬ジュンが遭遇する。人類と高次元生命体の最初の文書化された接触であり、E380〜E400のスライム危機へ続く序章。",
    "In E340 the higher-dimensional lifeform known as the Slime Woman appears, and Jun Minase is the first to encounter her — the first documented contact between humanity and a higher-dimensional being, and the prelude to the Slime Crisis of E380–E400.",
  ],
  "gue-story": [
    "E400以降の闘争編。エヴァトロン占領後、ティナとグエはギガポリス地下街の最深部を実効支配する。崩れゆく均衡の中で、地下の二人がどう渡り合うかを描く。",
    "The Age of Strife from E400. After the Evatron occupation, Tina and Gue hold effective control over the deepest level of Gigapolis's underground city — a story of how they weather the collapsing order.",
  ],
  "iris-story-1": [
    "E480以降。エヴァトロン崩壊後の復興期「Iris時代」の幕開け。時代名は復興運動の標語「虹」に由来し、アイリス・ヴェルメールの治世を意味しない。崩壊後の世界の情勢は、同じ時代の『アイリス時代復興史』でも追える。",
    "From E480. The dawn of the Iris era, the recovery period after Evatron's fall — an era named for the recovery movement's watchword, 'rainbow,' not for any personal reign. The accompanying History of the Iris Era traces the same period.",
  ],
  "iris-story-2": [
    "アイリス四部作の第二話。星霜編の新世代を担うアイリスの歩みを、第一話から引き継ぐ。",
    "The second installment follows Iris, a central figure of the new generation, continuing from Episode 1.",
  ],
  "iris-story-3": [
    "アイリス四部作の第三話。星霜編の人物や勢力を掘り下げるときは、アイリスのWiki項目も併せて参照できる。",
    "The third installment. Iris's Wiki entry connects the arc to the people and factions of her era.",
  ],
  "iris-story-4": [
    "星霜編に収録されたアイリス四部作の第四話。第一話から続いた連作の最後のエピソード。",
    "The fourth and final installment of the four-part Iris cycle collected under Passage of Stars.",
  ],
  casteria: [
    "星霜編。グランベル出身のカステリア・エレオノーラ・グレンヴェルトに焦点を当てる人物譚。AD2026年の地球（Tier Δ）への次元跳躍は、後の偽典『次元跳躍の少女の書』の由来となる。",
    "A Passage-of-Stars story centered on Casteria Eleonora Grenvelt of Granbell. Her dimensional leap to AD2026 Earth (Tier Δ) later inspired the pseudepigraphic 'Book of the Dimension-Leaping Girl.'",
  ],
  sitra: [
    "星霜編をシトラセレス・アウレリウス・ヴァルカニスから見る人物譚。E14頃の皇帝失踪は、正典上も未裁定の謎として残る。",
    "The Passage of Stars seen through Sitra-Celes Aurelius Vulcanis. The emperor's disappearance around E14 remains an unruled canon mystery.",
  ],
  "myu-story": [
    "星霜編。ミュロン・セレニディスは、ディオクレニス周辺の異常領域Trap Dungeonの最深部到達記録を持つ。探査の物語は、後の外典『迷宮巡礼記』にも繋がる。",
    "Myron Selenidis holds the record for reaching the deepest level of the Trap Dungeon, an anomalous region near Dioclenis — an exploration that later fed the apocryphal 'Pilgrimage of the Labyrinth.'",
  ],
  "auralis-spinoff": [
    "E522頃、AURALIS第二世代が正式発足する。ケイト・パットン、リリー・アーデント、レイラ、ミナ、ニニーの5名が「光と音を永遠にする」を掲げて歩む新世代の外伝。E525にはリミナル・フォージが立ち上げられる。",
    "Around E522 the second generation of AURALIS is formally launched. A spinoff of the new generation — Kate Patton, Lillie Ardent, Layla, Mina and Ninny, carrying the mission 'making light and sound eternal.' The Liminal Forge follows in E525.",
  ],
}
