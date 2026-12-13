// 약품생화학2 — 19장 아미노산 대사 (2024·2025 기출 + 강의 신규 예상, 총 34문항)
window.BIOCHEM_CH19_QUESTIONS = [
  // 요소회로 (최다 출제 10문항)
  {
    id: "B19-24-19", code: "24-19", ch: "19", nodeId: "19-2", group: "요소회로 1단계 · OTC",
    kind: "short", tier: "past", freq: 2, ppt: "19-1 28~30p",
    q: "요소회로에서 Ornithine transcarbamoylase(OTC)가 Citrulline을 생성할 때 반응하는 두 기질 (A)와 (B)는?",
    choices: null, ans: "Carbamoyl phosphate, Ornithine", ansText: "(A) Carbamoyl phosphate, (B) Ornithine",
    checks: ["Carbamoyl phosphate (CPS I 산물)", "Ornithine", "미토콘드리아 기질에서 Citrulline 생성"],
    explain: "미토콘드리아 기질에서 CPS I이 만든 **Carbamoyl phosphate**와 **Ornithine**이 결합해 Citrulline이 된 뒤 세포질로 이동합니다.",
    related: ["24-20", "24-21", "25-35"]
  },
  {
    id: "B19-24-20", code: "24-20", ch: "19", nodeId: "19-2", group: "요소회로 직접 구성요소",
    kind: "mc", multi: true, tier: "past", freq: 2, ppt: "19-1 27~33p",
    q: "요소회로(Urea cycle)의 직접적인 구성요소(중간체/기질)가 아닌 것을 모두 고르시오. (2024 복원본 2쪽)",
    choices: [
      "Aspartate (Asp)",
      "Glutamate",
      "Arginine (Arg)",
      "Argininosuccinate",
      "Citrate"
    ],
    ans: [1, 4], ansText: "② Glutamate, ⑤ Citrate",
    explain: "요소회로 4대 중간체는 **Ornithine, Citrulline, Argininosuccinate, Arginine**이며 Aspartate가 직접 질소를 공여합니다. **Glutamate**와 **Citrate**(TCA 중간체)는 직접 구성요소가 아닙니다.",
    related: ["25-35", "24-21"]
  },
  {
    id: "B19-25-35", code: "25-35", ch: "19", nodeId: "19-2", group: "요소회로 구성요소 (답 없음 함정)",
    kind: "mc", tier: "past", freq: 2, ppt: "19-1 27~33p", noAnsTrap: true,
    q: "다음 중 요소회로(Urea cycle)의 직접적인 구성요소가 아닌 것은?",
    choices: [
      "Arginine",
      "Argininosuccinate",
      "Ornithine",
      "Citrulline",
      "답 없음"
    ],
    ans: 4, ansText: "⑤ 답 없음 (①~④ 모두 요소회로 4대 중간체!)",
    explain: "①~④가 정확히 요소회로 4대 핵심 중간체(Ornithine → Citrulline → Argininosuccinate → Arginine)입니다! 모두 맞으므로 **⑤ 답 없음**이 정답입니다.",
    related: ["24-20", "24-21", "25-37"]
  },
  {
    id: "B19-24-21", code: "24-21", ch: "19", nodeId: "19-2", group: "요소 질소(NH₂) 2분자 기원",
    kind: "mc", multi: true, tier: "past", freq: 2, ppt: "19-1 29~31p · Clicker L18-Q13",
    q: "요소회로에서 방출되는 요소(Urea)의 두 질소(-NH₂) 기원이 되는 두 분자를 모두 고르시오.",
    choices: [
      "Carbamoyl phosphate",
      "Glutamine",
      "Glutarate",
      "Aspartate"
    ],
    ans: [0, 3], ansText: "① Carbamoyl phosphate, ④ Aspartate",
    explain: "요소 1분자의 질소 2개는 ① 미토콘드리아의 **Carbamoyl phosphate**(NH₄⁺ 유래)와 ② 세포질의 **Aspartate**에서 각각 1개씩 공급됩니다.",
    related: ["24-19", "24-22"]
  },
  {
    id: "B19-24-22", code: "24-22", ch: "19", nodeId: "19-2", group: "요소회로 생체에너지학 · Krebs bicycle",
    kind: "mc", tier: "past", freq: 2, ppt: "19-1 34~36p · Clicker L18-Q16",
    q: "요소회로의 생체에너지학(Bioenergetics)에 대한 설명으로 옳은 것은?",
    choices: [
      "신장에서 요소가 분해되며 소모된 ATP가 그대로 회수된다.",
      "소모된 에너지는 Fumarate 연계를 통한 TCA 회로(Krebs bicycle)로 상당 부분 보충된다.",
      "요소 1분자 합성 시 ATP는 CPS I 단계에서만 소모된다.",
      "요소회로는 ATP를 소모하지 않고 오히려 순 ATP를 생산한다.",
      "답 없음"
    ],
    ans: 1, ansText: "②",
    explain: "요소회로는 총 4 ATP 당량(CPS I에서 2 ATP, argininosuccinate synthetase에서 ATP→AMP+PPi 2당량)을 쓰지만, 방출된 Fumarate가 Malate로 전환되어 미토콘드리아 TCA로 들어가 NADH(2.5 ATP)를 만들며 에너지를 보충합니다.",
    related: ["24-주8", "25-37"]
  },
  {
    id: "B19-24-주7", code: "24-주7", ch: "19", nodeId: "19-2", group: "요소회로 기관",
    kind: "short", tier: "past", freq: 2, ppt: "19-1 27p",
    q: "인체에서 요소회로(Urea cycle)가 진행되는 기관은?",
    choices: null, ans: "간 (Liver)", ansText: "간 (Liver)",
    checks: ["간 (Liver)", "신장 아님! (신장은 생성된 요소를 소변으로 배설만 함)"],
    explain: "요소 '합성'은 오직 **간**에서 일어나며, 만들어진 요소가 혈액을 타고 신장으로 가서 배설됩니다.",
    related: ["24-주8", "24-20"]
  },
  {
    id: "B19-24-주8", code: "24-주8", ch: "19", nodeId: "19-2", group: "Fumarate → Malate 미토콘드리아 진입",
    kind: "short", tier: "past", freq: 2, ppt: "19-1 32~34p · Clicker L18-Q14",
    q: "요소회로에서 배출되는 TCA 회로 중간체(Fumarate)가 미토콘드리아 내막을 통과하는 방법을 3단어 이내로 쓰시오.",
    choices: null, ans: "Malate로 전환되어 통과", ansText: "Malate로 바꿔서 통과 (Fumarate → Malate)",
    checks: ["Fumarate는 미토콘드리아 내막 직접 통과 불가", "세포질에서 Malate로 전환 후 진입"],
    explain: "Fumarate는 미토콘드리아 내막 수송체가 없으므로 세포질 fumarase에 의해 **Malate**로 바뀐 뒤 미토콘드리아로 들어가 TCA 회로에 합류합니다.",
    related: ["25-37", "24-22"]
  },
  {
    id: "B19-25-37", lesson: 3, code: "25-37", ch: "19", nodeId: "19-2", group: "Argininosuccinate → Fumarate",
    kind: "mc", tier: "past", freq: 2, ppt: "19-1 32~34p",
    q: "요소회로 중 Argininosuccinate가 분해될 때 생성되어 TCA 회로의 직접 중간체가 되는 물질은?",
    choices: [
      "Oxaloacetate",
      "Fumarate",
      "Malate",
      "α-Ketoglutarate",
      "Succinyl-CoA"
    ],
    ans: 1, ansText: "② Fumarate",
    explain: "Argininosuccinase가 Argininosuccinate를 **Arginine + Fumarate**로 절단합니다. 말산은 푸마르산의 다음 대사산물입니다. 퓨린의 IMP → AMP 경로에서도 푸마르산이 나옵니다.",
    choiceNotes: ["TCA 중간체지만 이 절단 반응에서 생기지 않습니다.", "아르기닌과 함께 직접 생성됩니다.", "푸마르산에 물이 붙는 다음 반응에서 생깁니다.", "TCA 중간체지만 이 절단 반응에서 생기지 않습니다.", "TCA 중간체지만 이 절단 반응에서 생기지 않습니다."],
    related: ["23-41", "24-주8", "24-4", "24-22"]
  },

  // 아미노기 전이 · PLP · GDH · Glc-Ala
  {
    id: "B19-24-13", code: "24-13", ch: "19", nodeId: "19-1", group: "PLP (비타민 B6)",
    kind: "mc", tier: "past", freq: 2, ppt: "19-1 17~18p",
    q: "다음 설명에 해당하는 물질은?\n• 비타민 B6의 활성형이다.\n• 모든 aminotransferase가 보결분자단으로 사용한다.",
    choices: [
      "NAD⁺",
      "Thiamine pyrophosphate (TPP)",
      "Biotin",
      "Pyridoxal phosphate (PLP)",
      "답 없음"
    ],
    ans: 3, ansText: "④ Pyridoxal phosphate (PLP)",
    explain: "2024년 13번과 2025년 32번에 2년 연속 출제된 단골 문제! **PLP(인산 피리독살)**는 비타민 B6 활성형이며 모든 아미노기 전이효소(및 GABA·히스타민 탈탄산효소)의 조효소입니다.",
    related: ["25-32", "24-16"]
  },
  {
    id: "B19-25-32", reconstructed: true, code: "25-32", ch: "19", nodeId: "19-1", group: "인산 피리독살 (PLP)",
    kind: "mc", tier: "past", freq: 2, ppt: "19-1 17~18p",
    q: "아미노기 전달반응에서 아미노기를 임시로 받아 쉬프 염기(Schiff base) 중간체를 형성하는 비타민 B6 유래 조효소는?",
    choices: [
      "Biotin",
      "Tetrahydrofolate (THF)",
      "Pyridoxal phosphate (인산 피리독살, PLP)",
      "S-adenosylmethionine (SAM)",
      "답 없음"
    ],
    ans: 2, ansText: "③ Pyridoxal phosphate (PLP)",
    explain: "아미노기 전이반응의 필수 조효소 = **PLP(인산 피리독살)**.",
    related: ["24-13", "24-17"]
  },
  {
    id: "B19-24-16", code: "24-16", ch: "19", nodeId: "19-1", group: "AST (Asp → OAA)",
    kind: "mc", tier: "past", freq: 2, ppt: "19-1 8p · 17p",
    q: "사람 간세포에서 Aspartate(Asp)가 아미노기 전이반응(transamination)을 거칠 때 생성되는 α-케토산은?",
    choices: [
      "Pyruvate",
      "Oxaloacetate (OAA)",
      "α-Ketoglutarate",
      "Fumarate",
      "답 없음"
    ],
    ans: 1, ansText: "② Oxaloacetate (OAA)",
    explain: "**AST**: Aspartate + α-KG ⇌ **Oxaloacetate(OAA)** + Glutamate.\n※ 비교: **ALT**는 Alanine → **Pyruvate**로 전환합니다(25-33 ㄹ 함정!).",
    related: ["25-33", "24-17"]
  },
  {
    id: "B19-24-17", modified: true, code: "24-17", ch: "19", nodeId: "19-1", group: "Transamination 산물 (답 없음 함정)",
    kind: "mc", tier: "past", freq: 2, ppt: "19-1 17p", noAnsTrap: true,
    q: "아미노기 전이반응식 `L-Amino acid + α-Ketoglutarate ⇌ α-Keto acid + (A)`에서 (A)에 해당하는 물질은?",
    choices: [
      "Aspartate",
      "Alanine",
      "Glutamine",
      "Oxaloacetate",
      "답 없음"
    ],
    ans: 4, ansText: "⑤ 답 없음 (정답: Glutamate)",
    explain: "α-Ketoglutarate가 아미노기를 받으면 **Glutamate**가 됩니다. 선지 ③은 Glutamine이므로 함정에 속지 말고 **⑤ 답 없음**을 골라야 합니다!",
    related: ["24-16", "24-18"]
  },
  {
    id: "B19-24-18", code: "24-18", ch: "19", nodeId: "19-1", group: "산화적 탈아미노화 (GDH)",
    kind: "mc", multi: true, tier: "past", freq: 2, ppt: "19-1 22p · Clicker L18-Q8",
    q: "산화적 탈아미노화(Oxidative deamination)에서 Glutamate dehydrogenase(GDH) 반응의 생성물을 모두 고르시오.",
    choices: [
      "암모니아 (NH₄⁺)",
      "α-Ketoglutarate",
      "Glutamine",
      "Urea",
      "Oxaloacetate"
    ],
    ans: [0, 1], ansText: "① 암모니아(NH₄⁺), ② α-Ketoglutarate",
    explain: "미토콘드리아의 **GDH**는 Glutamate를 산화적 탈아미노화하여 **NH₄⁺**와 **α-Ketoglutarate**(및 NAD(P)H)를 생성합니다.",
    related: ["24-17", "25-33"]
  },
  {
    id: "B19-25-33", code: "25-33", ch: "19", nodeId: "19-1", group: "아미노산 산화 종합 (족보 쟁점 교정)",
    kind: "mc", tier: "past", freq: 2, ppt: "19-1 17~34p", corrected: true,
    q: "아미노산 산화 및 암모니아 대사에 대한 설명으로 옳은 것을 모두 고른 것은?\nㄱ. Glutamine은 말초 조직에서 간으로 이동하는 무독성 암모니아 운반체이다.\nㄴ. Alanine이 요소회로에 직접 두 번째 질소를 공여한다.\nㄷ. Argininosuccinate 분해(Fumarate)가 요소회로와 TCA 회로를 연결한다.\nㄹ. AST는 Aspartate를 Pyruvate로 전환한다.",
    choices: ["ㄷ", "ㄱ, ㄷ", "ㄱ, ㄴ", "ㄴ, ㄹ", "ㄱ, ㄷ, ㄹ"],
    ans: 1, ansText: "② ㄱ, ㄷ (족보 'ㄷ' 누락 교정)",
    warn: "🔧 족보 주의: 2025 족보에는 'ㄷ'만 체크돼 있으나, 적힌 문장 그대로 보면 ㄱ(Glutamine 암모니아 운반)도 생화학적으로 명백한 참입니다(원문이 Glutamate 오기였을 가능성 유의).",
    explain: "○ ㄱ. 말초→간 암모니아 운반체 = Glutamine.\n✕ ㄴ. 요소회로에 직접 질소를 주는 것은 **Aspartate**(Alanine 아님).\n○ ㄷ. Argininosuccinate → Arginine + Fumarate(TCA 연결).\n✕ ㄹ. AST는 Asp→**OAA** (Pyruvate는 ALT).",
    related: ["24-16", "25-37", "24-주6"]
  },
  {
    id: "B19-24-주6", code: "24-주6", ch: "19", nodeId: "19-1", group: "Glucose-Alanine cycle",
    kind: "short", tier: "past", freq: 2, ppt: "19-1 24p · Clicker L18-Q10",
    q: "포도당-알라닌 회로(Glucose-Alanine cycle)의 주된 역할을 서술하시오.",
    choices: null, ans: "근육의 아미노기(글루탐산→ALT→피루브산)와 탄소골격을 Alanine 형태로 간에 운반(요소 배출 + 포도당 재생 후 근육 재공급)", ansText: "근육 → 간으로 글루탐산의 아미노기(요소 배출)와 피루브산(포도당 재생)을 Alanine 형태로 운반",
    checks: ["근육에서 ALT가 글루탐산의 아미노기를 피루브산에 전달해 Alanine 생성 → 간으로 안전 운반", "간에서 아미노기는 요소로 배출, 피루브산은 포도당신생으로 포도당 재생 후 근육 재공급"],
    explain: "11-10 강의에서 근육 아미노기(암모니아 전구체) 수집의 핵심으로 강조했습니다. 격렬한 운동 후 혈중 Alanine이 상당한 농도로 검출됩니다.",
    related: ["25-9", "신규-22-2"]
  },
  {
    id: "B19-25-9", code: "25-9", ch: "19", nodeId: "19-1", group: "Glc-Ala cycle (Clicker 영문 직출제)",
    kind: "mc", tier: "past", freq: 2, ppt: "19-1 24p · Clicker L18-Q9",
    q: "[2025 영문 Clicker 직출제] Which amino acid would be found in significant concentration in the blood of basketball players after a long and intense workout?",
    choices: ["Histidine", "Alanine", "Glutamine", "Cysteine", "Proline"],
    ans: 1, ansText: "② Alanine",
    explain: "격렬한 운동 중인 골격근은 ALT(alanine aminotransferase)를 통해 글루탐산(glutamate)의 **아미노기**를 피루브산(pyruvate)에 전달해 **Alanine** 형태로 혈액에 방출하여 간으로 보냅니다(Glucose-Alanine cycle).",
    related: ["24-주6"]
  },

  // 일탄소 · B12 · Glycine · PKU · MSUD · 특수분자
  {
    id: "B19-24-24", code: "24-24", ch: "19", nodeId: "19-3", group: "일탄소 전달 조효소",
    kind: "mc", multi: true, tier: "past", freq: 2, ppt: "19-2 8~11p · Clicker L18-Q22",
    q: "일탄소 전달(One-carbon transfers)에 관여하는 보조인자를 모두 고르시오.",
    choices: [
      "Biotin",
      "NAD⁺",
      "Pyridoxal phosphate (PLP)",
      "Lipoic acid (리포산)",
      "Tetrahydrofolate (THF)"
    ],
    ans: [0, 4], ansText: "① Biotin, ⑤ Tetrahydrofolate (※ 3총사: Biotin, THF, SAM)",
    explain: "일탄소 전달 3대 보조인자는 **Biotin(CO₂), Tetrahydrofolate(THF, 중간 산화상태), S-adenosylmethionine(SAM, 메틸기)**입니다. PLP는 아미노기 전달 조효소입니다.",
    related: ["24-주9", "25-38"]
  },
  {
    id: "B19-24-주9", code: "24-주9", ch: "19", nodeId: "19-3", group: "SAM (메틸기 전달)",
    kind: "short", tier: "past", freq: 2, ppt: "19-2 11~12p",
    q: "생체 내 DNA 등 다양한 기질에 주로 메틸기(-CH₃)를 전달하는 조효소의 정식 영문 이름(철자 주의)은?",
    choices: null, ans: "S-adenosylmethionine (SAM, adoMet)", ansText: "S-adenosylmethionine (SAM)",
    checks: ["S-adenosylmethionine (철자 정확히)", "생체 메틸기 공여체 조효소"],
    explain: "2024년 주관식 9번(철자 감점)과 2025년 38번에 연속 출제! **S-adenosylmethionine(SAM)**은 메틸기를 전달하는 핵심 조효소입니다.",
    related: ["25-38", "24-24"]
  },
  {
    id: "B19-25-38", reconstructed: true, lesson: 1, code: "25-38", ch: "19", nodeId: "19-3", group: "SAM (DNA 메틸화)",
    kind: "mc", tier: "past", freq: 2, ppt: "19-2 11~12p",
    q: "DNA 등의 생체 메틸화(methylation) 반응에서 메틸기 공여체로 관여하는 조효소는?",
    choices: [
      "Biotin",
      "Pyridoxal phosphate (PLP)",
      "S-adenosylmethionine (SAM)",
      "Thiamine pyrophosphate (TPP)",
      "답 없음"
    ],
    ans: 2, ansText: "③ S-adenosylmethionine (SAM)",
    explain: "25년 공유 복원본 6쪽은 ‘효소’를 묻고 답을 SAM으로 적었으며, 추가 풀이에서는 둘을 구분합니다. **DNA 메틸기전달효소(DNA methyltransferase)**가 반응을 촉매하고, **SAM**이 메틸기를 공여합니다. 앱의 문제는 공여체를 묻도록 보완했고, 선지는 연습용입니다.",
    related: ["24-주9", "24-24"]
  },
  {
    id: "B19-24-25", code: "24-25", ch: "19", nodeId: "19-3", group: "악성빈혈 (Pernicious anemia)",
    kind: "mc", tier: "past", freq: 1, ppt: "19-2 13~14p · Clicker L18-Q24",
    q: "악성빈혈(Pernicious anemia)의 가장 큰 원인은?",
    choices: [
      "비타민 B12 흡수 부족 (내인성 인자 결핍 등)",
      "비타민 B6 흡수 부족",
      "엽산 결핍",
      "비타민 C 결핍",
      "비타민 D 결핍"
    ],
    ans: 0, ansText: "① 비타민 B12 흡수 부족",
    explain: "위 벽세포의 내인성 인자 부족 등으로 **비타민 B12** 흡수가 안 되면 메티오닌 합성효소가 멈추어 엽산이 N⁵-methyl-THF로 갇히고(folate trap), 거대적아구성 빈혈과 신경증상이 나타납니다.",
    related: ["24-24", "24-8"]
  },
  {
    id: "B19-24-26", code: "24-26", ch: "19", nodeId: "19-3", group: "Glycine → 옥살산칼슘 결석",
    kind: "mc", tier: "past", freq: 2, ppt: "19-2 17~18p",
    q: "분해 경로 이상 시 Calcium oxalate crystal(옥살산칼슘 신장결석)을 형성할 수 있는 아미노산은?",
    choices: ["Tryptophan", "Glycine", "Methionine", "Proline", "Serine"],
    ans: 1, ansText: "② Glycine",
    explain: "글리신 분해 3경로 중 D-아미노산 산화효소 경로에서 **Glycine → Glyoxylate → Oxalate**가 생성되어 칼슘과 결합하면 신장결석(Ca-oxalate crystal)을 만듭니다.",
    related: ["25-40"]
  },
  {
    id: "B19-25-40", reconstructed: true, code: "25-40", ch: "19", nodeId: "19-3", group: "Glycine 분해 3경로",
    kind: "mc", tier: "past", freq: 2, ppt: "19-2 16~18p · Clicker L18-Q26",
    q: "Glycine 분해 경로 3가지에 해당하지 않는 것은?",
    choices: [
      "Serine으로 전환된 뒤 Pyruvate로 분해된다.",
      "Glycine cleavage enzyme에 의해 CO₂, NH₄⁺, 메틸렌-THF로 산화적 절단된다.",
      "D-amino acid oxidase를 거쳐 Glyoxylate → Oxalate로 전환된다.",
      "직접 Acetyl-CoA로 전환되어 TCA 회로에 진입한다."
    ],
    ans: 3, ansText: "④ (글리신은 Acetyl-CoA로 직접 전환되지 않음)",
    explain: "11-10 강의에서 글리신 분해 3경로(① 세린→피루브산 ② 글리신 절단효소 ③ 옥살산)를 직접 강조했습니다.",
    related: ["24-26"]
  },
  {
    id: "B19-24-23", code: "24-23", ch: "19", nodeId: "19-3", group: "MSUD (분지사슬 아미노산)",
    kind: "mc", multi: true, tier: "past", freq: 2, ppt: "19-2 29~31p · Clicker L18-Q31",
    q: "단풍당뇨증(Maple syrup urine disease, MSUD)에서 분해되지 못하고 축적되는 분지사슬 아미노산(BCAA)을 모두 고르시오.",
    choices: ["Valine (Val)", "Isoleucine (Ile)", "Leucine (Leu)", "Phenylalanine (Phe)", "Glycine (Gly)"],
    ans: [0, 1, 2], ansText: "① Val, ② Ile, ③ Leu",
    explain: "※ 24년 족보에 'MAple shuttle system'으로 복원 오타가 있으나 원문은 **Maple syrup urine disease(MSUD)**입니다. BCKDH 결핍으로 **Val, Ile, Leu** 3종과 그 α-케토산이 축적됩니다.",
    related: ["25-39"]
  },
  {
    id: "B19-24-서2", code: "24-서2", ch: "19", nodeId: "19-3", group: "페닐케톤뇨증 (PKU) 서술형",
    kind: "essay", tier: "past", freq: 2, ppt: "19-2 22~25p", corrected: true,
    q: "페닐케톤뇨증(PKU)의 생화학적 원인과 치료하지 않을 때 위험한 이유를 서술하시오.",
    choices: null, ans: "PAH 결핍으로 Phe→Tyr 차단 → 혈중 Phe·페닐피루브산 축적 & 혈중 과잉 Phe의 뇌 BBB 아미노산 수송 경쟁 저해 → 영유아 신경발달/지적장애", ansText: "PAH 결핍(Phe→Tyr 차단) → 혈중 Phe·페닐피루브산 축적 & 과잉 Phe의 뇌 BBB 수송 저해 → 지적장애",
    warn: "🔧 24년 족보 불완전 답안 보완: 'phenylalanine 유전적 결함'이 아니라 'Phenylalanine hydroxylase(PAH) 결핍'과 '뇌 발달 장애 기전'까지 써야 만점입니다.",
    checks: [
      "원인: Phenylalanine hydroxylase(PAH)(또는 BH₄ 재생 효소)의 유전적 결핍",
      "대사 결과: Phe → Tyr 전환 차단 → 혈중 Phe 및 대체 산물(phenylpyruvate 등) 축적",
      "위험한 이유: 과잉 Phe가 뇌혈관장벽(BBB)에서 다른 아미노산 수송을 경쟁 저해 → 영유아 중추신경계 발달 장애·심각한 지적장애"
    ],
    explain: "11-10 강의에서 발병률이 높아 꼭 알아두라고 강조한 PKU입니다. 인공감미료 아스파탐(Phe 함유, 다이어트 소다) 섭취를 엄격히 피해야 합니다.",
    related: ["25-11", "25-39", "신규-19-1"]
  },
  {
    id: "B19-25-11", reconstructed: true, code: "25-11", ch: "19", nodeId: "19-3", group: "PKU 식이 (Clicker 직출제)",
    kind: "mc", tier: "past", freq: 2, ppt: "19-2 22p · Clicker L18-Q28",
    q: "페닐케톤뇨증(PKU) 환자가 반드시 피해야 하는 식품은?",
    choices: ["오렌지 주스", "다이어트 소다 (아스파탐 함유)", "메이플 시럽", "일반 탄산음료", "답 없음"],
    ans: 1, ansText: "② 다이어트 소다",
    explain: "다이어트 소다의 감미료인 **아스파탐(aspartame)**은 Asp-Phe 다이펩타이드로, 분해되면 페닐알라닌(Phe)을 방출해 PKU 환자에게 치명적입니다.",
    related: ["24-서2", "25-39"]
  },
  {
    id: "B19-25-39", modified: true, code: "25-39", ch: "19", nodeId: "19-3", group: "PKU · MSUD 종합",
    kind: "mc", tier: "past", freq: 2, ppt: "19-2 22~31p",
    q: "아미노산 대사 이상 질환에 대한 설명으로 옳은 것은?\nㄱ. PKU는 페닐알라닌이 티로신으로 전환되지 못해 발생한다.\nㄴ. MSUD에서는 글리신과 알라닌이 혈중에 축적된다.\nㄷ. PKU 환자는 티로신 섭취를 완전히 금지해야 한다.",
    choices: ["ㄱ", "ㄴ", "ㄷ", "ㄱ, ㄴ", "ㄱ, ㄷ"],
    ans: 0, ansText: "① (ㄱ)",
    explain: "○ ㄱ. PAH 결핍으로 Phe→Tyr 전환 불가.\n✕ ㄴ. MSUD는 분지사슬 아미노산(**Val, Ile, Leu**) 축적.\n✕ ㄷ. PKU에서는 Tyr을 못 만들므로 오히려 **Tyr이 필수 아미노산**이 되어 보충해 주어야 합니다.",
    related: ["24-서2", "24-23"]
  },

  // 아미노산 유래 분자 · 헴 · 황달
  {
    id: "B19-24-10", code: "24-10", ch: "19", nodeId: "19-4", group: "아미노산 전구체 짝짓기 (답 없음 함정)",
    kind: "mc", tier: "past", freq: 2, ppt: "19-2 35~53p", noAnsTrap: true,
    q: "다음 아미노산 전구체와 유래 생체분자의 짝짓기 중 틀린 것은?",
    choices: [
      "일산화질소 (NO) — 아르기닌 (Arginine)",
      "세로토닌 (Serotonin) — 트립토판 (Tryptophan)",
      "타우린 (Taurine) — 시스테인 (Cysteine)",
      "헴 (Heme) — 글리신 (Glycine)",
      "답 없음"
    ],
    ans: 4, ansText: "⑤ 답 없음 (①~④ 모두 옳은 짝!)",
    explain: "①~④ 네 쌍 모두 완벽하게 옳습니다! 박미소 교수님 시그니처 **⑤ 답 없음** 함정 문제입니다.",
    related: ["25-28", "25-31", "신규-19-2"]
  },
  {
    id: "B19-25-28", reconstructed: true, code: "25-28", ch: "19", nodeId: "19-4", group: "헴 분해 색소 · 글리신",
    kind: "mc", tier: "past", freq: 2, ppt: "19-2 41~42p",
    q: "소변의 유로빌린(urobilin)과 대변의 스터코빌린(stercobilin)을 만드는 헴(Heme) 합성과 직접 관련 있는 아미노산은?",
    choices: ["Arginine", "Glycine", "Tryptophan", "Tyrosine", "답 없음"],
    ans: 1, ansText: "② Glycine",
    explain: "**Glycine** + Succinyl-CoA → δ-ALA → Protoporphyrin → Heme → 분해되어 빌리루빈 → 유로빌린/스터코빌린으로 배설됩니다.",
    related: ["25-29", "24-10"]
  },
  {
    id: "B19-25-29", reconstructed: true, code: "25-29", ch: "19", nodeId: "19-4", group: "신생아 황달 원인 효소",
    kind: "mc", tier: "past", freq: 1, ppt: "19-2 41~42p · 11-17 강의",
    q: "신생아 황달의 주된 원인이 되는 간 빌리루빈 포합 효소는? (재구성: 2025 족보 원문 선지·정답 미기재, 아래 선지는 학습용)",
    choices: [
      "Ferrochelatase",
      "Xanthine oxidase",
      "Heme oxygenase",
      "Phenylalanine hydroxylase",
      "답 없음"
    ],
    ans: 4, ansText: "⑤ 답 없음 (정답: Bilirubin UDP-glucuronosyltransferase, UGT1A1)",
    explain: "신생아 황달은 지용성 빌리루빈에 글루쿠론산을 붙여 수용성으로 바꾸는 간 효소 **Bilirubin UDP-glucuronosyltransferase(UGT1A1)** 활성이 미숙해서 발생합니다. ※ 실제 2025 족보에는 선지·정답이 복원되지 않아 학습용으로 재구성한 문항이므로 ‘⑤ 답 없음 패턴’이 아니라 효소 이름(UGT1A1)을 암기하세요.",
    related: ["25-28"]
  },
  {
    id: "B19-24-주1", code: "24-주1", ch: "19", nodeId: "19-4", group: "글루타티온(GSH) 구성 아미노산",
    kind: "short", tier: "past", freq: 2, ppt: "19-2 46~47p · Clicker L22-Q23",
    q: "항산화 삼펩타이드 글루타티온(Glutathione, GSH)을 구성하는 아미노산 3가지를 모두 쓰시오.",
    choices: null, ans: "Glutamate(글루탐산), Cysteine(시스테인), Glycine(글라이신)", ansText: "글루탐산(Glu), 시스테인(Cys), 글라이신(Gly)",
    checks: ["Glutamate (글루탐산 · γ-카복실기 결합)", "Cysteine (시스테인 · -SH 환원기)", "Glycine (글라이신)"],
    explain: "2024 주관식 1번과 2025 30번에 연속 출제! **Glu–Cys–Gly** 3종이며, 글루탐산의 α-카복실기가 아니라 **γ-카복실기**로 특이 결합합니다.",
    related: ["25-30"]
  },
  {
    id: "B19-25-30", reconstructed: true, code: "25-30", ch: "19", nodeId: "19-4", group: "글루타티온 전구체 (재구성)",
    kind: "mc", tier: "past", freq: 2, ppt: "19-2 46~47p",
    q: "글루타티온(Glutathione)의 직접적인 전구체 아미노산 조합으로 옳은 것은? (재구성: 2025 족보 원문 선지·정답 미기재)",
    choices: [
      "Glutamine, Cysteine, Glycine",
      "Glutamate, Alanine, Glycine",
      "Aspartate, Cysteine, Glycine",
      "Glutamate, Methionine, Glycine",
      "답 없음"
    ],
    ans: 4, ansText: "⑤ 답 없음 (정답: Glutamate, Cysteine, Glycine)",
    explain: "①은 Glutamine(X), ②는 Alanine(X), ③은 Aspartate(X), ④는 Methionine(X). 정확한 조합은 **Glutamate + Cysteine + Glycine**이므로 학습용 선지에서는 **⑤ 답 없음**입니다. ※ 실제 2025 족보에 원문 선지·정답이 복원되지 않아 재구성한 문항이므로 Glu–Cys–Gly 3종 조합 자체를 암기하세요.",
    related: ["24-주1"]
  },
  {
    id: "B19-25-31", reconstructed: true, code: "25-31", ch: "19", nodeId: "19-4", group: "NO 전구체 아미노산",
    kind: "mc", tier: "past", freq: 2, ppt: "19-2 52p",
    q: "혈관 확장 신호분자인 일산화질소(NO)를 직접 생성하는 아미노산은?",
    choices: ["Glycine", "Arginine", "Tryptophan", "Glutamate", "Histidine"],
    ans: 1, ansText: "② Arginine",
    explain: "**Arginine**이 NOS(nitric oxide synthase)에 의해 **NO + Citrulline**으로 전환됩니다.",
    related: ["24-10"]
  },
  // 강의 신규 예상 (19장)
  {
    id: "B19-NEW-1", code: "신규-19-1", ch: "19", nodeId: "19-3", group: "강의 신규 예상 · 알캅톤뇨증 & 케톤생성 아미노산",
    kind: "mc", tier: "lecture_new", freq: 1, ppt: "19-2 7p · 26p · 11-10 강의",
    q: "[강의 신규 예상] 아미노산 이화 및 질환에 대한 설명으로 옳지 않은 것은?",
    choices: [
      "알캅톤뇨증(Alkaptonuria)은 티로신 분해 경로의 homogentisate 1,2-dioxygenase 결핍으로 흑색 소변이 나타난다.",
      "Leucine과 Lysine은 포도당을 만들지 못하는 순수 케톤생성(exclusively ketogenic) 아미노산이다.",
      "분지사슬 아미노산(Val, Ile, Leu)은 간보다 주로 근육 등 말초 조직에서 분해된다.",
      "요소회로의 CPS I은 알로스테릭 억제제인 N-acetylglutamate에 의해 활성이 차단된다."
    ],
    ans: 3, ansText: "④",
    explain: "N-acetylglutamate는 CPS I의 필수 **알로스테릭 활성제**(Arginine이 합성을 촉진)입니다! (11-10 85:19 알캅톤뇨증 강조 + Clicker L18-Q15 연계)",
    related: ["24-서2", "24-23"]
  },
  {
    id: "B19-NEW-2", code: "신규-19-2", ch: "19", nodeId: "19-4", group: "강의 신규 예상 · GABA · 도파민 · 세로토닌",
    kind: "mc", tier: "lecture_new", freq: 1, ppt: "19-2 35~40p · 11-17 강의",
    q: "[강의 신규 예상] 11-17 강의에서 강조한 아미노산 유래 신경전달물질 짝짓기로 옳지 않은 것은?",
    choices: [
      "Glutamate → GABA (억제성 신경전달물질, PLP 필요, 벤조다이아제핀 연계)",
      "Tryptophan → Serotonin (우울증, SSRI 표적)",
      "Tyrosine → Dopamine · Norepinephrine · Epinephrine (카테콜아민)",
      "Histidine → Dopamine (파킨슨병·조현병 관련)"
    ],
    ans: 3, ansText: "④",
    explain: "11-17 강의(04:56~08:35)에서 Glu→GABA, Trp→세로토닌, Tyr→도파민을 연달아 직접 강조했습니다. Histidine은 **히스타민(Histamine)**의 전구체입니다.",
    related: ["24-10", "25-31"]
  }
];
