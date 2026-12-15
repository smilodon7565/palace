// 약품물리화학2 6회독 계층형(방 안의 방) 누적 학습 데이터 (data_spiral.js)
// 구조: 주소 펼치기(시 → 구 → 동 → 번지 → 호수 → 상세)처럼 회독이 올라갈수록 기존 방 안에 하위 방이 펼쳐집니다.
window.PHYS_SPIRAL_DATA = {
  "title": "6회독 방 안의 방 (누적 지도)",
  "subtitle": "1회독(큰 방) → 2회독(방 안의 방) → 3회독(예시·수치) → 4회독(공식·기전) → 5회독(서술·함정) → 6회독(심화 마무리). 회독이 올라갈수록 접힌 지도가 그 자리에서 펼쳐집니다.",
  "tree": {
    "16": [
      {
        "title": "단백질 의약품",
        "icon": "🧬",
        "cue": "종이접기처럼 약한 입체구조 → 열·흡착에 쉽게 풀림",
        "figId": "fig_16_protein",
        "keyLabel": "단백질",
        "keys": [
          "단백질",
          "protein",
          "변성",
          "흡착"
        ],
        "note": "입체구조가 약해 **변성**·**흡착** 방지가 핵심",
        "level": 1,
        "children": [
          {
            "title": "분석법",
            "keyLabel": "분석법",
            "keys": [
              "분석법",
              "분석",
              "측정법"
            ],
            "note": "단백질은 **분자량**과 **고차구조** 분석법을 구분하는 게 핵심",
            "level": 2,
            "children": [
              {
                "title": "분자량 분석법",
                "keyLabel": "분자량 / SDS-PAGE·SEC",
                "keys": [
                  "분자량",
                  "sds",
                  "sdspage",
                  "ms",
                  "초원심분리",
                  "sec"
                ],
                "note": "**SDS-PAGE·MS·초원심분리·SEC**",
                "level": 2,
                "children": [
                  {
                    "title": "SEC vs SDS-PAGE 원리 차이",
                    "keyLabel": "SEC / SDS-PAGE",
                    "keys": [
                      "sec",
                      "sdspage",
                      "sds",
                      "고유",
                      "native",
                      "소단위",
                      "변성"
                    ],
                    "note": "**SEC** = 고유(native) 크기로 분리 / **SDS-PAGE** = 변성·환원 후 소단위(subunit) 분자량 확인",
                    "level": 4
                  }
                ]
              },
              {
                "title": "고차구조 분석법",
                "keyLabel": "고차구조 / X-ray·NMR·CD",
                "keys": [
                  "고차구조",
                  "xray",
                  "x선",
                  "nmr",
                  "cd",
                  "ftir"
                ],
                "note": "**X-ray·NMR·CD·FT-IR**",
                "level": 2,
                "children": [
                  {
                    "title": "CD(원편광 이색성) 파장 ★",
                    "keyLabel": "CD / 190-220·250-300",
                    "keys": [
                      "cd",
                      "원편광",
                      "이색성",
                      "파장",
                      "190",
                      "220",
                      "250",
                      "300"
                    ],
                    "note": "2차 구조 = **190~220 nm** / 3차 구조 = **250~300 nm** *(핵산 300~400 nm는 오답)*",
                    "level": 3,
                    "miniQ": {
                      "q": "단백질 2차 구조(α-helix·β-sheet)를 측정하는 CD 파장대는?",
                      "opts": [
                        "190~220 nm",
                        "250~300 nm",
                        "300~400 nm"
                      ],
                      "ans": 0
                    }
                  }
                ]
              }
            ]
          },
          {
            "title": "안정화 & 동결건조",
            "keyLabel": "안정화 / 동결건조",
            "keys": [
              "안정화",
              "동결건조",
              "동결",
              "변성",
              "응집"
            ],
            "note": "약한 비공유 결합 유지 → 변성·응집 차단",
            "level": 2,
            "children": [
              {
                "title": "동결보호제 ★",
                "keyLabel": "동결보호제 / Trehalose",
                "keys": [
                  "동결보호제",
                  "동결보호",
                  "sucrose",
                  "수크로스",
                  "trehalose",
                  "트레할로스",
                  "트레할로오스"
                ],
                "note": "**Sucrose**(일반), **Trehalose**(단백질 강조)",
                "level": 3
              },
              {
                "title": "가속안정성 시험 한계",
                "keyLabel": "가속안정성 / 수소결합",
                "keys": [
                  "가속",
                  "가속안정성",
                  "수소결합",
                  "고온"
                ],
                "note": "2~4차 구조는 **수소결합**(2~7 kcal/mol) 유지 → 공유결합보다 약해 고온 가속시험 그대로 적용 불가",
                "level": 4
              },
              {
                "title": "제조 시 주의사항",
                "keyLabel": "제조 주의 / 전단·산화·흡착",
                "keys": [
                  "제조",
                  "주의사항",
                  "전단",
                  "전단응력",
                  "흡착",
                  "산화",
                  "탈아미드화"
                ],
                "note": "전단응력·기액 계면·용기 흡착·산화·탈아미드화·응집 방지",
                "level": 5
              },
              {
                "title": "당질화·전하 이질성 & 활성 분석",
                "keyLabel": "당질화 / Bioassay",
                "keys": [
                  "당질화",
                  "glycosylation",
                  "이질성",
                  "이질체",
                  "활성",
                  "bioassay",
                  "바이오에세이"
                ],
                "note": "당질화(Glycosylation)·말단절단·이황화결합 꼬임 등 이질체 관리 → 최종 활성은 **Bioassay** 확인",
                "level": 6
              }
            ]
          }
        ]
      },
      {
        "title": "핵산 의약품",
        "icon": "🧫",
        "cue": "강한 음전하(−) 가닥 → 양이온(PEI) 택시로 세포 진입",
        "figId": "fig_16_nucleic",
        "keyLabel": "핵산",
        "keys": [
          "핵산",
          "dna",
          "rna",
          "유전자"
        ],
        "note": "DNA·RNA 기반 표적 치료제",
        "level": 1,
        "children": [
          {
            "title": "siRNA vs miRNA",
            "keyLabel": "siRNA / miRNA",
            "keys": [
              "sirna",
              "mirna",
              "상보성",
              "상보",
              "mrna"
            ],
            "note": "**siRNA** = 상보성 높은 표적 mRNA 정밀 타격 / **miRNA** = 부분 상보로 여러 표적 조절",
            "level": 2,
            "children": [
              {
                "title": "핵산 전달체",
                "keyLabel": "전달체 / PEI·양이온",
                "keys": [
                  "전달체",
                  "전달",
                  "pei",
                  "양이온",
                  "벡터",
                  "바이러스"
                ],
                "note": "친수성 + 강한 음전하(−)라 세포막 통과 불가 → **양이온 고분자(PEI)** · 바이러스 벡터 사용",
                "level": 3
              },
              {
                "title": "앱타머 (Aptamer)",
                "keyLabel": "앱타머 / Pegaptanib",
                "keys": [
                  "앱타머",
                  "aptamer",
                  "pegaptanib",
                  "페갑타닙",
                  "vegf"
                ],
                "note": "특정 표적 단백질에 결합하는 핵산 *(예: **Pegaptanib** — VEGF 표적 + PEG 접합)*",
                "level": 5
              }
            ],
            "miniQ": {
              "q": "부분 상보 결합으로 '여러 표적 mRNA'를 동시에 조절하는 핵산은?",
              "opts": [
                "miRNA",
                "siRNA",
                "앱타머"
              ],
              "ans": 0
            }
          }
        ]
      }
    ],
    "17": [
      {
        "title": "고분자 사슬과 열전이 (Tg / Tm)",
        "icon": "⛓️",
        "cue": "사슬이 뻣뻣할수록 Tg↑, 가소제는 사슬 사이 윤활유",
        "figId": "fig_17_tm_tg",
        "keyLabel": "열전이 / Tg·Tm",
        "keys": [
          "열전이",
          "tg",
          "tm",
          "사슬",
          "유리전이"
        ],
        "note": "사슬이 못 움직일수록 **Tg ↑**",
        "level": 1,
        "children": [
          {
            "title": "결정성 (Tm) ★",
            "keyLabel": "결정성 / Tm",
            "keys": [
              "결정성",
              "결정형",
              "tm",
              "1차전이",
              "용융"
            ],
            "note": "**1차 전이** (용융 · 부피 급증)",
            "level": 2,
            "children": [
              {
                "title": "DSC 결정성 곡선",
                "keyLabel": "DSC / 흡열 피크",
                "keys": [
                  "dsc",
                  "흡열",
                  "흡열피크",
                  "피크"
                ],
                "note": "DSC에서 Tm = **흡열 피크**",
                "level": 4
              }
            ]
          },
          {
            "title": "무정형 (Tg) ★",
            "keyLabel": "무정형 / Tg",
            "keys": [
              "무정형",
              "tg",
              "2차전이",
              "유리상",
              "고무상"
            ],
            "note": "**2차 전이** (유리상 → 고무상 점진 연화)",
            "level": 2,
            "children": [
              {
                "title": "Tg 상승 vs 하강 조건 ★",
                "keyLabel": "Tg 조건 / 가소제",
                "keys": [
                  "가소제",
                  "plasticizer",
                  "tg상승",
                  "tg하강",
                  "측쇄",
                  "가교",
                  "사슬길이"
                ],
                "note": "Tg ↑(긴 사슬·크고 극성인 측쇄·가교 ↑) vs Tg ↓(유연 사슬·**가소제** 첨가)",
                "level": 2,
                "miniQ": {
                  "q": "다음 중 고분자의 유리전이온도(Tg)를 '낮추는' 조건은?",
                  "opts": [
                    "가소제(plasticizer) 첨가",
                    "긴 사슬 · 가교 증가",
                    "크고 극성인 측쇄 도입"
                  ],
                  "ans": 0
                }
              },
              {
                "title": "DSC 무정형 곡선",
                "keyLabel": "DSC / 기준선 이동",
                "keys": [
                  "dsc",
                  "기준선",
                  "기준선이동",
                  "열용량"
                ],
                "note": "DSC에서 Tg = **기준선 이동**(열용량 변화)",
                "level": 4
              }
            ]
          },
          {
            "title": "공중합체 & 분자량",
            "keyLabel": "공중합체 / 분자량",
            "keys": [
              "공중합체",
              "copolymer",
              "분자량"
            ],
            "note": "단량체 배열과 사슬 길이 분포",
            "level": 2,
            "children": [
              {
                "title": "공중합체 & Poloxamer ★",
                "figId": "fig_17_copolymer",
                "keyLabel": "Poloxamer / 삼원중합체",
                "keys": [
                  "poloxamer",
                  "폴록사머",
                  "pluronic",
                  "플루로닉",
                  "삼원중합체",
                  "terpolymer",
                  "블록",
                  "block"
                ],
                "note": "Random·Alternating·Block·Graft / 3종 단량체 = **삼원중합체(Terpolymer)** / 비이온성 PEO-PPO-PEO 삼중블록 = **Poloxamer(Pluronic®)**",
                "level": 3
              },
              {
                "title": "분자량 평균(Mn·Mw) & 크기",
                "keyLabel": "Mn·Mw / PDI·Rg",
                "keys": [
                  "mn",
                  "mw",
                  "mv",
                  "pdi",
                  "다분산",
                  "수평균",
                  "중량평균",
                  "rg",
                  "rh",
                  "회전반경"
                ],
                "note": "수평균(**Mn**), 중량평균(**Mw**), 점도평균(Mv) — 항상 **Mw ≥ Mn**, **PDI = Mw/Mn** / 크기 = 회전반경(Rg)·유체역학적 반경(Rh)",
                "level": 4
              },
              {
                "title": "중합도(DP)·입체배열·토폴로지",
                "keyLabel": "중합도·배열·토폴로지",
                "keys": [
                  "중합도",
                  "dp",
                  "배열",
                  "입체배열",
                  "tacticity",
                  "토폴로지",
                  "isotactic"
                ],
                "note": "Tacticity(Isotactic·Syndiotactic·Atactic), 토폴로지(선형·분지·가교·별모양)에 따라 결정성·Tg 변화",
                "level": 6
              }
            ]
          }
        ]
      },
      {
        "title": "약제용 고분자 & 물리적 겔",
        "icon": "🧊",
        "cue": "천연 양이온=키토산, 혈중 투명망토=PEG",
        "keyLabel": "약제 고분자 / 겔",
        "keys": [
          "약제용",
          "고분자",
          "겔",
          "하이드로겔",
          "키토산",
          "peg"
        ],
        "note": "천연 양이온 = **키토산** / 혈중 반감기 ↑ = **PEG**",
        "level": 1,
        "children": [
          {
            "title": "전하별 천연·합성 고분자",
            "keyLabel": "전하 / 키토산·히알루론산",
            "keys": [
              "전하",
              "양이온",
              "음이온",
              "키토산",
              "chitosan",
              "히알루론산",
              "alginate",
              "carbomer",
              "cmc"
            ],
            "note": "양이온(**Chitosan**) vs 음이온(**Hyaluronic acid·Alginate·Carbomer·CMC**)",
            "level": 2,
            "children": [
              {
                "title": "물리적 겔(Physical gel) & PLGA",
                "keyLabel": "물리적 겔 / PLGA",
                "keys": [
                  "물리적겔",
                  "physicalgel",
                  "plga",
                  "수소결합",
                  "소수성",
                  "이온결합"
                ],
                "note": "물리적 겔 3기전 = **수소결합·소수성 상호작용·이온결합**(가역) / **PLGA** = 생분해성 서방형 미립구",
                "level": 3
              },
              {
                "title": "키토산 vs 히알루론산 심화",
                "keyLabel": "키토산·히알루론산 심화",
                "keys": [
                  "키틴",
                  "탈아세틸화",
                  "점막부착",
                  "보습",
                  "관절",
                  "윤활",
                  "키토산",
                  "히알루론산"
                ],
                "note": "**키토산** = 키틴 탈아세틸화·양이온·점막부착성 / **히알루론산** = 음이온·보습·관절윤활·비면역원성",
                "level": 6
              }
            ],
            "miniQ": {
              "q": "천연 고분자 중 거의 유일하게 양이온성(+)을 띠는 것은?",
              "opts": [
                "Chitosan (키토산)",
                "Hyaluronic acid",
                "Alginate · Carbomer"
              ],
              "ans": 0
            }
          },
          {
            "title": "PEGylation & 약제 용도",
            "keyLabel": "PEGylation / 용도",
            "keys": [
              "peg",
              "pegylation",
              "페길화",
              "용도"
            ],
            "note": "단백질 수식과 제형 응용",
            "level": 3,
            "children": [
              {
                "title": "PEGylation 서술형 ★ (4개년)",
                "keyLabel": "PEG 효과 / 반감기·면역원성",
                "keys": [
                  "peg",
                  "pegylation",
                  "반감기",
                  "순환시간",
                  "면역원성",
                  "옵소닌",
                  "auc",
                  "청소율"
                ],
                "note": "PEG 친수성 껍질 → 옵소닌·대식세포 회피 → ① 혈중 **반감기**·**순환시간(AUC)** **↑** ② **면역원성**·**청소율** **↓**",
                "level": 5
              },
              {
                "title": "고분자 약제 용도 5가지",
                "keyLabel": "용도 5가지 / 맛차폐·코팅",
                "keys": [
                  "용도",
                  "5가지",
                  "맛차폐",
                  "tastemasking",
                  "코팅",
                  "필름코팅",
                  "방출조절"
                ],
                "note": "맛 차폐(taste masking)·필름 코팅·결합제·점도증가/현탁화제·방출조절",
                "level": 5
              }
            ]
          }
        ]
      }
    ],
    "20": [
      {
        "title": "현탁제 (고체 + 액체, >1 μm)",
        "icon": "🧪",
        "cue": "비커 바닥: 느슨한 솜덩이(응집) vs 콘크리트(해교 Cake)",
        "figId": "fig_20_floc_defloc",
        "keyLabel": "현탁제",
        "keys": [
          "현탁제",
          "현탁",
          "suspension"
        ],
        "note": "응집 = **재현탁 O**, 해교 = **Cake** 형성",
        "level": 1,
        "children": [
          {
            "title": "응집계 (Flocculated) ★",
            "keyLabel": "응집계 / Flocculated",
            "keys": [
              "응집",
              "응집계",
              "flocculated",
              "재현탁"
            ],
            "note": "침강 **빠름** · 상층액 **맑음** · 경계면 뚜렷 · F 큼 · Cake **X** · **재현탁 O**",
            "level": 2,
            "children": [
              {
                "title": "응집제 3가지 ★",
                "keyLabel": "응집제 / 전해질·계면·고분자",
                "keys": [
                  "응집제",
                  "전해질",
                  "계면활성제",
                  "친수성고분자",
                  "고분자"
                ],
                "note": "**전해질 · 계면활성제 · 친수성 고분자**",
                "level": 3
              },
              {
                "title": "침강 공식 (Stokes & F/β) ★",
                "keyLabel": "Stokes / F·β",
                "keys": [
                  "stokes",
                  "스토크스",
                  "침강",
                  "침강용적",
                  "응집도",
                  "f",
                  "beta",
                  "베타"
                ],
                "note": "**Stokes 식**: v = d²(ρs−ρ0)g / (18η0) / 침강용적 **F = Vu/V0**, 응집도 **β = F/F∞ = Vu/V∞** (β ≥ 1)",
                "level": 4
              }
            ],
            "miniQ": {
              "q": "응집계 현탁제의 특징으로 옳은 것은?",
              "opts": [
                "침강 빠름 · Cake X · 재현탁 O",
                "침강 느림 · 상층액 혼탁 · Cake O",
                "침강 느림 · 경계면 뚜렷 · 재현탁 X"
              ],
              "ans": 0
            }
          },
          {
            "title": "해교계 (Deflocculated) ★",
            "keyLabel": "해교계 / Deflocculated",
            "keys": [
              "해교",
              "해교계",
              "deflocculated",
              "cake",
              "케이크"
            ],
            "note": "침강 **느림** · 상층액 **혼탁** · 경계면 불명확 · F 작음 · **Cake** 형성 · **재현탁 X**",
            "level": 2,
            "children": [
              {
                "title": "유동학 & 숙성",
                "keyLabel": "틱소트로피 / 오스트발트",
                "keys": [
                  "유동학",
                  "틱소트로피",
                  "thixotropy",
                  "유사소성",
                  "pseudoplastic",
                  "벤토나이트",
                  "비검",
                  "오스트발트",
                  "숙성"
                ],
                "note": "벤토나이트·비검 = **틱소트로피** + **유사소성** / **오스트발트 숙성** = 작은 입자 녹아 큰 입자에 재석출",
                "level": 4
              },
              {
                "title": "제조·구조화된 비히클",
                "keyLabel": "콜로이드밀 / 구조화비히클",
                "keys": [
                  "콜로이드밀",
                  "구조화",
                  "비히클",
                  "structuredvehicle",
                  "제조"
                ],
                "note": "콜로이드 밀로 분산 / **구조화된 비히클**은 점도↑로 침강 지연(단 해교 상태 단독 사용 시 Cake 위험 → 응집과 병행)",
                "level": 6
              }
            ]
          }
        ]
      },
      {
        "title": "유제 / 에멀전 (물 + 기름)",
        "icon": "🫧",
        "cue": "물·기름 드레싱: 흔들면 복구(크리밍) vs 완전 분리(합일)",
        "figId": "fig_20_emulsion",
        "keyLabel": "유제 / 에멀전",
        "keys": [
          "유제",
          "유탁액",
          "에멀전",
          "emulsion"
        ],
        "note": "크리밍 = **가역**, 합일 = **비가역**",
        "level": 1,
        "children": [
          {
            "title": "O/W vs W/O & 유화제",
            "keyLabel": "O/W·W/O / HLB·Bancroft",
            "keys": [
              "ow",
              "wo",
              "bancroft",
              "방크로프트",
              "hlb",
              "tween",
              "span",
              "유화제"
            ],
            "note": "**Bancroft 법칙**(유화제 잘 녹는 쪽이 외상): O/W = **Tween(HLB 8~18)** / W/O = **Span(HLB 3~6)**",
            "level": 2,
            "children": [
              {
                "title": "유화제 3분류 & 마이크로에멀전 ★",
                "keyLabel": "유화제 3종 / 마이크로에멀전",
                "keys": [
                  "유화제",
                  "단분자막",
                  "다분자막",
                  "미세고체",
                  "마이크로에멀전",
                  "microemulsion",
                  "나노",
                  "nm"
                ],
                "note": "유화제 3종: 계면활성제(단분자막)·친수성 콜로이드(다분자막)·미세고체입자 / **마이크로에멀전** = **10~100 nm**, 투명, 열역학적 안정",
                "level": 3
              }
            ],
            "miniQ": {
              "q": "O/W(수중유형) 유제 제조에 주로 쓰이는 친수성 유화제는?",
              "opts": [
                "Tween (HLB 8~18)",
                "Span (HLB 3~6)",
                "바셀린 (유지성)"
              ],
              "ans": 0
            }
          },
          {
            "title": "불안정 현상 & 전상",
            "keyLabel": "크리밍·합일 / 전상",
            "keys": [
              "불안정",
              "크리밍",
              "creaming",
              "합일",
              "coalescence",
              "파괴",
              "breaking",
              "전상"
            ],
            "note": "가역(**크리밍·응집**) vs 비가역(**합일·파괴**)",
            "level": 2,
            "children": [
              {
                "title": "Stokes 크리밍 부호",
                "keyLabel": "크리밍 음수(−)",
                "keys": [
                  "음수",
                  "부상",
                  "밀도차",
                  "광유",
                  "크리밍",
                  "stokes"
                ],
                "note": "분산상(기름 ρ=0.90) < 연속상(물 ρ=1.05)이면 v < 0 (**상향 크리밍**)",
                "level": 4
              },
              {
                "title": "전상(Phase inversion) & 안정화 4인자 ★",
                "keyLabel": "전상 의의 / 안정화 4인자",
                "keys": [
                  "전상",
                  "phaseinversion",
                  "안정화",
                  "4인자",
                  "미세액적",
                  "계면장력"
                ],
                "note": "전상 의의 = 계면장력 극소화로 **미세**·**균일** 액적 제조 / 안정화 4인자 = 액적 크기↓·밀도차↓·연속상 점도↑·견고한 계면막",
                "level": 5
              },
              {
                "title": "유제 흐름성 (내상 부피분율 φ)",
                "keyLabel": "흐름성 / φ 0.05·0.74",
                "keys": [
                  "흐름성",
                  "부피분율",
                  "0.05",
                  "0.74",
                  "최밀충전",
                  "뉴턴"
                ],
                "note": "**φ < 0.05** = 뉴턴 유동 / **φ > 0.74**(최밀충전) = 점도 급증·전상 또는 파괴 위험",
                "level": 6
              }
            ]
          }
        ]
      },
      {
        "title": "반고체 (연고 · 크림 · 겔)",
        "icon": "🧴",
        "cue": "스펀지 젤리: 물 뱉기(이장) · 커지기(팽윤) · 그대로(침윤)",
        "keyLabel": "반고체 / 연고·겔",
        "keys": [
          "반고체",
          "반고형제",
          "연고",
          "크림",
          "겔",
          "gel"
        ],
        "note": "겔 3대 용어: **이장 · 팽윤 · 침윤**",
        "level": 1,
        "children": [
          {
            "title": "기제 & 겔 현상 ★",
            "keyLabel": "기제 / 겔 현상",
            "keys": [
              "기제",
              "겔",
              "반고체"
            ],
            "note": "고체와 액체 사이의 고유 특성",
            "level": 2,
            "children": [
              {
                "title": "흡수 기제 · 수가 · 겔 3종 ★",
                "keyLabel": "흡수기제·수가 / 이장·팽윤·침윤",
                "keys": [
                  "흡수기제",
                  "흡수",
                  "수가",
                  "waternumber",
                  "이장",
                  "syneresis",
                  "팽윤",
                  "swelling",
                  "침윤",
                  "imbibition"
                ],
                "note": "**흡수 기제**(무수→유제 형성), **수가**(기제 100g당 20°C 최대 물 흡수량), **이장**(물 삐져나옴)·**팽윤**(부피↑)·**침윤**(부피변화 X)",
                "level": 3
              },
              {
                "title": "연고·크림·겔·좌제 기제 비교",
                "keyLabel": "유지·흡수·수용 / 좌제",
                "keys": [
                  "유지성",
                  "바셀린",
                  "라놀린",
                  "수용성",
                  "좌제",
                  "카카오버터",
                  "peg"
                ],
                "note": "유지성(바셀린) vs 흡수(라놀린) vs 수용성(PEG) / 좌제: 카카오버터(체온 용융·다형 주의) vs PEG(체액 용해)",
                "level": 6
              }
            ]
          }
        ]
      }
    ],
    "21": [
      {
        "title": "콜로이드 3종 분류 (1 nm ~ 1 μm)",
        "icon": "🤝",
        "cue": "물과 친한 인싸(친용매) · 아싸(소용매) · 양면성(회합)",
        "keyLabel": "콜로이드 3종",
        "keys": [
          "콜로이드",
          "3종",
          "분류",
          "친용매",
          "소용매",
          "회합"
        ],
        "note": "**친용매**(코아세르베이션) vs **소용매**(DLVO·보호작용) vs **회합**(CMC·미셀)",
        "level": 1,
        "children": [
          {
            "title": "친용매성 (Lyophilic)",
            "keyLabel": "친용매성",
            "keys": [
              "친용매성",
              "친용매",
              "lyophilic",
              "수화층"
            ],
            "note": "물 옷(수화층)으로 자발적 분산·열역학적 안정",
            "level": 2,
            "children": [
              {
                "title": "염석 & 코아세르베이션 ★",
                "keyLabel": "염석·Hofmeister / 코아세르베이션",
                "keys": [
                  "염석",
                  "hofmeister",
                  "호프마이스터",
                  "코아세르베이션",
                  "coacervation",
                  "젤라틴",
                  "아라비아고무"
                ],
                "note": "다량 전해질 염석(**Hofmeister 계열**) / 반대 전하 혼합 분리 = **코아세르베이션**(젤라틴+ + 아라비아고무−)",
                "level": 3
              }
            ]
          },
          {
            "title": "소용매성 (Lyophobic)",
            "figId": "fig_21_dlvo",
            "keyLabel": "소용매성 / DLVO",
            "keys": [
              "소용매성",
              "소용매",
              "lyophobic",
              "dlvo",
              "분산법",
              "응축법",
              "전기이중층"
            ],
            "note": "비자발(분산법/응축법) · 표면 전하 반발(**DLVO**)로 유지",
            "level": 2,
            "children": [
              {
                "title": "Schulze-Hardy & 보호작용·금수 ★",
                "keyLabel": "Schulze-Hardy / 보호작용·금수",
                "keys": [
                  "schulze",
                  "hardy",
                  "슐체",
                  "하디",
                  "원자가",
                  "보호작용",
                  "protective",
                  "금수",
                  "goldnumber"
                ],
                "note": "소량 전해질 응집 = **Schulze-Hardy**(반대 이온 원자가↑ 급증) / 친수성 콜로이드 코팅 = **보호작용** (금수 **작을수록** 우수!)",
                "level": 3,
                "miniQ": {
                  "q": "친수성 콜로이드의 보호작용이 '우수할수록' 금수(Gold number)는?",
                  "opts": [
                    "작아진다",
                    "커진다",
                    "변화 없다"
                  ],
                  "ans": 0
                }
              },
              {
                "title": "전위결정이온 vs 제타전위 & Donnan",
                "keyLabel": "Nernst·제타전위 / Donnan",
                "keys": [
                  "전위결정이온",
                  "nernst",
                  "네른스트",
                  "제타전위",
                  "제타",
                  "zeta",
                  "미끄럼면",
                  "donnan",
                  "도난"
                ],
                "note": "표면 Nernst 전위 vs 미끄럼면 **제타전위(ζ)** / **Donnan 막평형** = 비투과성 고분자 이온이 반대쪽 약물 이온 분포 변화",
                "level": 6
              }
            ]
          },
          {
            "title": "회합 콜로이드 (Association)",
            "figId": "fig_21_cmc",
            "keyLabel": "회합 / CMC",
            "keys": [
              "회합",
              "회합콜로이드",
              "association",
              "cmc",
              "임계미셀농도"
            ],
            "note": "양친매성 분자가 **CMC** 이상에서 자발적 미셀 형성",
            "level": 2,
            "children": [
              {
                "title": "미셀 · 리포좀 · Krafft/Cloud 점 ★",
                "figId": "fig_21_liposome",
                "keyLabel": "미셀·리포좀 / Krafft·Cloud",
                "keys": [
                  "미셀",
                  "micelle",
                  "리포좀",
                  "liposome",
                  "인지질",
                  "이중층",
                  "krafft",
                  "크라프트",
                  "cloud",
                  "운점"
                ],
                "note": "**미셀**(단분자층·소수성 코어) vs **리포좀**(인지질 이중층: 수성 코어=친수성, 지질막=소수성) / 이온성=**Krafft 점**, 비이온성=**Cloud point**",
                "level": 3,
                "miniQ": {
                  "q": "리포좀에서 '친수성 약물'이 주로 탑재되는 위치는?",
                  "opts": [
                    "안쪽 수성 코어",
                    "인지질 이중층 막 사이",
                    "바깥쪽 유기용매"
                  ],
                  "ans": 0
                }
              },
              {
                "title": "혼합 CMC & 가용화 pH 효과",
                "keyLabel": "혼합CMC / 비이온화 가용화",
                "keys": [
                  "혼합cmc",
                  "조화평균",
                  "가용화",
                  "비이온화",
                  "ph"
                ],
                "note": "혼합 계면활성제 CMC는 조화평균 형태 / 약산·약염기 약물은 **비이온화형**일 때 미셀 코어 가용화 최대",
                "level": 6
              }
            ]
          }
        ]
      },
      {
        "title": "콜로이드 성질 · 전달체 · 나노 측정",
        "icon": "🔬",
        "cue": "빛(광산란) · 움직임(삼투압) · 전기(제타전위)로 나노 재기",
        "keyLabel": "성질·전달체·나노측정",
        "keys": [
          "성질",
          "광학",
          "동역학",
          "전기동력학",
          "전달체",
          "나노",
          "입도"
        ],
        "note": "광학·동역학·전기동력학으로 분자량·안정성·입도 측정",
        "level": 1,
        "children": [
          {
            "title": "3대 성질 공식 ★",
            "keyLabel": "광산란·Stokes-Einstein·삼투압·Einstein",
            "keys": [
              "광산란",
              "탁도",
              "tyndall",
              "stokes",
              "einstein",
              "아인슈타인",
              "삼투압",
              "rtm",
              "상대점도",
              "전기영동",
              "전기삼투",
              "141"
            ],
            "note": "광학(광산란·탁도→분자량) / 동역학(**Stokes-Einstein** D=kT/6πηr, **삼투압 y절편=RT/M**, **Einstein 점도** ηrel=1+2.5φ) / 전기동력학(전기영동·전기삼투·유동/침강전위, **ζ=141·v/E**)",
            "level": 4
          },
          {
            "title": "나노 입도 측정 & DDS (2025 기출 ★)",
            "keyLabel": "직교성 / DLS·cryo-TEM / DDS",
            "keys": [
              "직교성",
              "dls",
              "cryo",
              "cryotem",
              "전자현미경",
              "dds",
              "1nm",
              "1μm",
              "1000nm"
            ],
            "note": "8판 크기 = **1 nm~1 μm**(구판 500 nm 주의) / **직교성**(다중 원리 조합) / **DLS**(다분산 취약) / **cryo-TEM**(건조·열화 방지) / DDS 4종(미셀·리포좀·하이드로겔·나노입자)",
            "level": 5,
            "children": [
              {
                "title": "심화 입도 기법 & EUNCL/NCI-NCL",
                "keyLabel": "PTA·AF4·DCS·TRPS / NCL",
                "keys": [
                  "pta",
                  "af4",
                  "fff",
                  "dcs",
                  "auc",
                  "trps",
                  "euncl",
                  "ncincl",
                  "ncl"
                ],
                "note": "PTA(입자추적)·AF4/FFF(흐름장분획)·DCS/AUC(원심침강)·TRPS / EUNCL·NCI-NCL 3단계 특성화",
                "level": 6
              }
            ]
          }
        ]
      }
    ],
    "22": [
      {
        "title": "분말 유동성 지표",
        "icon": "⏳",
        "cue": "모래시계: 경사 완만(안식각↓)하고 덜 다져질수록(Carr↓) 잘 흐름",
        "figId": "fig_22_flow",
        "keyLabel": "유동성 / 안식각·Carr·Hausner",
        "keys": [
          "유동성",
          "안식각",
          "carr",
          "카르",
          "hausner",
          "하우스너"
        ],
        "note": "**안식각** · **Carr** · **Hausner** 모두 **작을수록** 유동성 우수",
        "level": 1,
        "children": [
          {
            "title": "유동성 공식 3종 ★ (9개년)",
            "keyLabel": "tanθ / Carr / Hausner 공식",
            "keys": [
              "tan",
              "안식각",
              "carr",
              "압축성지수",
              "hausner",
              "벌크밀도",
              "탭밀도"
            ],
            "note": "안식각 **tan θ = h/r**(≤25~30° 우수) / **Carr 지수 = 100×(ρtap−ρbulk)/ρtap**(≤10~15%) / **Hausner 비 = ρtap/ρbulk**(≤1.18)",
            "level": 4
          }
        ]
      },
      {
        "title": "정제 5대 첨가제 + 혼합가공",
        "icon": "🏭",
        "cue": "알약 공장 5단계: 몸집(부형)→풀(결합)→흐름(유동화)→기계기름(활택)→폭탄(붕해)",
        "keyLabel": "5대 첨가제",
        "keys": [
          "첨가제",
          "5대",
          "부형",
          "결합",
          "붕해",
          "활택",
          "유동화"
        ],
        "note": "**부형 · 결합 · 붕해 · 활택 · 유동화**",
        "level": 1,
        "children": [
          {
            "title": "핵심 구분 2가지 ★",
            "keyLabel": "활택 vs 유동화 / 결합 vs 습윤",
            "keys": [
              "활택제",
              "활택",
              "유동화제",
              "유동화",
              "결합제",
              "습윤제",
              "sls"
            ],
            "note": "**활택제**(금속 펀치·다이 마찰↓) vs **유동화제**(입자 간 마찰↓) / **결합제**(PVP·HPMC) vs **습윤제**(SLS)",
            "level": 2,
            "children": [
              {
                "title": "대표 예시 & Cellactose ★",
                "keyLabel": "Mg stearate·Aerosil·슈퍼붕해제·Cellactose",
                "keys": [
                  "부형제",
                  "lactose",
                  "mcc",
                  "붕해제",
                  "alginic",
                  "슈퍼붕해제",
                  "ssg",
                  "crospovidone",
                  "croscarmellose",
                  "magnesium",
                  "stearate",
                  "aerosil",
                  "cellactose",
                  "셀락토스"
                ],
                "note": "부형(Lactose·Starch·Mannitol·DCP·MCC) / 붕해(Alginic acid + 슈퍼붕해제 3종: **SSG**·**Crospovidone**·**Croscarmellose**) / 활택(**Mg stearate**) / 유동화(**Aerosil**·Talc) / **Cellactose**(α-lactose 75 : cellulose 25)",
                "level": 3
              },
              {
                "title": "다기능 첨가제",
                "keyLabel": "다기능 / MCC·Starch",
                "keys": [
                  "다기능",
                  "복수기능",
                  "mcc",
                  "starch",
                  "전분"
                ],
                "note": "**MCC · Starch**는 한 성분으로 부형제·결합제·붕해제 복수 기능 수행",
                "level": 4
              }
            ],
            "miniQ": {
              "q": "타정기 펀치·다이 같은 '금속 접촉면' 마찰을 줄이는 첨가제는?",
              "opts": [
                "활택제 (Mg stearate)",
                "유동화제 (Aerosil)",
                "습윤제 (SLS)"
              ],
              "ans": 0
            }
          },
          {
            "title": "코팅 · 주사제 · 첨가제 규제",
            "keyLabel": "코팅·주사제 / GRAS·IID",
            "keys": [
              "코팅",
              "주사제",
              "gras",
              "iid",
              "규제",
              "등장성",
              "무균"
            ],
            "note": "방출조절 코팅(장용·서방) / 정맥 주사제(무균·발열성물질 제거·등장성·pH) / **GRAS · FDA IID**(비활성성분 DB)",
            "level": 5,
            "children": [
              {
                "title": "약전 3종 · 생물약제학적 기능 · 염 표시",
                "keyLabel": "약전 / 생물약제학 / 유리염기",
                "keys": [
                  "약전",
                  "usp",
                  "ep",
                  "jp",
                  "생물약제학",
                  "생물약제학적",
                  "유리염기",
                  "freebase",
                  "염표시"
                ],
                "note": "약전(USP-NF·EP·JP) / 첨가제는 단순 불활성이 아니라 용출·안정성·투과도에 영향 / 염 표기 시 **유리염기(free base) 상당량** 주의",
                "level": 6
              }
            ]
          }
        ]
      }
    ],
    "23": [
      {
        "title": "QbD & 프리포뮬레이션 4대 성질",
        "icon": "📐",
        "cue": "설계도 4칸: 물·열(물리) / 힘·압축(기계) / 세포막(생물) / 분해(화학)",
        "figId": "fig_23_mech",
        "keyLabel": "QbD / 프리포뮬레이션",
        "keys": [
          "qbd",
          "프리포뮬레이션",
          "4대성질",
          "물리",
          "기계"
        ],
        "note": "**물리** vs **기계**(**탄성**·**경도**) 구분이 최다 함정",
        "level": 1,
        "children": [
          {
            "title": "4대 성질 분류 ★ (4개년)",
            "keyLabel": "물리·기계·생물·화학",
            "keys": [
              "물리적",
              "기계적",
              "생물학적",
              "화학적",
              "탄성",
              "가소성",
              "취성",
              "경도",
              "분배계수",
              "logp"
            ],
            "note": "물리(융점·흡습성·용해도·용출·pKa) / 기계(**탄성·가소성·취성·압축성·경도**) / 생물(**분배계수 log P/D**·막투과도) / 화학(가수분해·산화·광안정성)",
            "level": 2,
            "children": [
              {
                "title": "QbD (Quality by Design)",
                "keyLabel": "QbD / 설계기반 품질고도화",
                "keys": [
                  "qbd",
                  "qualitybydesign",
                  "설계기반",
                  "품질고도화"
                ],
                "note": "설계기반 품질고도화 — 제조 전 설계 단계부터 품질 확보",
                "level": 3
              },
              {
                "title": "물리적 성질 식 · 습윤성 · 무정형",
                "keyLabel": "GSE·Noyes-Whitney / 접촉각·무정형",
                "keys": [
                  "gse",
                  "noyes",
                  "noyeswhitney",
                  "henderson",
                  "습윤성",
                  "접촉각",
                  "90",
                  "무정형",
                  "amorphous"
                ],
                "note": "관련 식: **GSE · Noyes-Whitney · Henderson-Hasselbalch** / 접촉각 <90° 습윤 / **무정형** = 용해도↑, 안정성↓",
                "level": 4
              },
              {
                "title": "흡습/탈습 · 광분해 · 입도 분리 · 유기염",
                "keyLabel": "CRH·광분해·입도분리·유기염",
                "keys": [
                  "흡습",
                  "탈습",
                  "crh",
                  "광분해",
                  "진밀도",
                  "입도분리",
                  "segregation",
                  "유기염"
                ],
                "note": "임계상대습도(CRH) 흡습 그래프 · 광분해 방지 불투명 코팅 · 진밀도/입도 분리(Segregation) · **유기염**(용해도·융점·흡습성 조절 용이)",
                "level": 6
              }
            ],
            "miniQ": {
              "q": "탄성계수·가소성·경도는 4대 성질 중 어디에 속하는가?",
              "opts": [
                "기계적 성질",
                "물리적 성질",
                "생물학적 성질"
              ],
              "ans": 0
            }
          }
        ]
      },
      {
        "title": "방출 양상 & BCS 극복 전략",
        "icon": "🎯",
        "cue": "흡수 2관문: 안 녹으면(II) 쪼개고, 못 뚫으면(III) 변장·문열기",
        "figId": "fig_23_release",
        "keyLabel": "방출 / BCS II·III",
        "keys": [
          "방출",
          "bcs",
          "class2",
          "class3",
          "지연형",
          "서방형"
        ],
        "note": "BCS II(**안 녹음**) · BCS III(**못 뚫음**) 극복",
        "level": 1,
        "children": [
          {
            "title": "방출 양상",
            "keyLabel": "방출 양상",
            "keys": [
              "방출",
              "방출양상",
              "지연",
              "서방"
            ],
            "note": "복용 후 약물이 나오는 패턴 (**지연형** vs **서방형**)",
            "level": 2,
            "children": [
              {
                "title": "지연형 방출 (Delayed)",
                "keyLabel": "지연형 / Delayed",
                "keys": [
                  "지연형",
                  "지연방출",
                  "delayed",
                  "장용정"
                ],
                "note": "복용 즉시가 아닌 **특정 시각·부위**(예: 장용정)에서 방출",
                "level": 2
              },
              {
                "title": "서방형 방출 (Extended)",
                "keyLabel": "서방형 / Extended",
                "keys": [
                  "서방형",
                  "지속형",
                  "extended",
                  "sustained"
                ],
                "note": "오랜 시간에 걸쳐 **서서히** 지속 방출",
                "level": 2
              }
            ]
          },
          {
            "title": "BCS 극복 전략 ★",
            "keyLabel": "BCS 극복",
            "keys": [
              "bcs",
              "bcs극복",
              "극복전략",
              "극복"
            ],
            "note": "**Class II**(안 녹음)와 **Class III**(못 뚫음) 4가지 전략 구분",
            "level": 5,
            "children": [
              {
                "title": "BCS Class II 극복 4가지 ★",
                "keyLabel": "BCS II / 용해도↓",
                "keys": [
                  "bcs2",
                  "class2",
                  "용해도",
                  "미분화",
                  "염형성",
                  "고체분산체"
                ],
                "note": "**용해도↓** 문제 → ① **입자크기 감소**(미분화) ② **염 형성** ③ **무정형**·**고체분산체** ④ **가용화**·**침전 저해제**",
                "level": 5,
                "miniQ": {
                  "q": "안 녹는 BCS Class II 약물의 용해도 극복 전략이 아닌 것은?",
                  "opts": [
                    "투과 증진제 (Class III 전략)",
                    "입자 크기 감소 (미분화)",
                    "염 형성 · 고체분산체"
                  ],
                  "ans": 0
                }
              },
              {
                "title": "BCS Class III 극복 4가지 ★",
                "keyLabel": "BCS III / 투과도↓",
                "keys": [
                  "bcs3",
                  "class3",
                  "투과도",
                  "프로드러그",
                  "투과증진제",
                  "이온쌍"
                ],
                "note": "**투과도↓** 문제 → ① **프로드러그** ② **투과 증진제** ③ **이온쌍 형성** ④ **생체부착성 고분자**",
                "level": 5,
                "miniQ": {
                  "q": "장벽을 못 뚫는 BCS Class III 약물의 흡수 개선 전략은?",
                  "opts": [
                    "프로드러그 · 투과 증진제 · 이온쌍",
                    "미분화 · 무정형화",
                    "활택제 과량 첨가"
                  ],
                  "ans": 0
                }
              }
            ]
          }
        ]
      },
      {
        "title": "정제 최종 품질시험 4종",
        "icon": "🥁",
        "cue": "출하 검사: 무게(균일성) · 누르기(경도) · 드럼(마손도) · 물속(붕해/용출)",
        "keyLabel": "품질시험 4종",
        "keys": [
          "품질시험",
          "시험",
          "균일성",
          "경도",
          "마손도",
          "붕해",
          "용출"
        ],
        "note": "**균일성** · **경도** · **마손도** · **붕해**/**용출**",
        "level": 1,
        "children": [
          {
            "title": "4대 시험 정의 & 마손도 공식 ★",
            "keyLabel": "균일성·경도·마손도·붕해/용출",
            "keys": [
              "균일성",
              "경도",
              "파쇄강도",
              "마손도",
              "friability",
              "붕해",
              "붕해시험",
              "용출",
              "용출시험"
            ],
            "note": "① 제제 균일성(함량·질량) ② 경도(파쇄강도) ③ **마손도**(드럼 회전 마모) ④ **붕해**(깨지는 시간) vs **용출**(녹는 속도)",
            "level": 3,
            "children": [
              {
                "title": "마손도 계산식",
                "keyLabel": "마손도 공식 / ≤1%",
                "keys": [
                  "마손도",
                  "계산",
                  "w0",
                  "w1",
                  "1%",
                  "공식"
                ],
                "note": "**마손도(%) = (W0 − W1) / W0 × 100** (보통 ≤ 1.0% 적합)",
                "level": 4
              }
            ]
          }
        ]
      }
    ]
  },
  "passes": [
    {
      "pass": 1,
      "short": "1회독",
      "name": "큰 방 세우기",
      "estMin": 10,
      "goal": "주소의 '시/도' 단계 — 6개 장의 가장 큰 방(뼈대)만 먼저 잡기",
      "color": "#6366f1",
      "questions": [
        {
          "qid": "sp:p1:1",
          "ch": 16,
          "kind": "ox",
          "stem": "[16장] 단백질·핵산 같은 바이오의약품은 저분자 합성의약품보다 입체구조(고차구조)가 약해 변성과 표면 흡착에 민감하다.",
          "payload": true,
          "exp": "단백질의 2~4차 구조는 약한 수소결합 등으로 유지되므로 열·pH·계면 흡착에 쉽게 변성됩니다."
        },
        {
          "qid": "sp:p1:2",
          "ch": 17,
          "kind": "short",
          "stem": "[17장] 고분자 사슬 사이에 윤활유처럼 들어가 사슬을 잘 움직이게 하여 Tg(유리전이온도)를 낮추는 물질은? (한글 또는 영문)",
          "payload": [
            "가소제",
            "plasticizer"
          ],
          "exp": "가소제(plasticizer)는 고분자 사슬 사이 자유부피를 늘려 Tg를 낮춥니다."
        },
        {
          "qid": "sp:p1:3",
          "ch": 17,
          "kind": "short",
          "stem": "[17장] 천연 고분자 중 거의 유일하게 양이온성(+)을 띠는 대표 고분자는? (한글 또는 영문)",
          "payload": [
            "키토산",
            "chitosan"
          ],
          "exp": "Chitosan(키토산)은 양이온성 천연 고분자이며, 히알루론산·알긴산·CMC 등은 음이온성입니다."
        },
        {
          "qid": "sp:p1:4",
          "ch": 20,
          "kind": "mc",
          "stem": "[20장] 현탁제에서 입자가 느슨한 덩어리로 빨리 가라앉지만, Cake를 만들지 않아 흔들면 쉽게 재현탁되는 상태는?",
          "payload": [
            "응집계 (Flocculated)",
            "해교계 (Deflocculated)",
            "합일계 (Coalesced)",
            "전상계 (Phase inverted)"
          ],
          "exp": "응집계는 침강은 빠르지만 느슨한 망상구조로 Cake가 안 생겨 흔들면 재현탁됩니다. 반대로 해교계는 단단한 Cake를 형성합니다."
        },
        {
          "qid": "sp:p1:5",
          "ch": 20,
          "kind": "mc",
          "stem": "[20장] 유제(에멀전)의 물리적 불안정 현상 중, 계면막이 무너져 물과 기름이 완전히 합쳐지는 '비가역적' 현상은?",
          "payload": [
            "합일 (Coalescence)",
            "크리밍 (Creaming)",
            "응집 (Flocculation)",
            "침윤 (Imbibition)"
          ],
          "exp": "크리밍과 응집은 흔들면 되돌아오는 가역적 현상이고, 합일(coalescence)과 파괴(breaking)는 비가역적입니다."
        },
        {
          "qid": "sp:p1:6",
          "ch": 21,
          "kind": "mc",
          "stem": "[21장] 계면활성제가 일정 농도(CMC) 이상에서 스스로 뭉쳐 미셀(Micelle)을 이루는 콜로이드 유형은?",
          "payload": [
            "회합 콜로이드 (Association)",
            "친용매성 콜로이드 (Lyophilic)",
            "소용매성 콜로이드 (Lyophobic)",
            "조분산 콜로이드 (Coarse)"
          ],
          "exp": "양친매성 분자가 CMC 이상에서 자발적으로 미셀을 형성하는 것이 회합 콜로이드입니다."
        },
        {
          "qid": "sp:p1:7",
          "ch": 22,
          "kind": "ox",
          "stem": "[22장] 분말의 안식각(Angle of repose)과 Carr 지수는 값이 '클수록' 분말의 유동성이 우수하다.",
          "payload": false,
          "exp": "반대입니다! 안식각·Carr 지수·Hausner 비 모두 값이 '작을수록' 마찰이 적고 유동성이 좋습니다."
        },
        {
          "qid": "sp:p1:8",
          "ch": 22,
          "kind": "mc",
          "stem": "[22장] 정제를 찍을 때 타정기 펀치·다이 같은 '금속 기계면'에 가루가 달라붙지 않게 마찰을 줄여주는 첨가제는?",
          "payload": [
            "활택제 (Lubricant)",
            "유동화제 (Glidant)",
            "붕해제 (Disintegrant)",
            "부형제 (Diluent)"
          ],
          "exp": "활택제(예: Mg stearate)는 금속면과의 마찰을 줄이고, 유동화제(예: Aerosil)는 가루 입자끼리의 마찰을 줄입니다."
        },
        {
          "qid": "sp:p1:9",
          "ch": 23,
          "kind": "mc",
          "stem": "[23장] 경구용 고형제 프리포뮬레이션에서 '탄성, 가소성, 취성, 경도'는 4대 성질 중 어디에 속하는가?",
          "payload": [
            "기계적 성질",
            "물리적 성질",
            "생물학적 성질",
            "화학적 성질"
          ],
          "exp": "탄성·가소성·취성·압축성·경도는 물리적 성질이 아니라 '기계적 성질'입니다. (단골 함정!)"
        },
        {
          "qid": "sp:p1:10",
          "ch": 23,
          "kind": "mc",
          "stem": "[23장] BCS 분류에서 '용해도(녹는 능력)는 낮고, 투과도는 높은' Class II 약물의 핵심 과제는?",
          "payload": [
            "용해도 및 용출속도 증가",
            "장벽 막투과도 증가",
            "화학적 가수분해 억제",
            "정제 경도 감소"
          ],
          "exp": "BCS Class II는 '안 녹는 것'이 문제이므로 미분화·염 형성·고체분산체 등으로 용해도를 높입니다. (Class III가 투과도 문제)"
        }
      ]
    },
    {
      "pass": 2,
      "short": "2회독",
      "name": "방 안의 방 (구분)",
      "estMin": 10,
      "goal": "주소의 '구' 단계 — 큰 방 안에서 시험 단골 A vs B 하위 방 펼치기",
      "color": "#0ea5e9",
      "questions": [
        {
          "qid": "sp:p2:1",
          "ch": 16,
          "kind": "mc",
          "stem": "[16장] 다음 중 단백질의 '고차구조(2·3·4차)' 결정 방법이 아니라 '분자량' 측정법에 해당하는 것은?",
          "payload": [
            "SDS-PAGE",
            "원편광 이색성 (CD)",
            "X-선 결정법",
            "NMR"
          ],
          "exp": "SDS-PAGE, MS, 초원심분리, SEC는 분자량 측정법이고, X-ray·NMR·CD·FT-IR이 고차구조 분석법입니다."
        },
        {
          "qid": "sp:p2:2",
          "ch": 16,
          "kind": "ox",
          "stem": "[16장] siRNA는 부분 상보성을 이용해 여러 종류의 mRNA 표적을 동시에 조절하고, miRNA는 단일 표적에 특이적이다.",
          "payload": false,
          "exp": "서로 바뀌었습니다! siRNA가 상보성이 높은 특정 표적 mRNA 중심이고, miRNA가 부분 상보로 여러 표적을 조절합니다."
        },
        {
          "qid": "sp:p2:3",
          "ch": 17,
          "kind": "mc",
          "stem": "[17장] 다음 중 고분자의 유리전이온도(Tg)를 '높이는' 요인이 아닌 것은?",
          "payload": [
            "가소제(plasticizer) 첨가",
            "고분자 사슬 길이 증가",
            "부피가 크고 극성인 측쇄기 도입",
            "사슬 간 가교(cross-linking) 증가"
          ],
          "exp": "사슬이 못 움직이게 막으면 Tg가 올라갑니다. 가소제는 사슬 움직임을 도와 Tg를 낮춥니다."
        },
        {
          "qid": "sp:p2:4",
          "ch": 17,
          "kind": "mc",
          "stem": "[17장] 다음 중 음이온성 고분자에 해당하지 '않는' 것은?",
          "payload": [
            "Chitosan (키토산)",
            "Hyaluronic acid (히알루론산)",
            "Alginate (알긴산)",
            "Carbomer (카보머)"
          ],
          "exp": "키토산은 대표적인 양이온성 천연 고분자이며, 나머지(히알루론산·알긴산·카보머·CMC)는 모두 음이온성입니다."
        },
        {
          "qid": "sp:p2:5",
          "ch": 20,
          "kind": "ox",
          "stem": "[20장] 해교계(Deflocculated) 현탁제는 침강 속도가 느리고, 상층액이 맑으며 경계면이 뚜렷하다.",
          "payload": false,
          "exp": "해교계는 침강 속도는 느리지만, 미세 입자가 오래 떠 있어 상층액이 '혼탁'하고 경계면이 '불명확'합니다."
        },
        {
          "qid": "sp:p2:6",
          "ch": 20,
          "kind": "mc",
          "stem": "[20장] O/W(수중유형) 유제를 만들기 위해 주로 사용하는 친수성 유화제와 HLB 범위로 옳은 것은?",
          "payload": [
            "Tween 계열 (HLB 8~18)",
            "Span 계열 (HLB 3~6)",
            "Span 계열 (HLB 8~18)",
            "Tween 계열 (HLB 1~3)"
          ],
          "exp": "Bancroft 법칙에 따라 물에 잘 녹는 친수성 유화제 Tween(HLB 8~18)이 O/W 유제를, 친유성 Span(HLB 3~6)이 W/O 유제를 만듭니다."
        },
        {
          "qid": "sp:p2:7",
          "ch": 21,
          "kind": "mc",
          "stem": "[21장] 친수성 용매 속 리포좀(Liposome)에 친수성 약물과 소수성 약물이 각각 탑재되는 위치로 옳은 것은?",
          "payload": [
            "친수성 = 안쪽 수성 코어 / 소수성 = 인지질 이중층 막",
            "친수성 = 인지질 이중층 막 / 소수성 = 안쪽 수성 코어",
            "둘 다 안쪽 수성 코어에만 탑재",
            "둘 다 바깥쪽 용매에만 분산"
          ],
          "exp": "리포좀은 인지질 이중층 구조라 안쪽 물 공간(수성 코어)엔 친수성 약물, 지질 이중층 사이엔 수난용성(소수성) 약물을 담습니다."
        },
        {
          "qid": "sp:p2:8",
          "ch": 22,
          "kind": "mc",
          "stem": "[22장] 정제와 캡슐제에 흔히 사용되는 '결합제(Binder)'가 아닌 것은?",
          "payload": [
            "SLS (소듐라우릴설페이트)",
            "PVP (포비돈)",
            "HPMC (하이프로멜로오스)",
            "젤라틴 (Gelatin)"
          ],
          "exp": "SLS는 계면활성제(습윤제/가용화제)이며, PVP·HPMC·전분호·젤라틴이 대표 결합제입니다."
        },
        {
          "qid": "sp:p2:9",
          "ch": 23,
          "kind": "mc",
          "stem": "[23장] 경구용 제제 설계에서 '분배계수(log P, log D)'는 4대 성질 중 어디로 분류되는가?",
          "payload": [
            "생물학적 성질",
            "물리적 성질",
            "기계적 성질",
            "화학적 성질"
          ],
          "exp": "분배계수(log P, log D)와 막투과도, 생체이용률은 '생물학적 성질'로 분류됩니다."
        },
        {
          "qid": "sp:p2:10",
          "ch": 23,
          "kind": "short",
          "stem": "[23장] 경구용 고형제에서 복용 즉시가 아닌 특정 시각(또는 장 등 특정 위치)에 약물이 방출되는 양상은? (한글 또는 영문)",
          "payload": [
            "지연형 방출",
            "지연방출",
            "delayed release"
          ],
          "exp": "복용 직후가 아닌 다른 시각/부위에서 방출되는 것은 지연형 방출(delayed release, 예: 장용정)입니다."
        }
      ]
    },
    {
      "pass": 3,
      "short": "3회독",
      "name": "예시·규칙·수치",
      "estMin": 10,
      "goal": "주소의 '동' 단계 — 각 하위 방 안에 필수 약물·첨가제·수치 펼치기",
      "color": "#10b981",
      "questions": [
        {
          "qid": "sp:p3:1",
          "ch": 16,
          "kind": "mc",
          "stem": "[16장] 원편광 이색성(CD)으로 단백질의 2차 구조와 3차 구조를 측정하는 파장대로 옳은 것은?",
          "payload": [
            "2차: 190~220 nm / 3차: 250~300 nm",
            "2차: 250~300 nm / 3차: 190~220 nm",
            "2차: 300~400 nm / 3차: 400~500 nm",
            "2차: 100~150 nm / 3차: 300~400 nm"
          ],
          "exp": "CD에서 펩타이드 결합(2차 구조)은 190~220 nm, 방향족 곁사슬(3차 구조)은 250~300 nm에서 관찰합니다."
        },
        {
          "qid": "sp:p3:2",
          "ch": 16,
          "kind": "short",
          "stem": "[16장] 단백질 의약품 동결건조 시 교수님이 특히 강조한 이당류 동결보호제는? (Sucrose 외 단백질 강조 물질)",
          "payload": [
            "trehalose",
            "트레할로스",
            "트레할로오스"
          ],
          "exp": "일반 동결보호제로 Sucrose, 특히 단백질 안정화에는 Trehalose가 강조됩니다."
        },
        {
          "qid": "sp:p3:3",
          "ch": 17,
          "kind": "short",
          "stem": "[17장] PEO–PPO–PEO 구조의 비이온성 삼중블록 공중합체(온도 감응형 겔화)의 이름은? (일반명 또는 상품명)",
          "payload": [
            "poloxamer",
            "폴록사머",
            "pluronic",
            "플루로닉"
          ],
          "exp": "Poloxamer (상품명 Pluronic®)는 비이온성 triblock copolymer로 단답형 기출 단골입니다."
        },
        {
          "qid": "sp:p3:4",
          "ch": 20,
          "kind": "ox",
          "stem": "[20장] 마이크로에멀전(Microemulsion)은 액적 크기가 수십 μm(마이크로미터)이며, 열역학적으로 불안정하다.",
          "payload": false,
          "exp": "함정 2연타! 마이크로에멀전은 이름과 달리 액적 크기가 10~100 nm(나노미터)이고 투명하며 '열역학적으로 안정'합니다."
        },
        {
          "qid": "sp:p3:5",
          "ch": 20,
          "kind": "short",
          "stem": "[20장] 겔(gel)이 측정할 수 있을 정도의 '부피 증가 없이' 일정량의 액체를 흡수하는 현상은? (한글 또는 영문)",
          "payload": [
            "침윤",
            "imbibition"
          ],
          "exp": "부피 증가 없이 흡수 = 침윤(imbibition), 부피 커지며 흡수 = 팽윤(swelling), 액체가 삐져나옴 = 이장(syneresis)입니다."
        },
        {
          "qid": "sp:p3:6",
          "ch": 21,
          "kind": "short",
          "stem": "[21장] 젤라틴(+)과 아라비아고무(-)처럼 반대 전하의 친수성 콜로이드를 섞었을 때 서로 결합해 분산계에서 분리되는 현상은?",
          "payload": [
            "코아세르베이션",
            "coacervation",
            "coacervate",
            "코아세르베이트"
          ],
          "exp": "반대 전하 친수성 콜로이드가 결합해 상분리되는 현상을 코아세르베이션(coacervation)이라 합니다."
        },
        {
          "qid": "sp:p3:7",
          "ch": 21,
          "kind": "ox",
          "stem": "[21장] 친수성 콜로이드의 보호작용을 나타내는 금수(Gold number)는 값이 '작을수록' 보호 능력이 우수하다.",
          "payload": true,
          "exp": "금수는 금 졸의 응집을 막는 데 필요한 보호콜로이드의 최소량(mg)이므로, 적게 넣어도 막아주는(값이 작은) 물질이 보호력이 좋습니다."
        },
        {
          "qid": "sp:p3:8",
          "ch": 22,
          "kind": "short",
          "stem": "[22장] α-lactose monohydrate(75%)와 powdered cellulose(25%)를 혼합가공해 유동성·압축성을 높인 첨가제는?",
          "payload": [
            "cellactose",
            "셀락토스",
            "셀락토오스"
          ],
          "exp": "Cellactose는 2025 기출 및 종강 강조 혼합가공 첨가제(co-processed excipient)입니다."
        },
        {
          "qid": "sp:p3:9",
          "ch": 22,
          "kind": "mc",
          "stem": "[22장] 다음 중 정제의 붕해를 강하게 촉진하는 '슈퍼붕해제(Superdisintegrant)' 3종에 해당하지 않는 것은?",
          "payload": [
            "Magnesium stearate",
            "SSG (Sodium starch glycolate)",
            "Crospovidone",
            "Croscarmellose sodium"
          ],
          "exp": "슈퍼붕해제 3종은 SSG, Crospovidone, Croscarmellose입니다. Magnesium stearate는 활택제입니다."
        },
        {
          "qid": "sp:p3:10",
          "ch": 23,
          "kind": "short",
          "stem": "[23장] 정제를 회전 드럼통에 넣고 굴렸을 때 가루가 떨어지거나 깨지지 않고 잘 견디는지 측정하는 시험은? (한글 또는 영문)",
          "payload": [
            "마손도",
            "마손도 시험",
            "friability"
          ],
          "exp": "드럼 회전 마모·파손 저항성 측정 = 마손도(Friability) 시험입니다."
        }
      ]
    },
    {
      "pass": 4,
      "short": "4회독",
      "name": "공식·계산·기전",
      "estMin": 10,
      "goal": "주소의 '번지' 단계 — 각 개념 방 안에 계산 공식·그래프·기전 펼치기",
      "color": "#f59e0b",
      "questions": [
        {
          "qid": "sp:p4:1",
          "ch": 17,
          "kind": "ox",
          "stem": "[17장] 다분산 고분자에서 중량평균 분자량(Mw)은 항상 수평균 분자량(Mn)보다 크거나 같으며, PDI = Mw/Mn ≥ 1 이다.",
          "payload": true,
          "exp": "Mw는 큰 사슬에 더 큰 가중치를 주므로 항상 Mw ≥ Mn이며, 모든 사슬 크기가 같은 단분산일 때만 PDI = 1입니다."
        },
        {
          "qid": "sp:p4:2",
          "ch": 20,
          "kind": "calc",
          "stem": "[20장 계산] 초기 용적 V0 = 100 mL인 현탁제의 최종 침강 용적 Vu = 48 mL이고, 응집도 β = 1.2일 때 해교 상태의 침강용적 F∞는? (소수점 첫째 자리)",
          "payload": 0.4,
          "exp": "F = Vu / V0 = 48 / 100 = 0.48. β = F / F∞ 이므로 F∞ = F / β = 0.48 / 1.2 = 0.4 입니다."
        },
        {
          "qid": "sp:p4:3",
          "ch": 20,
          "kind": "mc",
          "stem": "[20장] Stokes 식에서 분산상 밀도(0.90)가 연속상 수상 밀도(1.05)보다 작아 침강 속도 v가 음수(−)로 나왔을 때 의미하는 현상은?",
          "payload": [
            "액적이 위로 뜨는 크리밍(Creaming)",
            "입자가 바닥에 굳는 Cake 형성",
            "유제가 뒤집히는 전상(Phase inversion)",
            "액적이 합쳐지는 합일(Coalescence)"
          ],
          "exp": "밀도차(ρs − ρ0)가 음수면 중력 반대 방향(위쪽)으로 이동하므로 크리밍(상향 부상)이 일어납니다."
        },
        {
          "qid": "sp:p4:4",
          "ch": 20,
          "kind": "mc",
          "stem": "[20장] 벤토나이트(Bentonite)와 비검(Veegum) 분산액이 현탁화제로 우수한 이유에 해당하는 유동학적 특성 2가지는?",
          "payload": [
            "틱소트로피(Thixotropy)와 유사소성(Pseudoplastic)",
            "뉴턴 유동과 다일레이턴트(Dilatant)",
            "소성 유동과 팽윤(Swelling)",
            "이장(Syneresis)과 뉴턴 유동"
          ],
          "exp": "가만히 두면 점도가 높아 침강을 막고, 흔들면 점도가 낮아져 잘 따르는 틱소트로피 + 유사소성 특성이 핵심입니다."
        },
        {
          "qid": "sp:p4:5",
          "ch": 21,
          "kind": "mc",
          "stem": "[21장] 콜로이드 용액의 삼투압 그래프(y축: π/c, x축: c)에서 y절편의 수식과 이를 통해 구할 수 있는 값은?",
          "payload": [
            "y절편 = RT / M → 분자량(M)",
            "y절편 = 2.5φ → 상대점도",
            "y절편 = 6πηr → 확산계수",
            "y절편 = 141·v/E → 제타전위"
          ],
          "exp": "π/c = RT/M + Bc 이므로 농도 c→0 외삽한 y절편이 RT/M이며, 여기서 콜로이드 분자량 M을 구합니다."
        },
        {
          "qid": "sp:p4:6",
          "ch": 21,
          "kind": "calc",
          "stem": "[21장 계산] 콜로이드 입자의 전기영동 이동도 v/E = 0.30 (단위 환산 완료)일 때, 제타전위 ζ = 141 × (v/E) (mV) 값은?",
          "payload": 42.3,
          "exp": "ζ = 141 × 0.30 = 42.3 mV. 절대값이 클수록(보통 ±30 mV 이상) 전기적 반발력이 커서 안정합니다."
        },
        {
          "qid": "sp:p4:7",
          "ch": 21,
          "kind": "mc",
          "stem": "[21장] 구형 콜로이드 분산계의 상대 점도(ηrel)를 입자의 부피 분율(φ)로 나타낸 식(ηrel = 1 + 2.5φ)의 이름은?",
          "payload": [
            "Einstein 식",
            "Stokes 식",
            "Noyes-Whitney 식",
            "Schulze-Hardy 식"
          ],
          "exp": "ηrel = η/η0 = 1 + 2.5φ 는 구형 콜로이드의 Einstein 점도식입니다."
        },
        {
          "qid": "sp:p4:8",
          "ch": 22,
          "kind": "calc",
          "stem": "[22장 계산] 분말의 벌크 밀도 ρbulk = 0.40 g/mL, 탭 밀도 ρtap = 0.50 g/mL일 때, Carr 지수(압축성 지수, %)는?",
          "payload": 20,
          "exp": "Carr 지수 = 100 × (0.50 − 0.40) / 0.50 = 100 × 0.10 / 0.50 = 20% 입니다. (Hausner 비 = 0.50 / 0.40 = 1.25)"
        },
        {
          "qid": "sp:p4:9",
          "ch": 23,
          "kind": "mc",
          "stem": "[23장] 다음 중 경구전달을 위한 약물의 '물리적 성질'과 직접 관련된 식이 아닌 것은?",
          "payload": [
            "Einstein 상대점도식 (콜로이드 점도)",
            "일반용해도식 (GSE)",
            "Noyes-Whitney 식 (용출속도)",
            "Henderson-Hasselbalch 식 (pKa·이온화)"
          ],
          "exp": "경구전달 물리적 성질 관련 대표 식은 GSE(용해도), Noyes-Whitney(용출), 이온화상수식(pKa)입니다."
        },
        {
          "qid": "sp:p4:10",
          "ch": 23,
          "kind": "ox",
          "stem": "[23장] 무정형(Amorphous) 약물은 결정형(Crystalline)보다 일반적으로 용해도가 높지만, 열역학적으로 덜 안정해 결정으로 전이될 위험이 있다.",
          "payload": true,
          "exp": "무정형은 결정격자 에너지가 없어 잘 녹지만(용해도 ↑), 에너지가 높은 준안정 상태라 물리적 안정성은 낮습니다."
        }
      ]
    },
    {
      "pass": 5,
      "short": "5회독",
      "name": "서술·함정·25기출",
      "estMin": 10,
      "goal": "주소의 '동·호수' 단계 — 서술형 필수 덩어리와 2025 최신 기출 펼치기",
      "color": "#ef4444",
      "questions": [
        {
          "qid": "sp:p5:1",
          "ch": 17,
          "kind": "mc",
          "stem": "[17장 서술 핵심] 단백질 약물에 PEGylation을 적용해 혈관 투여할 때 얻는 약동학적·면역학적 변화로 옳은 것은?",
          "payload": [
            "혈중 반감기·AUC 증가, 면역원성·청소율 감소",
            "혈중 반감기 감소, 면역원성 증가",
            "분자량 감소, 신장 배설 촉진",
            "표면 소수성 증가, 대식세포 포식 촉진"
          ],
          "exp": "PEG가 친수성 껍질을 만들어 옵소닌·대식세포 회피 → 혈중 순환시간(반감기·AUC) 증가, 면역원성·청소율 감소!"
        },
        {
          "qid": "sp:p5:2",
          "ch": 20,
          "kind": "mc",
          "stem": "[20장 서술 핵심] 유제의 전상(Phase inversion)이 단순한 불안정 현상임에도 '제조 측면'에서 활용되는 이유는?",
          "payload": [
            "전상 과정에서 매우 미세하고 균일한 액적의 안정한 유제를 만들 수 있어서",
            "유화제를 전혀 쓰지 않고 물과 기름을 영구 결합할 수 있어서",
            "연속상의 점도를 0으로 낮출 수 있어서",
            "마이크로에멀전을 현탁제로 바꿀 수 있어서"
          ],
          "exp": "전상점 부근에서 계면장력이 극소화되어 작은 에너지로도 매우 미세·균일한 액적의 유제를 제조할 수 있습니다."
        },
        {
          "qid": "sp:p5:3",
          "ch": 20,
          "kind": "ox",
          "stem": "[20장] 유제의 물리적 안정성을 높이려면 액적 크기를 줄이고, 내상과 외상의 밀도차를 줄이며, 연속상의 점도를 높여야 한다.",
          "payload": true,
          "exp": "Stokes 식과 계면막 이론에 따라 액적 크기 ↓, 밀도차 ↓, 연속상 점도 ↑, 견고한 계면막이 유제 안정화의 4대 인자입니다."
        },
        {
          "qid": "sp:p5:4",
          "ch": 21,
          "kind": "mc",
          "stem": "[21장 2025 기출] 나노 입자 측정에서 일반 전자현미경(TEM)의 건조·전자빔 열화 변형을 줄여 용액 상태 그대로 관찰하는 기법은?",
          "payload": [
            "cryo-TEM (저온 투과전자현미경)",
            "DLS (동적 광산란)",
            "레이저 회절법",
            "사별법 (Sieving)"
          ],
          "exp": "cryo-TEM(cryo-EM)은 시료를 급속 동결해 건조 수축·열화 없이 본래 수화 상태의 나노입자 형태를 관찰합니다."
        },
        {
          "qid": "sp:p5:5",
          "ch": 21,
          "kind": "mc",
          "stem": "[21장 8판 개정] 8판 교재 기준 콜로이드 분산계의 입자 크기 범위로 옳은 것은?",
          "payload": [
            "1 nm ~ 1 μm (1,000 nm)",
            "1 nm ~ 500 nm",
            "1 μm ~ 100 μm",
            "0.1 nm ~ 10 nm"
          ],
          "exp": "구판(7판)은 1~500 nm였으나, 8판 기준 콜로이드 크기 범위는 1 nm ~ 1 μm(1,000 nm)입니다."
        },
        {
          "qid": "sp:p5:6",
          "ch": 21,
          "kind": "ox",
          "stem": "[21장] 동적 광산란(DLS)은 유체역학적 직경을 측정하며, 입자 크기가 여러 개 섞인 다분산 시료에서도 큰 입자 간섭 없이 정확하다.",
          "payload": false,
          "exp": "DLS는 산란 강도가 입자 반지름의 6제곱에 비례해 큰 입자 소량에도 결과가 크게 왜곡(다분산에 취약)되므로 직교적 측정법이 필요합니다."
        },
        {
          "qid": "sp:p5:7",
          "ch": 22,
          "kind": "mc",
          "stem": "[22장 총론] 미국 FDA가 승인된 의약품에 사용된 비활성 성분(첨가제)의 최대 허용량 등을 정리해 둔 데이터베이스는?",
          "payload": [
            "IID (Inactive Ingredient Database)",
            "QbD (Quality by Design)",
            "BCS (Biopharmaceutics Classification System)",
            "CMC (Critical Micelle Concentration)"
          ],
          "exp": "IID(Inactive Ingredient Database)는 FDA 승인 의약품에 쓰인 첨가제 이력 DB이며, GRAS는 식품·일반 안전 인정 개념입니다."
        },
        {
          "qid": "sp:p5:8",
          "ch": 23,
          "kind": "mc",
          "stem": "[23장 서술 핵심] 다음 중 'BCS Class III (고용해도·저투과도)' 약물의 흡수 개선 전략이 아닌 것은?",
          "payload": [
            "입자 크기 감소 (미분화)",
            "프로드러그 (Prodrug)",
            "투과 증진제 (Permeation enhancer)",
            "이온쌍 형성 (Ion pairing)"
          ],
          "exp": "BCS Class III는 이미 잘 녹고 '장벽 투과'가 문제입니다! 입자 크기 감소(미분화)는 안 녹는 BCS Class II 극복 전략입니다."
        },
        {
          "qid": "sp:p5:9",
          "ch": 23,
          "kind": "mc",
          "stem": "[23장 서술 핵심] 다음 중 'BCS Class II (저용해도·고투과도)' 약물의 용해도 극복 전략으로 옳은 것은?",
          "payload": [
            "염 형성 · 무정형(고체분산체) · 침전 저해제",
            "투과 증진제 · 생체부착성 고분자",
            "프로드러그 · 유출펌프 저해제",
            "정제 마손도 증가 · 활택제 과량 첨가"
          ],
          "exp": "BCS Class II 극복 4종: 미분화(입자 크기 감소), 염 형성, 무정형/고체분산체, 침전 저해제/가용화."
        },
        {
          "qid": "sp:p5:10",
          "ch": 23,
          "kind": "mc",
          "stem": "[23장] 정제가 물속에서 깨져 분산되는 시간을 재는 시험과, 약물이 실제로 녹아 나오는 속도를 재는 시험을 바르게 짝지은 것은?",
          "payload": [
            "붕해시험 / 용출시험",
            "용출시험 / 붕해시험",
            "마손도 시험 / 경도 시험",
            "경도 시험 / 함량 균일성 시험"
          ],
          "exp": "깨져 분산되는 시간 = 붕해시험(Disintegration), 실제 용액으로 녹아 나오는 속도 = 용출시험(Dissolution)입니다."
        }
      ]
    },
    {
      "pass": 6,
      "short": "6회독",
      "name": "심화·최종 마무리",
      "estMin": 10,
      "goal": "주소의 '최종 상세' 단계 — 1~5회독 전체 지도 위에서 고난도·세부 함정 완벽 마무리",
      "color": "#8b5cf6",
      "questions": [
        {
          "qid": "sp:p6:1",
          "ch": 16,
          "kind": "ox",
          "stem": "[16장 심화] 단백질 의약품은 당질화(Glycosylation)·탈아미드화·이황화결합 꼬임 등 이질체가 생길 수 있어 구조 분석뿐 아니라 생물학적 활성(Bioassay) 확인이 중요하다.",
          "payload": true,
          "exp": "바이오의약품은 미세한 번역후수식(당질화)이나 변성으로도 효능이 달라지므로 물리화학적 분석과 함께 활성 분석이 필수입니다."
        },
        {
          "qid": "sp:p6:2",
          "ch": 17,
          "kind": "mc",
          "stem": "[17장 심화] 키틴(Chitin)의 탈아세틸화로 얻으며, 양이온성(+)을 띠어 점막부착성 약물전달에 유리한 천연 고분자는?",
          "payload": [
            "Chitosan (키토산)",
            "Hyaluronic acid (히알루론산)",
            "Alginate (알긴산)",
            "PLGA"
          ],
          "exp": "Chitosan은 키틴에서 얻는 천연 양이온성 고분자로, 음전하 점막과 결합해 점막부착성이 뛰어납니다."
        },
        {
          "qid": "sp:p6:3",
          "ch": 20,
          "kind": "mc",
          "stem": "[20장 심화] 유제에서 내상(분산상)의 부피 분율 φ가 구형 최밀충전 한계(약 0.74)를 넘어가면 나타나는 현상으로 옳은 것은?",
          "payload": [
            "점도가 급증하고 전상(phase inversion)이나 파괴 위험이 커진다",
            "완벽한 뉴턴 유동을 나타낸다",
            "액적 간 충돌이 완전히 사라진다",
            "무조건 열역학적 안정 상태가 된다"
          ],
          "exp": "φ < 0.05에서는 뉴턴 유동이지만, φ가 0.74(최밀충전)를 넘으면 액적이 변형되고 전상 또는 파괴 위험이 급증합니다."
        },
        {
          "qid": "sp:p6:4",
          "ch": 20,
          "kind": "ox",
          "stem": "[20장 심화] 현탁제에서 점도를 높이는 구조화된 비히클(Structured vehicle)을 쓰면 해교 상태여도 절대로 Cake가 생기지 않는다.",
          "payload": false,
          "exp": "구조화된 비히클은 침강을 늦춰주지만, 입자가 해교 상태라면 장기 보관 시 결국 바닥에 단단한 Cake가 형성될 수 있어 응집과 병행하는 것이 이상적입니다."
        },
        {
          "qid": "sp:p6:5",
          "ch": 21,
          "kind": "mc",
          "stem": "[21장 심화] 약산·약염기 약물을 미셀(Micelle)의 소수성 코어에 가용화할 때, 일반적으로 가용화가 가장 잘 일어나는 형태는?",
          "payload": [
            "비이온화형 (전하가 없는 분자형)",
            "강하게 이온화된 형태",
            "고분자와 공유결합한 형태",
            "전해질과 침전된 형태"
          ],
          "exp": "미셀의 내부 코어는 소수성(무극성)이므로, 전하가 없는 비이온화형 약물이 코어 안으로 훨씬 잘 분배·가용화됩니다."
        },
        {
          "qid": "sp:p6:6",
          "ch": 21,
          "kind": "mc",
          "stem": "[21장 심화] 반투막 한쪽에 막을 통과 못 하는 고분자 전해질이 있을 때, 반대쪽 저분자 약물 이온의 분포와 확산에 영향을 주는 현상은?",
          "payload": [
            "Donnan 막평형",
            "Schulze-Hardy 법칙",
            "Bancroft 법칙",
            "Ostwald 숙성"
          ],
          "exp": "비투과성 고분자 이온 때문에 투과성 저분자 이온이 막 양쪽에 불균등하게 분포하는 현상이 Donnan 막평형입니다."
        },
        {
          "qid": "sp:p6:7",
          "ch": 21,
          "kind": "ox",
          "stem": "[21장 심화] 제타전위(ζ)는 입자 표면 자체의 Nernst 전위와 완전히 동일하며, 용액 이온강도가 변해도 일정하다.",
          "payload": false,
          "exp": "제타전위는 입자 표면(Nernst 전위)이 아니라 용매와 함께 움직이는 '미끄럼면(shear plane)'의 전위이며, 이온강도·pH에 따라 민감하게 변합니다."
        },
        {
          "qid": "sp:p6:8",
          "ch": 22,
          "kind": "ox",
          "stem": "[22장 심화] 의약품 첨가제(Excipient)는 약리 활성이 없는 비활성 성분이므로, 약물의 용출 속도나 생체이용률에는 영향을 주지 않는다.",
          "payload": false,
          "exp": "첨가제는 직접 약리작용은 없지만 용해도·용출속도·안정성·막투과도 등 생물약제학적 특성에 큰 영향을 미칩니다."
        },
        {
          "qid": "sp:p6:9",
          "ch": 23,
          "kind": "calc",
          "stem": "[23장 계산] 정제 20정의 시험 전 무게 W0 = 10.00 g, 마손도 드럼 회전 후 무게 W1 = 9.92 g일 때 마손도(%)는?",
          "payload": 0.8,
          "exp": "마손도(%) = (10.00 − 9.92) / 10.00 × 100 = 0.08 / 10 × 100 = 0.8% (일반 기준 1.0% 이하로 적합!)."
        },
        {
          "qid": "sp:p6:10",
          "ch": 23,
          "kind": "mc",
          "stem": "[23장 심화] 약물 개발에서 '유기염(Organic salt)'을 형성하는 이유로 가장 적절한 것은?",
          "payload": [
            "융점·수용해도·흡습성 등 물리화학적 특성을 개선하여 안정성과 생체이용률을 높이기 위해",
            "정제의 마손도를 10% 이상으로 높이기 위해",
            "단백질의 CD 파장을 400 nm로 옮기기 위해",
            "BCS Class I 약물을 Class IV로 바꾸기 위해"
          ],
          "exp": "유기염 형성은 난용성 약물의 수용해도·용출속도·융점·흡습성·안정성을 개선하는 핵심 프리포뮬레이션 전략입니다."
        }
      ]
    }
  ]
};
