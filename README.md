# 문제로 시작하는 의학용어 (Problem-First Medical Terminology for Sonography)

오스틴에서 초음파사(Diagnostic Medical Sonographer)를 준비하는 사람을 위한 의학용어 교재입니다.
각 단원은 단어 목록이 아니라 **문제(초음파실에서 만날 오더지, 차트, 판독 보고서)** 로 시작합니다.

> 드라이버 사용법부터 외우게 하지 말고 "엔진을 분해해 보라"는 문제를 먼저 주면,
> 문제를 풀기 위해 필요한 도구를 스스로 찾아 배우게 된다.

여기서 "엔진"은 낯선 단어가 가득한 문서이고, "도구"는 단어의 부품(어근·결합형, 접두사, 접미사)과 약어입니다.

## 단원 구성 흐름
1. 문제 (문서 한 장면 + 미션)
2. 이 문서를 읽으려면 무엇이 필요할지 먼저 적어 보기 → 필요한 도구 확인
3. 질문 → 힌트 → 개념 펼치기 (단계별)
4. 처음 문제로 돌아가 풀이와 비교
5. 확인 문제 (객관식, 즉시 해설) · 용어표 · 부품표 · (확인 필요) 메모

모든 단원의 부품 283개는 **부품 상자** 페이지(`#/parts`)에서 한국어, 영어, 부품 어느 쪽으로도 검색할 수 있습니다.

## 범위
ACC Sonography(Traditional) 지원 페이지 기준(2026년 12월 확인) 의학용어는 **필수 선수 과목이 아니고**,
대학 수준 의학용어 과목을 이수하면 **지원 점수 0.5점**이 더해집니다. 같은 페이지가 권장하는 과목은
**HPRS 1206 Essentials of Medical Terminology**(2학점)이고, 1학점 축약판 HPRS 1106도 있습니다.
이 교재는 HPRS 1206 강의계획서(Chabner, *The Language of Medicine*)의 순서를 19개 단원으로, 보고서 종합 읽기를 1개 단원으로 구성했습니다.

| # | 단원 | 문제 |
|---|---|---|
| 1 | 의학용어는 조립품이다 | 오더지의 hepatomegaly, R/O cholelithiasis |
| 2 | 몸의 지도: 면, 방향, 부위 | 오른쪽 신장 앞쪽, 안쪽의 2 cm 낭종 |
| 3 | 접미사 | 오후 초음파실 스케줄표 |
| 4 | 접두사 | 보고서의 anechoic, hypoechoic, pericholecystic |
| 5 | 피부와 그 아래 | 등에 만져지는 혹 |
| 6 | 뼈, 관절, 힘줄 | 어깨 초음파 보고서 |
| 7 | 소화기 1 | 담낭 벽이 두껍고 Murphy 징후 양성 |
| 8 | 소화기 2 | 응급실 RLQ 오더, r/o appendicitis |
| 9 | 신경계 | NICU 신생아 두부 초음파, TIA |
| 10 | 눈과 귀 | 날파리증과 번쩍임, 눈 초음파 |
| 11 | 내분비 | 갑상선 결절 보고서 |
| 12 | 혈액 | 간 조직검사 전 차트 |
| 13 | 림프와 면역 | 목 림프절병증 |
| 14 | 심장과 혈관 | 심장초음파와 DVT 오더 |
| 15 | 호흡기 | ICU 흉수와 흉강천자 |
| 16 | 비뇨기 | 옆구리 통증, 수신증 |
| 17 | 남성 생식기 | 응급 음낭 초음파 |
| 18 | 여성 생식기와 산과 | G2P1, hCG 양성, 질 출혈 |
| 19 | 약과 오더지 약어 | 조직검사 전날 요청서 |
| 20 | (종합) 보고서 한 장 끝까지 읽기 | 영어 복부 초음파 보고서 전체 |

## 사용
빌드가 필요 없는 정적 사이트입니다. `index.html`을 열거나 GitHub Pages(main, root)로 호스팅하면 됩니다.
진도와 메모는 브라우저 localStorage에 저장됩니다. `node tools/check.js`로 단원 데이터 형식을 점검할 수 있습니다.

## 출처
- ACC Sonography Traditional Program: https://sites.austincc.edu/health/sono/apply/traditional/
- ACC HPRS courses (HPRS 1106, 1206): https://sites.austincc.edu/health/alhs/courses/
- ACC HPRS 1206 syllabus (Spring 2026, one section): https://lighthouse.apps.austincc.edu/faculty/syllabus?id=549501
- ACC HPRS 1206 syllabus (Spring 2024, one section): https://lighthouse.apps.austincc.edu/faculty/syllabus?id=500466
- 자매 교재: https://github.com/jeonck/sono-anatomy1-problem-first , https://github.com/jeonck/sono-anatomy2-problem-first , https://github.com/jeonck/sono-physics-problem-first

개인 학습용 교재이며 진단 기준이나 검사 프로토콜, 의학적 지침이 아닙니다. 예문 속 환자와 보고서는 가상입니다.
값이 교재·기관마다 다르거나 원문으로 확인하지 못한 내용에는 **(확인 필요)** 를 붙였습니다.
