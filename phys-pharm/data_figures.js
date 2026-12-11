// 약품물리화학2 핵심 개념 도식·그래프 12종 (data_figures.js)
// 원칙: 순수 인라인 SVG (XML 유효, <text> 안 HTML 태그 금지, 모바일 100% 반응형 viewBox)
window.PHYS_FIGURES = [
  {
    id: "fig_16_protein",
    ch: 16,
    match: ["단백질의 1~4차 구조", "고차구조 분석", "원편광 이색성"],
    title: "단백질 1~4차 구조 · 변성(수소결합 붕괴) & CD 파장",
    caption: "2~4차 구조는 디설피드(S–S) 외 약한 수소결합(2~7 kcal/mol) 위주 → 열·pH·교반에 쉽게 unfolding(변성). CD: 190–220 nm(2차) / 250–300 nm(3차).",
    svg: `<svg viewBox="0 0 640 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="단백질 구조와 변성 도식">
      <rect width="640" height="210" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
      <text x="20" y="24" font-size="13" font-weight="700" fill="#0f172a">단백질 구조 위계 &amp; 변성(Denaturation)</text>
      <!-- 1차 구조 -->
      <rect x="20" y="38" width="130" height="90" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
      <text x="85" y="56" font-size="12" font-weight="700" text-anchor="middle" fill="#1d4ed8">1차 구조 (서열)</text>
      <circle cx="42" cy="84" r="9" fill="#3b82f6"/><circle cx="68" cy="84" r="9" fill="#60a5fa"/><circle cx="94" cy="84" r="9" fill="#3b82f6"/><circle cx="120" cy="84" r="9" fill="#60a5fa"/>
      <line x1="51" y1="84" x2="59" y2="84" stroke="#1e3a8a" stroke-width="2"/><line x1="77" y1="84" x2="85" y2="84" stroke="#1e3a8a" stroke-width="2"/><line x1="103" y1="84" x2="111" y2="84" stroke="#1e3a8a" stroke-width="2"/>
      <text x="85" y="114" font-size="10" text-anchor="middle" fill="#334155">펩타이드 공유결합</text>
      <text x="85" y="125" font-size="10" text-anchor="middle" fill="#1e40af">(50~150 kcal/mol)</text>
      <!-- 화살표 -->
      <path d="M154 83 L172 83" stroke="#64748b" stroke-width="2"/><polygon points="172,79 180,83 172,87" fill="#64748b"/>
      <!-- 2~3차 Folding -->
      <rect x="184" y="38" width="185" height="90" rx="8" fill="#f0fdf4" stroke="#86efac"/>
      <text x="276" y="56" font-size="12" font-weight="700" text-anchor="middle" fill="#15803d">2~4차 고유 구조 (Folding)</text>
      <path d="M205 92 C215 64, 232 64, 238 90 C244 112, 260 64, 272 88 C284 112, 300 68, 316 86 C328 100, 344 74, 352 90" fill="none" stroke="#16a34a" stroke-width="3"/>
      <line x1="238" y1="80" x2="270" y2="80" stroke="#dc2626" stroke-width="2" stroke-dasharray="3,2"/>
      <text x="254" y="75" font-size="9" text-anchor="middle" fill="#dc2626">S–S(공유)</text>
      <text x="276" y="114" font-size="10" text-anchor="middle" fill="#334155">α-helix·β-sheet(2차) + 수소결합</text>
      <text x="276" y="125" font-size="10" text-anchor="middle" fill="#15803d">활성 유지 (약 2~7 kcal/mol)</text>
      <!-- 변성 화살표 -->
      <path d="M373 83 L428 83" stroke="#dc2626" stroke-width="2"/><polygon points="428,79 436,83 428,87" fill="#dc2626"/>
      <text x="404" y="72" font-size="10" font-weight="700" text-anchor="middle" fill="#dc2626">열·pH·교반</text>
      <text x="404" y="98" font-size="9" text-anchor="middle" fill="#dc2626">수소결합 붕괴</text>
      <!-- Unfolding -->
      <rect x="440" y="38" width="180" height="90" rx="8" fill="#fef2f2" stroke="#fca5a5"/>
      <text x="530" y="56" font-size="12" font-weight="700" text-anchor="middle" fill="#b91c1c">변성 (Unfolding)</text>
      <path d="M458 92 Q480 72, 502 90 T548 84 T602 92" fill="none" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="5,3"/>
      <text x="530" y="114" font-size="10" text-anchor="middle" fill="#991b1b">입체구조 소실 → 활성 소실</text>
      <text x="530" y="125" font-size="10" text-anchor="middle" fill="#991b1b">응집·면역원성 위험 ↑</text>
      <!-- 하단 CD 파장 바 -->
      <rect x="20" y="142" width="600" height="52" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="32" y="160" font-size="11" font-weight="700" fill="#0f172a">원편광 이색성(CD) 스펙트럼 파장 구분</text>
      <rect x="32" y="168" width="175" height="18" rx="4" fill="#dbeafe" stroke="#3b82f6"/>
      <text x="119" y="181" font-size="10" font-weight="700" text-anchor="middle" fill="#1e40af">190–220 nm : 2차 구조 (α/β)</text>
      <rect x="220" y="168" width="215" height="18" rx="4" fill="#ede9fe" stroke="#7c3aed"/>
      <text x="327" y="181" font-size="10" font-weight="700" text-anchor="middle" fill="#5b21b6">250–300 nm : 3차 구조 (방향족·S-S)</text>
      <rect x="448" y="168" width="160" height="18" rx="4" fill="#fee2e2" stroke="#ef4444"/>
      <text x="528" y="181" font-size="10" font-weight="700" text-anchor="middle" fill="#b91c1c">300–400 nm 핵산 (오답 함정)</text>
    </svg>`
  },
  {
    id: "fig_16_nucleic",
    ch: 16,
    match: ["안티센스", "siRNA", "핵산의약품"],
    title: "핵산의약품 4종 비교 (siRNA · miRNA · 안티센스 · 앱타머)",
    caption: "DNA/RNA는 강한 음전하·친수성이라 세포막 통과가 어려움 → 양이온 고분자(PEI) 또는 바이러스 벡터로 전달.",
    svg: `<svg viewBox="0 0 640 165" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="핵산의약품 4종 비교">
      <rect width="640" height="165" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
      <text x="20" y="24" font-size="13" font-weight="700" fill="#0f172a">핵산의약품 표적 특이성 &amp; 전달 원리</text>
      <rect x="20" y="36" width="142" height="114" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
      <text x="91" y="54" font-size="12" font-weight="700" text-anchor="middle" fill="#1d4ed8">siRNA (이중가닥)</text>
      <text x="91" y="76" font-size="11" text-anchor="middle" fill="#0f172a">100% 정확 상보</text>
      <text x="91" y="95" font-size="11" font-weight="700" text-anchor="middle" fill="#15803d">표적 mRNA = 1종</text>
      <text x="91" y="118" font-size="10" text-anchor="middle" fill="#475569">특정 유전자만 정밀 차단</text>
      <rect x="172" y="36" width="142" height="114" rx="8" fill="#fef3c7" stroke="#fcd34d"/>
      <text x="243" y="54" font-size="12" font-weight="700" text-anchor="middle" fill="#92400e">miRNA</text>
      <text x="243" y="76" font-size="11" text-anchor="middle" fill="#0f172a">부분 상보 결합</text>
      <text x="243" y="95" font-size="11" font-weight="700" text-anchor="middle" fill="#b45309">표적 mRNA = 다수</text>
      <text x="243" y="118" font-size="10" text-anchor="middle" fill="#475569">siRNA보다 표적 수 많음</text>
      <rect x="324" y="36" width="142" height="114" rx="8" fill="#f0fdf4" stroke="#86efac"/>
      <text x="395" y="54" font-size="12" font-weight="700" text-anchor="middle" fill="#15803d">안티센스 RNA</text>
      <text x="395" y="76" font-size="11" text-anchor="middle" fill="#0f172a">단일가닥 RNA</text>
      <text x="395" y="95" font-size="11" font-weight="700" text-anchor="middle" fill="#15803d">mRNA 번역 억제</text>
      <text x="395" y="118" font-size="10" text-anchor="middle" fill="#475569">목표 RNA에 직접 결합</text>
      <rect x="476" y="36" width="144" height="114" rx="8" fill="#f5f3ff" stroke="#c4b5fd"/>
      <text x="548" y="54" font-size="12" font-weight="700" text-anchor="middle" fill="#6d28d9">앱타머 (Aptamer)</text>
      <text x="548" y="76" font-size="11" text-anchor="middle" fill="#0f172a">15~60 nt 입체결합</text>
      <text x="548" y="95" font-size="11" font-weight="700" text-anchor="middle" fill="#6d28d9">Pegaptanib + PEG</text>
      <text x="548" y="118" font-size="10" text-anchor="middle" fill="#475569">VEGF 표적 (황반변성)</text>
    </svg>`
  },
  {
    id: "fig_17_copolymer",
    ch: 17,
    match: ["Copolymer", "부가중합", "Poloxamer", "IPN"],
    title: "고분자 사슬 구조 (그림 20-6 기출) & Poloxamer 삼중블록",
    caption: "Copolymer(단일 Tg, 2종 이상 단량체) vs Polymer blend(2개 Tg) vs IPN(용해 고분자 속 단량체 중합·가교). Poloxamer = PEO(친수)-PPO(소수)-PEO(친수).",
    svg: `<svg viewBox="0 0 640 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="공중합체 구조 비교">
      <rect width="640" height="205" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
      <text x="20" y="23" font-size="13" font-weight="700" fill="#0f172a">공중합체(Copolymer) 배열 4종 &amp; Poloxamer (Pluronic)</text>
      <!-- Random -->
      <text x="20" y="52" font-size="11" font-weight="700" fill="#334155">Random</text>
      <circle cx="110" cy="48" r="7" fill="#2563eb"/><circle cx="130" cy="48" r="7" fill="#2563eb"/><circle cx="150" cy="48" r="7" fill="#f59e0b"/><circle cx="170" cy="48" r="7" fill="#2563eb"/><circle cx="190" cy="48" r="7" fill="#f59e0b"/><circle cx="210" cy="48" r="7" fill="#f59e0b"/><circle cx="230" cy="48" r="7" fill="#2563eb"/>
      <!-- Alternating -->
      <text x="20" y="84" font-size="11" font-weight="700" fill="#334155">Alternating</text>
      <circle cx="110" cy="80" r="7" fill="#2563eb"/><circle cx="130" cy="80" r="7" fill="#f59e0b"/><circle cx="150" cy="80" r="7" fill="#2563eb"/><circle cx="170" cy="80" r="7" fill="#f59e0b"/><circle cx="190" cy="80" r="7" fill="#2563eb"/><circle cx="210" cy="80" r="7" fill="#f59e0b"/><circle cx="230" cy="80" r="7" fill="#2563eb"/>
      <!-- Block -->
      <text x="20" y="116" font-size="11" font-weight="700" fill="#334155">Block</text>
      <circle cx="110" cy="112" r="7" fill="#2563eb"/><circle cx="130" cy="112" r="7" fill="#2563eb"/><circle cx="150" cy="112" r="7" fill="#2563eb"/><circle cx="170" cy="112" r="7" fill="#f59e0b"/><circle cx="190" cy="112" r="7" fill="#f59e0b"/><circle cx="210" cy="112" r="7" fill="#f59e0b"/><circle cx="230" cy="112" r="7" fill="#f59e0b"/>
      <!-- Graft -->
      <text x="20" y="154" font-size="11" font-weight="700" fill="#334155">Graft (가지)</text>
      <circle cx="110" cy="150" r="7" fill="#2563eb"/><circle cx="130" cy="150" r="7" fill="#2563eb"/><circle cx="150" cy="150" r="7" fill="#2563eb"/><circle cx="170" cy="150" r="7" fill="#2563eb"/><circle cx="190" cy="150" r="7" fill="#2563eb"/><circle cx="210" cy="150" r="7" fill="#2563eb"/>
      <circle cx="130" cy="168" r="6" fill="#f59e0b"/><circle cx="130" cy="184" r="6" fill="#f59e0b"/>
      <circle cx="190" cy="168" r="6" fill="#f59e0b"/><circle cx="190" cy="184" r="6" fill="#f59e0b"/>
      <!-- Right: Poloxamer & Tg note -->
      <rect x="275" y="38" width="345" height="72" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
      <text x="290" y="57" font-size="12" font-weight="700" fill="#1e40af">Poloxamer (Pluronic®) — 비이온성 삼중블록</text>
      <rect x="290" y="68" width="90" height="24" rx="5" fill="#3b82f6"/><text x="335" y="84" font-size="11" font-weight="700" text-anchor="middle" fill="#fff">PEO (친수)</text>
      <rect x="384" y="68" width="125" height="24" rx="5" fill="#f59e0b"/><text x="446" y="84" font-size="11" font-weight="700" text-anchor="middle" fill="#fff">PPO (소수 중앙)</text>
      <rect x="513" y="68" width="90" height="24" rx="5" fill="#3b82f6"/><text x="558" y="84" font-size="11" font-weight="700" text-anchor="middle" fill="#fff">PEO (친수)</text>
      <rect x="275" y="122" width="345" height="68" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="290" y="142" font-size="11" font-weight="700" fill="#0f172a">시험 필수 비교 (21-13 기출)</text>
      <text x="290" y="160" font-size="11" fill="#334155">• Copolymer : Tg 1개 / Polymer blend : Tg 2개</text>
      <text x="290" y="177" font-size="11" fill="#334155">• 2종 단량체 = Copolymer / 3종 = Terpolymer (강조)</text>
    </svg>`
  },
  {
    id: "fig_17_tm_tg",
    ch: 17,
    match: ["결정성 vs 무정형", "Tg", "가소제"],
    title: "결정성(Tm, 1차 전이) vs 무정형(Tg, 2차 전이) 부피–온도 그래프",
    caption: "결정성은 Tm에서 부피가 수직 급증(1차 열전이). 무정형은 Tg에서 기울기만 꺾이며 유리상→고무상으로 서서히 연화(2차 열전이). 가소제는 Tg를 왼쪽(낮은 온도)으로 이동.",
    svg: `<svg viewBox="0 0 640 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tm과 Tg 부피-온도 그래프">
      <rect width="640" height="215" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
      <text x="20" y="23" font-size="13" font-weight="700" fill="#0f172a">비부피(Specific Volume) vs 온도 — Tm (1차 전이) vs Tg (2차 전이)</text>
      <!-- Axes -->
      <line x1="65" y1="180" x2="365" y2="180" stroke="#334155" stroke-width="2"/>
      <line x1="65" y1="180" x2="65" y2="38" stroke="#334155" stroke-width="2"/>
      <text x="355" y="196" font-size="11" font-weight="700" text-anchor="end" fill="#334155">온도 (T)</text>
      <text x="24" y="110" font-size="11" font-weight="700" fill="#334155">부피(V)</text>
      <!-- Crystalline curve (Blue): steady then vertical jump at Tm -->
      <polyline points="80,165 255,148 255,95 345,58" fill="none" stroke="#2563eb" stroke-width="3"/>
      <line x1="255" y1="180" x2="255" y2="148" stroke="#2563eb" stroke-dasharray="4,3"/>
      <text x="255" y="195" font-size="11" font-weight="700" text-anchor="middle" fill="#2563eb">Tm</text>
      <text x="262" y="122" font-size="10" font-weight="700" fill="#1d4ed8">부피 급증 (1차 전이)</text>
      <!-- Amorphous curve (Orange): gentle slope -> steeper slope at Tg -->
      <polyline points="80,136 175,126 345,58" fill="none" stroke="#ea580c" stroke-width="3"/>
      <line x1="175" y1="180" x2="175" y2="126" stroke="#ea580c" stroke-dasharray="4,3"/>
      <text x="175" y="195" font-size="11" font-weight="700" text-anchor="middle" fill="#ea580c">Tg</text>
      <text x="122" y="118" font-size="10" font-weight="700" fill="#c2410c">유리상(딱딱)</text>
      <text x="225" y="82" font-size="10" font-weight="700" fill="#c2410c">고무상(유연)</text>
      <!-- Legend / Tg factors box -->
      <rect x="388" y="38" width="234" height="152" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="402" y="58" font-size="12" font-weight="700" fill="#0f172a">Tg 변화 인자 (★ 5개년 족보)</text>
      <text x="402" y="80" font-size="11" font-weight="700" fill="#dc2626">▲ Tg 상승 (사슬 움직임 방해)</text>
      <text x="402" y="96" font-size="10" fill="#334155">• 긴 사슬 · 부피 크거나 극성 측쇄</text>
      <text x="402" y="111" font-size="10" fill="#334155">• 가교(cross-link) · 선형 · 빠른 공정</text>
      <text x="402" y="136" font-size="11" font-weight="700" fill="#2563eb">▼ Tg 하강 (사슬 움직임 자유)</text>
      <text x="402" y="152" font-size="10" fill="#334155">• 짧은 사슬 · 유연한 사슬(flexible)</text>
      <text x="402" y="167" font-size="10" fill="#334155">• 가소제(plasticizer) 첨가 → 자유부피↑</text>
    </svg>`
  },
  {
    id: "fig_20_floc_defloc",
    ch: 20,
    match: ["응집", "해교", "현탁제", "침강용적"],
    title: "현탁제: 응집계(Flocculated) vs 해교계(Deflocculated) 비교 도식",
    caption: "응집계는 뭉쳐서 빨리 가라앉지만 상층액이 맑고 경계면이 뚜렷하며 Cake가 안 생겨 쉽게 재현탁됨. 해교계는 천천히 가라앉지만 상층액이 혼탁하고 바닥에 단단한 Cake 형성.",
    svg: `<svg viewBox="0 0 640 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="응집계와 해교계 비교 도식">
      <rect width="640" height="210" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
      <text x="20" y="23" font-size="13" font-weight="700" fill="#0f172a">응집계 (가역 · 2차 극소) vs 해교계 (Cake · 1차 극소)</text>
      <!-- Beaker 1: Flocculated -->
      <rect x="35" y="42" width="110" height="142" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
      <rect x="37" y="112" width="106" height="70" rx="4" fill="#bfdbfe"/>
      <line x1="35" y1="112" x2="145" y2="112" stroke="#1d4ed8" stroke-width="2"/>
      <!-- loose flocs -->
      <circle cx="58" cy="130" r="6" fill="#3b82f6"/><circle cx="70" cy="134" r="6" fill="#3b82f6"/><circle cx="105" cy="128" r="6" fill="#3b82f6"/><circle cx="118" cy="135" r="6" fill="#3b82f6"/>
      <circle cx="64" cy="155" r="6" fill="#3b82f6"/><circle cx="88" cy="150" r="6" fill="#3b82f6"/><circle cx="112" cy="160" r="6" fill="#3b82f6"/><circle cx="84" cy="168" r="6" fill="#3b82f6"/>
      <text x="90" y="78" font-size="11" font-weight="700" text-anchor="middle" fill="#1d4ed8">맑은 상층액</text>
      <text x="90" y="106" font-size="10" font-weight="700" text-anchor="middle" fill="#1e40af">뚜렷한 경계면</text>
      <text x="90" y="199" font-size="11" font-weight="700" text-anchor="middle" fill="#15803d">응집계 (F 큼 · 재현탁 O)</text>
      <!-- Labels 1 -->
      <text x="160" y="72" font-size="11" font-weight="700" fill="#15803d">✔ 침강 빠름 (덩어리)</text>
      <text x="160" y="94" font-size="11" fill="#334155">✔ 느슨한 망상 구조</text>
      <text x="160" y="116" font-size="11" fill="#334155">✔ 침강용적비 F 큼</text>
      <text x="160" y="138" font-size="11" font-weight="700" fill="#15803d">✔ Cake 형성 X (가역)</text>
      <!-- Beaker 2: Deflocculated -->
      <rect x="340" y="42" width="110" height="142" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <rect x="342" y="160" width="106" height="22" rx="3" fill="#b45309"/>
      <!-- scattered fine particles -->
      <circle cx="362" cy="66" r="3" fill="#b45309"/><circle cx="395" cy="82" r="3" fill="#b45309"/><circle cx="425" cy="70" r="3" fill="#b45309"/>
      <circle cx="378" cy="112" r="3" fill="#b45309"/><circle cx="412" cy="105" r="3" fill="#b45309"/><circle cx="365" cy="138" r="3" fill="#b45309"/><circle cx="430" cy="142" r="3" fill="#b45309"/>
      <text x="395" y="96" font-size="11" font-weight="700" text-anchor="middle" fill="#92400e">혼탁한 상층액</text>
      <text x="395" y="154" font-size="10" text-anchor="middle" fill="#92400e">경계면 불명확</text>
      <text x="395" y="175" font-size="10" font-weight="700" text-anchor="middle" fill="#ffffff">단단한 Cake</text>
      <text x="395" y="199" font-size="11" font-weight="700" text-anchor="middle" fill="#dc2626">해교계 (F∞ 작음 · 재현탁 X)</text>
      <!-- Labels 2 -->
      <text x="465" y="72" font-size="11" font-weight="700" fill="#b45309">• 침강 느림 (개별 입자)</text>
      <text x="465" y="94" font-size="11" fill="#334155">• 조밀하게 바닥 적층</text>
      <text x="465" y="116" font-size="11" fill="#334155">• 침강용적비 F∞ 작음</text>
      <text x="465" y="138" font-size="11" font-weight="700" fill="#dc2626">• Cake 형성 O (비가역)</text>
    </svg>`
  },
  {
    id: "fig_20_emulsion",
    ch: 20,
    match: ["유제", "HLB", "크리밍", "합일", "유화"],
    title: "유제 O/W vs W/O · HLB 스펙트럼 & 가역/비가역 불안정",
    caption: "HLB 3~6(Span, 친유) → W/O / HLB 8~18(Tween, 친수) → O/W (Bancroft 법칙). 크리밍·응집은 가역, 합일·파괴는 비가역.",
    svg: `<svg viewBox="0 0 640 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="유제 HLB 및 불안정 도식">
      <rect width="640" height="205" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
      <text x="20" y="23" font-size="13" font-weight="700" fill="#0f172a">HLB 스케일 (Span vs Tween) &amp; 유제 불안정 4현상</text>
      <!-- HLB bar -->
      <rect x="20" y="38" width="180" height="30" rx="6" fill="#fef3c7" stroke="#f59e0b"/>
      <text x="110" y="57" font-size="11" font-weight="700" text-anchor="middle" fill="#92400e">HLB 3~6 : Span (W/O)</text>
      <rect x="206" y="38" width="110" height="30" rx="6" fill="#f1f5f9" stroke="#cbd5e1"/>
      <text x="261" y="57" font-size="11" font-weight="700" text-anchor="middle" fill="#475569">7~9 습윤제</text>
      <rect x="322" y="38" width="298" height="30" rx="6" fill="#dbeafe" stroke="#2563eb"/>
      <text x="471" y="57" font-size="11" font-weight="700" text-anchor="middle" fill="#1e40af">HLB 8~18 : Tween (O/W · 세정 · 가용화)</text>
      <text x="20" y="83" font-size="10" fill="#b45309">← 친유성 강함 (Oil 연속상)</text>
      <text x="620" y="83" font-size="10" text-anchor="end" fill="#1d4ed8">친수성 강함 (Water 연속상) →</text>
      <!-- 4 instability boxes -->
      <rect x="20" y="96" width="142" height="94" rx="8" fill="#f0fdf4" stroke="#86efac"/>
      <text x="91" y="114" font-size="12" font-weight="700" text-anchor="middle" fill="#15803d">크리밍 (가역)</text>
      <circle cx="65" cy="134" r="7" fill="#f59e0b"/><circle cx="85" cy="132" r="7" fill="#f59e0b"/><circle cx="105" cy="135" r="7" fill="#f59e0b"/><circle cx="122" cy="133" r="7" fill="#f59e0b"/>
      <text x="91" y="164" font-size="10" text-anchor="middle" fill="#334155">밀도 차로 위/아래 이동</text>
      <text x="91" y="178" font-size="10" font-weight="700" text-anchor="middle" fill="#15803d">흔들면 재분산 O</text>

      <rect x="172" y="96" width="142" height="94" rx="8" fill="#f0fdf4" stroke="#86efac"/>
      <text x="243" y="114" font-size="12" font-weight="700" text-anchor="middle" fill="#15803d">응집 (가역)</text>
      <circle cx="228" cy="136" r="7" fill="#f59e0b"/><circle cx="242" cy="136" r="7" fill="#f59e0b"/><circle cx="235" cy="148" r="7" fill="#f59e0b"/>
      <text x="243" y="168" font-size="10" text-anchor="middle" fill="#334155">막 유지한 채 뭉침</text>
      <text x="243" y="180" font-size="10" font-weight="700" text-anchor="middle" fill="#15803d">흔들면 재분산 O</text>

      <rect x="324" y="96" width="142" height="94" rx="8" fill="#fef2f2" stroke="#fca5a5"/>
      <text x="395" y="114" font-size="12" font-weight="700" text-anchor="middle" fill="#b91c1c">합일 (비가역)</text>
      <circle cx="395" cy="140" r="16" fill="#ea580c"/>
      <text x="395" y="168" font-size="10" text-anchor="middle" fill="#334155">계면막 깨져 큰 액적화</text>
      <text x="395" y="180" font-size="10" font-weight="700" text-anchor="middle" fill="#dc2626">재분산 불가 X</text>

      <rect x="476" y="96" width="144" height="94" rx="8" fill="#fef2f2" stroke="#fca5a5"/>
      <text x="548" y="114" font-size="12" font-weight="700" text-anchor="middle" fill="#b91c1c">파괴/분리 (비가역)</text>
      <rect x="506" y="124" width="84" height="16" fill="#f59e0b"/><rect x="506" y="140" width="84" height="16" fill="#60a5fa"/>
      <text x="548" y="168" font-size="10" text-anchor="middle" fill="#334155">유상·수상 완전 분리</text>
      <text x="548" y="180" font-size="10" font-weight="700" text-anchor="middle" fill="#dc2626">재분산 불가 X</text>
    </svg>`
  },
  {
    id: "fig_21_dlvo",
    ch: 21,
    match: ["DLVO", "콜로이드 안정성", "제타전위", "응집 조절"],
    title: "DLVO 이론 퍼텐셜 에너지 곡선 (VT = VA + VR)",
    caption: "1차 극소(매우 깊은 우물) = 비가역적 응결/Cake. 에너지 장벽(Vmax)을 낮추되 2차 극소(얕은 우물)를 만들면 가역적 응집(Flocculation) 유도.",
    svg: `<svg viewBox="0 0 640 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="DLVO 퍼텐셜 에너지 곡선">
      <rect width="640" height="220" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
      <text x="20" y="23" font-size="13" font-weight="700" fill="#0f172a">DLVO 이론: 반발력(VR) + 인력(VA) = 총 퍼텐셜(VT)</text>
      <!-- Axes -->
      <line x1="60" y1="120" x2="395" y2="120" stroke="#334155" stroke-width="1.5"/>
      <line x1="60" y1="36" x2="60" y2="200" stroke="#334155" stroke-width="2"/>
      <text x="392" y="135" font-size="10" font-weight="700" text-anchor="end" fill="#334155">입자 간 거리 (H)</text>
      <text x="14" y="54" font-size="10" font-weight="700" fill="#2563eb">+ 반발(VR)</text>
      <text x="14" y="192" font-size="10" font-weight="700" fill="#dc2626">- 인력(VA)</text>
      <!-- VR dashed blue -->
      <path d="M72 44 Q140 52, 220 96 T380 118" fill="none" stroke="#93c5fd" stroke-width="2" stroke-dasharray="4,3"/>
      <!-- VA dashed red -->
      <path d="M72 198 Q115 148, 200 130 T380 122" fill="none" stroke="#fca5a5" stroke-width="2" stroke-dasharray="4,3"/>
      <!-- VT solid dark -->
      <path d="M76 196 C88 155, 118 58, 162 62 C205 66, 232 138, 275 138 C312 138, 336 122, 382 121" fill="none" stroke="#0f172a" stroke-width="3"/>
      <!-- Annotations -->
      <circle cx="160" cy="62" r="4" fill="#2563eb"/>
      <text x="166" y="52" font-size="10" font-weight="700" fill="#1d4ed8">에너지 장벽 (Vmax)</text>
      <circle cx="80" cy="184" r="4" fill="#dc2626"/>
      <text x="90" y="188" font-size="10" font-weight="700" fill="#dc2626">1차 극소 (비가역 Cake)</text>
      <circle cx="272" cy="138" r="4" fill="#16a34a"/>
      <text x="272" y="156" font-size="10" font-weight="700" text-anchor="middle" fill="#15803d">2차 극소 (가역 응집)</text>
      <!-- Summary box -->
      <rect x="412" y="42" width="210" height="156" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="424" y="63" font-size="12" font-weight="700" fill="#0f172a">시험 핵심 연결</text>
      <text x="424" y="84" font-size="11" fill="#334155">• 소용매성 졸: 전기이중층(VR)이</text>
      <text x="424" y="99" font-size="11" fill="#334155">  높아 Vmax를 못 넘으면 안정</text>
      <text x="424" y="122" font-size="11" font-weight="700" fill="#15803d">• 전해질 적당량 첨가 시:</text>
      <text x="424" y="137" font-size="11" fill="#334155">  제타전위↓ → 2차 극소에서</text>
      <text x="424" y="152" font-size="11" fill="#334155">  느슨한 응집(Floc) 형성</text>
      <text x="424" y="175" font-size="11" font-weight="700" fill="#dc2626">• Schulze-Hardy: 1가&lt;2가&lt;3가</text>
    </svg>`
  },
  {
    id: "fig_21_cmc",
    ch: 21,
    match: ["미셀", "CMC", "삼투압", "회합"],
    title: "CMC(임계미셀농도) 물성 변화 & 삼투압(π/cg vs cg) 그래프",
    caption: "CMC 이상에서 표면장력·삼투압은 꺾여 완만해지고, 당량전도도는 급감, 탁도는 급증. π/cg = RT(1/M + Bcg)에서 y절편=RT/M, 비이온/양성이온 미셀은 기울기 2B=0.",
    svg: `<svg viewBox="0 0 640 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="CMC 및 삼투압 그래프">
      <rect width="640" height="205" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
      <!-- Left: CMC -->
      <text x="20" y="23" font-size="12" font-weight="700" fill="#0f172a">① CMC 전후 물리적 성질 변화</text>
      <line x1="42" y1="172" x2="302" y2="172" stroke="#334155" stroke-width="1.8"/>
      <line x1="42" y1="172" x2="42" y2="38" stroke="#334155" stroke-width="1.8"/>
      <line x1="155" y1="172" x2="155" y2="42" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,3"/>
      <text x="155" y="188" font-size="11" font-weight="700" text-anchor="middle" fill="#dc2626">CMC</text>
      <text x="295" y="188" font-size="10" text-anchor="end" fill="#475569">농도(C)</text>
      <!-- Surface tension (blue): drops then flat -->
      <polyline points="50,55 155,132 292,132" fill="none" stroke="#2563eb" stroke-width="2.5"/>
      <text x="215" y="125" font-size="10" font-weight="700" fill="#2563eb">표면장력 (일정)</text>
      <!-- Osmotic pressure (green): rises then flat -->
      <polyline points="50,164 155,95 292,84" fill="none" stroke="#16a34a" stroke-width="2.5"/>
      <text x="215" y="78" font-size="10" font-weight="700" fill="#15803d">삼투압 (완만)</text>
      <!-- Turbidity (purple): flat then rises sharply -->
      <polyline points="50,166 155,162 285,48" fill="none" stroke="#7c3aed" stroke-width="2.5"/>
      <text x="242" y="54" font-size="10" font-weight="700" fill="#6d28d9">탁도 ↑</text>
      <!-- Right: Osmotic π/cg vs cg (그림 17-6, 18-20/23-6 기출) -->
      <text x="342" y="23" font-size="12" font-weight="700" fill="#0f172a">② 삼투압 그래프 (π/cg = RT(1/M + Bcg))</text>
      <line x1="365" y1="172" x2="615" y2="172" stroke="#334155" stroke-width="1.8"/>
      <line x1="365" y1="172" x2="365" y2="38" stroke="#334155" stroke-width="1.8"/>
      <text x="610" y="188" font-size="10" text-anchor="end" fill="#475569">농도 (cg)</text>
      <text x="342" y="54" font-size="10" fill="#334155">π/cg</text>
      <!-- y-intercept -->
      <circle cx="365" cy="118" r="4" fill="#dc2626"/>
      <text x="372" y="136" font-size="10" font-weight="700" fill="#dc2626">y절편 = RT/M (분자량 M 측정)</text>
      <!-- Slope > 0 -->
      <line x1="365" y1="118" x2="585" y2="54" stroke="#2563eb" stroke-width="2.5"/>
      <text x="512" y="58" font-size="10" font-weight="700" fill="#1d4ed8">이온성 미셀 (기울기 &gt; 0)</text>
      <!-- Slope = 0 -->
      <line x1="365" y1="118" x2="585" y2="118" stroke="#16a34a" stroke-width="2.5"/>
      <text x="485" y="111" font-size="10" font-weight="700" fill="#15803d">2B=0 : 비이온 · 양성이온</text>
    </svg>`
  },
  {
    id: "fig_21_liposome",
    ch: 21,
    match: ["리포좀", "리포솜"],
    title: "리포좀(Liposome) 단면 구조 & 약물 봉입 위치 (19-31=21-22 기출)",
    caption: "인지질 이중층(친수성 머리 바깥/안쪽, 소수성 꼬리 중앙) → 내부 수상 공간 = 친수성 약물, 지질 이중층 내부 = 소수성 약물.",
    svg: `<svg viewBox="0 0 640 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="리포좀 약물 봉입 위치 도식">
      <rect width="640" height="185" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
      <text x="20" y="23" font-size="13" font-weight="700" fill="#0f172a">리포좀(Liposome) 단면 구조 &amp; 친수성/소수성 약물 위치</text>
      <!-- Outer lipid bilayer -->
      <circle cx="170" cy="105" r="68" fill="#fef3c7" stroke="#2563eb" stroke-width="5"/>
      <!-- Inner aqueous core -->
      <circle cx="170" cy="105" r="42" fill="#dbeafe" stroke="#2563eb" stroke-width="4"/>
      <!-- Hydrophilic drugs inside core -->
      <circle cx="158" cy="96" r="5" fill="#1d4ed8"/><circle cx="182" cy="100" r="5" fill="#1d4ed8"/><circle cx="168" cy="118" r="5" fill="#1d4ed8"/>
      <!-- Hydrophobic drugs inside bilayer -->
      <rect x="111" y="98" width="12" height="8" rx="3" fill="#dc2626"/>
      <rect x="218" y="96" width="12" height="8" rx="3" fill="#dc2626"/>
      <rect x="164" y="45" width="12" height="8" rx="3" fill="#dc2626"/>
      <!-- Callouts -->
      <line x1="184" y1="100" x2="295" y2="75" stroke="#1d4ed8" stroke-width="1.5"/>
      <rect x="295" y="54" width="320" height="44" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
      <text x="308" y="73" font-size="12" font-weight="700" fill="#1e40af">🔵 내부 수상 공간 (Aqueous Core)</text>
      <text x="308" y="90" font-size="11" fill="#334155">친수성(수용성) 약물 봉입</text>

      <line x1="230" y1="100" x2="295" y2="132" stroke="#dc2626" stroke-width="1.5"/>
      <rect x="295" y="110" width="320" height="52" rx="8" fill="#fef2f2" stroke="#fca5a5"/>
      <text x="308" y="130" font-size="12" font-weight="700" fill="#b91c1c">🟥 인지질 이중층 (Lipid Bilayer)</text>
      <text x="308" y="147" font-size="11" fill="#334155">소수성(지용성) 약물 봉입 · 콜레스테롤로 막 안정화</text>
    </svg>`
  },
  {
    id: "fig_22_flow",
    ch: 22,
    match: ["유동성", "안식각", "압축지수", "분말용적"],
    title: "분말 안식각(θ) & 유동성 판정 기준 (★ 9개년 족보)",
    caption: "tan θ = 마찰계수. 안식각이 작을수록(≤30°), Carr 지수(CI ≤15%), Hausner 비(HR ≤1.18)가 작을수록 유동성 우수. 습기·거친 표면·납작 입자는 유동성 저하.",
    svg: `<svg viewBox="0 0 640 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="안식각과 유동성 도식">
      <rect width="640" height="190" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
      <text x="20" y="23" font-size="13" font-weight="700" fill="#0f172a">안식각(Angle of Repose, θ)과 유동성 비교</text>
      <!-- Low angle cone (Good flow) -->
      <polygon points="30,152 135,108 240,152" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <line x1="20" y1="152" x2="255" y2="152" stroke="#334155" stroke-width="2"/>
      <path d="M62,152 A32,32 0 0,0 59,140" fill="none" stroke="#15803d" stroke-width="2"/>
      <text x="72" y="146" font-size="11" font-weight="700" fill="#15803d">θ 작음 (≤30°)</text>
      <text x="135" y="172" font-size="11" font-weight="700" text-anchor="middle" fill="#15803d">유동성 우수 (구형·건조·미분 제거)</text>
      <!-- High angle cone (Poor flow) -->
      <polygon points="300,152 365,56 430,152" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
      <line x1="285" y1="152" x2="445" y2="152" stroke="#334155" stroke-width="2"/>
      <text x="365" y="138" font-size="11" font-weight="700" text-anchor="middle" fill="#b91c1c">θ 큼 (&gt;45°)</text>
      <text x="365" y="172" font-size="11" font-weight="700" text-anchor="middle" fill="#b91c1c">유동성 불량 (습기·거침·납작)</text>
      <!-- Formula Box -->
      <rect x="458" y="42" width="166" height="132" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="470" y="63" font-size="11" font-weight="700" fill="#0f172a">유동성 3대 지표</text>
      <text x="470" y="85" font-size="11" fill="#1d4ed8">tan θ = 마찰계수</text>
      <text x="470" y="108" font-size="10" fill="#334155">CI = 100(ρtap−ρbulk)/ρtap</text>
      <text x="470" y="123" font-size="10" fill="#15803d">  (≤15% 우수)</text>
      <text x="470" y="145" font-size="10" fill="#334155">HR = ρtap / ρbulk</text>
      <text x="470" y="160" font-size="10" fill="#15803d">  (≤1.18 우수)</text>
    </svg>`
  },
  {
    id: "fig_23_release",
    ch: 23,
    match: ["방출", "지연형", "경구용", "용출"],
    title: "경구용 고형제 방출 양상 비교 (즉시 vs 지연형 vs 서방형)",
    caption: "지연형 방출(Delayed release, 장용정): 복용 직후가 아닌 일정 시간·특정 부위(소장)에서 방출. 서방형(Extended release): 장시간 서서히 방출해 투여 횟수 감소.",
    svg: `<svg viewBox="0 0 640 195" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="방출 양상 비교 그래프">
      <rect width="640" height="195" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
      <text x="20" y="23" font-size="13" font-weight="700" fill="#0f172a">약물 방출량(%) vs 시간 — 즉시 · 지연형 · 서방형 비교</text>
      <line x1="60" y1="165" x2="400" y2="165" stroke="#334155" stroke-width="2"/>
      <line x1="60" y1="165" x2="60" y2="40" stroke="#334155" stroke-width="2"/>
      <text x="395" y="182" font-size="11" font-weight="700" text-anchor="end" fill="#334155">시간 (t)</text>
      <text x="14" y="54" font-size="10" font-weight="700" fill="#334155">방출량</text>
      <!-- Immediate release (blue) -->
      <path d="M60 165 C72 80, 95 52, 130 50 L385 50" fill="none" stroke="#2563eb" stroke-width="3"/>
      <text x="108" y="45" font-size="10" font-weight="700" fill="#1d4ed8">즉시방출</text>
      <!-- Delayed release (red) -->
      <path d="M60 165 L165 165 C180 85, 202 56, 235 54 L385 54" fill="none" stroke="#dc2626" stroke-width="3"/>
      <text x="220" y="76" font-size="10" font-weight="700" fill="#dc2626">지연형 (장용정)</text>
      <!-- Extended release (green) -->
      <path d="M60 165 Q205 112, 385 58" fill="none" stroke="#16a34a" stroke-width="3" stroke-dasharray="6,3"/>
      <text x="302" y="114" font-size="10" font-weight="700" fill="#15803d">서방형 (서서히)</text>
      <!-- Legend Box -->
      <rect x="418" y="42" width="204" height="132" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="430" y="64" font-size="11" font-weight="700" fill="#1d4ed8">■ 즉시방출 (IR)</text>
      <text x="430" y="79" font-size="10" fill="#334155">복용 직후 빠르게 붕해·용출</text>
      <text x="430" y="104" font-size="11" font-weight="700" fill="#dc2626">■ 지연형 방출 (DR · 22-21)</text>
      <text x="430" y="119" font-size="10" fill="#334155">위산 회피, 소장에서 뒤늦게 방출</text>
      <text x="430" y="144" font-size="11" font-weight="700" fill="#15803d">■ 서방형 방출 (ER/SR)</text>
      <text x="430" y="159" font-size="10" fill="#334155">장시간 일정 방출, 복용 횟수↓</text>
    </svg>`
  },
  {
    id: "fig_23_mech",
    ch: 23,
    match: ["압축성", "기계적 성질", "탄성", "메짐성"],
    title: "기계적 성질: 탄성 · 가소성 · 메짐성 응력–변형률 곡선",
    caption: "압력을 주었을 때 원상복구=탄성(Elastic), 영구 변형 유지=가소성(Plastic, 타정에 유리), 부서짐=메짐성(Brittle). 모두 물리적 성질이 아닌 기계적 성질!",
    svg: `<svg viewBox="0 0 640 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="탄성 가소성 메짐성 응력 변형률 그래프">
      <rect width="640" height="190" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
      <text x="20" y="23" font-size="13" font-weight="700" fill="#0f172a">기계적 성질 3종: 탄성(Elastic) · 가소성(Plastic) · 메짐성(Brittle)</text>
      <line x1="60" y1="160" x2="365" y2="160" stroke="#334155" stroke-width="2"/>
      <line x1="60" y1="160" x2="60" y2="40" stroke="#334155" stroke-width="2"/>
      <text x="360" y="176" font-size="10" font-weight="700" text-anchor="end" fill="#334155">변형률 (Strain)</text>
      <text x="14" y="54" font-size="10" font-weight="700" fill="#334155">응력</text>
      <!-- Brittle: steep line then sudden break -->
      <polyline points="60,160 112,56" fill="none" stroke="#dc2626" stroke-width="3"/>
      <text x="118" y="56" font-size="11" font-weight="700" fill="#dc2626">✕ 메짐성 (파쇄)</text>
      <!-- Elastic + Plastic -->
      <path d="M60 160 L132 82 L290 76 L332 94" fill="none" stroke="#16a34a" stroke-width="3"/>
      <line x1="132" y1="160" x2="132" y2="82" stroke="#2563eb" stroke-dasharray="4,3"/>
      <text x="96" y="138" font-size="10" font-weight="700" text-anchor="middle" fill="#1d4ed8">탄성 구간</text>
      <text x="220" y="68" font-size="11" font-weight="700" text-anchor="middle" fill="#15803d">가소성 구간 (영구 변형 → 정제 형성)</text>
      <!-- Summary -->
      <rect x="388" y="42" width="234" height="128" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="402" y="64" font-size="11" font-weight="700" fill="#0f172a">시험 함정 (18-28 · 17-17 기출)</text>
      <text x="402" y="86" font-size="11" fill="#334155">• 탄성·가소성·메짐성·압축성</text>
      <text x="402" y="102" font-size="11" font-weight="700" fill="#1d4ed8">  → 전부 기계적 성질!</text>
      <text x="402" y="126" font-size="11" fill="#334155">• 녹는점·흡습성·용해도·pKa</text>
      <text x="402" y="142" font-size="11" font-weight="700" fill="#15803d">  → 물리적 성질</text>
      <text x="402" y="160" font-size="11" fill="#334155">• 막투과도·분배계수 → 생물학적</text>
    </svg>`
  }
];
