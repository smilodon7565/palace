// 해부생리학2 — 단락별 라벨 그림 (직접 작성한 단순화 도식)
// ANAT_FIGS[주제id][단락번호] = { title, h, art(SVG 조각), labels: [[번호, 줄(t|b|l|r), 한글, 영어, 연상, 보조, 점x, 점y, {stack, x, y}]], cap: [문단] }
window.ANAT_FIGS = window.ANAT_FIGS || {};
Object.assign(window.ANAT_FIGS, {
  "17-6": {
    3: {
      title: "벽세포의 앞문과 뒷문", h: 470,
      art: `
        <rect x="20" y="100" width="170" height="260" rx="10" fill="#fef9c3"/>
        <text x="105" y="124" text-anchor="middle" font-size="14" fill="#713f12">위 안(내강)</text>
        <text x="96" y="262" text-anchor="middle" font-size="30" font-weight="800" fill="#be123c">HCl</text>
        <rect x="470" y="100" width="190" height="260" rx="10" fill="#fee2e2"/>
        <text x="565" y="124" text-anchor="middle" font-size="14" fill="#7f1d1d">조직액·혈액 쪽</text>
        <path d="M485 320H645" stroke="#fca5a5" stroke-width="26" stroke-linecap="round"/>
        <text x="565" y="325" text-anchor="middle" font-size="13" fill="#7f1d1d">모세혈관</text>
        <text x="600" y="210" text-anchor="middle" font-size="26">🌊</text>
        <rect x="200" y="100" width="260" height="260" rx="30" fill="#fce7f3" stroke="#be185d" stroke-width="3"/>
        <text x="330" y="186" text-anchor="middle" font-size="24">🏭</text>
        <text x="330" y="214" text-anchor="middle" font-size="14" fill="#831843">CO₂ + H₂O</text>
        <text x="330" y="234" text-anchor="middle" font-size="14" fill="#831843">→ H⁺ + HCO₃⁻</text>
        <circle cx="200" cy="170" r="14" fill="#be123c"/><circle cx="200" cy="300" r="10" fill="#15803d"/><circle cx="460" cy="237" r="14" fill="#1d4ed8"/>
        <path d="M232 160H164" stroke="#be123c" stroke-width="2.5" marker-end="url(#ARR_red)"/><text x="160" y="152" font-size="14" font-weight="700" fill="#be123c" text-anchor="end">H⁺</text>
        <path d="M164 184H232" stroke="#334155" stroke-width="2.5" marker-end="url(#ARR_dark)"/><text x="160" y="200" font-size="14" font-weight="700" fill="#334155" text-anchor="end">K⁺</text>
        <path d="M232 300H164" stroke="#15803d" stroke-width="2.5" marker-end="url(#ARR_green)"/><text x="160" y="296" font-size="14" font-weight="700" fill="#15803d" text-anchor="end">Cl⁻</text>
        <path d="M428 226H508" stroke="#1d4ed8" stroke-width="2.5" marker-end="url(#ARR_blue)"/><text x="512" y="222" font-size="14" font-weight="700" fill="#1d4ed8">HCO₃⁻</text>
        <path d="M508 250H428" stroke="#15803d" stroke-width="2.5" marker-end="url(#ARR_green)"/><text x="512" y="262" font-size="14" font-weight="700" fill="#15803d">Cl⁻</text>
        <path d="M424 252C380 280 300 300 236 300" stroke="#15803d" stroke-width="1.6" stroke-dasharray="4 4" fill="none"/>`,
      labels: [
        [1, "t", "내강막", "apical", "위 안을 보는 앞문", "", 200, 112],
        [2, "t", "양성자 펌프", "H⁺/K⁺-ATPase", "H⁺ 내보내고 K⁺ 들임", "", 200, 170],
        [3, "t", "탄산탈수효소", "CA", "carbonic anhydrase", "", 330, 196],
        [4, "b", "기저외측막", "basolateral", "혈액 쪽 뒷문", "", 460, 340],
        [5, "b", "교환체", "Cl⁻/HCO₃⁻", "HCO₃⁻는 혈액으로", "", 460, 237],
        [6, "b", "알칼리 조수", "alkaline tide", "식후 혈액에 HCO₃⁻ 밀물", "", 600, 200]
      ],
      cap: ["<b>앞문(위 안)</b>으로는 H⁺와 Cl⁻가 나가 HCl이 되고, <b>뒷문(혈액)</b>으로는 HCO₃⁻가 나가 식후 '알칼리 밀물'이 된다. 펌프 이름 순서대로 <b>H⁺가 나가고 K⁺가 들어온다</b>."]
    }
  },
  "18-1": {
    2: {
      title: "배고픔 편지와 배부름 편지", h: 460,
      art: `
        <circle cx="340" cy="160" r="62" fill="#ede9fe" stroke="#7e22ce" stroke-width="3"/>
        <text x="340" y="130" text-anchor="middle" font-size="13" fill="#581c87">뇌</text>
        <ellipse cx="340" cy="184" rx="26" ry="13" fill="#c4b5fd"/>
        <path d="M324 192Q340 176 356 192" stroke="#6b21a8" stroke-width="3" fill="none"/>
        <text x="408" y="160" font-size="13" fill="#6b21a8">NPY: "Why 배고파?"</text>
        <ellipse cx="160" cy="320" rx="58" ry="34" fill="#fecdd3" stroke="#9f1239" stroke-width="2.5"/>
        <text x="160" y="326" text-anchor="middle" font-size="15" fill="#9f1239">위 😫</text>
        <ellipse cx="340" cy="340" rx="64" ry="20" fill="#fed7aa" stroke="#c2410c" stroke-width="2"/>
        <text x="340" y="345" text-anchor="middle" font-size="13" fill="#9a3412">췌장 β세포</text>
        <g fill="#fde68a" stroke="#ca8a04" stroke-width="1.5"><circle cx="500" cy="310" r="20"/><circle cx="536" cy="304" r="20"/><circle cx="518" cy="336" r="20"/><circle cx="552" cy="336" r="18"/></g>
        <text x="526" y="374" text-anchor="middle" font-size="13" fill="#854d0e">지방조직</text>
        <path d="M196 292C230 240 270 210 312 196" stroke="#be123c" stroke-width="3" fill="none" marker-end="url(#ARR_red)"/>
        <text x="214" y="236" font-size="14" font-weight="700" fill="#be123c">그렐린 ↑배고픔</text>
        <path d="M492 288C460 240 420 210 368 196" stroke="#1d4ed8" stroke-width="3" fill="none" marker-end="url(#ARR_blue)"/>
        <text x="440" y="236" font-size="14" font-weight="700" fill="#1d4ed8">렙틴 ↓그만</text>
        <path d="M340 318V214" stroke="#b45309" stroke-width="2.5" stroke-dasharray="6 4" marker-end="url(#ARR_amber)"/>
        <text x="348" y="268" font-size="13" fill="#b45309">인슐린</text>`,
      labels: [
        [1, "t", "시상하부", "hypothalamus", "시상(thalamus)의 아래층", "", 316, 176],
        [2, "t", "궁상핵 · NPY", "arcuate nucleus", "활(arc) 모양 핵 · 배고픔 신호", "", 352, 188],
        [3, "b", "그렐린", "ghrelin", "빈 위가 '그르렁'", "", 160, 320],
        [4, "b", "인슐린", "insulin", "췌장 섬(insula) β세포", "", 340, 340],
        [5, "b", "렙틴", "leptin", "leptos = 날씬 → 그만 먹어", "", 526, 320]
      ],
      cap: ["<b>위(그렐린)</b>는 NPY를 깨우고, <b>지방(렙틴)</b>은 NPY를 재운다. 둘 다 <b>혈액</b>을 타고 오는 호르몬이고, NPY는 <b>뇌 안</b>의 신호다."]
    },
    3: {
      title: "지방을 싣는 배 네 척", h: 430,
      art: `
        <rect x="24" y="130" width="100" height="56" rx="12" fill="#fef3c7" stroke="#b45309"/><text x="74" y="164" text-anchor="middle" font-size="15">소장 🍽️</text>
        <path d="M30 262C40 236 110 230 124 252C132 270 116 300 74 300C40 300 24 286 30 262Z" fill="#d6a77a" stroke="#92400e"/><text x="76" y="276" text-anchor="middle" font-size="15" fill="#451a03">간</text>
        <rect x="470" y="300" width="180" height="52" rx="10" fill="#e0f2fe" stroke="#0369a1"/><text x="560" y="331" text-anchor="middle" font-size="14" fill="#075985">몸 세포들 🏠</text>
        <circle cx="236" cy="158" r="50" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/><text x="236" y="166" text-anchor="middle" font-size="22" font-weight="800" fill="#b45309">TG</text>
        <circle cx="236" cy="290" r="34" fill="#fde68a" stroke="#b45309" stroke-width="2.5"/><text x="236" y="296" text-anchor="middle" font-size="16" font-weight="800" fill="#92400e">TG</text>
        <circle cx="400" cy="292" r="22" fill="#fdba74" stroke="#c2410c" stroke-width="2.5"/><text x="400" y="297" text-anchor="middle" font-size="11" font-weight="700" fill="#7c2d12">Chol</text>
        <circle cx="560" cy="210" r="14" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2.5"/>
        <path d="M126 158H180" stroke="#b45309" stroke-width="2.5" marker-end="url(#ARR_amber)"/>
        <path d="M126 284H196" stroke="#b45309" stroke-width="2.5" marker-end="url(#ARR_amber)"/>
        <path d="M272 292H372" stroke="#c2410c" stroke-width="2.5" marker-end="url(#ARR_amber)"/><text x="322" y="282" text-anchor="middle" font-size="12" fill="#9a3412">TG 내리면</text>
        <path d="M424 300C440 318 452 322 466 324" stroke="#c2410c" stroke-width="2.5" fill="none" marker-end="url(#ARR_amber)"/>
        <path d="M548 222C520 260 500 290 500 296" stroke="#1d4ed8" stroke-width="0" fill="none"/>
        <path d="M600 296C620 250 600 222 578 214" stroke="#1d4ed8" stroke-width="2" stroke-dasharray="5 4" fill="none" marker-end="url(#ARR_blue)"/>
        <path d="M546 216C470 230 300 230 130 266" stroke="#1d4ed8" stroke-width="2.5" fill="none" marker-end="url(#ARR_blue)"/><text x="360" y="222" text-anchor="middle" font-size="12" fill="#1d4ed8">콜레스테롤을 간으로 귀가</text>`,
      labels: [
        [1, "t", "킬로미크론", "chylomicron", "가장 크고 가벼움 · 식사 TG", "", 236, 112],
        [2, "t", "HDL", "high density", "H = Home · 가장 작고 무거움", "", 560, 200],
        [3, "b", "VLDL", "very low density", "간에서 만든 TG 배", "", 236, 320],
        [4, "b", "LDL", "low density", "L = Lay down · 세포에 Chol", "", 400, 312]
      ],
      cap: ["<b>클수록 가볍다</b>(TG가 많음) → 킬로미크론. <b>작을수록 무겁다</b>(단백질이 많음) → HDL. 소장 배는 킬로미크론, 간 배는 VLDL."]
    }
  },
  "17-2": {
    1: {
      title: "간소엽 벌집: 피는 안으로, 담즙은 밖으로", h: 480,
      art: `
        <polygon points="470,240 405,127 275,127 210,240 275,353 405,353" fill="#fde7d4" stroke="#92400e" stroke-width="3"/>
        <g stroke="#fca5a5" stroke-width="2" stroke-dasharray="3 4"><path d="M340 240L470 240M340 240L405 127M340 240L275 127M340 240L210 240M340 240L275 353M340 240L405 353"/></g>
        <path d="M397 141L366 195" stroke="#be123c" stroke-width="3.5" marker-end="url(#ARR_red)"/>
        <path d="M226 240H288" stroke="#be123c" stroke-width="3.5" marker-end="url(#ARR_red)"/>
        <path d="M397 339L366 285" stroke="#be123c" stroke-width="3.5" marker-end="url(#ARR_red)"/>
        <path d="M324 212L288 150" stroke="#15803d" stroke-width="3.5" marker-end="url(#ARR_green)"/>
        <path d="M372 240H444" stroke="#15803d" stroke-width="3.5" marker-end="url(#ARR_green)"/>
        <path d="M324 268L288 330" stroke="#15803d" stroke-width="3.5" marker-end="url(#ARR_green)"/>
        <circle cx="340" cy="240" r="18" fill="#1e3a8a"/><text x="340" y="245" text-anchor="middle" font-size="13">🏭</text>
        <g id="triad">
          <circle cx="463" cy="240" r="7" fill="#7c3aed"/><circle cx="476" cy="234" r="4.5" fill="#dc2626"/><circle cx="476" cy="247" r="4.5" fill="#16a34a"/>
          <circle cx="398" cy="127" r="7" fill="#7c3aed"/><circle cx="411" cy="121" r="4.5" fill="#dc2626"/><circle cx="411" cy="134" r="4.5" fill="#16a34a"/>
          <circle cx="268" cy="127" r="7" fill="#7c3aed"/><circle cx="281" cy="121" r="4.5" fill="#dc2626"/><circle cx="281" cy="134" r="4.5" fill="#16a34a"/>
          <circle cx="203" cy="240" r="7" fill="#7c3aed"/><circle cx="216" cy="234" r="4.5" fill="#dc2626"/><circle cx="216" cy="247" r="4.5" fill="#16a34a"/>
          <circle cx="268" cy="353" r="7" fill="#7c3aed"/><circle cx="281" cy="347" r="4.5" fill="#dc2626"/><circle cx="281" cy="360" r="4.5" fill="#16a34a"/>
          <circle cx="398" cy="353" r="7" fill="#7c3aed"/><circle cx="411" cy="347" r="4.5" fill="#dc2626"/><circle cx="411" cy="360" r="4.5" fill="#16a34a"/>
        </g>
        <text x="236" y="206" font-size="12" font-weight="700" fill="#b45309">zone 1 산소↑</text>
        <text x="340" y="282" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">zone 3 산소↓</text>
        <g font-size="12"><text x="520" y="150" fill="#be123c">━ 피: 모서리 → 중심</text><text x="520" y="170" fill="#15803d">━ 담즙: 중심 → 모서리</text></g>`,
      labels: [
        [1, "t", "간문맥", "portal vein", "porta = 문 · 영양 혈액 입구", "", 398, 127],
        [2, "t", "간동맥", "hepatic artery", "산소 혈액", "", 281, 121],
        [3, "t", "담관", "bile duct", "담즙 출구 · 모서리 세 관 = 간 삼조", "", 476, 247],
        [4, "b", "동모양혈관", "sinusoid", "sinus(굴) 골목 · 두 피가 섞임", "", 304, 240],
        [5, "b", "중심정맥", "central vein", "가운데 굴뚝", "", 352, 252],
        [6, "b", "1구역 · 3구역", "zones", "문 앞 산소↑ · 중심 산소↓", "", 252, 210]
      ],
      cap: ["모서리마다 <b>삼총사</b>(보라 간문맥 · 빨강 간동맥 · 초록 담관). <b>피는 모서리 → 가운데 굴뚝</b>, <b>담즙은 가운데 쪽 → 모서리 담관</b>으로 서로 반대로 달린다."]
    },
    4: {
      title: "담즙과 췌장액이 십이지장에 모이는 길", h: 530,
      art: `
        <path d="M60 150C60 100 160 92 260 98C340 102 390 120 380 160C370 196 300 206 250 204C170 202 60 200 60 150Z" fill="#d6a77a" stroke="#92400e" stroke-width="2.5"/>
        <text x="110" y="156" font-size="16" fill="#451a03">간 🏭</text>
        <path d="M230 200L250 250M270 200L250 250" stroke="#16a34a" stroke-width="5" stroke-linecap="round"/>
        <path d="M150 262C150 236 196 236 206 256C214 274 206 316 176 326C150 334 140 300 150 262Z" fill="#bbf7d0" stroke="#15803d" stroke-width="2.5"/>
        <text x="174" y="292" text-anchor="middle" font-size="18">🛢️</text>
        <path d="M204 258C222 252 238 252 250 250" stroke="#16a34a" stroke-width="5" fill="none" stroke-linecap="round"/>
        <path d="M250 250L284 368" stroke="#16a34a" stroke-width="6" stroke-linecap="round"/>
        <path d="M340 300C230 296 220 440 340 440" stroke="#fde047" stroke-width="30" fill="none" stroke-linecap="round"/>
        <path d="M300 340Q460 300 630 336Q470 390 300 404Z" fill="#fed7aa" stroke="#c2410c" stroke-width="2.5"/>
        <path d="M610 344Q460 350 292 368" stroke="#b45309" stroke-width="3" stroke-dasharray="7 4" fill="none" marker-end="url(#ARR_amber)"/>
        <text x="470" y="330" font-size="14" fill="#9a3412">췌장 🍇</text>
        <text x="236" y="392" font-size="13" fill="#713f12">✌️</text>`,
      labels: [
        [1, "t", "간", "liver (hepar)", "담즙 공장", "", 250, 150],
        [2, "t", "총담관", "common bile duct", "담즙이 내려가는 관", "", 268, 310],
        [3, "t", "췌장", "pancreas", "pan + kreas = 온통 살", "", 500, 344],
        [4, "b", "담낭", "gallbladder", "담즙 탱크 · CCK가 짬", "", 168, 312],
        [5, "b", "십이지장", "duodenum", "CCK·세크레틴이 나오는 곳", "", 262, 372],
        [6, "b", "췌관", "pancreatic duct", "췌장액이 흐르는 길", "", 450, 352]
      ],
      cap: ["간이 만든 담즙은 <b>담낭 탱크</b>에 모였다가, 지방이 오면 <b>CCK</b>가 탱크를 짜서 <b>총담관 → 십이지장</b>으로. 췌장액도 <b>췌관</b>을 따라 같은 자리로 들어온다."]
    }
  },
  "17-4": {
    1: {
      title: "포도송이·소방관·섬", h: 450,
      art: `
        <g fill="#fdba74" stroke="#c2410c" stroke-width="2">
          <circle cx="160" cy="200" r="26"/><circle cx="200" cy="176" r="26"/><circle cx="148" cy="248" r="26"/><circle cx="186" cy="272" r="26"/><circle cx="226" cy="218" r="26"/><circle cx="200" cy="226" r="20"/>
        </g>
        <g fill="#7c2d12"><circle cx="160" cy="196" r="3"/><circle cx="200" cy="170" r="3"/><circle cx="150" cy="244" r="3"/><circle cx="188" cy="268" r="3"/><circle cx="226" cy="214" r="3"/></g>
        <text x="120" y="152" font-size="24">🍇</text>
        <path d="M240 236H570" stroke="#bfdbfe" stroke-width="22" stroke-linecap="round"/>
        <g fill="#60a5fa"><rect x="300" y="220" width="14" height="8"/><rect x="340" y="220" width="14" height="8"/><rect x="380" y="220" width="14" height="8"/><rect x="300" y="244" width="14" height="8"/><rect x="340" y="244" width="14" height="8"/><rect x="380" y="244" width="14" height="8"/></g>
        <text x="360" y="208" text-anchor="middle" font-size="20">🧯</text>
        <path d="M430 236H600" stroke="#1d4ed8" stroke-width="2.5" marker-end="url(#ARR_blue)"/>
        <text x="604" y="226" font-size="13" fill="#1e40af">십이지장으로</text><text x="604" y="244" font-size="12" fill="#1e40af">(외분비)</text>
        <circle cx="420" cy="336" r="38" fill="#f5d0fe" stroke="#a21caf" stroke-width="2.5"/><text x="420" y="342" text-anchor="middle" font-size="20">🏝️</text>
        <path d="M300 392H620" stroke="#fca5a5" stroke-width="16" stroke-linecap="round"/><text x="560" y="396" font-size="12" fill="#7f1d1d">혈액</text>
        <path d="M444 366L470 386" stroke="#a21caf" stroke-width="2.5" marker-end="url(#ARR_purple)"/><text x="478" y="358" font-size="13" fill="#86198f">인슐린 → 혈액 (내분비)</text>`,
      labels: [
        [1, "t", "선방세포", "acinar cell", "포도송이 · 효소를 칼집째", "", 186, 196],
        [2, "t", "관세포", "duct cell", "중탄산 소방관 ← 세크레틴", "", 360, 232],
        [3, "t", "췌관", "pancreatic duct", "췌장(이자)의 관 → 십이지장 = 외분비", "", 520, 236],
        [4, "b", "랑게르한스섬", "islet of Langerhans", "β세포 → 인슐린은 혈액으로", "", 400, 352]
      ],
      cap: ["<b>관을 타고 장으로</b> = 외분비(선방세포 효소 + 관세포 중탄산). <b>관 없이 혈액으로</b> = 내분비(섬의 β세포 인슐린)."]
    }
  },
  "17-1": {
    2: {
      title: "장세포의 당 출입문", h: 470,
      art: `
        <rect x="20" y="100" width="170" height="260" rx="10" fill="#fef9c3"/>
        <text x="105" y="124" text-anchor="middle" font-size="14" fill="#713f12">장 안(내강)</text>
        <text x="70" y="168" font-size="22">🍬</text><text x="104" y="168" font-size="22">🥛</text><text x="74" y="290" font-size="22">🍎</text>
        <g fill="#f9a8d4"><rect x="186" y="110" width="14" height="6"/><rect x="186" y="130" width="14" height="6"/><rect x="186" y="200" width="14" height="6"/><rect x="186" y="220" width="14" height="6"/><rect x="186" y="240" width="14" height="6"/><rect x="186" y="320" width="14" height="6"/><rect x="186" y="340" width="14" height="6"/></g>
        <rect x="200" y="100" width="250" height="260" rx="24" fill="#fce7f3" stroke="#be185d" stroke-width="3"/>
        <text x="325" y="230" text-anchor="middle" font-size="14" fill="#831843">장세포 (흡수세포)</text>
        <circle cx="200" cy="160" r="14" fill="#be123c"/><circle cx="200" cy="282" r="12" fill="#ea580c"/>
        <circle cx="450" cy="215" r="14" fill="#1d4ed8"/><circle cx="450" cy="320" r="10" fill="#475569"/>
        <path d="M150 152H230" stroke="#be123c" stroke-width="2.5" marker-end="url(#ARR_red)"/><text x="236" y="146" font-size="12" fill="#be123c">포도당·갈락토스 + Na⁺</text>
        <path d="M150 282H230" stroke="#ea580c" stroke-width="2.5" marker-end="url(#ARR_amber)"/><text x="236" y="276" font-size="12" fill="#c2410c">과당 혼자</text>
        <path d="M420 215H520" stroke="#1d4ed8" stroke-width="2.5" marker-end="url(#ARR_blue)"/><text x="330" y="196" font-size="12" fill="#1d4ed8">세 당 모두 →</text>
        <text x="470" y="334" font-size="11" fill="#334155">Na⁺/K⁺ 펌프</text>
        <rect x="470" y="100" width="190" height="260" rx="10" fill="#fee2e2"/>
        <path d="M570 120V340" stroke="#fca5a5" stroke-width="26" stroke-linecap="round"/>
        <path d="M570 300V350" stroke="#be123c" stroke-width="2.5" marker-end="url(#ARR_red)"/>
        <text x="610" y="150" font-size="13" fill="#7f1d1d">모세혈관</text>`,
      labels: [
        [1, "t", "SGLT1", "sodium-glucose", "S = Sodium · Na⁺와 함께 앞문 = 공동수송", "", 200, 160],
        [2, "t", "GLUT2", "basolateral", "두 번째(뒷)문 · 세 당 모두", "", 450, 215],
        [3, "b", "GLUT5", "fructose", "과일(과당) 전용 앞문 = 촉진확산", "", 200, 282],
        [4, "b", "간문맥", "hepatic portal vein", "흡수된 당 → 간으로", "", 570, 330]
      ],
      cap: ["<b>앞문</b>: 포도당·갈락토스 = SGLT1(Na⁺와 함께), 과당 = GLUT5. <b>뒷문</b>: 셋 다 GLUT2. 문제에 GLUT가 나오면 <b>어느 막인지</b>부터 본다."]
    }
  },
  "17-3": {
    1: {
      title: "소화관 벽을 안에서 밖으로", h: 480,
      art: `
        <rect x="200" y="10" width="280" height="50" fill="#fef9c3"/><text x="340" y="42" text-anchor="middle" font-size="14" fill="#713f12">내강 (음식) 🍲</text>
        <path d="M200 74V64Q214 48 228 64Q242 48 256 64Q270 48 284 64Q298 48 312 64Q326 48 340 64Q354 48 368 64Q382 48 396 64Q410 48 424 64Q438 48 452 64Q466 48 480 64V74Z" fill="#fda4af"/>
        <rect x="200" y="74" width="280" height="71" fill="#fecdd3"/>
        <rect x="200" y="145" width="280" height="13" fill="#f87171"/>
        <rect x="200" y="158" width="280" height="92" fill="#fef3c7"/>
        <ellipse cx="440" cy="140" rx="30" ry="42" fill="#c4b5fd" stroke="#7c3aed" stroke-width="2"/><text x="440" y="146" text-anchor="middle" font-size="16">🔥</text>
        <circle cx="300" cy="186" r="8" fill="#ef4444"/><circle cx="324" cy="190" r="7" fill="#3b82f6"/>
        <path d="M222 214C260 204 300 222 340 210S420 200 470 214" stroke="#ca8a04" stroke-width="2.5" fill="none"/>
        <g fill="#a16207"><circle cx="262" cy="208" r="5"/><circle cx="360" cy="207" r="5"/><circle cx="440" cy="206" r="5"/></g>
        <rect x="200" y="250" width="280" height="62" fill="#fca5a5"/>
        <g stroke="#ef4444" stroke-width="1.5"><path d="M214 254V308M232 254V308M250 254V308M268 254V308M286 254V308M304 254V308M322 254V308M340 254V308M358 254V308M376 254V308M394 254V308M412 254V308M430 254V308M448 254V308M466 254V308"/></g>
        <rect x="200" y="312" width="280" height="10" fill="#fef3c7"/>
        <path d="M206 317C240 311 280 323 320 316S400 310 474 318" stroke="#ca8a04" stroke-width="2.5" fill="none"/>
        <g fill="#a16207"><circle cx="250" cy="316" r="5"/><circle cx="330" cy="316" r="5"/><circle cx="420" cy="314" r="5"/></g>
        <rect x="200" y="322" width="280" height="50" fill="#f87171"/>
        <g stroke="#dc2626" stroke-width="1.5"><path d="M204 332H476M204 344H476M204 356H476"/></g>
        <rect x="200" y="372" width="280" height="16" fill="#e0f2fe" stroke="#0369a1"/>
        <text x="340" y="414" text-anchor="middle" font-size="13" fill="#475569">↓ 바깥 (복강)</text>`,
      labels: [
        [1, "l", "점막", "mucosa", "젖은 벽지 (맨 안쪽)", "", 214, 68, { y: 14 }],
        [3, "l", "점막근판", "muscularis mucosae", "점막의 얇은 근육", "", 214, 151, { stack: true, y: 104 }],
        [5, "l", "점막하층", "submucosa", "배선층 · 혈관", "", 214, 200, { stack: true, y: 196 }],
        [7, "l", "바깥근육층", "muscularis externa", "돌림근 + 세로근", "", 214, 300, { stack: true, y: 288 }],
        [9, "l", "장막 / 외막", "serosa / adventitia", "미끈한 바깥 포장 · 복막 없는 식도는 외막", "", 214, 380, { y: 384 }],
        [2, "r", "고유판", "lamina propria", "'자기 층' · GALT 자리", "", 300, 112, { stack: true, y: 14 }],
        [4, "r", "파이어판", "Peyer's patch", "회장의 모닥불 경비", "", 452, 150, { stack: true, y: 104 }],
        [6, "r", "점막하신경총", "submucosal plexus", "Meissner · 분비 비서", "", 360, 207, { stack: true, y: 196 }],
        [8, "r", "근육층신경총", "myenteric plexus", "Auer ≈ outer · 연동", "", 330, 316, { stack: true, y: 288 }]
      ],
      cap: ["안 → 밖: <b>점막(상피·고유판·점막근판) → 점막하층 → 바깥근육층(돌림·세로) → 장막</b>. 신경총 두 개: 점막하층의 <b>마이스너(분비)</b>, 근육 두 겹 사이의 <b>아우어바흐(연동)</b>."]
    }
  },
  "17-7": {
    1: {
      title: "소장 세 구간", h: 450,
      art: `
        <ellipse cx="90" cy="236" rx="58" ry="40" fill="#fecdd3" stroke="#9f1239" stroke-width="2.5"/><text x="86" y="242" text-anchor="middle" font-size="15" fill="#9f1239">위</text>
        <rect x="148" y="218" width="54" height="40" rx="8" fill="#fde047" stroke="#a16207" stroke-width="2"/>
        <rect x="202" y="218" width="180" height="40" fill="#fdba74" stroke="#c2410c" stroke-width="2"/>
        <g stroke="#c2410c" stroke-width="1.5"><path d="M214 220V256M226 220V256M238 220V256M250 220V256M262 220V256M274 220V256M286 220V256M298 220V256M310 220V256M322 220V256M334 220V256M346 220V256M358 220V256M370 220V256"/></g>
        <rect x="382" y="218" width="210" height="40" rx="0" fill="#f9a8d4" stroke="#be185d" stroke-width="2"/>
        <g fill="#a78bfa"><ellipse cx="430" cy="252" rx="12" ry="5"/><ellipse cx="470" cy="252" rx="12" ry="5"/><ellipse cx="510" cy="252" rx="12" ry="5"/><ellipse cx="550" cy="252" rx="12" ry="5"/></g>
        <circle cx="626" cy="238" r="32" fill="#86efac" stroke="#15803d" stroke-width="2.5"/><text x="626" y="244" text-anchor="middle" font-size="13" fill="#14532d">대장</text>
        <path d="M175 160V212" stroke="#15803d" stroke-width="2.5" marker-end="url(#ARR_green)"/><text x="150" y="150" font-size="12" fill="#15803d">담즙·췌장액</text>
        <text x="175" y="206" text-anchor="middle" font-size="16">✌️</text>
        <text x="292" y="206" text-anchor="middle" font-size="18">🏭</text>
        <text x="487" y="206" text-anchor="middle" font-size="18">🌀🔥</text>
        <path d="M575 300C575 284 578 270 585 262" stroke="#be185d" stroke-width="2" fill="none" marker-end="url(#ARR_dark)"/>
        <text x="510" y="314" font-size="12" fill="#9d174d">B12 + 담즙염 회수</text>
        <text x="292" y="290" text-anchor="middle" font-size="12" fill="#9a3412">약 2/5</text><text x="487" y="290" text-anchor="middle" font-size="12" fill="#9d174d">약 3/5</text>`,
      labels: [
        [1, "t", "십이지장", "duodenum", "duo + 10 = 12손가락 · 근위부(위 쪽)", "", 175, 238],
        [2, "t", "공장", "jejunum", "jejunus = 빈 · 흡수 공장", "", 292, 238],
        [3, "t", "회장", "ileum", "돌창자 · 원위부(대장 쪽)", "", 470, 236],
        [4, "b", "회장 말단", "terminal ileum", "B12·담즙염 회수", "", 585, 248],
        [5, "b", "파이어판", "Peyer's patch", "회장의 모닥불 경비", "", 430, 252],
        [6, "b", "맹장", "cecum", "막힌 주머니 · 대장 시작", "", 626, 258]
      ],
      cap: ["<b>십이지장</b>(소화액 합류) → <b>공장</b>(주름·혈관 많아 흡수 활발) → <b>회장</b>(B12·담즙염 회수, 파이어판) → 대장."]
    },
    3: {
      title: "융모와 숨은 골짜기(장샘)의 주민들", h: 560,
      art: `
        <rect x="120" y="300" width="500" height="160" fill="#ffe4e6"/>
        <path d="M120 300H250V150C250 92 410 92 410 150V300H440L452 420C456 446 504 446 508 420L520 300H620" stroke="#be185d" stroke-width="3" fill="none"/>
        <path d="M250 300V150C250 92 410 92 410 150V300Z" fill="#fecdd3"/>
        <path d="M440 300L452 420C456 446 504 446 508 420L520 300Z" fill="#fff1f2"/>
        <path d="M300 290V160C300 130 360 130 360 160V290" stroke="#ef4444" stroke-width="4" fill="none"/>
        <path d="M330 290V150" stroke="#14b8a6" stroke-width="6"/>
        <g fill="#fff" stroke="#be185d" stroke-width="1.5"><path d="M254 190h16v22h-16z"/><path d="M390 226h16v22h-16z"/></g>
        <text x="262" y="205" text-anchor="middle" font-size="12">🍸</text><text x="398" y="241" text-anchor="middle" font-size="12">🍸</text>
        <g fill="#dc2626"><circle cx="470" cy="432" r="5"/><circle cx="484" cy="434" r="5"/><circle cx="496" cy="428" r="5"/></g>
        <g fill="#22c55e"><circle cx="458" cy="398" r="6"/><circle cx="508" cy="398" r="6"/></g>
        <path d="M444 346l12 -8v16z" fill="#eab308"/><g fill="#eab308"><circle cx="438" cy="364" r="2"/><circle cx="432" cy="370" r="2"/></g>
        <text x="330" y="84" text-anchor="middle" font-size="13" fill="#831843">융모 🌿</text>
        <text x="560" y="420" font-size="14">🛡️ 🌱</text>`,
      labels: [
        [1, "t", "흡수세포", "enterocyte", "영양 흡수 농부", "", 252, 170],
        [2, "t", "술잔세포", "goblet cell", "술잔 → 뮤신(점액)", "", 406, 236],
        [3, "r", "장샘", "crypt", "kryptos = 숨은 골짜기", "", 518, 330, { y: 240 }],
        [4, "b", "파네트세포", "Paneth cell", "바닥 경비 · 라이소자임", "", 484, 434],
        [5, "b", "줄기세포", "stem cell", "새 상피세포 공급", "", 508, 398],
        [6, "l", "장내분비세포", "enteroendocrine", "호르몬 우체부", "", 444, 346, { stack: true, y: 320 }]
      ],
      cap: ["융모 겉: <b>흡수세포</b>와 <b>술잔세포</b>. 융모 사이 골짜기(<b>장샘</b>): 바닥의 <b>파네트세포</b>(항균), 그 위 <b>줄기세포</b>(새 세포), 벽의 <b>장내분비세포</b>(호르몬)."]
    }
  },
  "17-5": {
    1: {
      title: "침샘 두 곳과 식도 문", h: 470,
      art: `
        <circle cx="250" cy="160" r="80" fill="#ffedd5" stroke="#9a3412" stroke-width="2.5"/>
        <ellipse cx="332" cy="160" rx="12" ry="24" fill="#fed7aa" stroke="#9a3412" stroke-width="2"/>
        <circle cx="214" cy="132" r="5" fill="#451a03"/>
        <path d="M172 196Q194 208 218 202" stroke="#9a3412" stroke-width="2.5" fill="none"/>
        <ellipse cx="214" cy="214" rx="30" ry="9" fill="#fca5a5"/>
        <ellipse cx="306" cy="172" rx="15" ry="26" fill="#fde68a" stroke="#b45309" stroke-width="2"/>
        <ellipse cx="216" cy="230" rx="18" ry="7" fill="#6ee7b7" stroke="#047857" stroke-width="1.5"/>
        <path d="M232 238V370M268 238V370" stroke="#9a3412" stroke-width="2.5"/>
        <rect x="233" y="240" width="34" height="130" fill="#fecaca"/>
        <path d="M250 260V340" stroke="#be123c" stroke-width="2.5" marker-end="url(#ARR_red)"/>
        <rect x="226" y="364" width="48" height="12" rx="5" fill="#7f1d1d"/>
        <ellipse cx="290" cy="410" rx="64" ry="30" fill="#fecdd3" stroke="#9f1239" stroke-width="2.5"/><text x="300" y="416" text-anchor="middle" font-size="14" fill="#9f1239">위</text>
        <text x="352" y="156" font-size="18">👂</text>`,
      labels: [
        [1, "t", "귀밑샘", "parotid gland", "귀(ot) 옆 · 묽은 침 + 아밀라아제", "", 306, 172],
        [2, "t", "혀밑샘", "sublingual gland", "혀(lingua) 밑 · 점액 침", "", 210, 230],
        [3, "r", "식도", "esophagus", "phag = 먹다 · 연동운동", "", 250, 300, { y: 262 }],
        [4, "r", "아래식도괄약근", "LES", "sphincter = 꽉 묶는 고리", "", 274, 370, { y: 350 }]
      ],
      cap: ["<b>귀 옆</b> = 귀밑샘(묽은 침, 전분 자르는 아밀라아제), <b>혀 밑</b> = 혀밑샘(끈적한 점액 침). 삼킨 음식은 식도 물결을 타고 <b>아래식도괄약근</b>을 지나 위로."]
    },
    2: {
      title: "대장 한 바퀴", h: 540,
      art: `
        <path d="M30 330C80 340 110 360 130 384" stroke="#f9a8d4" stroke-width="22" fill="none" stroke-linecap="round"/>
        <text x="40" y="318" font-size="12" fill="#9d174d">회장에서</text>
        <path d="M150 380V150Q150 118 182 118H500Q532 118 532 150V350C532 400 432 380 402 402L372 432" stroke="#86efac" stroke-width="36" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M372 432L362 468" stroke="#4ade80" stroke-width="30" stroke-linecap="round"/>
        <g stroke="#15803d" stroke-width="2"><path d="M132 200H168M132 260H168M132 320H168M240 100V136M320 100V136M400 100V136M480 100V136M514 200H550M514 270H550"/></g>
        <circle cx="150" cy="404" r="30" fill="#86efac" stroke="#15803d" stroke-width="2.5"/>
        <path d="M138 430C122 446 132 452 114 460" stroke="#86efac" stroke-width="10" fill="none" stroke-linecap="round"/>
        <text x="150" y="410" text-anchor="middle" font-size="15">🚧</text>
        <text x="150" y="262" text-anchor="middle" font-size="18">💧</text>
        <text x="380" y="124" text-anchor="middle" font-size="18">🦠</text>
        <text x="396" y="168" text-anchor="middle" font-size="12" fill="#14532d">발효 · 비타민 K</text>
        <text x="200" y="270" font-size="12" fill="#14532d">물·전해질 회수</text>`,
      labels: [
        [1, "b", "맹장", "cecum", "caecus = 막힌 주머니", "", 168, 404],
        [2, "b", "충수", "appendix", "append = 덧붙은 꼬리", "", 116, 458],
        [3, "t", "대장", "large intestine", "융모 없음 · 물 짜는 탈수기", "", 300, 118],
        [4, "t", "장내세균", "gut microbiota", "발효 + 비타민 K", "", 420, 124],
        [5, "b", "직장", "rectum", "rectus = 곧은창자", "", 366, 450]
      ],
      cap: ["회장 끝 → <b>맹장</b>(막다른 주머니, 꼬리 = <b>충수</b>) → 대장 한 바퀴 → <b>직장</b>. 대장은 <b>융모·윤상주름이 없고</b>, 물과 전해질을 회수한다."]
    },
    3: {
      title: "항문의 두 문", h: 440,
      art: `
        <path d="M280 80V300L310 380M400 80V300L370 380" stroke="#9f1239" stroke-width="3" fill="none"/>
        <path d="M282 80H398V300L370 380H310L282 300Z" fill="#ffe4e6"/>
        <ellipse cx="340" cy="210" rx="34" ry="44" fill="#a16207"/>
        <path d="M296 300L318 372" stroke="#f472b6" stroke-width="14" stroke-linecap="round"/><path d="M384 300L362 372" stroke="#f472b6" stroke-width="14" stroke-linecap="round"/>
        <g fill="#dc2626"><rect x="250" y="320" width="34" height="64" rx="8"/><rect x="396" y="320" width="34" height="64" rx="8"/></g>
        <g stroke="#fecaca" stroke-width="2"><path d="M254 332H280M254 346H280M254 360H280M254 374H280M400 332H426M400 346H426M400 360H426M400 374H426"/></g>
        <text x="324" y="392" font-size="14">🤖</text><text x="440" y="360" font-size="16">🔐</text>
        <path d="M110 170C170 170 220 190 278 200" stroke="#7c3aed" stroke-width="2.5" stroke-dasharray="6 4" fill="none" marker-end="url(#ARR_purple)"/>
        <text x="60" y="160" font-size="13" fill="#6b21a8">천수(S2~S4) 부교감</text>`,
      labels: [
        [1, "t", "직장", "rectum", "늘어나면 배변반사 시작", "", 300, 150],
        [2, "r", "속항문괄약근", "internal anal sphincter", "평활근 · 자동문(반사)", "", 380, 330, { stack: true, y: 190 }],
        [3, "r", "바깥항문괄약근", "external anal sphincter", "골격근 · 내 자물쇠(의지)", "", 430, 350, { stack: true, y: 300 }],
        [4, "l", "배변반사", "defecation reflex", "천수 부교감 → 직장 수축", "", 150, 176, { stack: true, y: 200 }]
      ],
      cap: ["<b>안쪽 문 = 평활근(자동, 반사로 열림)</b>, <b>바깥 문 = 골격근(내 의지로 잠금)</b>. '안은 자동문, 밖은 내 손 자물쇠'."]
    }
  }
});
Object.assign(window.ANAT_FIGS, {
  "20-4": {
    1: {
      title: "콩팥 단면: 껍질과 속살", h: 470,
      art: `
        <path d="M100 214H250" stroke="#dc2626" stroke-width="9" stroke-linecap="round"/>
        <path d="M100 256H246" stroke="#2563eb" stroke-width="9" stroke-linecap="round"/>
        <path d="M330 100C450 100 480 180 470 240C460 300 450 380 330 380C220 380 190 330 220 290C240 265 250 255 250 240C250 225 240 215 220 190C190 150 220 100 330 100Z" fill="#e7b98c" stroke="#92400e" stroke-width="3"/>
        <g fill="#f2a37a" stroke="#c2410c" stroke-width="1.5">
          <path d="M330 128L410 146L300 218Z"/><path d="M440 196L446 268L306 240Z"/><path d="M420 318L356 350L300 262Z"/><path d="M262 120L318 124L286 206Z"/>
        </g>
        <path d="M304 230L272 206L252 228V256L272 272L304 252Z" fill="#fef9c3" stroke="#ca8a04" stroke-width="2"/>
        <path d="M262 262C250 300 236 340 226 420" stroke="#fde047" stroke-width="13" fill="none" stroke-linecap="round"/>
        <text x="380" y="122" font-size="18">🌳</text><text x="356" y="250" font-size="16">🦴</text>
        <text x="560" y="200" font-size="13" fill="#475569">위쪽에 간이 있어</text><text x="560" y="218" font-size="13" fill="#475569">오른쪽 콩팥이</text><text x="560" y="236" font-size="13" fill="#475569">조금 더 아래</text>`,
      labels: [
        [1, "t", "겉질(피질)", "cortex", "나무껍질 · 사구체가 사는 곳", "", 458, 240],
        [2, "t", "속질 · 신장 피라미드", "medulla · renal pyramid", "골수 · 삼각김밥", "", 372, 226],
        [3, "b", "콩팥깔때기", "renal pelvis", "pelvis = 대야 · 소변 깔때기", "", 274, 240],
        [4, "b", "요관", "ureter", "콩팥 → 방광", "", 232, 380],
        [5, "b", "콩팥동맥 · 정맥", "renal artery · vein", "ren = 콩팥", "", 130, 214]
      ],
      cap: ["바깥 <b>겉질(나무껍질)</b>에 사구체, 안쪽 <b>속질(골수)</b>에 삼각김밥 피라미드와 긴 관. 소변은 <b>콩팥깔때기 → 요관</b>으로 나간다."]
    },
    2: {
      title: "네프론 한 바퀴: 피의 길과 여과액의 길", h: 560,
      art: `
        <rect x="20" y="90" width="640" height="160" fill="#fef3e2"/><rect x="20" y="250" width="640" height="225" fill="#fde2e4"/>
        <text x="30" y="110" font-size="13" fill="#92400e">겉질</text><text x="30" y="270" font-size="13" fill="#9f1239">속질</text>
        <path d="M40 152H142" stroke="#dc2626" stroke-width="8" stroke-linecap="round"/>
        <circle cx="175" cy="165" r="22" fill="#fecaca" stroke="#dc2626" stroke-width="3"/>
        <path d="M160 160c10 -14 24 6 14 14s-20 -2 -8 -12 22 8 18 14" stroke="#b91c1c" stroke-width="2" fill="none"/>
        <path d="M150 148A34 34 0 1 1 150 182" stroke="#0369a1" stroke-width="4" fill="none"/>
        <path d="M150 178C190 210 240 200 262 214L268 440" stroke="#b91c1c" stroke-width="4" fill="none"/>
        <path d="M268 440Q276 462 286 440L290 240" stroke="#2563eb" stroke-width="4" fill="none"/>
        <path d="M208 172C240 146 250 200 270 168S300 138 310 180S318 228 314 252V430" stroke="#0369a1" stroke-width="7" fill="none" stroke-linecap="round"/>
        <path d="M314 430Q330 462 346 430V254C346 220 210 220 166 196" stroke="#0369a1" stroke-width="11" fill="none" stroke-linecap="round"/>
        <path d="M166 196C210 236 380 236 420 196S470 150 500 190" stroke="#0369a1" stroke-width="7" fill="none" stroke-linecap="round"/>
        <path d="M500 104V470" stroke="#a16207" stroke-width="14" stroke-linecap="round"/>
        <path d="M500 470V500" stroke="#a16207" stroke-width="2.5" marker-end="url(#ARR_amber)"/>
        <path d="M314 320V370" stroke="#e0f2fe" stroke-width="2" marker-end="url(#ARR_blue)"/>
        <path d="M346 380V330" stroke="#e0f2fe" stroke-width="2" marker-end="url(#ARR_blue)"/>
        <text x="380" y="300" font-size="13" fill="#1e3a8a">↓ 물만 새는 미끄럼틀</text><text x="380" y="320" font-size="13" fill="#1e3a8a">↑ 소금만 퍼내는 계단</text>
        <text x="400" y="470" font-size="12" fill="#713f12">→ 콩팥깔때기</text>`,
      labels: [
        [1, "t", "들세동맥", "afferent", "A = Arrive · 들어오는 길", "", 100, 152],
        [2, "t", "사구체", "glomerulus", "털실 뭉치 = 토리", "", 175, 165],
        [3, "t", "보우만주머니", "Bowman's capsule", "털실을 받치는 컵", "", 209, 150],
        [4, "r", "근위세뇨관", "PCT", "가까운 구불길", "", 290, 150, { stack: true, y: 92 }],
        [5, "r", "원위세뇨관", "DCT", "먼 구불길", "", 450, 168, { stack: true, y: 190 }],
        [9, "r", "집합관", "collecting duct", "모으는 큰 관", "", 500, 360, { stack: true, y: 330 }],
        [6, "b", "날세동맥", "efferent", "E = Exit · 나가는 길", "", 232, 204],
        [7, "b", "헨리고리", "loop of Henle", "U턴 미끄럼틀", "", 330, 452],
        [8, "b", "직혈관", "vasa recta", "곧은(recta) 사다리 혈관", "", 277, 452]
      ],
      cap: ["<b>피</b>: 들세동맥 → 사구체 → 날세동맥 → 직혈관·세관주위모세혈관. <b>여과액</b>: 보우만주머니 → 근위 → 헨리고리 → 원위 → 집합관. 원위세뇨관이 <b>자기 사구체 옆으로 되돌아오는</b> 점을 기억 (→ 토리곁장치)."]
    }
  },
  "20-2": {
    1: {
      title: "줄다리기 55 − 30 − 15 = 10", h: 420,
      art: `
        <rect x="80" y="110" width="520" height="200" rx="20" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>
        <text x="96" y="132" font-size="13" fill="#075985">보우만주머니 공간 🥤</text>
        <rect x="100" y="200" width="480" height="60" rx="30" fill="#fecaca" stroke="#dc2626" stroke-width="3"/>
        <text x="560" y="236" text-anchor="end" font-size="13" fill="#7f1d1d">사구체 모세혈관</text>
        <g fill="#7e22ce"><circle cx="340" cy="230" r="6"/><circle cx="380" cy="240" r="6"/><circle cx="420" cy="226" r="6"/></g>
        <path d="M230 222V150" stroke="#dc2626" stroke-width="5" marker-end="url(#ARR_red)"/><text x="238" y="176" font-size="20" font-weight="800" fill="#dc2626">55 👨</text>
        <path d="M360 150V198" stroke="#7e22ce" stroke-width="5" marker-end="url(#ARR_purple)"/><text x="368" y="176" font-size="20" font-weight="800" fill="#7e22ce">30 👩</text>
        <path d="M480 150V198" stroke="#1d4ed8" stroke-width="5" marker-end="url(#ARR_blue)"/><text x="488" y="176" font-size="20" font-weight="800" fill="#1d4ed8">15</text>
        <text x="340" y="296" text-anchor="middle" font-size="22" font-weight="800" fill="#0f172a">55 − 30 − 15 = 10 mmHg</text>`,
      labels: [
        [1, "t", "사구체 정수압(사구체 혈압)", "glomerular hydrostatic", "55 · 아빠가 밀어냄", "", 230, 186, { stack: true }],
        [2, "t", "혈장 교질삼투압", "oncotic pressure", "30 · 단백질 엄마가 붙잡음", "", 360, 186, { stack: true }],
        [3, "t", "보우만주머니 압력(정수압)", "capsular hydrostatic", "15 · 이미 찬 컵이 막음", "", 480, 186, { stack: true }],
        [4, "b", "순여과압", "net filtration pressure", "남는 힘 10 → 여과", "", 340, 306]
      ],
      cap: ["밀어내는 힘 <b>55</b>(혈압) − 붙잡는 힘 <b>30</b>(혈장 단백질) − 막는 힘 <b>15</b>(주머니 압력) = <b>10</b>. 단백질↓ → 여과↑, 요로 막힘(주머니 압력↑) → 여과↓."]
    },
    3: {
      title: "토리곁장치: 관과 혈관이 만나는 자리", h: 460,
      art: `
        <circle cx="190" cy="236" r="82" fill="#e0f2fe" stroke="#0369a1" stroke-width="3"/>
        <circle cx="190" cy="236" r="58" fill="#fecaca" stroke="#dc2626" stroke-width="3"/>
        <text x="190" y="242" text-anchor="middle" font-size="14" fill="#7f1d1d">사구체</text>
        <path d="M540 110L282 218" stroke="#dc2626" stroke-width="22" stroke-linecap="round"/>
        <path d="M282 252L540 360" stroke="#b91c1c" stroke-width="15" stroke-linecap="round"/>
        <rect x="324" y="110" width="44" height="260" rx="20" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2"/>
        <path d="M346 360V130" stroke="#1d4ed8" stroke-width="2" marker-end="url(#ARR_blue)"/>
        <rect x="326" y="210" width="12" height="56" fill="#1e3a8a"/>
        <g fill="#f0abfc" stroke="#86198f"><circle cx="314" cy="204" r="9"/><circle cx="402" cy="168" r="9"/><circle cx="430" cy="156" r="9"/></g>
        <text x="300" y="300" font-size="18">🧂</text><text x="410" y="140" font-size="16">✂️</text>
        <text x="556" y="104" font-size="12" fill="#7f1d1d">혈액 들어옴</text><text x="556" y="380" font-size="12" fill="#7f1d1d">혈액 나감</text>`,
      labels: [
        [1, "t", "들세동맥", "afferent", "A = Arrive", "", 480, 136],
        [2, "t", "과립세포", "granular cell", "레닌 알갱이 창고 ✂️", "", 402, 168],
        [6, "t", "토리곁장치", "JGA", "juxta = 곁 · 만남 장소", "", 300, 232],
        [3, "r", "치밀반", "macula densa", "빽빽한 점 · NaCl 센서", "", 332, 240, { stack: true, y: 200 }],
        [4, "b", "날세동맥", "efferent", "E = Exit", "", 480, 334],
        [5, "b", "사구체", "glomerulus", "토리(실뭉치)", "", 190, 270]
      ],
      cap: ["되돌아온 관 벽의 <b>치밀반</b>(NaCl 센서)이 맞은편 <b>들세동맥 벽의 과립세포</b>(레닌 창고)와 마주 본다. 이 만남 자리 = <b>토리곁장치(JGA)</b>."]
    },
    4: {
      title: "RAAS 장기 지도", h: 470,
      art: `
        <ellipse cx="300" cy="150" rx="44" ry="58" fill="#fbcfe8" stroke="#be185d" stroke-width="2"/><ellipse cx="400" cy="150" rx="44" ry="58" fill="#fbcfe8" stroke="#be185d" stroke-width="2"/>
        <text x="350" y="104" text-anchor="middle" font-size="13" fill="#9d174d">폐</text>
        <path d="M80 260C80 220 200 210 230 240C250 262 230 300 170 304C110 308 80 296 80 260Z" fill="#d6a77a" stroke="#92400e" stroke-width="2"/><text x="150" y="266" text-anchor="middle" font-size="14" fill="#451a03">간</text>
        <path d="M330 300C370 300 384 330 376 356C368 384 330 390 312 372C300 360 312 346 312 334C312 320 300 304 330 300Z" fill="#fda4af" stroke="#be123c" stroke-width="2"/>
        <path d="M318 302L338 272L360 300Z" fill="#fde047" stroke="#a16207" stroke-width="2"/>
        <text x="344" y="350" text-anchor="middle" font-size="12" fill="#881337">콩팥</text>
        <rect x="500" y="300" width="140" height="34" rx="17" fill="#fecaca" stroke="#dc2626" stroke-width="2"/><text x="570" y="322" text-anchor="middle" font-size="13" fill="#7f1d1d">혈관 꽉 🩸</text>
        <text x="560" y="160" text-anchor="middle" font-size="34">🧠</text><text x="560" y="190" text-anchor="middle" font-size="12" fill="#334155">갈증 · ADH</text>
        <path d="M222 270C260 300 280 320 304 330" stroke="#92400e" stroke-width="2.5" fill="none" marker-end="url(#ARR_amber)"/>
        <text x="186" y="330" font-size="12" fill="#92400e">재료 → ✂️레닌 = Ⅰ</text>
        <path d="M320 296C300 260 300 230 310 208" stroke="#be185d" stroke-width="2.5" fill="none" marker-end="url(#ARR_red)"/>
        <text x="196" y="226" font-size="12" fill="#be185d">Ⅰ → ✂️ACE = Ⅱ</text>
        <path d="M440 170C480 170 510 166 530 164" stroke="#7e22ce" stroke-width="2.5" marker-end="url(#ARR_purple)"/>
        <path d="M430 196C480 250 510 280 530 296" stroke="#7e22ce" stroke-width="2.5" fill="none" marker-end="url(#ARR_purple)"/>
        <path d="M400 210C400 250 380 270 362 282" stroke="#7e22ce" stroke-width="2.5" fill="none" marker-end="url(#ARR_purple)"/>
        <text x="446" y="236" font-size="13" font-weight="700" fill="#7e22ce">Ⅱ</text>`,
      labels: [
        [1, "t", "안지오텐시노겐", "angiotensinogen", "간이 만든 재료(-gen)", "", 150, 250, { stack: true }],
        [2, "t", "ACE", "converting enzyme", "폐 혈관 가위 → Ⅱ", "", 300, 160, { stack: true }],
        [3, "t", "안지오텐신 Ⅱ", "angiotensin II", "혈관 꽉·갈증·ADH·알도", "", 436, 200, { stack: true }],
        [4, "b", "레닌", "renin", "ren = 콩팥의 가위", "", 340, 320],
        [5, "b", "알도스테론", "aldosterone", "부신 모자 → Na⁺ 붙잡기", "", 340, 286],
        [6, "b", "혈관 수축", "vasoconstriction", "혈압↑", "", 506, 318]
      ],
      cap: ["<b>간</b>(재료 안지오텐시노겐) → <b>콩팥</b>(레닌 가위 → Ⅰ) → <b>폐</b>(ACE 가위 → Ⅱ) → Ⅱ가 <b>혈관 수축 · 뇌(갈증·ADH) · 부신겉질(알도스테론)</b>."]
    }
  },
  "20-1": {
    3: {
      title: "세뇨관 구간별 출입문", h: 470,
      art: `
        <g font-size="13">
          <rect x="30" y="110" width="190" height="34" fill="#fef9c3"/><rect x="245" y="110" width="190" height="34" fill="#fef9c3"/><rect x="460" y="110" width="190" height="34" fill="#fef9c3"/>
          <text x="125" y="132" text-anchor="middle" fill="#713f12">관 안(여과액)</text><text x="340" y="132" text-anchor="middle" fill="#713f12">관 안</text><text x="555" y="132" text-anchor="middle" fill="#713f12">관 안</text>
          <rect x="30" y="144" width="190" height="140" rx="10" fill="#fce7f3" stroke="#be185d" stroke-width="2"/>
          <rect x="245" y="144" width="190" height="140" rx="10" fill="#ffedd5" stroke="#c2410c" stroke-width="2"/>
          <rect x="460" y="144" width="190" height="140" rx="10" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>
          <rect x="30" y="284" width="620" height="30" fill="#fee2e2"/><text x="340" y="304" text-anchor="middle" fill="#7f1d1d">혈액 쪽</text>
          <text x="125" y="236" text-anchor="middle" font-size="14" font-weight="700" fill="#9d174d">2/3 대량 회수 🛒</text>
          <text x="340" y="230" text-anchor="middle" font-size="14" font-weight="700" fill="#9a3412">물 ✕ · 소금만 ⬆️</text>
          <text x="340" y="250" text-anchor="middle" fill="#9a3412">→ 관 속 묽어짐</text>
          <text x="555" y="226" text-anchor="middle" font-size="13" fill="#075985">알도 → Na⁺ 들임</text><text x="555" y="246" text-anchor="middle" fill="#075985">K⁺ 내보냄 · ADH → 물</text>
        </g>
        <circle cx="80" cy="144" r="11" fill="#be123c"/><circle cx="125" cy="144" r="9" fill="#15803d"/><circle cx="175" cy="144" r="10" fill="#2563eb"/>
        <path d="M80 120V170" stroke="#be123c" stroke-width="2" marker-end="url(#ARR_red)"/>
        <circle cx="340" cy="144" r="12" fill="#ea580c"/><path d="M340 118V172" stroke="#ea580c" stroke-width="2" marker-end="url(#ARR_amber)"/>
        <circle cx="500" cy="144" r="10" fill="#2563eb"/><circle cx="560" cy="144" r="9" fill="#be123c"/><circle cx="610" cy="144" r="9" fill="#7e22ce"/>
        <path d="M560 120V170" stroke="#be123c" stroke-width="2" marker-end="url(#ARR_red)"/><path d="M610 170V120" stroke="#7e22ce" stroke-width="2" marker-end="url(#ARR_purple)"/>
        <g fill="#475569"><circle cx="125" cy="284" r="8"/><circle cx="340" cy="284" r="8"/><circle cx="555" cy="284" r="8"/></g>
        <text x="40" y="340" font-size="12" fill="#475569">● 회색 = 바닥(기저외측)의 Na⁺/K⁺ 펌프: 모든 구간의 엔진</text>`,
      labels: [
        [1, "t", "SGLT", "sodium-glucose", "S = Sodium · 포도당 회수", "", 80, 144],
        [2, "t", "NKCC2", "Na-K-2Cl", "이름 = 승객 Na 1·K 1·Cl 2", "", 340, 144],
        [3, "t", "AQP-2", "aquaporin-2", "ADH가 다는 물 문", "", 500, 144],
        [4, "b", "근위세뇨관", "PCT", "대형 마트 회수 센터 · 물 문 아쿠아포린-1 · Na⁺/H⁺ 교환체(NHE3)", "", 125, 200],
        [5, "b", "굵은 상행지", "TAL", "소금 계단 (furosemide 표적)", "", 300, 200],
        [6, "b", "주세포", "principal cell", "소금·물 담당 주 직원", "", 555, 200]
      ],
      cap: ["<b>근위</b>: SGLT·Na⁺/H⁺ 교환·AQP-1로 2/3 회수. <b>굵은 상행지</b>: NKCC2, 물은 못 지나감 → 묽어짐. <b>집합관 주세포</b>: 알도스테론(Na⁺↑ K⁺ 분비), ADH(AQP-2)."]
    }
  },
  "20-3": {
    6: {
      title: "소변이 나가는 길", h: 500,
      art: `
        <path d="M150 90C210 90 240 130 236 170C232 210 210 240 160 240C110 240 90 210 96 170C102 130 110 90 150 90Z" fill="#fda4af" stroke="#be123c" stroke-width="2.5"/>
        <path d="M530 90C470 90 440 130 444 170C448 210 470 240 520 240C570 240 590 210 584 170C578 130 570 90 530 90Z" fill="#fda4af" stroke="#be123c" stroke-width="2.5"/>
        <path d="M206 150L234 162L206 184Z" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.5"/><path d="M474 150L446 162L474 184Z" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.5"/>
        <path d="M222 176C260 230 290 300 318 340" stroke="#fde047" stroke-width="9" fill="none" stroke-linecap="round"/>
        <path d="M458 176C420 230 390 300 362 340" stroke="#fde047" stroke-width="9" fill="none" stroke-linecap="round"/>
        <path d="M290 340C290 320 390 320 390 340C396 380 370 396 340 396C310 396 284 380 290 340Z" fill="#fef08a" stroke="#ca8a04" stroke-width="2.5"/>
        <path d="M340 396V420" stroke="#eab308" stroke-width="9" stroke-linecap="round"/>
        <text x="300" y="250" font-size="16">🚇</text><text x="372" y="250" font-size="16">🚇</text><text x="340" y="370" text-anchor="middle" font-size="18">🪣</text>
        <text x="560" y="300" font-size="12" fill="#475569">노란색 = 유로빌린</text>`,
      labels: [
        [1, "t", "콩팥깔때기", "renal pelvis", "pelvis = 대야 · 깔때기", "", 222, 164],
        [2, "t", "요관", "ureter", "콩팥→방광 · 긴 터(널) 2개", "", 444, 200],
        [3, "b", "방광", "urinary bladder", "물탱크", "", 300, 360],
        [4, "b", "요도", "urethra", "방광 → 몸 밖 · 1개", "", 340, 416]
      ],
      cap: ["<b>콩팥깔때기 → 요관(2개, 긴 터널) → 방광(탱크) → 요도(1개, 배출구)</b>. ureTER는 '터널', urethra는 '밖으로'."]
    }
  },
  "21-1": {
    3: {
      title: "삽입세포 A형 vs B형 (거울상)", h: 470,
      art: `
        <rect x="30" y="100" width="620" height="40" fill="#fef9c3"/><text x="340" y="126" text-anchor="middle" font-size="13" fill="#713f12">관 안 → 소변 쪽</text>
        <rect x="30" y="300" width="620" height="40" fill="#fee2e2"/><text x="340" y="326" text-anchor="middle" font-size="13" fill="#7f1d1d">혈액 쪽</text>
        <rect x="50" y="140" width="250" height="160" rx="16" fill="#fce7f3" stroke="#be185d" stroke-width="2.5"/>
        <rect x="380" y="140" width="250" height="160" rx="16" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.5"/>
        <text x="175" y="214" text-anchor="middle" font-size="22" font-weight="800" fill="#be185d">A = Acid 버림</text>
        <text x="505" y="214" text-anchor="middle" font-size="22" font-weight="800" fill="#1d4ed8">B = Base 버림</text>
        <text x="175" y="240" text-anchor="middle" font-size="12" fill="#831843">산이 많을 때</text><text x="505" y="240" text-anchor="middle" font-size="12" fill="#1e3a8a">염기가 많을 때</text>
        <circle cx="140" cy="140" r="13" fill="#be123c"/><path d="M140 160V108" stroke="#be123c" stroke-width="3" marker-end="url(#ARR_red)"/><text x="150" y="168" font-size="14" font-weight="700" fill="#be123c">H⁺</text>
        <circle cx="140" cy="300" r="13" fill="#1d4ed8"/><path d="M130 284V332" stroke="#1d4ed8" stroke-width="3" marker-end="url(#ARR_blue)"/><text x="150" y="290" font-size="13" font-weight="700" fill="#1d4ed8">HCO₃⁻ ↓</text><path d="M152 332V284" stroke="#15803d" stroke-width="2" marker-end="url(#ARR_green)"/>
        <circle cx="470" cy="140" r="13" fill="#1d4ed8"/><path d="M470 160V108" stroke="#1d4ed8" stroke-width="3" marker-end="url(#ARR_blue)"/><text x="480" y="168" font-size="13" font-weight="700" fill="#1d4ed8">HCO₃⁻</text><path d="M456 108V160" stroke="#15803d" stroke-width="2" marker-end="url(#ARR_green)"/>
        <circle cx="470" cy="300" r="13" fill="#be123c"/><path d="M470 284V332" stroke="#be123c" stroke-width="3" marker-end="url(#ARR_red)"/><text x="480" y="290" font-size="14" font-weight="700" fill="#be123c">H⁺ ↓</text>
        <text x="40" y="364" font-size="12" fill="#15803d">초록 화살표 = Cl⁻ (맞바꾸는 짝)</text>`,
      labels: [
        [1, "t", "H⁺ 펌프(A)", "H⁺-ATPase", "A 앞문 · H⁺를 소변으로", "", 140, 140],
        [2, "t", "펜드린", "pendrin", "B 앞문 · 펜으로 HCO₃⁻ 내보냄", "", 470, 140],
        [3, "b", "AE1", "anion exchanger 1", "A 뒷문 · HCO₃⁻는 혈액으로", "", 140, 300],
        [4, "b", "H⁺ 펌프(B)", "basolateral", "B 뒷문 · H⁺는 혈액으로", "", 470, 300]
      ],
      cap: ["A형과 B형은 <b>거울에 비친 모양</b>: A는 H⁺를 소변 쪽(앞문), HCO₃⁻를 혈액 쪽(AE1). B는 HCO₃⁻를 소변 쪽(펜드린), H⁺를 혈액 쪽."]
    }
  },
  "21-2": {
    1: {
      title: "몸의 물 42L 나누기", h: 420,
      art: `
        <text x="340" y="116" text-anchor="middle" font-size="15" font-weight="700" fill="#0f172a">총체액 약 42L (70kg 예) 🪣</text>
        <path d="M40 132H640" stroke="#334155" stroke-width="2"/><path d="M40 126V138M640 126V138" stroke="#334155" stroke-width="2"/>
        <rect x="40" y="150" width="400" height="130" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2"/>
        <rect x="440" y="150" width="150" height="130" fill="#bbf7d0" stroke="#15803d" stroke-width="2"/>
        <rect x="590" y="150" width="50" height="130" fill="#fecaca" stroke="#dc2626" stroke-width="2"/>
        <path d="M440 144V286" stroke="#0f172a" stroke-width="5" stroke-dasharray="8 5"/><path d="M590 144V286" stroke="#7f1d1d" stroke-width="2.5" stroke-dasharray="4 4"/>
        <text x="240" y="208" text-anchor="middle" font-size="20" font-weight="800" fill="#1e3a8a">28L (2/3)</text><text x="240" y="236" text-anchor="middle" font-size="15" fill="#1e3a8a">K⁺ 🍌 · 단백질⁻</text>
        <text x="540" y="208" text-anchor="middle" font-size="20" font-weight="800" fill="#14532d">14L (1/3)</text><text x="540" y="236" text-anchor="middle" font-size="15" fill="#14532d">Na⁺ 🧂 · Cl⁻</text>
        <text x="440" y="310" text-anchor="middle" font-size="12" fill="#0f172a">세포막</text><text x="600" y="310" text-anchor="middle" font-size="12" fill="#7f1d1d">혈관벽</text>`,
      labels: [
        [1, "t", "세포내액", "ICF", "intra = 안 · 28L", "", 200, 170],
        [2, "t", "세포외액", "ECF", "extra = 밖 · 14L", "", 540, 170],
        [3, "b", "간질액", "interstitial fluid", "inter = 세포 '사이' 고인 물", "", 500, 262],
        [4, "b", "혈장", "plasma", "혈관 파이프 안", "", 615, 262]
      ],
      cap: ["<b>세포 안 2/3(28L)</b> · <b>세포 밖 1/3(14L)</b>, 세포 밖은 다시 <b>간질액</b>(세포 사이)과 <b>혈장</b>(혈관 안). 숫자는 70kg 성인의 강의 예시."]
    }
  }
});
Object.assign(window.ANAT_FIGS, {
  "22-1": {
    1: {
      title: "정세관 단면: 바깥에서 안으로 자라는 정자", h: 480,
      art: `
        <rect x="20" y="96" width="640" height="300" rx="16" fill="#fef9c3" opacity=".5"/>
        <circle cx="300" cy="240" r="132" fill="#fef3c7" stroke="#a16207" stroke-width="3"/>
        <g stroke="#e5e7eb" stroke-width="18" stroke-linecap="round"><path d="M335 260L411 304M300 280V368M265 260L189 304M265 220L189 176M300 200V112M335 220L411 176"/></g>
        <circle cx="300" cy="240" r="36" fill="#fff" stroke="#d6d3d1"/>
        <g fill="#7c3aed"><circle cx="418" cy="240" r="8"/><circle cx="359" cy="342" r="8"/><circle cx="241" cy="342" r="8"/><circle cx="182" cy="240" r="8"/><circle cx="241" cy="138" r="8"/><circle cx="359" cy="138" r="8"/></g>
        <g fill="#a78bfa"><circle cx="388" cy="240" r="11"/><circle cx="344" cy="316" r="11"/><circle cx="256" cy="316" r="11"/><circle cx="212" cy="240" r="11"/><circle cx="256" cy="164" r="11"/><circle cx="344" cy="164" r="11"/></g>
        <g fill="#c4b5fd"><circle cx="348" cy="268" r="6"/><circle cx="300" cy="295" r="6"/><circle cx="252" cy="268" r="6"/><circle cx="252" cy="212" r="6"/><circle cx="300" cy="185" r="6"/><circle cx="348" cy="212" r="6"/></g>
        <g stroke="#6d28d9" stroke-width="1.5" fill="none"><path d="M300 210q6 10 0 20M318 222q-8 8 -16 4M284 250q8 -4 14 2"/></g>
        <g fill="#f59e0b" stroke="#b45309"><circle cx="490" cy="140" r="12"/><circle cx="512" cy="152" r="12"/><circle cx="494" cy="164" r="12"/><circle cx="480" cy="352" r="12"/><circle cx="502" cy="340" r="12"/></g>
        <path d="M540 110C560 200 560 300 540 380" stroke="#fca5a5" stroke-width="12" fill="none"/>
        <text x="520" y="200" font-size="18">🏭</text><text x="390" y="356" font-size="16">🧑‍🍼</text>`,
      labels: [
        [1, "t", "정세관", "seminiferous tubule", "씨(정자)를 나르는 국수관", "", 208, 148],
        [2, "t", "레이디히세포", "Leydig cell", "L · 관 밖 · 테스토스테론", "", 500, 150],
        [3, "b", "정조세포", "spermatogonium", "관 벽 바깥에서 출발", "", 359, 342],
        [4, "b", "세르톨리세포", "Sertoli cell", "관 안 보모 기둥", "", 404, 300],
        [5, "b", "내강", "lumen", "다 큰 정자가 나오는 곳", "", 300, 252]
      ],
      cap: ["관 <b>바깥 벽(정조세포) → 안쪽 내강(정자)</b>으로 자란다. 관 안에는 보모 <b>세르톨리</b>, 관 <b>밖</b> 틈에는 테스토스테론 공장 <b>레이디히</b>."]
    },
    4: {
      title: "L은 L에게, S는 S에게", h: 470,
      art: `
        <ellipse cx="340" cy="140" rx="70" ry="34" fill="#ede9fe" stroke="#7e22ce" stroke-width="2.5"/><text x="340" y="146" text-anchor="middle" font-size="14" fill="#581c87">뇌하수체 전엽 🏢</text>
        <rect x="80" y="300" width="160" height="64" rx="12" fill="#fde68a" stroke="#b45309" stroke-width="2"/><text x="160" y="338" text-anchor="middle" font-size="14" fill="#78350f">관 밖 🏭</text>
        <rect x="440" y="300" width="170" height="64" rx="12" fill="#e5e7eb" stroke="#475569" stroke-width="2"/><text x="525" y="338" text-anchor="middle" font-size="14" fill="#1f2937">관 안 🧑‍🍼 ABP</text>
        <path d="M430 288H620V376H430Z" fill="none" stroke="#0f172a" stroke-width="3" stroke-dasharray="10 5"/>
        <path d="M290 166C230 220 190 260 172 296" stroke="#b45309" stroke-width="3" fill="none" marker-end="url(#ARR_amber)"/><text x="196" y="226" font-size="16" font-weight="800" fill="#b45309">LH</text>
        <path d="M380 168C420 220 460 260 490 296" stroke="#475569" stroke-width="3" fill="none" marker-end="url(#ARR_dark)"/><text x="440" y="222" font-size="16" font-weight="800" fill="#334155">FSH</text>
        <path d="M242 332H428" stroke="#be123c" stroke-width="3" marker-end="url(#ARR_red)"/>
        <path d="M600 296C620 220 520 150 414 140" stroke="#15803d" stroke-width="2.5" stroke-dasharray="6 4" fill="none" marker-end="url(#ARR_green)"/><text x="570" y="200" font-size="13" fill="#15803d">FSH 그만</text>`,
      labels: [
        [1, "t", "뇌하수체 전엽", "anterior pituitary", "본사: LH · FSH 편지", "", 340, 120, { stack: true }],
        [5, "t", "혈액-고환 장벽", "blood-testis barrier", "세르톨리 밀착연접 성벽", "", 470, 288, { stack: true }],
        [4, "t", "인히빈", "inhibin", "inhibit = FSH 억제", "", 600, 240],
        [2, "b", "레이디히세포", "Leydig cell", "LH → 테스토스테론 (L-L)", "", 160, 364],
        [6, "b", "테스토스테론", "testosterone", "일부는 DHT로", "", 330, 332, { stack: true }],
        [3, "b", "세르톨리세포", "Sertoli cell", "FSH (S-S) · ABP · 인히빈", "", 525, 364]
      ],
      cap: ["<b>LH → 레이디히</b>(관 밖, 테스토스테론), <b>FSH → 세르톨리</b>(관 안, ABP로 안드로겐 붙잡기). 세르톨리의 <b>인히빈</b>이 FSH를 끈다."]
    }
  },
  "22-2": {
    2: {
      title: "정자 출근길과 세 주유소", h: 590,
      art: `
        <ellipse cx="400" cy="165" rx="70" ry="55" fill="#fef08a" stroke="#ca8a04" stroke-width="2.5"/><text x="400" y="160" text-anchor="middle" font-size="14" fill="#713f12">방광 🪣</text>
        <ellipse cx="490" cy="215" rx="16" ry="34" fill="#c4b5fd" stroke="#6d28d9" stroke-width="2"/>
        <path d="M400 220V330C400 360 430 372 470 372H640" stroke="#eab308" stroke-width="6" fill="none"/>
        <rect x="440" y="352" width="212" height="40" rx="20" fill="#fed7aa" stroke="#c2410c" stroke-width="2" opacity=".85"/>
        <path d="M400 332C400 360 430 372 470 372H640" stroke="#ca8a04" stroke-width="5" fill="none"/>
        <circle cx="400" cy="262" r="28" fill="#fca5a5" stroke="#be123c" stroke-width="2.5"/><path d="M400 234V290" stroke="#ca8a04" stroke-width="5"/>
        <circle cx="372" cy="322" r="9" fill="#86efac" stroke="#15803d" stroke-width="2"/><path d="M380 324L398 332" stroke="#15803d" stroke-width="2"/>
        <ellipse cx="540" cy="455" rx="54" ry="44" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 4"/>
        <ellipse cx="548" cy="452" rx="32" ry="24" fill="#fbcfe8" stroke="#be185d" stroke-width="2"/>
        <path d="M514 428C498 440 498 468 514 478" stroke="#f472b6" stroke-width="10" fill="none" stroke-linecap="round"/>
        <path d="M506 446C300 440 280 300 300 160C310 90 420 80 470 110C500 130 500 200 470 236L414 258" stroke="#2563eb" stroke-width="5" fill="none" marker-end="url(#ARR_blue)"/>
        <text x="300" y="196" font-size="16">🛤️</text><text x="510" y="200" font-size="14">⚡</text><text x="420" y="300" font-size="14">🛡️</text><text x="340" y="320" font-size="14">💡</text>`,
      labels: [
        [1, "t", "정관", "vas deferens", "데려가는 관 · 방광 뒤로", "", 296, 210],
        [3, "t", "사정관", "ejaculatory duct", "정관 + 정낭 관 → 전립샘 통과", "", 442, 247],
        [2, "t", "정낭", "seminal vesicle", "과당 에너지 + 응고", "", 490, 215],
        [5, "b", "망울요도샘", "bulbourethral", "쿠퍼샘 · 요도 적시는 점액", "", 372, 322, { stack: true }],
        [4, "b", "전립샘", "prostate", "앞에 선 경비 · 구연산·PSA", "", 400, 278],
        [6, "b", "부고환", "epididymis", "고환 위 창고 · 성숙·저장", "", 506, 452],
        [7, "r", "고환", "testis", "음낭 속 시원한 공장", "", 560, 452, { y: 262 }]
      ],
      cap: ["<b>고환 → 부고환(창고) → 정관(방광 뒤로) → 사정관(전립샘 관통) → 요도</b>. 주유소: <b>정낭</b>(과당·응고), <b>전립샘</b>(구연산·PSA로 다시 묽게), <b>망울요도샘</b>(점액)."]
    },
    4: {
      title: "Point(부교감) and Shoot(교감)", h: 440,
      art: `
        <rect x="40" y="170" width="120" height="60" rx="30" fill="#ede9fe" stroke="#7e22ce" stroke-width="2"/><text x="100" y="206" text-anchor="middle" font-size="14" fill="#581c87">부교감 P 🎯</text>
        <path d="M162 200H236" stroke="#7e22ce" stroke-width="3" marker-end="url(#ARR_purple)"/><text x="200" y="188" text-anchor="middle" font-size="15" font-weight="800" fill="#0f766e">NO ☁️</text>
        <rect x="240" y="140" width="210" height="150" rx="14" fill="#fce7f3" stroke="#be185d" stroke-width="2"/>
        <text x="345" y="166" text-anchor="middle" font-size="13" fill="#831843">평활근 세포</text>
        <text x="345" y="206" text-anchor="middle" font-size="16" font-weight="800" fill="#be185d">cGMP ↑ → 이완 😌</text>
        <circle cx="388" cy="262" r="16" fill="#fbbf24"/><path d="M388 262L404 252V272Z" fill="#fce7f3"/><text x="420" y="268" font-size="18">💊</text>
        <path d="M452 215H490" stroke="#be123c" stroke-width="3" marker-end="url(#ARR_red)"/>
        <circle cx="560" cy="215" r="66" fill="#fecaca" stroke="#be123c" stroke-width="2.5"/>
        <g fill="#dc2626"><circle cx="535" cy="195" r="12"/><circle cx="575" cy="190" r="12"/><circle cx="560" cy="230" r="13"/><circle cx="525" cy="240" r="9"/><circle cx="595" cy="238" r="10"/></g>
        <text x="560" y="300" text-anchor="middle" font-size="12" fill="#7f1d1d">피가 차서 발기</text>
        <rect x="470" y="320" width="190" height="34" rx="17" fill="#e0f2fe" stroke="#0369a1"/><text x="565" y="342" text-anchor="middle" font-size="13" fill="#075985">교감 S 🔫 → 사정</text>`,
      labels: [
        [1, "t", "부교감신경", "parasympathetic", "P = Point (발기)", "", 150, 186],
        [2, "t", "산화질소", "NO", "가스 신호 → cGMP↑", "", 200, 200],
        [3, "t", "cGMP", "평활근 이완", "근육이 풀려 피가 들어옴", "", 345, 200],
        [4, "b", "PDE5", "효소", "cGMP 분해 · 실데나필이 막음", "", 388, 262],
        [5, "b", "해면체", "corpus cavernosum", "cavern = 동굴 스펀지", "", 560, 215],
        [6, "b", "교감신경", "sympathetic", "S = Shoot (사정)", "", 565, 354]
      ],
      cap: ["<b>P</b>oint = 부교감 → NO → cGMP↑ → 평활근 이완 → 해면체에 피. <b>PDE5</b>가 cGMP를 부수고, 실데나필은 그 PDE5를 막는다. <b>S</b>hoot = 교감 → 사정."]
    }
  },
  "22-3": {
    2: {
      title: "여포의 두 세포 릴레이", h: 470,
      art: `
        <circle cx="330" cy="240" r="130" fill="#fde68a" stroke="#b45309" stroke-width="2.5"/>
        <circle cx="330" cy="240" r="102" fill="#fbcfe8" stroke="#be185d" stroke-width="2"/>
        <g fill="#f9a8d4"><circle cx="250" cy="200" r="5"/><circle cx="262" cy="290" r="5"/><circle cx="400" cy="300" r="5"/><circle cx="410" cy="180" r="5"/><circle cx="330" cy="150" r="5"/><circle cx="330" cy="330" r="5"/></g>
        <circle cx="340" cy="240" r="60" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.5"/>
        <circle cx="362" cy="236" r="24" fill="#fff" stroke="#7c3aed" stroke-width="2.5"/>
        <path d="M60 170C120 180 170 200 204 210" stroke="#b45309" stroke-width="3" fill="none" marker-end="url(#ARR_amber)"/><text x="70" y="160" font-size="17" font-weight="800" fill="#b45309">LH</text>
        <path d="M620 190C560 200 500 210 434 220" stroke="#be185d" stroke-width="3" fill="none" marker-end="url(#ARR_red)"/><text x="590" y="180" font-size="17" font-weight="800" fill="#be185d">FSH</text>
        <text x="214" y="236" font-size="12" fill="#78350f">콜레스테롤</text>
        <path d="M212 262L262 268" stroke="#78350f" stroke-width="3" marker-end="url(#ARR_amber)"/><text x="196" y="290" font-size="12" font-weight="700" fill="#78350f">안드로겐</text>
        <text x="300" y="300" font-size="18">🌸</text>
        <path d="M300 340C280 390 250 410 220 420" stroke="#be185d" stroke-width="3" fill="none" marker-end="url(#ARR_red)"/><text x="120" y="420" font-size="14" font-weight="800" fill="#be185d">E2 →</text>`,
      labels: [
        [1, "t", "포막세포", "theca cell", "theke = 바깥 상자 · LH → 안드로겐", "", 330, 118],
        [2, "t", "과립세포", "granulosa cell", "알갱이 · FSH → 향수 기계", "", 430, 200],
        [3, "b", "아로마타아제", "aromatase", "향수(aroma) 기계 → E2", "", 300, 300],
        [4, "b", "난모세포", "oocyte", "여포 가운데 알", "", 362, 236],
        [5, "b", "에스트라디올", "estradiol (E2)", "가장 강한 에스트로겐", "", 240, 418]
      ],
      cap: ["<b>바깥 상자(포막)</b>: LH → 콜레스테롤로 안드로겐 반죽. <b>안쪽 알갱이(과립)</b>: FSH → 아로마타아제로 반죽을 E2 향수로."]
    },
    4: {
      title: "난소와 난관 사이엔 다리가 없다", h: 480,
      art: `
        <path d="M300 250H380C400 250 400 300 380 340L360 400H320L300 340C280 300 280 250 300 250Z" fill="#fbcfe8" stroke="#be185d" stroke-width="2.5"/>
        <text x="340" y="320" text-anchor="middle" font-size="18">🏠</text>
        <path d="M390 262L460 245" stroke="#f472b6" stroke-width="8" stroke-linecap="round"/><path d="M460 245L540 205" stroke="#f472b6" stroke-width="20" stroke-linecap="round"/>
        <path d="M290 262L220 245" stroke="#f472b6" stroke-width="8" stroke-linecap="round"/><path d="M220 245L140 205" stroke="#f472b6" stroke-width="20" stroke-linecap="round"/>
        <g stroke="#db2777" stroke-width="3" stroke-linecap="round"><path d="M548 200l18 -16M550 206l22 -2M548 212l18 14M552 196l8 -22"/><path d="M132 200l-18 -16M130 206l-22 -2M132 212l-18 14M128 196l-8 -22"/></g>
        <ellipse cx="566" cy="278" rx="30" ry="19" fill="#fde68a" stroke="#b45309" stroke-width="2"/><ellipse cx="114" cy="278" rx="30" ry="19" fill="#fde68a" stroke="#b45309" stroke-width="2"/>
        <circle cx="586" cy="244" r="7" fill="#fff" stroke="#7c3aed" stroke-width="2.5"/><path d="M586 236L572 214" stroke="#7c3aed" stroke-width="2" marker-end="url(#ARR_purple)"/>
        <text x="500" y="200" font-size="16">⚗️</text><text x="470" y="270" font-size="12" fill="#9d174d">섬모 무빙워크 →</text><text x="560" y="190" font-size="15">🖐️</text>`,
      labels: [
        [1, "t", "난관술", "fimbriae", "술 장식 손가락이 붙잡음", "", 556, 198],
        [2, "t", "팽대부", "ampulla", "넓은 플라스크 · 수정 장소", "", 500, 225],
        [3, "t", "난관", "uterine tube", "섬모 + 평활근 무빙워크", "", 220, 245],
        [4, "b", "난소", "ovary", "알 아파트", "", 566, 278],
        [5, "b", "자궁", "uterus", "착상할 집", "", 340, 360],
        [6, "b", "2차 난모세포", "secondary oocyte", "배란된 알", "", 586, 244, { stack: true }]
      ],
      cap: ["난소 표면에서 나온 2차 난모세포를 <b>난관술</b>이 붙잡아, 섬모·평활근이 자궁 쪽으로 보낸다. 수정은 흔히 넓은 <b>팽대부</b>에서."]
    },
    5: {
      title: "자궁내막 윗장과 밑장", h: 440,
      art: `
        <rect x="80" y="100" width="520" height="40" fill="#fff1f2"/><text x="340" y="126" text-anchor="middle" font-size="13" fill="#9f1239">자궁 안 공간</text>
        <rect x="80" y="140" width="520" height="110" fill="#fbcfe8"/>
        <rect x="80" y="250" width="520" height="30" fill="#f9a8d4"/>
        <rect x="80" y="280" width="520" height="60" fill="#fca5a5"/>
        <g stroke="#dc2626" stroke-width="3" fill="none"><path d="M180 280c-12 -14 12 -22 0 -36s12 -22 0 -36 12 -22 0 -36"/><path d="M340 280c-12 -14 12 -22 0 -36s12 -22 0 -36 12 -22 0 -36"/><path d="M500 280c-12 -14 12 -22 0 -36s12 -22 0 -36 12 -22 0 -36"/></g>
        <path d="M70 250H610" stroke="#0f172a" stroke-width="2" stroke-dasharray="8 5"/><text x="616" y="246" font-size="18">✂️</text>
        <text x="420" y="200" font-size="13" fill="#831843">P4·E2 끊기면 ↑ 떨어짐 (월경)</text>
        <text x="420" y="270" font-size="12" fill="#831843">남아서 다시 깔기</text>`,
      labels: [
        [1, "t", "기능층", "stratum functionalis", "윗장 · 월경 때 탈락", "", 250, 180, { stack: true }],
        [2, "t", "나선동맥", "spiral artery", "꼬인 물호스 · 기능층 공급", "", 340, 196],
        [3, "b", "기저층", "stratum basalis", "밑장 · 남아서 재생", "", 260, 265, { stack: true }],
        [4, "b", "자궁근층", "myometrium", "자궁 근육", "", 460, 310]
      ],
      cap: ["황체가 시들어 <b>P4·E2가 끊기면</b> 나선동맥이 꼬여 <b>기능층(윗장)</b>이 떨어지고, <b>기저층(밑장)</b>은 남아 다음 주기에 다시 깐다."]
    }
  },
  "22-4": {
    1: {
      title: "수정에서 착상까지", h: 520,
      art: `
        <path d="M120 250H260C290 250 300 320 270 380L250 430H140L110 380C80 320 90 250 120 250Z" fill="#fbcfe8" stroke="#be185d" stroke-width="2.5"/>
        <path d="M262 262C340 250 420 240 470 228" stroke="#f472b6" stroke-width="10" fill="none" stroke-linecap="round"/>
        <path d="M470 228C520 216 560 196 600 176" stroke="#f472b6" stroke-width="24" fill="none" stroke-linecap="round"/>
        <text x="574" y="194" text-anchor="middle" font-size="16">⭐</text>
        <g fill="#fff" stroke="#7c3aed" stroke-width="2"><circle cx="520" cy="214" r="8"/></g>
        <g fill="#fff" stroke="#7c3aed" stroke-width="1.5"><circle cx="452" cy="232" r="5"/><circle cx="460" cy="232" r="5"/></g>
        <g fill="#fff" stroke="#7c3aed" stroke-width="1.5"><circle cx="390" cy="242" r="4"/><circle cx="398" cy="242" r="4"/><circle cx="390" cy="250" r="4"/><circle cx="398" cy="250" r="4"/></g>
        <circle cx="320" cy="252" r="10" fill="#ddd6fe" stroke="#7c3aed" stroke-width="1.5"/>
        <circle cx="160" cy="330" r="24" fill="#f5f3ff" stroke="#7c3aed" stroke-width="5"/><circle cx="152" cy="324" r="8" fill="#c4b5fd"/>
        <path d="M136 330L112 330" stroke="#be185d" stroke-width="2"/>
        <path d="M560 200C500 230 400 250 300 260" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="4 4" fill="none" marker-end="url(#ARR_purple)"/>
        <text x="196" y="290" font-size="15">🎈</text><text x="96" y="360" font-size="15">🌱</text>`,
      labels: [
        [1, "t", "수정 (팽대부)", "fertilization", "만나면 수정란(접합자)", "", 574, 188],
        [2, "t", "난할", "cleavage", "쪼개며 이동 → 상실배", "", 430, 238],
        [3, "t", "포배", "blastocyst", "속 빈 싹 주머니", "", 176, 316],
        [4, "b", "영양막", "trophoblast", "trophe = 영양 · 태반·hCG", "", 184, 330],
        [5, "b", "착상", "implantation", "자궁벽에 뿌리 심기", "", 120, 330]
      ],
      cap: ["<b>팽대부 수정 → 난관에서 분할 → 자궁에서 포배 → 영양막이 벽에 붙어 착상</b>. 영양막이 hCG를 내고 태반이 된다."]
    }
  },
  "22-5": {
    1: {
      title: "젖 공장: 만드는 세포와 짜는 세포", h: 470,
      art: `
        <circle cx="290" cy="236" r="96" fill="#fce7f3" stroke="#be185d" stroke-width="2"/>
        <circle cx="290" cy="236" r="58" fill="#fff"/>
        <g fill="#f8fafc" stroke="#cbd5e1"><circle cx="276" cy="226" r="8"/><circle cx="300" cy="244" r="10"/><circle cx="292" cy="214" r="6"/></g>
        <g stroke="#b45309" stroke-width="5" fill="none" stroke-linecap="round"><path d="M210 180Q190 236 214 296"/><path d="M370 180Q392 236 366 296"/><path d="M240 330Q290 346 340 330"/><path d="M240 142Q290 126 340 142"/></g>
        <path d="M386 236H600" stroke="#fde68a" stroke-width="22" stroke-linecap="round"/>
        <path d="M400 236H580" stroke="#a16207" stroke-width="2" marker-end="url(#ARR_amber)"/>
        <circle cx="620" cy="236" r="18" fill="#fda4af" stroke="#be123c" stroke-width="2"/>
        <path d="M80 120C140 140 180 160 206 176" stroke="#7e22ce" stroke-width="3" fill="none" marker-end="url(#ARR_purple)"/><text x="40" y="110" font-size="13" font-weight="700" fill="#7e22ce">프로락틴 = Produce</text>
        <path d="M80 360C140 340 180 320 210 302" stroke="#b45309" stroke-width="3" fill="none" marker-end="url(#ARR_amber)"/><text x="40" y="384" font-size="13" font-weight="700" fill="#b45309">옥시토신 = Out</text>
        <text x="290" y="242" text-anchor="middle" font-size="16">🥛</text>`,
      labels: [
        [1, "t", "폐포 상피세포", "alveolar epithelium", "요리사 · 젖을 만듦", "", 290, 150, { stack: true }],
        [2, "t", "유선 폐포", "alveolus", "작은 빈 방 = 젖 공장", "", 290, 236],
        [5, "t", "유두", "nipple", "유관의 끝", "", 620, 236],
        [3, "b", "근상피세포", "myoepithelial cell", "쥐어짜는 손", "", 368, 290, { stack: true }],
        [4, "b", "유관", "lactiferous duct", "lact + ferre = 젖 나르는 관", "", 500, 236]
      ],
      cap: ["<b>프로락틴(전엽) → 상피세포가 젖을 만든다(Produce)</b>. <b>옥시토신(후엽) → 근상피세포가 짜서 내보낸다(Out)</b>."]
    }
  }
});
