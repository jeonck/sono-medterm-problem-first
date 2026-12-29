window.UNITS = window.UNITS || [];
window.UNITS.push(
/* ---------------- 6 ---------------- */
{
id:`u06`, no:6, title:`뼈, 관절, 힘줄`, en:`Musculoskeletal System`, topic:`Ch.15 Musculoskeletal System (Unit 2)`,
problem:{
 title:`어깨 초음파 보고서 한 단락`,
 scene:`<p>정형외과에서 온 환자의 어깨 초음파(shoulder US) 보고서입니다.</p>
<div class="doc">Full-thickness tear of the <b>supraspinatus tendon</b>.<br><b>Subacromial-subdeltoid bursitis</b>.<br><b>Tenosynovitis</b> of the long head of the biceps tendon.<br>Small <b>glenohumeral joint effusion</b>. No <b>osteophytes</b>.</div>
<p>환자: "팔을 옆으로 들 때마다 아파요." 정형외과 의사가 보고서를 보며 무엇을 할지 정하려면, 먼저 어디가 어떻게 상했다는 말인지 알아야 합니다.</p>`,
 mission:`(1) 다친 구조물 네 개(힘줄, 윤활낭, 힘줄집, 관절)를 찾아 각각 무엇이 생겼는지 말하라. (2) supraspinatus, subacromial, glenohumeral을 쪼개어 위치를 설명하라.`
},
guess:`힌트: supra- 위, spin/o 가시(척추나 뼈의 돌기), sub- 아래. 어깨뼈(scapula)에는 "가시"라는 돌기가 있습니다.`,
tools:[
 [`뼈와 관절 어근`,`oste/o, arthr/o, chondr/o, articul/o.`],
 [`근육과 결합 조직 어근`,`my/o, muscul/o, ten/o, tendin/o, ligament/o, fasci/o.`],
 [`윤활 구조`,`burs/o, synov/o, effusion.`],
 [`위치 이름 읽기`,`supra-, sub-, 뼈 이름의 결합.`]
],
steps:[
 {q:`osteoporosis, arthritis, chondromalacia. 뼈, 관절, 연골을 뜻하는 어근은?`,
  hint:`oste/o 뼈, arthr/o 관절, chondr/o 연골.`,
  title:`뼈, 관절, 연골`,
  body:`<ul><li><span class="wp">oste/o</span> 뼈: osteoporosis 골다공증(-porosis 구멍이 많아짐), osteophyte 골극(-phyte 자라난 것), osteomyelitis 골수염(myel/o 골수).</li>
<li><span class="wp">arthr/o</span> 관절: arthritis 관절염, arthralgia 관절통, arthrocentesis 관절천자.</li>
<li><span class="wp">chondr/o</span> 연골: chondromalacia 연골연화증.</li></ul>
<p>관절에 액체가 고이는 것을 <b>joint effusion</b>(관절 삼출)이라 합니다. effusion은 "밖으로 흘러나옴"이고 흉수(pleural effusion), 심낭 삼출(pericardial effusion)에도 씁니다.</p>`},
 {q:`tendon(힘줄)과 ligament(인대)는 무엇이 다를까? tendinitis와 tenosynovitis의 차이는?`,
  hint:`힘줄은 근육을 뼈에, 인대는 뼈를 뼈에 붙인다. synov/o는 윤활막.`,
  title:`근육, 힘줄, 인대`,
  body:`<ul><li><b>muscle</b>: <span class="wp">my/o</span>, <span class="wp">muscul/o</span>. myalgia 근육통, myositis 근육염.</li>
<li><b>tendon (힘줄)</b>: 근육을 뼈에 붙인다. <span class="wp">ten/o</span>, <span class="wp">tendin/o</span>. tendinitis(tendonitis) 힘줄염, tendinosis 힘줄병증.</li>
<li><b>ligament (인대)</b>: 뼈와 뼈를 잇는다. <span class="wp">ligament/o</span>.</li>
<li><b>fascia (근막)</b>: 근육을 싸는 막. plantar fasciitis 족저근막염.</li></ul>
<p><b>tenosynovitis</b> = ten/o + synov/o + -itis: 힘줄을 감싼 윤활막 집(tendon sheath)의 염증. 힘줄 자체의 염증(tendinitis)과 구별합니다.</p>`},
 {q:`bursitis는 무엇의 염증일까? 어깨에서 "subacromial-subdeltoid"는 어디일까?`,
  hint:`bursa = 작은 주머니(지갑을 뜻하는 purse와 같은 뿌리).`,
  title:`윤활낭(bursa)과 위치 이름`,
  body:`<p><b>bursa (윤활낭)</b>: 힘줄과 뼈 사이 마찰을 줄이는 액체 주머니. <span class="wp">burs/o</span>. bursitis = 윤활낭염. 복수형은 bursae.</p>
<p>어깨의 위치 이름은 뼈 이름을 조립한 것입니다.</p>
<ul><li><b>acromion</b>(견봉): 어깨뼈(scapula) 끝, 어깨 꼭대기. <b>subacromial</b> = 견봉 아래.</li>
<li><b>deltoid</b>(삼각근): 그리스 문자 Δ 모양 근육. <b>subdeltoid</b> = 삼각근 아래.</li>
<li><b>glenohumeral</b>: glenoid(어깨뼈의 오목한 관절면) + humerus(위팔뼈) → 어깨 관절 자체.</li>
<li><b>supraspinatus</b>: supra-(위) + spina(어깨뼈 가시) → 어깨뼈 가시 위에 있는 근육, 그 힘줄은 회전근개(rotator cuff)의 하나.</li></ul>`},
 {q:`"full-thickness tear"와 "partial-thickness tear"는 무엇이 다를까? 뼈와 관절 질환 용어를 더 모아 보자.`,
  hint:`두께 전체를 관통하느냐, 일부만 찢어졌느냐.`,
  title:`손상과 질환 용어`,
  body:`<ul><li><b>full-thickness tear</b>: 힘줄 두께 전체가 찢어짐. <b>partial-thickness tear</b>: 일부만 찢어짐.</li>
<li><b>fracture</b> 골절, <b>dislocation</b> 탈구, <b>sprain</b> 인대 염좌, <b>strain</b> 근육·힘줄 염좌.</li>
<li><b>Baker's cyst (popliteal cyst)</b>: 무릎 뒤 오금(popliteal fossa)의 낭종. 다리 초음파에서 혈전과 구별해야 한다.</li>
<li><b>ganglion cyst</b>: 손목에 흔한 관절·힘줄 주위 낭종.</li>
<li><b>carpal tunnel syndrome</b>: 손목(carp/o)의 터널에서 정중신경이 눌림.</li>
<li><b>-desis</b> 고정술(arthrodesis 관절고정술), <b>-plasty</b>(arthroplasty 인공관절술).</li></ul>`}
],
solve:`<div class="tbl"><table><tr><th>구조물</th><th>생긴 일</th></tr>
<tr><td>극상근 힘줄 (supraspinatus tendon)</td><td>전층 파열: 두께 전체가 찢어짐</td></tr>
<tr><td>견봉 아래·삼각근 아래 윤활낭</td><td>윤활낭염 (burs/o + -itis)</td></tr>
<tr><td>이두근 장두 힘줄의 힘줄집</td><td>힘줄윤활막염 (ten/o + synov/o + -itis)</td></tr>
<tr><td>어깨 관절 (glenohumeral)</td><td>관절 삼출: 액체가 조금 고임</td></tr></table></div>
<p>위치: supraspinatus = 어깨뼈 가시 <b>위</b>의 근육, subacromial = 견봉 <b>아래</b>, glenohumeral = 어깨뼈 관절면과 위팔뼈가 만나는 관절. osteophyte(골극)는 없다.</p>`,
sono:`<p>근골격 초음파에서는 환자에게 팔을 움직이게 하면서 보는 동적 검사(dynamic exam)를 자주 합니다. "supraspinatus", "subacromial"처럼 위치가 이름에 들어 있는 말을 알면 프로브를 어디에 둘지 바로 떠올릴 수 있습니다.</p>`,
quiz:[
 {q:`근육을 뼈에 붙이는 구조는?`, o:[`ligament`,`tendon`,`bursa`,`fascia`], a:1, e:`tendon(힘줄). 인대는 뼈와 뼈를 잇는다.`},
 {q:`bursitis는?`, o:[`관절염`,`윤활낭염`,`힘줄염`,`골수염`], a:1, e:`burs/o = 윤활낭.`},
 {q:`osteophyte의 뜻은?`, o:[`골다공증`,`뼈 돌기(골극)`,`뼈 종양`,`뼈 연화`], a:1, e:`oste/o + -phyte(자라난 것): 관절 가장자리에 자라난 뼈 돌기.`},
 {q:`관절에 액체가 고인 것은?`, o:[`joint effusion`,`joint fusion`,`arthrodesis`,`arthralgia`], a:0, e:`effusion = 액체가 흘러나와 고임.`},
 {q:`supraspinatus의 supra-는?`, o:[`아래`,`위`,`옆`,`안`], a:1, e:`supra- = 위. 어깨뼈 가시 위에 있는 근육.`}
],
terms:[[`골다공증`,`osteoporosis`,`oste/o + -porosis`],[`골극`,`osteophyte`,`oste/o + -phyte`],[`관절염`,`arthritis`,`arthr/o + -itis`],[`관절 삼출`,`joint effusion`,``],[`힘줄염`,`tendinitis (tendonitis)`,`tendin/o + -itis`],[`힘줄윤활막염`,`tenosynovitis`,`ten/o + synov/o + -itis`],[`윤활낭염`,`bursitis`,`burs/o + -itis`],[`전층 파열`,`full-thickness tear`,``],[`근육통`,`myalgia`,`my/o + -algia`],[`오금 낭종`,`Baker's (popliteal) cyst`,``],[`회전근개`,`rotator cuff`,``]],
parts:[[`oste/o`,`뼈`,`bone`,`osteoporosis`],[`arthr/o`,`관절`,`joint`,`arthritis`],[`articul/o`,`관절`,`joint`,`articular`],[`chondr/o`,`연골`,`cartilage`,`chondromalacia`],[`my/o`,`근육`,`muscle`,`myalgia`],[`muscul/o`,`근육`,`muscle`,`musculoskeletal`],[`ten/o, tendin/o`,`힘줄`,`tendon`,`tenosynovitis`],[`ligament/o`,`인대`,`ligament`,`ligamentous`],[`fasci/o`,`근막`,`fascia`,`fasciitis`],[`burs/o`,`윤활낭`,`bursa`,`bursitis`],[`synov/o`,`윤활막`,`synovial membrane`,`synovitis`],[`myel/o`,`골수 / 척수`,`bone marrow / spinal cord`,`osteomyelitis`],[`carp/o`,`손목뼈`,`wrist bones`,`carpal tunnel`],[`-porosis`,`구멍이 많아짐`,`pore, passage`,`osteoporosis`],[`-phyte`,`자라난 것`,`growth`,`osteophyte`],[`-desis`,`고정, 붙임`,`binding, fusion`,`arthrodesis`]],
check:[`어깨 초음파 프로토콜과 자세(어느 힘줄을 어떤 팔 자세로 보는지)는 검사실마다 다릅니다 (확인 필요).`]
},
/* ---------------- 7 ---------------- */
{
id:`u07`, no:7, title:`소화기 1: 장기 이름 지도`, en:`Digestive System: Structures`, topic:`Ch.5 Digestive System (Unit 2)`,
problem:{
 title:`RUQ 초음파: "담낭 벽이 두껍고 Murphy 징후 양성"`,
 scene:`<div class="doc">Liver: normal size and echotexture.<br><b>Gallbladder</b>: distended, wall thickening, <b>pericholecystic</b> fluid, multiple shadowing stones. Sonographic Murphy sign: positive.<br><b>CBD</b>: 4 mm. No <b>choledocholithiasis</b> seen.<br><b>Pancreas</b>: head and body visualized; tail obscured by <b>bowel gas</b>.<br>Impression: findings suggestive of acute <b>cholecystitis</b>.</div>
<p>실습생 둘이 다툽니다. "CBD는 담낭의 일부야." "아니야, 담즙이 장으로 가는 관이야." 그리고 췌장 꼬리는 왜 안 보였을까요?</p>`,
 mission:`(1) 담즙이 간에서 만들어져 장으로 가는 길을 장기·관 이름으로 이어 보라. (2) choledocholithiasis를 쪼개고 cholelithiasis와 무엇이 다른지 말하라. (3) 입에서 항문까지 소화관 이름을 어근으로 적어 보라.`
},
guess:`힌트: chol/e 담즙, cyst/o 주머니, doch/o 받는 것(관). 담즙을 "받아 내리는 관"은 어떤 단어일까요?`,
tools:[
 [`소화관 어근`,`or/o, esophag/o, gastr/o, duoden/o, jejun/o, ile/o, col/o, rect/o, an/o.`],
 [`부속 기관 어근`,`hepat/o, chol/e, cholecyst/o, choledoch/o, pancreat/o, bil/i.`],
 [`담즙 길`,`간 → 간관 → 총간관 → 총담관 → 십이지장.`],
 [`헷갈리는 짝`,`ile/o 회장 vs ili/o 장골.`]
],
steps:[
 {q:`입에서 항문까지 음식이 지나는 순서대로 장기 이름과 어근을 적어 보자.`,
  hint:`입 → 식도 → 위 → 십이지장 → 공장 → 회장 → 대장 → 직장 → 항문.`,
  title:`소화관(GI tract) 어근`,
  body:`<div class="tbl"><table><tr><th>장기</th><th>어근</th><th>예</th></tr>
<tr><td>입</td><td>or/o, stomat/o</td><td>oral, stomatitis</td></tr>
<tr><td>식도</td><td>esophag/o</td><td>esophagitis</td></tr>
<tr><td>위</td><td>gastr/o</td><td>gastritis</td></tr>
<tr><td>위 출구</td><td>pylor/o</td><td>pyloric stenosis (8단원)</td></tr>
<tr><td>십이지장</td><td>duoden/o</td><td>duodenal ulcer</td></tr>
<tr><td>공장</td><td>jejun/o</td><td>jejunum</td></tr>
<tr><td>회장</td><td>ile/o</td><td>ileum, ileus(장 마비)</td></tr>
<tr><td>대장(결장)</td><td>col/o, colon/o</td><td>colitis, colonoscopy</td></tr>
<tr><td>막창자꼬리(충수)</td><td>append/o, appendic/o</td><td>appendicitis</td></tr>
<tr><td>직장 / 항문</td><td>rect/o, proct/o / an/o</td><td>proctoscopy</td></tr></table></div>
<p><b>함정</b>: <span class="wp">ile/o</span>(회장, 소장 끝)와 <span class="wp">ili/o</span>(장골, 골반뼈). 철자 하나 차이.</p>`},
 {q:`담즙은 어디서 만들어지고, 어디에 저장되고, 어느 관을 지나 장으로 갈까?`,
  hint:`간에서 만들고, 담낭에 저장하고, 총담관(CBD)을 지나 십이지장으로.`,
  title:`담즙의 길과 관 이름`,
  body:`<p class="f">간 (hepat/o) → 간관 → common hepatic duct (총간관) → + cystic duct (담낭관) → common bile duct (CBD, 총담관) → 십이지장 (duoden/o)</p>
<ul><li><b>gallbladder</b> = <span class="wp">cholecyst/o</span>: 담즙을 저장·농축하는 주머니. CBD의 일부가 아니라 cystic duct로 옆에 붙어 있다.</li>
<li><b>common bile duct</b> = <span class="wp">choledoch/o</span> (chol/e + doch/o, 받는 관).</li>
<li><b>biliary</b> = bil/i + -ary, "담즙(담도)의". biliary dilatation 담도 확장.</li></ul>
<p>그래서 <b>cholelithiasis</b>는 담낭 쪽 돌, <b>choledocholithiasis</b>는 총담관 안의 돌입니다.</p>`},
 {q:`췌장(pancreas)은 소화기일까 내분비 기관일까? 위치 때문에 생기는 초음파의 어려움은?`,
  hint:`둘 다다. 위 뒤에 있다.`,
  title:`췌장과 비장 (부속 기관과 이웃)`,
  body:`<ul><li><b>pancreas</b> = <span class="wp">pancreat/o</span>. 소화 효소를 십이지장으로 보내는 외분비(exocrine) 기능과 인슐린을 만드는 내분비(endocrine) 기능을 함께 한다 (11단원). head, neck, body, tail로 나눈다.</li>
<li>췌장은 위와 장 <b>뒤</b>(retroperitoneal)에 있어, 장 속 공기(bowel gas)가 소리를 가로막으면 일부가 가려진다(obscured).</li>
<li><b>spleen</b> = <span class="wp">splen/o</span>. 소화기가 아니라 림프·면역 기관(13단원)이지만 LUQ 초음파에서 함께 본다.</li></ul>`},
 {q:`보고서의 "suggestive of", "obscured", "distended"는 무슨 뜻일까?`,
  hint:`단정하지 않는 말, 가려진, 부푼.`,
  title:`보고서의 묘사 동사와 형용사`,
  body:`<ul><li><b>distended</b>: 팽팽하게 부푼. (반대: contracted, collapsed 쪼그라든)</li>
<li><b>wall thickening</b>: 벽 두꺼워짐.</li>
<li><b>obscured</b>: 가려져 보이지 않는.</li>
<li><b>visualized / not visualized</b>: 보였다 / 보이지 않았다.</li>
<li><b>suggestive of, consistent with</b>: "~을 시사함", "~에 부합함". 판독의가 확정이 아닌 해석을 쓸 때 (20단원).</li>
<li><b>sonographic Murphy sign</b>: 프로브로 담낭 바로 위를 누를 때 통증이 가장 심한 소견.</li></ul>`}
],
solve:`<ol><li><b>담즙의 길</b>: 간(hepat/o)에서 만들어짐 → 간관 → 총간관 → 담낭관(cystic duct)으로 담낭(cholecyst/o)에 저장 → 필요할 때 총담관(CBD, choledoch/o) → 십이지장(duoden/o). 그러니 CBD는 담낭의 일부가 아니라 담즙이 장으로 내려가는 관이다.</li>
<li><b>choledocholithiasis</b> = chol/e + doch/o + lith/o + -iasis → <b>총담관 결석</b>. cholelithiasis는 담석증(주로 담낭 안의 돌). 이 보고서에서 담낭에는 돌이 많고, 총담관에는 돌이 보이지 않았다.</li>
<li><b>소화관</b>: or/o → esophag/o → gastr/o → duoden/o → jejun/o → ile/o → col/o → rect/o → an/o.</li>
<li>췌장 꼬리는 장 속 공기(bowel gas)에 가려 보이지 않았다.</li></ol>`,
sono:`<p>복부 초음파 전에 금식(NPO)을 시키는 이유 중 하나는 담낭을 부푼 상태로 보고 장 공기를 줄이기 위해서입니다. "obscured by bowel gas"는 초음파의 한계를 솔직하게 적은 문장입니다.</p>`,
quiz:[
 {q:`common bile duct의 결합형은?`, o:[`cholecyst/o`,`choledoch/o`,`cyst/o`,`duoden/o`], a:1, e:`choledoch/o = 총담관. cholecyst/o는 담낭.`},
 {q:`소장의 마지막 부분은?`, o:[`duodenum`,`jejunum`,`ileum`,`ilium`], a:2, e:`ileum(회장). ilium은 골반뼈(장골).`},
 {q:`"tail obscured by bowel gas"의 뜻은?`, o:[`꼬리가 장에 붙어 있다`,`꼬리가 장 공기에 가려 안 보였다`,`꼬리에 공기가 있다`,`꼬리가 부어 있다`], a:1, e:`obscured = 가려진.`},
 {q:`담즙을 저장하는 기관은?`, o:[`liver`,`gallbladder`,`pancreas`,`duodenum`], a:1, e:`담즙은 간에서 만들고 담낭에 저장한다.`},
 {q:`biliary의 뜻은?`, o:[`담즙(담도)의`,`방광의`,`두 개의`,`기관지의`], a:0, e:`bil/i(담즙) + -ary.`}
],
terms:[[`식도`,`esophagus`,`esophag/o`],[`십이지장`,`duodenum`,`duoden/o`],[`공장 / 회장`,`jejunum / ileum`,`jejun/o / ile/o`],[`결장`,`colon`,`col/o, colon/o`],[`담낭`,`gallbladder`,`cholecyst/o`],[`총담관`,`common bile duct (CBD)`,`choledoch/o`],[`총담관 결석`,`choledocholithiasis`,`choledoch/o + lith/o + -iasis`],[`담도의`,`biliary`,`bil/i + -ary`],[`췌장`,`pancreas`,`pancreat/o`],[`급성 담낭염`,`acute cholecystitis`,`cholecyst/o + -itis`],[`부푼`,`distended`,``]],
parts:[[`or/o`,`입`,`mouth`,`oral`],[`stomat/o`,`입`,`mouth`,`stomatitis`],[`esophag/o`,`식도`,`esophagus`,`esophagitis`],[`pylor/o`,`유문 (위 출구)`,`pylorus`,`pyloric stenosis`],[`duoden/o`,`십이지장`,`duodenum`,`duodenal`],[`jejun/o`,`공장`,`jejunum`,`jejunal`],[`ile/o`,`회장`,`ileum`,`ileus`],[`ili/o`,`장골`,`ilium`,`iliac`],[`col/o, colon/o`,`결장, 대장`,`colon`,`colonoscopy`],[`append/o, appendic/o`,`충수`,`appendix`,`appendicitis`],[`rect/o`,`직장`,`rectum`,`rectal`],[`proct/o`,`항문·직장`,`anus and rectum`,`proctoscopy`],[`an/o`,`항문`,`anus`,`anal`],[`choledoch/o`,`총담관`,`common bile duct`,`choledocholithiasis`],[`bil/i`,`담즙`,`bile`,`biliary`],[`pancreat/o`,`췌장`,`pancreas`,`pancreatitis`]],
check:[`정상 총담관 지름의 기준값은 나이와 담낭 절제 여부에 따라 교재마다 다릅니다. 예문의 4 mm는 용어 연습용 숫자입니다 (확인 필요).`]
},
/* ---------------- 8 ---------------- */
{
id:`u08`, no:8, title:`소화기 2: 증상, 병, 검사, 약어`, en:`Digestive System: Pathology, Procedures, Abbreviations`, topic:`Ch.6 Digestive System cont'd (Unit 2)`,
problem:{
 title:`응급실에서 온 RLQ 초음파 오더`,
 scene:`<div class="doc">19 y/o F. RLQ pain x 1 day, <b>N/V</b>, <b>anorexia</b>. WBC ↑. <b>NPO</b> since midnight.<br>PMH: <b>GERD</b>.<br>Order: US RLQ, <b>r/o appendicitis</b>.<br>Findings: noncompressible, blind-ending tubular structure, 9 mm, with an <b>appendicolith</b>; <b>periappendiceal</b> fluid and echogenic fat.</div>
<p>응급실 간호사가 묻습니다. "결과가 맞다면 수술이 필요할 수도 있죠? 금식은 유지할까요?" 금식 지시는 의사가 정하지만, 오더지를 읽을 수 있어야 대화가 됩니다.</p>`,
 mission:`(1) N/V, NPO, GERD, PMH를 풀어 쓰라. (2) anorexia가 여기서 무슨 뜻인지 말하라. (3) appendicolith, periappendiceal을 쪼개어 소견을 한 문장으로 옮기라.`
},
guess:`힌트: an-(없음) + orex(식욕). 섭식장애 이름과 같은 단어지만 여기서는 증상입니다.`,
tools:[
 [`증상 용어`,`nausea, vomiting(emesis), anorexia, dysphagia, dyspepsia, jaundice, ascites.`],
 [`질환 용어`,`appendicitis, cirrhosis, hepatitis, pancreatitis, diverticulitis, ileus, intussusception.`],
 [`시술 용어`,`-ectomy, -scopy, laparoscopic, paracentesis.`],
 [`약어`,`NPO, N/V, GERD, GI, LFTs, PMH, ERCP.`]
],
steps:[
 {q:`오더지의 증상 단어를 모아 보자. anorexia, emesis, dysphagia, ascites는 각각 무엇일까?`,
  hint:`an- 없음 + orex 식욕, emesis 구토, dys- + phag/o 삼킴, ascites 복수.`,
  title:`증상 용어`,
  body:`<ul><li><b>nausea</b> 메스꺼움, <b>vomiting = emesis</b> 구토 (hematemesis 토혈).</li>
<li><b>anorexia</b>: 식욕이 없음(증상). 섭식장애는 anorexia nervosa로 따로 부른다.</li>
<li><b>dysphagia</b>: 삼킴 곤란 (dys- + phag/o 먹다). <b>dyspepsia</b>: 소화불량 (peps/o 소화).</li>
<li><b>ascites</b>: 복강에 액체가 고인 것(복수). 초음파에서 장 사이의 까만(anechoic) 액체로 보인다.</li>
<li><b>jaundice (icterus)</b>: 빌리루빈(bilirubin)이 쌓여 피부·눈이 노래짐.</li>
<li><b>hepatosplenomegaly</b>: 간과 비장이 함께 커짐.</li></ul>`},
 {q:`appendicitis 말고도 초음파 오더에 자주 나오는 소화기 질환은 무엇이 있을까?`,
  hint:`간이 굳는 병, 췌장 염증, 장이 장 안으로 말려 들어가는 병, 위 출구가 좁아지는 병.`,
  title:`질환 용어`,
  body:`<div class="tbl"><table><tr><th>용어</th><th>쪼개기</th><th>뜻</th></tr>
<tr><td>cirrhosis</td><td>cirrh/o 황갈색 + -osis</td><td>간경변: 간이 굳고 결절이 생김</td></tr>
<tr><td>hepatitis</td><td>hepat/o + -itis</td><td>간염</td></tr>
<tr><td>pancreatitis</td><td>pancreat/o + -itis</td><td>췌장염</td></tr>
<tr><td>diverticulitis</td><td>diverticul/o + -itis</td><td>게실(장벽이 주머니처럼 튀어나온 곳)의 염증</td></tr>
<tr><td>intussusception</td><td>intus(안) + suscipere(받아들임)</td><td>장중첩증: 장이 앞 장 안으로 말려 들어감 (소아)</td></tr>
<tr><td>hypertrophic pyloric stenosis</td><td>hyper- + troph/o(성장) + pylor/o + -stenosis</td><td>유문 근육이 두꺼워져 위 출구가 좁아짐 (영아)</td></tr>
<tr><td>ileus</td><td>ile/o</td><td>장 마비, 장 내용물이 진행하지 않음</td></tr></table></div>
<p>마지막 둘은 소아 초음파의 대표 검사입니다.</p>`},
 {q:`appendicolith와 periappendiceal은 어떻게 조립되었을까?`,
  hint:`appendic/o + lith/o, peri- + appendic/o + -eal.`,
  title:`소견 단어 조립하기`,
  body:`<ul><li><b>appendicolith</b> = appendic/o + lith/o: 충수 안의 돌(분석, fecalith).</li>
<li><b>periappendiceal</b> = peri- + appendic/o + -eal: 충수 둘레의.</li>
<li><b>noncompressible</b>: 프로브로 눌러도 납작해지지 않는. 정상 장은 눌리면 찌그러진다.</li>
<li><b>blind-ending</b>: 한쪽 끝이 막힌. 충수는 막힌 관이라 이 표현을 쓴다.</li></ul>
<p>-eal, -al, -ic는 모두 "~의"를 뜻하는 형용사 접미사입니다.</p>`},
 {q:`NPO, N/V, GERD, PMH, LFTs, ERCP는 무엇의 약자일까?`,
  hint:`NPO는 라틴어 nil per os(입으로 아무것도).`,
  title:`소화기 약어`,
  body:`<div class="tbl"><table><tr><th>약어</th><th>원말</th><th>뜻</th></tr>
<tr><td>NPO</td><td>nil per os</td><td>금식 (입으로 아무것도 먹지 않음)</td></tr>
<tr><td>N/V</td><td>nausea and vomiting</td><td>메스꺼움과 구토</td></tr>
<tr><td>GERD</td><td>gastroesophageal reflux disease</td><td>위식도 역류 질환</td></tr>
<tr><td>GI</td><td>gastrointestinal</td><td>위장관</td></tr>
<tr><td>PMH</td><td>past medical history</td><td>과거 병력</td></tr>
<tr><td>LFTs</td><td>liver function tests</td><td>간 기능 검사</td></tr>
<tr><td>ERCP</td><td>endoscopic retrograde cholangiopancreatography</td><td>내시경 역행 담췌관 조영술</td></tr>
<tr><td>y/o</td><td>years old</td><td>나이</td></tr></table></div>
<p>ERCP는 endo-(안) + scop(보다) + retro-(거꾸로) + cholangi/o(담관) + pancreat/o + -graphy. 긴 말도 부품으로 쪼개면 읽힙니다.</p>`}
],
solve:`<ol><li><b>N/V</b> = 메스꺼움과 구토, <b>NPO</b> = nil per os, 금식, <b>GERD</b> = 위식도 역류 질환, <b>PMH</b> = 과거 병력.</li>
<li><b>anorexia</b> = an-(없음) + orex(식욕): 여기서는 섭식장애가 아니라 "입맛이 없다"는 증상이다.</li>
<li>소견: 눌러도 납작해지지 않는, 끝이 막힌 9 mm 관 모양 구조(충수) 안에 <b>돌(appendicolith)</b>이 있고, <b>충수 둘레(periappendiceal)</b>에 액체와 밝아진 지방이 있다 → 충수염에 맞는 소견. 최종 판단과 금식 유지 여부는 의사가 정한다.</li></ol>`,
sono:`<p>RLQ 초음파에서 초음파사는 프로브로 천천히 눌러 보는 기법(graded compression)을 씁니다. "noncompressible"은 바로 그 기법의 결과를 적은 말입니다.</p>`,
quiz:[
 {q:`NPO의 뜻은?`, o:[`정상 소견`,`금식`,`통증 없음`,`응급 아님`], a:1, e:`nil per os: 입으로 아무것도 먹지 않음.`},
 {q:`복강에 액체가 고인 상태는?`, o:[`ascites`,`ileus`,`emesis`,`icterus`], a:0, e:`ascites(복수).`},
 {q:`영아에서 위 출구 근육이 두꺼워져 생기는 병은?`, o:[`intussusception`,`hypertrophic pyloric stenosis`,`diverticulitis`,`cirrhosis`], a:1, e:`pylor/o = 유문, hypertrophic = 커짐.`},
 {q:`dysphagia는?`, o:[`소화불량`,`삼킴 곤란`,`구토`,`식욕 없음`], a:1, e:`dys- + phag/o(먹다, 삼키다).`},
 {q:`periappendiceal fluid는 어디에 있는 액체인가?`, o:[`충수 안`,`충수 둘레`,`충수 아래`,`충수 사이`], a:1, e:`peri- = 둘레.`}
],
terms:[[`메스꺼움 / 구토`,`nausea / vomiting (emesis)`,``],[`식욕 부진`,`anorexia`,`an- + orex`],[`삼킴 곤란`,`dysphagia`,`dys- + phag/o + -ia`],[`복수`,`ascites`,``],[`간경변`,`cirrhosis`,`cirrh/o + -osis`],[`장중첩증`,`intussusception`,``],[`비후성 유문 협착`,`hypertrophic pyloric stenosis`,``],[`충수 결석`,`appendicolith`,`appendic/o + lith/o`],[`금식`,`NPO (nil per os)`,``],[`위식도 역류 질환`,`GERD`,``],[`과거 병력`,`PMH`,``]],
parts:[[`phag/o`,`먹다, 삼키다`,`eat, swallow`,`dysphagia`],[`peps/o`,`소화`,`digestion`,`dyspepsia`],[`-emesis`,`구토`,`vomiting`,`hematemesis`],[`cirrh/o`,`황갈색`,`tawny yellow`,`cirrhosis`],[`diverticul/o`,`게실`,`diverticulum`,`diverticulitis`],[`troph/o`,`성장, 영양`,`development, nourishment`,`hypertrophic`],[`cholangi/o`,`담관`,`bile vessel`,`cholangiography`],[`-eal`,`~의`,`pertaining to`,`periappendiceal`]],
check:[`충수 지름이나 복부 초음파 전 금식 시간 같은 수치 기준은 기관 프로토콜마다 다릅니다 (확인 필요).`]
},
/* ---------------- 9 ---------------- */
{
id:`u09`, no:9, title:`신경계: 아기 머리 초음파`, en:`Nervous System`, topic:`Ch.10 Nervous System (Unit 3)`,
problem:{
 title:`NICU의 신생아 두부 초음파`,
 scene:`<div class="doc">Pt: premature <b>neonate</b>, 28 weeks.<br>Exam: <b>head US</b> through the anterior <b>fontanelle</b>.<br>Findings: left germinal matrix <b>hemorrhage</b> with <b>intraventricular</b> extension. Mild <b>ventriculomegaly</b>. No <b>hydrocephalus</b>. No <b>periventricular leukomalacia</b>.</div>
<p>같은 날 오후에는 성인 오더가 하나 더 있습니다: <b>"Carotid duplex. Hx: TIA, r/o carotid stenosis. Pt had CVA 2019."</b></p>`,
 mission:`(1) intraventricular, ventriculomegaly, hydrocephalus, periventricular leukomalacia를 쪼개어 뜻을 말하라. (2) 신생아 머리를 초음파로 볼 수 있는 "창문"은 무엇인가? (3) TIA와 CVA를 풀어 쓰라.`
},
guess:`힌트: ventricul/o는 뇌 안의 액체 방(뇌실), cephal/o는 머리, leuk/o는 하양, -malacia는 물러짐입니다.`,
tools:[
 [`뇌와 머리 어근`,`encephal/o, cerebr/o, cephal/o, crani/o, mening/o.`],
 [`뇌실과 뇌척수액`,`ventricul/o, hydro-, CSF.`],
 [`신경 어근`,`neur/o, myel/o, gli/o.`],
 [`마비와 혈관 사고`,`-paresis, -plegia, CVA, TIA.`]
],
steps:[
 {q:`encephal/o, cerebr/o, cephal/o, crani/o. 넷의 차이는?`,
  hint:`뇌 전체, 대뇌, 머리, 머리뼈.`,
  title:`뇌와 머리 어근`,
  body:`<ul><li><span class="wp">encephal/o</span> 뇌: encephalitis 뇌염 (en- 안 + cephal/o 머리, "머리 안에 있는 것").</li>
<li><span class="wp">cerebr/o</span> 대뇌: cerebral 대뇌의. <span class="wp">cerebell/o</span> 소뇌.</li>
<li><span class="wp">cephal/o</span> 머리: hydrocephalus, cephalic.</li>
<li><span class="wp">crani/o</span> 머리뼈: craniotomy 개두술.</li>
<li><span class="wp">mening/o</span> 뇌척수막: meningitis 수막염.</li></ul>`},
 {q:`ventricle은 심장에도 있고 뇌에도 있다. 뇌의 ventricle은 무엇이고, hydrocephalus와 ventriculomegaly는 어떻게 다를까?`,
  hint:`ventricle = 작은 방. 뇌실에는 뇌척수액(CSF)이 찬다.`,
  title:`뇌실과 뇌척수액`,
  body:`<p><b>ventricle</b>: 작은 방. 뇌 안에서 뇌척수액(CSF, cerebrospinal fluid)이 차 있는 공간이 뇌실이고, 심장의 아래 방도 ventricle(심실, 14단원)입니다. <span class="wp">ventricul/o</span>.</p>
<ul><li><b>ventriculomegaly</b> = ventricul/o + -megaly: 뇌실이 커짐 (크기를 묘사하는 말).</li>
<li><b>hydrocephalus</b> = hydr/o(물) + cephal/o + -us: CSF가 쌓여 뇌실이 넓어지고 압력이 오르는 상태 (질환을 가리키는 말).</li>
<li><b>intraventricular hemorrhage (IVH)</b>: 뇌실 안 출혈. hem/o + -rrhage(쏟아짐).</li>
<li><b>periventricular</b>: 뇌실 둘레의.</li></ul>`},
 {q:`신생아는 머리뼈가 다 붙지 않았다. 초음파는 어디로 들어갈까? periventricular leukomalacia는 무슨 뜻일까?`,
  hint:`fontanelle = 숨구멍. leuk/o 하양 + -malacia 물러짐: 백질이 물러짐.`,
  title:`신생아 두부 초음파의 단어들`,
  body:`<ul><li><b>fontanelle (fontanel, 숫구멍)</b>: 머리뼈가 아직 붙지 않은 부드러운 부분. 앞숫구멍(anterior fontanelle)이 소리가 들어가는 창문(acoustic window)이 된다.</li>
<li><b>germinal matrix</b>: 미숙아 뇌실 옆의 연약한 조직, 출혈이 잘 생긴다.</li>
<li><b>periventricular leukomalacia (PVL)</b> = peri- + ventricul/o + -ar / leuk/o + -malacia: 뇌실 둘레 백질(white matter)이 물러져 손상된 상태.</li>
<li><b>neonate</b> = neo-(새로운) + nat/o(태어남): 신생아.</li></ul>`},
 {q:`hemiparesis와 hemiplegia, TIA와 CVA는 각각 무엇이 다를까?`,
  hint:`-paresis 약해짐, -plegia 마비. TIA는 일시적, CVA는 뇌졸중.`,
  title:`신경 어근과 마비, 뇌혈관 사고`,
  body:`<ul><li><span class="wp">neur/o</span> 신경: neuropathy. <span class="wp">myel/o</span> 척수(그리고 골수!): myelogram. <span class="wp">gli/o</span> 신경교: glioma.</li>
<li><b>-paresis</b>: 약간의 근력 약화. <b>-plegia</b>: 완전 마비. hemi-(반쪽): hemiparesis, hemiplegia. para- (여기서는 하반신): paraplegia, quadri-: quadriplegia.</li>
<li><b>CVA</b> (cerebrovascular accident): 뇌졸중(stroke). cerebr/o + vascul/o.</li>
<li><b>TIA</b> (transient ischemic attack): 일시적 허혈 발작. isch/o(막다) + -emia(피). 증상이 곧 사라지지만 뇌졸중의 경고 신호라서 경동맥 초음파를 한다.</li></ul>`}
],
solve:`<ol><li><b>intraventricular</b> = 뇌실 안 (출혈이 뇌실까지 번졌다). <b>ventriculomegaly</b> = 뇌실이 커짐 (조금). <b>hydrocephalus</b> = hydr/o + cephal/o, 뇌척수액이 쌓여 뇌실이 넓어진 상태 (없다). <b>periventricular leukomalacia</b> = 뇌실 둘레 백질이 물러짐 (없다).</li>
<li><b>창문</b>: 아직 머리뼈가 붙지 않은 <b>앞숫구멍(anterior fontanelle)</b>.</li>
<li><b>TIA</b> = transient ischemic attack, 일시적 허혈 발작. <b>CVA</b> = cerebrovascular accident, 뇌졸중. 그래서 뇌로 가는 혈관이 좁아졌는지(carotid stenosis) 경동맥 초음파로 본다.</li></ol>`,
sono:`<p>신생아 두부 초음파는 침대 옆(bedside)에서 방사선 없이 반복할 수 있어서 NICU에서 많이 씁니다. 출혈 정도를 나누는 등급(grade)은 판독의가 정하며, 초음파사는 규정된 단면을 빠짐없이 남깁니다.</p>`,
quiz:[
 {q:`hydrocephalus의 hydr/o는?`, o:[`땀`,`물`,`피`,`공기`], a:1, e:`hydr/o = 물. 여기서는 뇌척수액.`},
 {q:`신생아 두부 초음파의 대표 창문은?`, o:[`후두골`,`앞숫구멍(anterior fontanelle)`,`안와`,`외이도`], a:1, e:`아직 뼈가 붙지 않은 앞숫구멍으로 소리를 보낸다.`},
 {q:`-plegia는?`, o:[`통증`,`약해짐`,`완전 마비`,`떨림`], a:2, e:`-plegia = 마비, -paresis = 약해짐.`},
 {q:`myel/o의 두 뜻은?`, o:[`근육, 신경`,`척수, 골수`,`뇌, 머리뼈`,`수막, 뇌실`], a:1, e:`myel/o는 spinal cord와 bone marrow 둘 다를 뜻한다.`},
 {q:`TIA의 T는?`, o:[`total`,`transient`,`thrombotic`,`traumatic`], a:1, e:`transient ischemic attack: 일시적 허혈 발작.`}
],
terms:[[`신생아`,`neonate`,`neo- + nat/o`],[`숫구멍`,`fontanelle`,``],[`뇌실 내 출혈`,`intraventricular hemorrhage (IVH)`,`intra- + ventricul/o + hem/o + -rrhage`],[`뇌실 확대`,`ventriculomegaly`,`ventricul/o + -megaly`],[`수두증`,`hydrocephalus`,`hydr/o + cephal/o`],[`뇌실주위 백질연화증`,`periventricular leukomalacia (PVL)`,`leuk/o + -malacia`],[`뇌척수액`,`cerebrospinal fluid (CSF)`,`cerebr/o + spin/o`],[`편측 마비`,`hemiplegia`,`hemi- + -plegia`],[`뇌졸중`,`cerebrovascular accident (CVA)`,``],[`일과성 허혈 발작`,`transient ischemic attack (TIA)`,``]],
parts:[[`encephal/o`,`뇌`,`brain`,`encephalitis`],[`cerebr/o`,`대뇌`,`cerebrum`,`cerebral`],[`cerebell/o`,`소뇌`,`cerebellum`,`cerebellar`],[`mening/o`,`수막`,`meninges`,`meningitis`],[`ventricul/o`,`뇌실 / 심실`,`ventricle`,`ventriculomegaly`],[`neur/o`,`신경`,`nerve`,`neuropathy`],[`gli/o`,`신경교`,`glial cells`,`glioma`],[`spin/o`,`척추, 가시`,`spine`,`cerebrospinal`],[`nat/o`,`태어남`,`birth`,`neonate`],[`-rrhage`,`쏟아짐, 출혈`,`bursting forth`,`hemorrhage`],[`-paresis`,`약해짐`,`weakness`,`hemiparesis`],[`-plegia`,`마비`,`paralysis`,`hemiplegia`],[`isch/o`,`막다, 억제`,`to hold back`,`ischemic`],[`hem/o, hemat/o`,`피`,`blood`,`hemorrhage`]],
check:[`신생아 뇌실 내 출혈의 등급 기준과 두부 초음파 표준 단면은 판독 기준서와 기관 프로토콜을 따르세요 (확인 필요).`]
},
/* ---------------- 10 ---------------- */
{
id:`u10`, no:10, title:`눈과 귀`, en:`Sense Organs: Eye and Ear`, topic:`Ch.17 Sense Organs (Unit 3)`,
problem:{
 title:`"갑자기 날파리가 보이고 번쩍여요"`,
 scene:`<div class="doc">Indication: sudden floaters and flashes, R eye. Dense vitreous; fundus not visible on <b>ophthalmoscopy</b>.<br><b>Ocular</b> US, R: mobile echogenic membrane in the <b>vitreous</b>, attached to the <b>optic</b> disc → r/o <b>retinal</b> detachment vs posterior <b>vitreous</b> detachment. Low-level echoes consistent with vitreous <b>hemorrhage</b>.<br>PMH: chronic <b>otitis media</b>, <b>presbyopia</b>.</div>
<p>안과 의사가 눈 안을 직접 들여다보지 못해서(눈 안이 피로 흐려서) 초음파를 요청했습니다.</p>`,
 mission:`(1) ophthalmoscopy, ocular, optic, retinal, vitreous를 쪼개 눈의 어느 부분인지 말하라. (2) 왜 retinal detachment와 posterior vitreous detachment를 구별해야 하는 말이 함께 나올까? (3) otitis media와 presbyopia를 풀어 쓰라.`
},
guess:`힌트: 눈을 뜻하는 어근은 ophthalm/o(그리스어), ocul/o(라틴어), opt/o(보다)입니다. ot/o는 귀, presby-는 나이 듦.`,
tools:[
 [`눈 어근`,`ophthalm/o, ocul/o, opt/o, retin/o, kerat/o, scler/o, ir/o, lacrim/o.`],
 [`시력 접미사`,`-opia, -opsia.`],
 [`귀 어근`,`ot/o, aur/o, audi/o, tympan/o, myring/o, cochle/o.`],
 [`청력 접미사`,`-acusis.`]
],
steps:[
 {q:`빛이 눈에 들어가는 순서대로 각막, 홍채, 수정체, 유리체, 망막, 시신경의 이름과 어근을 적어 보자.`,
  hint:`cornea → iris → lens → vitreous → retina → optic nerve.`,
  title:`눈의 구조와 어근`,
  body:`<div class="tbl"><table><tr><th>구조</th><th>어근</th><th>예</th></tr>
<tr><td>각막 cornea</td><td>kerat/o, corne/o</td><td>keratitis (5단원의 kerat/o와 같은 철자, 다른 뜻)</td></tr>
<tr><td>공막 sclera (흰자)</td><td>scler/o</td><td>scleritis</td></tr>
<tr><td>홍채 iris</td><td>ir/o, irid/o</td><td>iritis</td></tr>
<tr><td>수정체 lens</td><td>phac/o, phak/o</td><td>phacoemulsification (백내장 수술)</td></tr>
<tr><td>유리체 vitreous humor</td><td>vitre/o (유리)</td><td>vitreous hemorrhage</td></tr>
<tr><td>망막 retina</td><td>retin/o</td><td>retinopathy, retinal detachment</td></tr>
<tr><td>시신경 optic nerve</td><td>opt/o, optic/o</td><td>optic disc</td></tr>
<tr><td>눈물 tear</td><td>lacrim/o, dacry/o</td><td>lacrimal gland</td></tr></table></div>
<p>눈 전체: <span class="wp">ophthalm/o</span>(ophthalmology 안과학, ophthalmoscopy 검안경 검사), <span class="wp">ocul/o</span>(ocular 눈의).</p>`},
 {q:`retinal detachment와 posterior vitreous detachment는 둘 다 "떨어진 막"으로 보인다. 왜 구별이 중요할까?`,
  hint:`망막은 시신경과 붙어 있는 감각 조직이다.`,
  title:`눈 초음파 소견 단어`,
  body:`<ul><li><b>retinal detachment (망막 박리)</b>: 망막이 뒤쪽 벽에서 떨어짐. 시력을 잃을 수 있어 응급으로 다룬다. 망막은 시신경 원판(optic disc)에 붙어 있다.</li>
<li><b>posterior vitreous detachment (후유리체 박리)</b>: 나이가 들며 유리체가 망막에서 떨어지는 흔한 변화.</li>
<li><b>vitreous hemorrhage (유리체 출혈)</b>: 유리체 안의 피. 낮은 에코(low-level echoes)로 보인다.</li>
<li><b>floaters</b>(날파리증), <b>flashes</b>(번쩍임): 환자가 말하는 증상.</li></ul>
<p>두 막을 가르는 단서(두께, 움직임, 시신경 원판과의 연결)는 판독의가 정리하며, 초음파사는 그 단서가 보이는 영상을 남깁니다.</p>`},
 {q:`presbyopia, myopia, diplopia. -opia는 무엇을 뜻할까?`,
  hint:`-opia = 시력(상태). presby- 노인, my/o 닫다(눈을 찡그림), dipl/o 둘.`,
  title:`시력 용어`,
  body:`<ul><li><b>-opia</b>: 시력, 보는 상태.</li>
<li><b>presbyopia</b> 노안: presby- (늙은) + -opia.</li>
<li><b>myopia</b> 근시 (가까운 것만 잘 보임), <b>hyperopia</b> 원시.</li>
<li><b>diplopia</b> 복시: 하나가 둘로 보임.</li>
<li><b>cataract</b> 백내장(수정체가 흐려짐), <b>glaucoma</b> 녹내장(안압 상승, 시신경 손상).</li></ul>
<p>my/o는 근육 어근(6단원)과 철자가 같지만 myopia의 my-는 "눈을 감다, 찡그리다"에서 왔습니다. 철자가 같다고 뜻이 같다고 단정하지 마세요.</p>`},
 {q:`otitis media는 귀의 어디에 생긴 염증일까? 귀 어근을 모아 보자.`,
  hint:`ot/o 귀, media = 가운데. 가운데귀(중이).`,
  title:`귀 어근`,
  body:`<ul><li><span class="wp">ot/o</span>, <span class="wp">aur/o</span>, <span class="wp">auricul/o</span> 귀: otitis media 중이염, otitis externa 외이염.</li>
<li><span class="wp">tympan/o</span>, <span class="wp">myring/o</span> 고막: tympanic membrane, myringotomy 고막 절개술.</li>
<li><span class="wp">cochle/o</span> 달팽이관, <span class="wp">vestibul/o</span> 전정(평형).</li>
<li><span class="wp">audi/o</span> 듣기: audiogram 청력도. <b>-acusis</b> 청력: presbycusis 노인성 난청.</li>
<li><b>tinnitus</b> 이명, <b>vertigo</b> 어지럼증.</li></ul>
<p>귀는 초음파 검사 대상이 아니지만, 병력(PMH)에 나오는 단어라서 읽을 줄 알아야 합니다.</p>`}
],
solve:`<ol><li><b>ophthalmoscopy</b> = ophthalm/o + -scopy, 눈 안을 들여다보는 검사. <b>ocular</b> = ocul/o + -ar, 눈의. <b>optic</b> = 시신경(원판). <b>retinal</b> = retin/o, 망막의. <b>vitreous</b> = 유리체, 수정체 뒤의 젤.</li>
<li>둘 다 유리체 안의 막으로 보이지만, <b>망막 박리</b>는 시력을 잃을 수 있는 응급이고 <b>후유리체 박리</b>는 흔한 나이 변화다. 그래서 "r/o A vs B"로 감별이 필요하다고 적었다.</li>
<li><b>otitis media</b> = ot/o + -itis + media, 중이염. <b>presbyopia</b> = presby- + -opia, 노안.</li></ol>`,
sono:`<p>눈 초음파는 눈꺼풀을 감은 위로 젤을 많이 바르고 아주 가볍게 대는 등 일반 복부 검사와 기법이 다릅니다. 기기의 눈 검사용 설정(ophthalmic preset)도 따로 있습니다.</p>`,
quiz:[
 {q:`망막의 어근은?`, o:[`retin/o`,`scler/o`,`kerat/o`,`ir/o`], a:0, e:`retin/o = retina.`},
 {q:`presbyopia는?`, o:[`근시`,`원시`,`노안`,`복시`], a:2, e:`presby- (늙은) + -opia.`},
 {q:`otitis media는?`, o:[`외이염`,`중이염`,`내이염`,`이명`], a:1, e:`media = 가운데: 가운데귀(중이)의 염증.`},
 {q:`kerat/o가 눈 단원에서 뜻하는 것은?`, o:[`공막`,`각막`,`홍채`,`수정체`], a:1, e:`kerat/o는 각막(cornea), 피부에서는 각질(단단함)을 뜻한다.`},
 {q:`-acusis는?`, o:[`시력`,`청력`,`통증`,`평형`], a:1, e:`presbycusis = 노인성 난청.`}
],
terms:[[`검안경 검사`,`ophthalmoscopy`,`ophthalm/o + -scopy`],[`눈의`,`ocular`,`ocul/o + -ar`],[`망막 박리`,`retinal detachment`,`retin/o`],[`유리체 출혈`,`vitreous hemorrhage`,`vitre/o`],[`시신경 원판`,`optic disc`,`opt/o`],[`노안`,`presbyopia`,`presby- + -opia`],[`근시 / 원시`,`myopia / hyperopia`,`-opia`],[`백내장 / 녹내장`,`cataract / glaucoma`,``],[`중이염`,`otitis media`,`ot/o + -itis`],[`노인성 난청`,`presbycusis`,`presby- + -acusis`],[`이명`,`tinnitus`,``]],
parts:[[`ophthalm/o`,`눈`,`eye`,`ophthalmoscopy`],[`ocul/o`,`눈`,`eye`,`ocular`],[`opt/o, optic/o`,`눈, 시각`,`eye, vision`,`optic`],[`retin/o`,`망막`,`retina`,`retinopathy`],[`scler/o`,`공막 / 굳음`,`sclera / hardening`,`scleritis`],[`ir/o, irid/o`,`홍채`,`iris`,`iritis`],[`phac/o, phak/o`,`수정체`,`lens`,`phacoemulsification`],[`vitre/o`,`유리 (유리체)`,`glassy`,`vitreous`],[`lacrim/o, dacry/o`,`눈물`,`tear`,`lacrimal`],[`-opia`,`시력`,`vision`,`myopia`],[`presby-`,`늙은`,`old age`,`presbyopia`],[`dipl/o`,`둘`,`double`,`diplopia`],[`ot/o, aur/o`,`귀`,`ear`,`otitis`],[`tympan/o, myring/o`,`고막`,`eardrum`,`myringotomy`],[`cochle/o`,`달팽이관`,`cochlea`,`cochlear`],[`audi/o`,`듣기`,`hearing`,`audiogram`],[`-acusis`,`청력`,`hearing`,`presbycusis`]],
check:[`눈 초음파의 압력·출력 설정과 감은 눈꺼풀 위 검사법은 기기와 기관 규정을 따르세요 (확인 필요).`]
}
);
