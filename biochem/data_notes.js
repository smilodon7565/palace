// 약품생화학2 — 선지별 한 줄 설명 (v1.1 §2.1 CHOICE_NOTES)
// 표시 규칙: 정답 공개 뒤, 각 선지 아래에 '✅ 정답 선지 / ❌ 오답 선지' + 이유 한 줄.
// 출처: 앱에 이미 있는 해설(explain)을 선지별로 풀어 쓴 것 + 일반 생화학 지식. AI 작성 · 강의 원문 한 줄씩 대조 전 (앱에서 '🤖 AI 작성' 표시).
// 제외: 해설에 이미 ○/✕ 선지별 줄이 있는 문항, 재구성(reconstructed)·채점 불가(ungradable) 문항.
window.BIOCHEM_CHOICE_NOTES = {
  "B18-24-30": [
    "Acyl-CoA dehydrogenase가 FAD를 환원해 FADH₂를 만들고, ETF → ETF:Q oxidoreductase → Ubiquinone으로 전자를 넘긴다.",
    "Hydratase는 이중결합에 물을 붙이는 수화 단계로 산화환원이 없다.",
    "3단계는 NAD⁺를 환원해 NADH를 만든다(Complex I로 전달). FADH₂가 아니다.",
    "Thiolase는 Acetyl-CoA를 떼어내는 절단 단계다.",
    "①이 정답이므로 '답 없음'이 아니다."
  ],
  "B18-25-43": [
    "CAT1(CPT1)이 acyl-CoA를 acyl-carnitine으로 바꿔 미토콘드리아로 들여보내는 속도조절 효소다(Malonyl-CoA가 억제).",
    "ACC는 지방산 합성의 속도결정 효소다(Malonyl-CoA를 만든다). 수송 효소가 아니다.",
    "Acyl-CoA dehydrogenase는 미토콘드리아 안 β-산화 1단계 효소다. 수송에는 관여하지 않는다.",
    "HMG-CoA reductase는 콜레스테롤 합성의 속도결정 효소다.",
    "①이 정답이므로 '답 없음'이 아니다."
  ],
  "B18-24-29": [
    "Acetyl-CoA는 콜레스테롤 합성의 시작 물질이다.",
    "Mevalonate는 HMG-CoA reductase 반응의 산물로 중간체다.",
    "Fumarate는 TCA 회로·요소회로의 중간체로 콜레스테롤 합성과 무관하다.",
    "활성 isoprene 단위(IPP·DMAPP)는 Mevalonate 다음 중간체다.",
    "Squalene은 isoprene이 이어 붙어 만들어지는 중간체이며, 이후 고리화되어 콜레스테롤이 된다."
  ],
  "B18-24-33": [
    "TAG는 지단백질의 소수성 핵을 이루는 주성분이다(특히 chylomicron·VLDL).",
    "콜레스테롤과 콜레스테롤 에스터는 소수성 핵과 표면에 들어 있다.",
    "인지질은 표면 단일층을 이루어 지질을 물에 분산시킨다.",
    "DNA는 지단백질 구성 성분이 아니다.",
    "아포지단백질은 표면에 박혀 구조 유지·수용체 인식·효소 활성화를 맡는다."
  ],
  "B18-24-28": [
    "Arachidonate는 Linoleate(ω-6)에서 연장·불포화되어 만들어지는 C20 지방산이다.",
    "Prostaglandin은 Arachidonate에서 COX 경로로 만들어지므로 Linoleate 계통이다.",
    "Thromboxane도 COX 경로 산물로 같은 계통이다.",
    "Leukotriene은 Arachidonate에서 LOX 경로로 만들어지는 같은 계통이다.",
    "①~④가 모두 Linoleate 유래이므로 '출발하지 않는 물질'은 없다 → 정답."
  ],
  "B18-24-35": [
    "ㄱ만 고르면 ㄴ, ㄷ도 옳은 설명이라 불완전하다.",
    "ㄴ, ㄷ도 옳은데 빠져 있어 불완전하다.",
    "ㄱ도 옳은 설명인데 빠져 있어 불완전하다.",
    "ㄱ(C20 아라키돈산 유래), ㄴ(TX = 혈소판 응집·혈관 수축), ㄷ(COX → PG) 모두 옳다.",
    "옳은 설명이 있으므로 '답 없음'이 아니다."
  ],
  "B18-25-52": [
    "PC는 PLC의 주된 신호전달 기질이 아니다(PLC가 DAG + IP₃를 내는 기질은 PIP₂).",
    "PE는 막 인지질이지만 DAG·IP₃ 신호 생성의 기질이 아니다.",
    "PS는 막 안쪽 인지질로 신호 기질이 아니다.",
    "PA는 PLD 산물 등으로 나오는 인지질로 PLC의 기질이 아니다.",
    "정답인 PIP₂(Phosphatidylinositol 4,5-bisphosphate)가 보기에 없으므로 '답 없음'이 정답이다."
  ],
  "B18-NEW-1": [
    "FH는 LDL 수용체 변이로 혈중 LDL이 높아진다(옳은 설명).",
    "LDL의 ApoB-100이 LDL 수용체에 인식되어 수용체 매개 내포작용으로 들어간다(옳은 설명).",
    "NPC는 라이소좀에서 콜레스테롤이 세포질로 못 나와 축적되는 질환이다(옳은 설명).",
    "FH는 LDL 수용체 결함이 원인이며, HDL 수용체 과발현·혈중 콜레스테롤 저하와 무관하다(옳지 않은 설명 → 정답)."
  ],
  "B18-NEW-2": [
    "PIP₃는 PKB(AKT)를 막으로 모아 활성화한다(옳은 설명).",
    "PAF는 포스파티딜콜린에 PLA₂ 작용과 아세틸화를 거쳐 만들어진다(옳은 설명).",
    "PAF는 acetylhydrolase가 아세틸기를 떼어 비활성화한다(옳은 설명).",
    "IP₃를 만드는 효소는 PLC다. PLA₂는 2번 탄소의 지방산을 잘라 아라키돈산·PAF 합성을 시작한다(옳지 않은 설명 → 정답)."
  ],
  "B18-NEW-3": [
    "콜레스테롤 → Pregnenolone 이후 코르티코이드 가지(프로게스테론 경유)와 성호르몬 가지(17-OH-Pregnenolone → DHEA)로 갈라진다(정답).",
    "Arachidonate는 스테로이드 호르몬 전구체가 아니며 순서도 뒤바뀌었다.",
    "스쿠알렌은 콜레스테롤의 전구체다. 프로게스테론에서 스쿠알렌으로 가지 않는다.",
    "Linoleate에서 Mevalonate로 가는 경로는 없다(Mevalonate는 Acetyl-CoA 유래)."
  ],
  "B19-24-20": [
    "Aspartate는 argininosuccinate synthetase 단계에서 질소를 직접 공여하므로 구성요소다.",
    "Glutamate는 요소회로의 직접 중간체·기질이 아니다(정답).",
    "Arginine은 회로의 마지막 중간체로 arginase가 요소와 Ornithine으로 가른다.",
    "Argininosuccinate는 4대 중간체 중 하나다.",
    "Citrate는 TCA 중간체로 요소회로의 직접 구성요소가 아니다(정답)."
  ],
  "B19-25-35": [
    "Arginine은 요소회로 4대 중간체다.",
    "Argininosuccinate는 4대 중간체다.",
    "Ornithine은 4대 중간체이며 회로가 다시 돌게 하는 출발 물질이다.",
    "Citrulline은 4대 중간체다.",
    "①~④가 모두 직접 구성요소이므로 '아닌 것'이 없다 → '답 없음'이 정답."
  ],
  "B19-24-21": [
    "Carbamoyl phosphate(NH₄⁺ 유래)가 요소의 첫 번째 질소를 준다.",
    "Alanine은 근육에서 간으로 질소를 나르지만 요소의 질소를 직접 주지 않는다.",
    "Glutamine은 말초 → 간 암모니아 운반체지만 요소의 두 질소의 직접 기원은 아니다.",
    "Aspartate가 argininosuccinate synthetase 단계에서 두 번째 질소를 준다.",
    "Glutamate는 간에서 GDH로 NH₄⁺를 내어 Carbamoyl phosphate로 이어지지만, 요소 질소의 직접 공여체는 ①과 ④다."
  ],
  "B19-24-22": [
    "ATP 회수는 일어나지 않는다. 신장에서 요소가 분해되는 설명도 맞지 않다.",
    "방출된 Fumarate가 Malate → OAA로 TCA에 연결되어 NADH를 만들며 에너지를 상당 부분 보충한다(정답).",
    "ATP는 CPS I(2 ATP)뿐 아니라 argininosuccinate synthetase(ATP → AMP + PPi, 2당량)에서도 쓰인다.",
    "요소회로는 ATP를 소모하는 경로이며 순 ATP를 생산하지 않는다.",
    "②가 정답이므로 '답 없음'이 아니다."
  ],
  "B19-24-13": [
    "NAD⁺는 비타민 B3(Niacin) 유래 조효소로 산화환원에 쓰인다.",
    "TPP는 비타민 B1 유래로 탈카르복실화 등에 쓰인다.",
    "Biotin은 카르복실화 반응의 보결분자단이다.",
    "PLP는 비타민 B6의 활성형이며 모든 aminotransferase의 보결분자단이다(정답).",
    "④가 정답이므로 '답 없음'이 아니다."
  ],
  "B19-24-16": [
    "Pyruvate는 Alanine이 ALT로 전이될 때 생기는 α-케토산이다.",
    "AST가 Aspartate + α-KG를 Oxaloacetate + Glutamate로 바꾼다(정답).",
    "α-Ketoglutarate는 아미노기를 받는 쪽(공여체 → Glutamate)이다.",
    "Fumarate는 요소회로·퓨린 합성의 부산물이며 transamination 산물이 아니다.",
    "②가 정답이므로 '답 없음'이 아니다."
  ],
  "B19-24-17": [
    "Aspartate는 OAA가 아미노기를 받을 때 생기는 아미노산이다.",
    "Alanine은 Pyruvate가 아미노기를 받을 때 생기는 아미노산이다.",
    "Glutamine은 Glutamate에 NH₄⁺가 붙은 것으로 transamination 산물이 아니다(함정).",
    "OAA는 α-케토산이며 아미노기 수용체이지 (A)가 아니다.",
    "α-KG가 아미노기를 받으면 Glutamate가 되는데 보기에 없으므로 '답 없음'이 정답이다."
  ],
  "B19-24-18": [
    "GDH는 Glutamate를 산화적 탈아미노화하여 NH₄⁺를 낸다(정답).",
    "α-Ketoglutarate가 함께 생성된다(정답).",
    "Glutamine은 Glutamate + NH₄⁺ → Glutamine(glutamine synthetase) 반응의 산물로 GDH 산물이 아니다.",
    "Urea는 요소회로 산물이다.",
    "Oxaloacetate는 AST 반응의 산물이다."
  ],
  "B19-25-9": [
    "Histidine은 운동 중 근육이 혈액으로 많이 내보내는 아미노산이 아니다.",
    "격렬한 운동 중 근육은 ALT로 Pyruvate에 아미노기를 넘겨 Alanine으로 혈액에 내보내 간으로 보낸다(포도당-알라닌 회로, 정답).",
    "Glutamine도 질소 운반체지만, 이 문맥(근육 → 간 운동 중 Pyruvate 아미노화)의 대표는 Alanine이다.",
    "Cysteine은 해당 회로와 관련이 없다.",
    "Proline은 해당 회로와 관련이 없다."
  ],
  "B19-24-24": [
    "Biotin은 CO₂(카르복실기) 전달 조효소로 일탄소 전달에 속한다(정답).",
    "PLP는 아미노기 전달 조효소다.",
    "NAD⁺는 수소·전자 전달 조효소다.",
    "FAD는 수소·전자 전달 조효소다.",
    "THF는 메틸렌·포르밀 등 중간 산화상태의 일탄소 단위를 전달한다(정답)."
  ],
  "B19-25-38": [
    "Biotin은 CO₂ 전달 조효소다.",
    "PLP는 아미노기 전달 조효소다.",
    "SAM이 메틸기 공여체다(정답).",
    "TPP는 탈카르복실화·알데하이드 전달 조효소다.",
    "③이 정답이므로 '답 없음'이 아니다."
  ],
  "B19-24-25": [
    "내인성 인자 결핍 등으로 B12 흡수가 안 되어 생기는 병이 악성빈혈이다(정답).",
    "B6 부족은 PLP 의존 반응(아미노기 전이 등) 이상과 관련된다.",
    "엽산 결핍도 거대적아구성 빈혈을 일으키지만 '악성빈혈'의 가장 큰 원인은 B12 흡수 부족이다.",
    "비타민 C 결핍은 괴혈병의 원인이다.",
    "비타민 D 결핍은 구루병·골연화증의 원인이다."
  ],
  "B19-24-26": [
    "Tryptophan 분해 이상의 대표 질환은 신장결석이 아니다.",
    "Glycine → Glyoxylate → Oxalate 경로가 칼슘과 결합해 신장결석을 만든다(정답).",
    "Methionine 대사 이상은 호모시스테인뇨증 등과 관련된다.",
    "Proline 분해 이상은 옥살산칼슘 결석의 주된 원인이 아니다.",
    "Serine은 Glycine과 상호전환되지만 결석의 직접 원인 경로는 아니다."
  ],
  "B19-24-23": [
    "Valine은 BCAA이며 MSUD에서 축적된다(정답).",
    "Isoleucine은 BCAA이며 MSUD에서 축적된다(정답).",
    "Leucine은 BCAA이며 MSUD에서 축적된다(정답).",
    "Phenylalanine은 PKU에서 축적되는 아미노산이다.",
    "Glycine은 BCAA가 아니다."
  ],
  "B19-24-10": [
    "NO는 Arginine이 NOS로 NO + Citrulline이 될 때 만들어진다(옳은 짝).",
    "Serotonin은 Tryptophan 유래다(옳은 짝).",
    "Taurine은 Cysteine 유래다(옳은 짝).",
    "Heme은 Glycine + Succinyl-CoA에서 시작해 만들어진다(옳은 짝).",
    "①~④가 모두 옳은 짝이므로 '틀린 것'이 없다 → '답 없음'이 정답."
  ],
  "B19-NEW-1": [
    "Alkaptonuria는 homogentisate 1,2-dioxygenase 결핍으로 흑색 소변이 나타난다(옳은 설명).",
    "Leucine과 Lysine만 순수 케톤생성 아미노산이다(옳은 설명).",
    "BCAA는 간보다 근육 등 말초 조직에서 주로 분해된다(옳은 설명).",
    "N-acetylglutamate는 CPS I의 필수 알로스테릭 활성제다. 억제제라는 설명이 틀렸다(정답)."
  ],
  "B19-NEW-2": [
    "Glu → GABA(PLP 필요)는 옳은 짝이다.",
    "Trp → Serotonin(SSRI가 재흡수 차단)은 옳은 짝이다.",
    "Tyr → Dopamine·Norepinephrine·Epinephrine(카테콜아민)은 옳은 짝이다.",
    "Histidine의 산물은 Histamine이다. Dopamine은 Tyrosine 유래다(옳지 않은 설명 → 정답)."
  ],
  "B20-24-2": [
    "Adenine은 퓨린이다(정답).",
    "Cytosine은 피리미딘(단일 고리)이다.",
    "Xanthine은 퓨린 이화 중간체로 퓨린계 염기다(정답).",
    "Serotonin은 Tryptophan 유래 신경전달물질이며 퓨린 염기가 아니다.",
    "Guanine은 퓨린이다(정답)."
  ],
  "B20-25-22": [
    "IMP → adenylosuccinate → AMP(아데닐레이트)로 전환된다.",
    "IMP → XMP → GMP(구아닐레이트)로 전환된다.",
    "AMP는 IMP에서 유래한다.",
    "XMP는 IMP → XMP 단계 산물이다.",
    "①~④가 모두 IMP 유래이므로 '답 없음'이 정답."
  ],
  "B20-24-4": [
    "시스테인 합성은 Aspartate 질소 공여·Fumarate 방출 전략을 쓰지 않는다.",
    "Glutamine → Glutamate는 가수분해(glutaminase) 반응이다.",
    "PPP는 NADPH와 리보스-5-인산을 만드는 경로로 해당 전략과 무관하다.",
    "요소회로에서도 Aspartate가 Citrulline에 질소를 주고 Fumarate가 부산물로 나온다(정답).",
    "β-산화는 이 전략과 무관하다."
  ],
  "B20-24-7": [
    "ㄱ만 고르면 틀리다. 최종 산물 CTP는 ATCase를 억제한다(곡선이 오른쪽으로 이동).",
    "ㄴ은 옳으나 ㄷ도 옳은데 빠져 있다.",
    "ㄴ(ATP = 알로스테릭 촉진), ㄷ(CTP = 피드백 억제)이 옳다(정답).",
    "ㄱ이 틀리므로 ㄱ이 포함된 선지는 오답이다.",
    "ㄱ이 틀리므로 ㄱ이 포함된 선지는 오답이다."
  ],
  "B20-24-12": [
    "RNR이 NDP를 dNDP로 환원한다(정답).",
    "Thioredoxin(또는 Glutaredoxin)이 RNR에 전자를 공급한다(정답).",
    "Xanthine oxidase는 퓨린 이화(요산 생성) 효소다.",
    "CPS I은 요소회로의 첫 효소다.",
    "Arginase는 Arginine을 Ornithine + 요소로 가르는 요소회로 효소다."
  ],
  "B20-24-8": [
    "엽산(B9)이 N⁵,N¹⁰-methylene-THF의 유래다(정답).",
    "B1은 TPP의 유래로 탈카르복실화에 쓰인다.",
    "B6는 PLP의 유래로 아미노기 전달에 쓰인다.",
    "B12는 메티오닌 합성효소의 보조인자지만 TS의 메틸렌-THF 유래 비타민은 엽산이다.",
    "비타민 C는 이 반응과 관련이 없다."
  ],
  "B20-25-27": [
    "비타민 A는 시각·상피 분화와 관련되며 dTMP 합성과 무관하다.",
    "B6는 PLP 의존 반응(아미노기 전달)과 관련된다.",
    "엽산(THF)이 dUMP → dTMP 메틸화에 필수다(정답).",
    "비타민 D는 칼슘 대사와 관련된다.",
    "③이 정답이므로 '답 없음'이 아니다."
  ],
  "B20-24-11": [
    "C/U 탄소골격은 β-alanine을 거쳐 Acetyl-CoA가 된다(분해 산물).",
    "NH₄⁺는 요소로 배설된다(분해 산물).",
    "T의 탄소골격은 β-aminoisobutyrate를 거쳐 Succinyl-CoA가 된다(분해 산물).",
    "Lactate는 피리미딘 분해 산물이 아니다(정답).",
    "④가 정답이므로 '답 없음'이 아니다."
  ],
  "B20-24-14": [
    "Adenosine → Inosine은 adenosine deaminase(ADA) 반응이다.",
    "Xanthine oxidase는 Hypoxanthine → Xanthine → Uric acid의 두 산화 단계를 모두 촉매한다(정답).",
    "Inosine → Hypoxanthine은 PNP(purine nucleoside phosphorylase) 반응이다.",
    "Guanine → Xanthine은 guanine deaminase 반응이다.",
    "②가 정답이므로 '답 없음'이 아니다."
  ],
  "B20-25-15": [
    "adenosine → inosine은 ADA가 촉매한다.",
    "inosine → hypoxanthine은 PNP가 촉매한다.",
    "guanine → xanthine은 guanine deaminase가 촉매한다.",
    "hypoxanthine → (xanthine) → uric acid를 xanthine oxidase가 촉매한다(정답)."
  ],
  "B20-NEW-1": [
    "Allopurinol은 Xanthine oxidase를 억제해 요산 생성을 줄인다(옳은 짝).",
    "5-FU는 FdUMP가 되어 Thymidylate synthase를 기전 기반으로 불활성화한다(옳은 짝).",
    "MTX·Trimethoprim은 DHFR을 경쟁적으로 억제한다(옳은 짝).",
    "5-FU의 표적은 DHFR이 아니라 Thymidylate synthase다(옳지 않은 짝 → 정답)."
  ],
  "B22-NEW-1": [
    "GPCR은 7회 막관통이며 Gα의 GDP가 GTP로 교환되어 활성화된다(옳은 설명).",
    "글루카곤·에피네프린은 GPCR → Adenylyl cyclase → cAMP → PKA 경로다(옳은 설명).",
    "인슐린 수용체는 RTK이며 자가인산화 후 IRS-1 → PI3K/PKB(AKT) 경로를 켠다(옳은 설명).",
    "스테로이드·갑상샘 호르몬은 지용성이라 핵수용체에 결합한다. 세포표면 GPCR에만 결합한다는 설명이 틀렸다(정답)."
  ],
  "B22-NEW-2": [
    "후엽은 옥시토신과 바소프레신(ADH)을 분비한다(옳은 설명).",
    "T₄는 갑상샘에서 분비되어 기초대사율을 높인다(옳은 설명).",
    "소마토스타틴은 GH를, 도파민(PIH)은 프로락틴 분비를 억제한다(옳은 설명).",
    "ACTH·TSH·FSH·LH는 전엽 호르몬이다. 후엽에서 합성된다는 설명이 틀렸다(정답)."
  ],
  "B22-NEW-3": [
    "Glucokinase는 Km이 높고 G6P로 억제되지 않아 고혈당 때 포도당 저장에 유리하다(옳은 설명).",
    "근육의 젖산을 간이 포도당으로 재생해 돌려주는 것이 코리 회로다(옳은 설명).",
    "갈색지방의 UCP1은 ATP 합성 대신 열을 낸다(옳은 설명).",
    "뇌는 지방산을 직접 β-산화로 쓰지 못하며, 기아 시에는 케톤체를 쓴다. 설명이 틀렸다(정답)."
  ],
  "B22-NEW-4": [
    "혈당이 오르면 GLUT2로 포도당이 들어와 ATP가 증가한다(옳은 설명).",
    "ATP가 KATP 채널을 닫아 탈분극 → Ca²⁺ 유입 → 인슐린 방출이 일어난다(옳은 설명).",
    "설포닐유레아는 KATP 채널을 닫아 인슐린 분비를 촉진한다(옳은 설명).",
    "인슐린은 GLUT4를 세포막으로 이동시켜 흡수를 촉진한다. 회수·억제한다는 설명이 틀렸다(정답)."
  ],
  "B22-NEW-5": [
    "1형은 자가면역으로 β세포가 파괴되어 인슐린이 절대적으로 부족하다(옳은 설명).",
    "1형은 지방 분해·케톤체 생성이 폭주해 DKA 위험이 높다(옳은 설명).",
    "2형은 인슐린 저항성이 핵심이다(옳은 설명).",
    "2형은 자가면역 질환이 아니며 경구제가 효과가 있다. 설명이 틀렸다(정답)."
  ],
  "B22-NEW-6": [
    "아디포넥틴은 AdipoR1/R2 → AMPK 활성화로 인슐린 감수성을 높인다(옳은 설명).",
    "AMPK는 ACC·HMG-CoA 환원효소를 억제하고 지방산 산화를 촉진한다(옳은 설명).",
    "PPAR은 RXR과 이형이량체로 유전자 발현을 조절한다(옳은 설명).",
    "피브레이트는 PPARα 작용제, 피오글리타존은 PPARγ 작용제다. 서로 뒤바뀌었다(정답)."
  ],
  "B22-NEW-7": [
    "글루카곤은 간 글리코겐 분해·포도당 신생합성으로 혈당을 올린다(정답).",
    "에피네프린은 글리코겐 분해와 지방 분해를 빠르게 촉진한다(정답).",
    "코르티솔은 근육 단백질 분해와 간 포도당 신생합성을 자극한다(정답).",
    "글루카곤은 ACC를 인산화해 불활성화하므로 지방산 합성을 억제한다(탈인산화·극대화는 틀림)."
  ]
};
