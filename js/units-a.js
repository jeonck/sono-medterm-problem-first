window.UNITS = window.UNITS || [];
window.UNITS.push(
/* ---------------- 1 ---------------- */
{
id:`u01`, no:1, title:`의학용어는 조립품이다`, en:`Basic Word Structure`, topic:`Ch.1 Basic Word Structure (Unit 1)`,
problem:{
 title:`오더지에 적힌 "hepatomegaly, R/O cholelithiasis"`,
 scene:`<p>초음파실 실습 첫 주, 대기 목록 맨 위의 오더지(requisition)에 이렇게 적혀 있습니다.</p>
<div class="doc">EXAM: US abdomen complete<br>Hx: hepatomegaly on CT<br>Indication: RUQ pain, R/O cholelithiasis</div>
<p>선배가 말합니다. "사전 찾지 말고 단어를 쪼개 봐. 그럼 오늘 어느 장기를 제일 오래 봐야 하는지 나와."</p>`,
 mission:`(1) hepatomegaly와 cholelithiasis를 부품(어근, 결합 모음, 접미사)으로 쪼개고 뜻을 말하라. (2) 이 검사에서 특히 오래 봐야 할 장기 두 개를 고르라.`
},
guess:`힌트: 두 단어 모두 앞부분은 장기 이름, 뒷부분은 "어떤 상태"를 뜻하는 꼬리입니다. 영어 단어를 처음 보는 사람처럼 덩어리를 찾아보세요.`,
tools:[
 [`어근 (root)`,`단어의 핵심 뜻, 대개 장기나 몸의 부분 이름. hepat = 간.`],
 [`결합형 (combining form)`,`어근 + 결합 모음. hepat/o처럼 빗금으로 적는다.`],
 [`접미사 (suffix)`,`단어 끝에 붙어 "병, 시술, 상태"를 정한다. -megaly = 커짐.`],
 [`접두사 (prefix)`,`단어 앞에 붙어 위치, 양, 시간을 바꾼다 (4단원).`],
 [`읽는 순서`,`접미사 → (접두사) → 어근 순으로 뜻을 만든다.`]
],
steps:[
 {q:`hepatomegaly, hepatitis, hepatic. 세 단어에 공통으로 보이는 덩어리는 무엇이고, 무슨 뜻일까?`,
  hint:`공통 부분을 빼면 남는 꼬리가 각각 다르다. 꼬리가 바뀌어도 변하지 않는 부분이 핵심 뜻이다.`,
  title:`어근과 결합형`,
  body:`<p>의학용어 대부분은 그리스어·라틴어 부품을 조립한 것입니다. 핵심 뜻을 가진 부품이 <b>어근(root)</b>입니다.</p>
<p class="f">hepat + ic = hepatic (간의) &nbsp;·&nbsp; hepat + itis = hepatitis (간염) &nbsp;·&nbsp; hepat + o + megaly = hepatomegaly (간비대)</p>
<p>어근에 연결용 모음(대개 o)을 붙인 것을 <b>결합형(combining form)</b>이라 하고 <span class="wp">hepat/o</span>처럼 적습니다. 교과서와 시험은 이 표기를 씁니다.</p>
<p>하나의 장기에 그리스어 어근과 라틴어 어근이 함께 있는 경우가 많습니다. 간은 <span class="wp">hepat/o</span>(그리스어)이고, 라틴어 jecur는 거의 안 씁니다. 신장은 <span class="wp">nephr/o</span>(그리스어)와 <span class="wp">ren/o</span>(라틴어)를 둘 다 씁니다(16단원).</p>`},
 {q:`gastritis에는 o가 없는데 gastroscopy에는 o가 있다. o는 언제 들어가고 언제 빠질까?`,
  hint:`뒤에 오는 접미사의 첫 글자를 보라. -itis와 -scopy는 각각 모음과 자음 중 무엇으로 시작하나?`,
  title:`결합 모음 규칙`,
  body:`<p><b>결합 모음(combining vowel)</b>은 발음을 쉽게 하려고 넣는 모음입니다. 규칙은 두 가지입니다.</p>
<ol><li>접미사가 <b>모음으로 시작</b>하면 o를 뺀다: gastr/o + -itis → <b>gastritis</b> (위염)</li>
<li>접미사가 <b>자음으로 시작</b>하면 o를 남긴다: gastr/o + -scopy → <b>gastroscopy</b> (위 내시경 검사)</li></ol>
<p>어근과 어근 사이에는 뒤가 모음이어도 대개 o를 남깁니다: gastr/o + enter/o + -itis → <b>gastroenteritis</b> (위장염).</p>
<p>hepatomegaly의 -megaly는 m(자음)으로 시작하므로 o가 남습니다.</p>`},
 {q:`cholelithiasis를 뒤에서부터 잘라 보자. 꼬리는 무엇이고, 그 앞에 숨은 부품은 몇 개일까?`,
  hint:`"lith"는 돌이다. chol/e의 결합 모음은 o가 아니라 e다.`,
  title:`부품이 세 개인 단어 읽기`,
  body:`<p class="f">chol/e (담즙, gall) + lith/o (돌) + -iasis (비정상 상태) = cholelithiasis</p>
<p>뜻은 <b>접미사부터</b> 읽고 앞으로 돌아옵니다: "비정상 상태(-iasis), 돌의(lith), 담즙(chol/e)" → <b>담석증</b>, 즉 담낭이나 담관에 돌이 있는 상태입니다.</p>
<p>몇몇 결합형은 o가 아닌 다른 모음을 씁니다: <span class="wp">chol/e</span>(담즙), <span class="wp">bil/i</span>(담즙), <span class="wp">cardi/o</span>처럼 i가 어근에 붙은 것도 있습니다. 결합형은 통째로 외우는 것이 안전합니다.</p>
<p>장기 이름이 두 어근으로 된 경우도 있습니다: chol/e + cyst/o(주머니) → <span class="wp">cholecyst/o</span> = 담낭(gallbladder). cholecystitis = 담낭염.</p>`},
 {q:`오더지의 "Hx", "R/O", "RUQ"는 단어가 아니라 약어다. 각각 무엇의 약자일까?`,
  hint:`History, rule out, right upper quadrant.`,
  title:`약어도 도구다`,
  body:`<p>오더지와 보고서에는 약어가 많습니다. 처음부터 몇 개를 확실히 잡아 두면 읽는 속도가 크게 빨라집니다.</p>
<div class="tbl"><table><tr><th>약어</th><th>원말</th><th>뜻</th></tr>
<tr><td>Hx</td><td>history</td><td>병력</td></tr>
<tr><td>R/O</td><td>rule out</td><td>있는지 확인해서 배제하라</td></tr>
<tr><td>RUQ</td><td>right upper quadrant</td><td>오른쪽 위 사분면 (2단원)</td></tr>
<tr><td>US</td><td>ultrasound</td><td>초음파 검사</td></tr>
<tr><td>Dx / Sx / Tx</td><td>diagnosis / symptoms / treatment</td><td>진단 / 증상 / 치료</td></tr></table></div>
<p>"R/O cholelithiasis"는 "담석이 있는지 보고, 없으면 없다고 말할 수 있게 하라"는 뜻입니다. 확인할 질문이 오더지에 적혀 있는 셈입니다.</p>`}
],
solve:`<ol><li><b>hepatomegaly</b> = hepat/o (간) + -megaly (커짐) → <b>간비대</b>. -megaly가 자음으로 시작하므로 o가 남는다.</li>
<li><b>cholelithiasis</b> = chol/e (담즙) + lith/o (돌) + -iasis (비정상 상태) → <b>담석증</b>.</li>
<li>오래 봐야 할 장기: <b>간</b>(크기를 재고 왜 커졌는지 단서 찾기)과 <b>담낭</b>(돌이 있는지 확인). 담관(bile duct)도 함께 본다. RUQ 통증과도 위치가 맞는다.</li></ol>`,
sono:`<p>초음파사는 오더지의 질문에 답하는 영상을 남겨야 합니다. 단어를 쪼갤 줄 알면 처음 보는 병명이라도 "어느 장기, 어떤 상태"까지는 바로 알 수 있고, 그만큼 어떤 영상을 더 찍어야 하는지 판단할 수 있습니다.</p>`,
quiz:[
 {q:`hepat/o + -itis를 바르게 조립한 것은?`, o:[`hepatoitis`,`hepatitis`,`hepatitus`,`hepaitis`], a:1, e:`-itis가 모음 i로 시작하므로 결합 모음 o를 뺀다: hepatitis(간염).`},
 {q:`gastr/o + -scopy는?`, o:[`gastrscopy`,`gastroscopy`,`gastriscopy`,`gastrescopy`], a:1, e:`-scopy는 자음으로 시작하므로 o가 남는다.`},
 {q:`의학용어의 뜻을 만들 때 보통 어느 부분부터 읽나?`, o:[`어근`,`접두사`,`접미사`,`결합 모음`], a:2, e:`접미사(병, 시술, 상태) → 접두사 → 어근 순으로 읽으면 자연스러운 정의가 된다.`},
 {q:`cholecystitis의 뜻은?`, o:[`담석증`,`담낭염`,`간염`,`방광염`], a:1, e:`cholecyst/o(담낭) + -itis(염증). 방광염은 cystitis.`},
 {q:`"R/O"의 뜻은?`, o:[`right ovary`,`rule out`,`routine order`,`repeat once`], a:1, e:`rule out: 그 질환이 있는지 확인해 배제하라는 뜻.`}
],
terms:[[`간비대`,`hepatomegaly`,`hepat/o + -megaly`],[`담석증`,`cholelithiasis`,`chol/e + lith/o + -iasis`],[`담낭염`,`cholecystitis`,`chol/e + cyst/o + -itis`],[`위염`,`gastritis`,`gastr/o + -itis`],[`위 내시경 검사`,`gastroscopy`,`gastr/o + -scopy`],[`위장염`,`gastroenteritis`,`gastr/o + enter/o + -itis`],[`간의`,`hepatic`,`hepat/o + -ic`]],
parts:[[`hepat/o`,`간`,`liver`,`hepatomegaly`],[`gastr/o`,`위`,`stomach`,`gastritis`],[`enter/o`,`작은창자, 장`,`intestines (usually small)`,`gastroenteritis`],[`chol/e`,`담즙`,`bile, gall`,`cholelithiasis`],[`cyst/o`,`주머니, 방광`,`sac, urinary bladder`,`cholecystitis`],[`cholecyst/o`,`담낭`,`gallbladder`,`cholecystitis`],[`lith/o`,`돌`,`stone`,`cholelithiasis`],[`-megaly`,`커짐, 비대`,`enlargement`,`hepatomegaly`],[`-itis`,`염증`,`inflammation`,`hepatitis`],[`-iasis`,`비정상 상태`,`abnormal condition`,`cholelithiasis`],[`-scopy`,`눈으로 보는 검사`,`process of visual examination`,`gastroscopy`],[`-ic`,`~의 (형용사)`,`pertaining to`,`hepatic`]],
check:[]
},
/* ---------------- 2 ---------------- */
{
id:`u02`, no:2, title:`몸의 지도: 면, 방향, 부위`, en:`Body as a Whole: Planes, Directions, Regions`, topic:`Ch.2 Body as a Whole (Unit 1)`,
problem:{
 title:`"오른쪽 신장 앞쪽, 안쪽에 2 cm 낭종"`,
 scene:`<p>선배가 남긴 예비 기록(preliminary worksheet)입니다.</p>
<div class="doc">Pt position: supine, then left lateral decubitus<br>Sagittal and transverse images of the RUQ.<br>A 2 cm cyst is seen <b>anterior</b> and <b>medial</b> to the <b>upper pole</b> of the right kidney, in the <b>retroperitoneum</b>.</div>
<p>지도 교수가 말합니다. "종이에 몸 그림을 그리고 이 낭종이 어디 있는지 점을 찍어 봐. 환자는 어떤 자세로 두 번 누웠지?"</p>`,
 mission:`(1) 낭종의 위치를 그림으로 설명하라. (2) supine과 left lateral decubitus 자세를 말로 설명하라. (3) sagittal과 transverse 영상이 각각 몸을 어떻게 자른 면인지 말하라.`
},
guess:`힌트: 방향 용어는 늘 "환자를 기준"으로 합니다. 환자가 어떤 기본자세에 있다고 가정할까요?`,
tools:[
 [`해부학적 자세 (anatomical position)`,`모든 방향 용어의 기준 자세.`],
 [`방향 용어 (directional terms)`,`anterior, medial, superior 같은 상대 위치.`],
 [`면 (planes)`,`sagittal, coronal, transverse: 몸을 자르는 세 방향.`],
 [`환자 자세 (positions)`,`supine, prone, decubitus 등 검사 자세.`],
 [`체강과 복부 구역 (cavities, regions, quadrants)`,`복막, 후복막, 4사분면, 9구역.`]
],
steps:[
 {q:`"anterior"와 "medial"은 무엇을 기준으로 한 방향일까? 환자가 엎드려 있어도 anterior는 배 쪽일까?`,
  hint:`방향 용어는 환자가 어떻게 누워 있든 해부학적 자세를 기준으로 고정된다.`,
  title:`해부학적 자세와 방향 용어`,
  body:`<p><b>해부학적 자세</b>: 똑바로 서서 얼굴은 앞, 팔은 옆에 내리고 손바닥은 앞을 향한 자세. 모든 방향 용어는 이 자세를 기준으로 합니다. 그래서 환자가 엎드려도 배 쪽은 여전히 anterior입니다.</p>
<div class="tbl"><table><tr><th>용어</th><th>뜻</th><th>짝</th></tr>
<tr><td>anterior (ventral)</td><td>앞, 배 쪽</td><td>posterior (dorsal) 뒤, 등 쪽</td></tr>
<tr><td>superior (cephalic, cranial)</td><td>위, 머리 쪽</td><td>inferior (caudal) 아래, 꼬리 쪽</td></tr>
<tr><td>medial</td><td>몸의 정중선에 가까운</td><td>lateral 정중선에서 먼, 옆쪽</td></tr>
<tr><td>proximal</td><td>몸통(붙은 곳)에 가까운</td><td>distal 몸통에서 먼</td></tr>
<tr><td>superficial</td><td>표면에 가까운</td><td>deep 깊은</td></tr></table></div>
<p>proximal/distal은 주로 팔다리와 관(혈관, 요관)에 씁니다. 예: "proximal ureter" = 신장에 가까운 쪽 요관.</p>`},
 {q:`sagittal 영상과 transverse 영상은 각각 몸을 어느 방향으로 자른 단면일까?`,
  hint:`sagittal은 화살(sagitta)이 몸을 앞에서 뒤로 꿰뚫는 방향, transverse는 "가로지르는".`,
  title:`면: sagittal, coronal, transverse`,
  body:`<ul><li><b>sagittal plane (시상면)</b>: 몸을 오른쪽과 왼쪽으로 나누는 세로 면. 정중선을 지나면 midsagittal.</li>
<li><b>coronal (frontal) plane (관상면)</b>: 몸을 앞과 뒤로 나누는 세로 면.</li>
<li><b>transverse (axial, horizontal) plane (횡단면)</b>: 몸을 위와 아래로 나누는 가로 면.</li></ul>
<p>초음파에서는 프로브를 세로로 대면 sagittal(종단, longitudinal) 영상, 90도 돌리면 transverse(횡단) 영상이 나옵니다. 구조물 하나를 "두 면에서" 찍는 것이 기본인 이유는 한 면만으로는 입체 위치를 알 수 없기 때문입니다.</p>`},
 {q:`supine, prone, left lateral decubitus. 각각 환자가 어떻게 누운 자세일까?`,
  hint:`decubitus는 "누워 있음", 앞에 붙은 쪽(left)이 침대에 닿는 쪽이다.`,
  title:`환자 자세`,
  body:`<ul><li><b>supine</b>: 등을 대고 바로 누움(얼굴이 위).</li>
<li><b>prone</b>: 배를 대고 엎드림(얼굴이 아래).</li>
<li><b>left lateral decubitus (LLD)</b>: 왼쪽 옆구리를 침대에 대고 옆으로 누움. 오른쪽 몸이 위로 온다.</li>
<li><b>right lateral decubitus</b>: 오른쪽을 대고 누움.</li>
<li><b>Fowler (semi-Fowler)</b>: 상체를 세워 앉은 자세. <b>Trendelenburg</b>: 머리를 발보다 낮춘 자세.</li></ul>
<p>"decubitus"는 lie down이라는 라틴어에서 왔고, 오래 누워 생기는 욕창(decubitus ulcer)에도 같은 말이 들어 있습니다.</p>`},
 {q:`복부를 넷으로 나누면 RUQ, LUQ, RLQ, LLQ다. 그런데 신장은 왜 "retroperitoneum"에 있다고 할까?`,
  hint:`peritoneum은 복강 장기를 싸는 막이다. retro- = 뒤.`,
  title:`체강, 복막, 복부 구역`,
  body:`<p><b>체강(body cavities)</b>: cranial(머리), spinal(척추), thoracic(가슴), abdominal(배), pelvic(골반). 가슴과 배는 diaphragm(횡격막)으로 나뉩니다.</p>
<p><b>peritoneum (복막)</b>: 배 안 장기들을 싸고 배벽 안쪽을 덮는 막. 그 <b>뒤</b>(retro-)에 있는 공간이 <b>retroperitoneum</b>이고, 신장·부신·췌장 대부분·복부 대동맥·하대정맥이 여기에 있습니다.</p>
<p><b>4사분면(quadrants)</b>: 배꼽을 지나는 가로선과 세로선으로 RUQ, LUQ, RLQ, LLQ. <b>9구역(regions)</b>: 가운데 위부터 epigastric(명치), umbilical(배꼽), hypogastric(아랫배), 양옆으로 hypochondriac, lumbar, inguinal(iliac).</p>
<p class="small">epi- (위) + gastr/o, hypo- (아래) + chondr/o (연골, 여기서는 갈비연골) 처럼 구역 이름도 조립품입니다.</p>`}
],
solve:`<ol><li><b>위치</b>: 오른쪽 신장의 위쪽 끝(upper pole) 근처에서, 신장보다 <b>배 쪽(anterior)</b>이고 <b>정중선 쪽(medial)</b>. 복막 뒤 공간(retroperitoneum)에 있다. RUQ에 해당한다.</li>
<li><b>자세</b>: 처음엔 등을 대고 바로 누움(supine), 다음엔 왼쪽 옆구리를 대고 누워 오른쪽이 위로 오게(left lateral decubitus) 했다. 오른쪽 신장과 간을 보기 좋게 하려는 자세다.</li>
<li><b>면</b>: sagittal은 몸을 좌우로 나누는 세로 단면, transverse는 위아래로 나누는 가로 단면. 두 면에서 찍어야 낭종의 입체 위치가 정해진다.</li></ol>`,
sono:`<p>초음파 영상에는 화면 방향 규칙(어느 쪽이 머리, 어느 쪽이 환자의 오른쪽인지)이 있고, 영상마다 면과 방향을 적은 라벨을 붙입니다. 방향 용어를 정확히 써야 판독의가 영상을 보지 않고도 위치를 그릴 수 있습니다.</p>`,
quiz:[
 {q:`해부학적 자세에서 엄지손가락은 새끼손가락보다 어느 쪽에 있나?`, o:[`medial`,`lateral`,`posterior`,`inferior`], a:1, e:`손바닥이 앞을 향하므로 엄지는 정중선에서 먼 쪽, lateral이다.`},
 {q:`몸을 앞과 뒤로 나누는 면은?`, o:[`sagittal`,`transverse`,`coronal`,`oblique`], a:2, e:`coronal(frontal) plane은 앞뒤로 나눈다.`},
 {q:`환자가 배를 대고 엎드린 자세는?`, o:[`supine`,`prone`,`Fowler`,`decubitus`], a:1, e:`prone = 엎드림. supine은 바로 누움.`},
 {q:`retroperitoneal 장기가 아닌 것은?`, o:[`신장`,`복부 대동맥`,`간`,`췌장 대부분`], a:2, e:`간은 복막에 싸인 복강 내(intraperitoneal) 장기다.`},
 {q:`"distal ureter"는 요관의 어느 부분인가?`, o:[`신장에 가까운 쪽`,`방광에 가까운 쪽`,`요관의 앞쪽 벽`,`요관의 바깥 막`], a:1, e:`요관은 신장에서 시작하므로 신장 쪽이 proximal, 방광 쪽이 distal.`}
],
terms:[[`앞 / 뒤`,`anterior (ventral) / posterior (dorsal)`,``],[`위 / 아래`,`superior (cephalic) / inferior (caudal)`,``],[`안쪽 / 바깥쪽`,`medial / lateral`,`정중선 기준`],[`몸 쪽 / 먼 쪽`,`proximal / distal`,`붙은 곳 기준`],[`시상면`,`sagittal plane`,`좌우로 나눔`],[`관상면`,`coronal (frontal) plane`,`앞뒤로 나눔`],[`횡단면`,`transverse (axial) plane`,`위아래로 나눔`],[`바로 누움 / 엎드림`,`supine / prone`,``],[`옆으로 누움`,`lateral decubitus`,`대는 쪽 이름을 붙임`],[`복막 뒤 공간`,`retroperitoneum`,`retro- + peritoneum`],[`명치 부위`,`epigastric region`,`epi- + gastr/o + -ic`]],
parts:[[`anter/o`,`앞`,`front`,`anterior`],[`poster/o`,`뒤`,`back, behind`,`posterior`],[`ventr/o`,`배 쪽`,`belly side`,`ventral`],[`dors/o`,`등 쪽`,`back`,`dorsal`],[`medi/o`,`가운데`,`middle`,`medial`],[`later/o`,`옆`,`side`,`lateral`],[`proxim/o`,`가까운`,`near`,`proximal`],[`dist/o`,`먼`,`far`,`distal`],[`cephal/o`,`머리`,`head`,`cephalic`],[`caud/o`,`꼬리, 아래`,`tail, lower part`,`caudal`],[`crani/o`,`머리뼈`,`skull`,`cranial`],[`umbilic/o`,`배꼽`,`navel`,`umbilical`],[`inguin/o`,`샅, 사타구니`,`groin`,`inguinal`],[`retro-`,`뒤`,`behind, backward`,`retroperitoneum`],[`epi-`,`위, 위에`,`above, upon`,`epigastric`]],
check:[`초음파 영상의 화면 방향 규칙(sagittal 영상에서 머리 쪽을 화면 어느 쪽에 두는지 등)은 검사실과 학교 규정에 따라 설명이 다를 수 있습니다 (확인 필요).`]
},
/* ---------------- 3 ---------------- */
{
id:`u03`, no:3, title:`접미사: 병인가, 검사인가, 수술인가`, en:`Suffixes`, topic:`Ch.3 Suffixes (Unit 1)`,
problem:{
 title:`오늘 오후 초음파실 스케줄표`,
 scene:`<p>화이트보드에 오후 일정이 적혀 있습니다.</p>
<div class="doc">1:00 US-guided para<b>centesis</b> (ascites)<br>1:45 Neck US: s/p thyroid<b>ectomy</b>, check thyroid bed<br>2:30 Spleno<b>megaly</b> follow-up<br>3:15 RUQ US: s/p cholecyst<b>ectomy</b>, CBD<br>4:00 Renal US: hydroneph<b>rosis</b>?<br>4:30 Arterial duplex: carotid <b>stenosis</b></div>
<p>선배: "어느 검사에 바늘이 들어가지? 그리고 이미 수술로 뭔가를 떼어 낸 환자는 누구야?"</p>`,
 mission:`(1) 각 줄의 굵은 접미사가 "병·상태"인지 "수술·시술"인지 나누라. (2) 바늘을 쓰는 시술과, 장기를 이미 떼어 낸 환자를 고르라. (3) s/p는 무슨 뜻일까?`
},
guess:`힌트: -ectomy, -tomy, -stomy는 서로 비슷해 보이지만 뜻이 다릅니다. "떼어 내다, 자르다, 입구를 만들다" 중 무엇일까요?`,
tools:[
 [`진단·상태 접미사`,`-itis, -osis, -megaly, -oma, -algia, -stenosis, -pathy 등.`],
 [`수술·시술 접미사`,`-ectomy, -tomy, -stomy, -centesis, -plasty, -scopy 등.`],
 [`검사·기록 접미사`,`-graphy, -gram, -graph: 과정, 결과물, 기계.`],
 [`형용사 접미사`,`-al, -ic, -ous, -ary, -ac: "~의".`]
],
steps:[
 {q:`-itis, -osis, -megaly, -stenosis. 넷 다 "병이나 상태"인데 뜻이 어떻게 다를까?`,
  hint:`염증, 비정상 상태, 커짐, 좁아짐.`,
  title:`진단·상태 접미사`,
  body:`<div class="tbl"><table><tr><th>접미사</th><th>뜻</th><th>예</th></tr>
<tr><td>-itis</td><td>염증</td><td>appendicitis 충수염</td></tr>
<tr><td>-osis</td><td>비정상 상태</td><td>hydronephrosis 수신증 (hydr/o 물 + nephr/o 신장)</td></tr>
<tr><td>-megaly</td><td>커짐</td><td>splenomegaly 비장비대</td></tr>
<tr><td>-stenosis</td><td>좁아짐</td><td>carotid stenosis 경동맥 협착</td></tr>
<tr><td>-oma</td><td>종양, 덩어리</td><td>hepatoma 간암(간세포암)</td></tr>
<tr><td>-algia, -dynia</td><td>통증</td><td>arthralgia 관절통</td></tr>
<tr><td>-pathy</td><td>질병</td><td>nephropathy 신장병</td></tr>
<tr><td>-cele</td><td>탈출, 부풀어 나옴</td><td>hydrocele 음낭수종</td></tr>
<tr><td>-ectasis</td><td>늘어남, 확장</td><td>bronchiectasis 기관지확장증</td></tr>
<tr><td>-malacia</td><td>물러짐</td><td>osteomalacia 골연화증</td></tr></table></div>
<p>-oma가 모두 악성은 아닙니다. lipoma(지방종)는 양성, carcinoma(암종)는 악성입니다. hematoma(혈종)는 종양이 아니라 피가 고인 덩어리입니다.</p>`},
 {q:`thyroidectomy, tracheotomy, colostomy. 셋의 차이는?`,
  hint:`ec- = 밖으로. -tomy = 자르다. stoma = 입.`,
  title:`-ectomy, -tomy, -stomy`,
  body:`<ul><li><b>-ectomy</b>: 잘라 <b>떼어 냄</b>(excision, resection). thyroidectomy = 갑상선 절제술.</li>
<li><b>-tomy</b>: <b>절개</b>, 잘라 엶(incision). laparotomy = 개복술 (lapar/o 복벽).</li>
<li><b>-stomy</b>: 몸 밖으로 통하는 <b>입구를 만듦</b>. colostomy = 결장루술, tracheostomy = 기관절개구.</li></ul>
<p>비슷한 시술 접미사: <b>-plasty</b> 성형·재건(angioplasty 혈관성형술), <b>-pexy</b> 고정(orchiopexy 고환고정술), <b>-rrhaphy</b> 봉합(herniorrhaphy 탈장봉합술), <b>-lysis</b> 분리·풀어 줌.</p>
<p><b>s/p</b>는 status post, "~시술을 받은 뒤"라는 뜻입니다. "s/p cholecystectomy"는 담낭을 이미 떼어 낸 환자이므로 담낭이 안 보이는 것이 정상입니다.</p>`},
 {q:`paracentesis에서 바늘을 뜻하는 부분은? 비슷한 시술로 무엇이 있을까?`,
  hint:`-centesis = 천자, 구멍을 뚫어 액체를 뺌.`,
  title:`-centesis와 영상 유도 시술`,
  body:`<p><b>-centesis</b>: 바늘로 찔러 액체를 빼내는 것(surgical puncture to remove fluid).</p>
<ul><li><b>paracentesis</b> (para- 옆 + -centesis): 복수(ascites)를 빼는 복강천자. abdominocentesis라고도 한다.</li>
<li><b>thoracentesis</b> (thorac/o 가슴): 흉수를 빼는 흉강천자 (15단원).</li>
<li><b>amniocentesis</b> (amni/o 양막): 양수천자.</li>
<li><b>arthrocentesis</b> (arthr/o 관절): 관절천자.</li></ul>
<p>초음파는 바늘이 가는 길을 실시간으로 보여 주기 때문에 이런 시술의 "가이드"로 많이 쓰입니다(US-guided).</p>`},
 {q:`sonography, sonogram, sonograph. 세 단어는 각각 무엇을 가리킬까?`,
  hint:`-graphy = 기록하는 과정, -gram = 기록 결과물, -graph = 기록하는 기계.`,
  title:`검사 접미사와 형용사 접미사`,
  body:`<ul><li><b>-graphy</b>: 기록하는 <b>과정</b>. sonography = 초음파 검사(하는 일), angiography = 혈관조영술.</li>
<li><b>-gram</b>: 기록된 <b>결과물</b>. sonogram = 초음파 영상, mammogram = 유방촬영 사진.</li>
<li><b>-graph</b>: 기록하는 <b>기계</b>. electrocardiograph = 심전계.</li>
<li><b>-scopy</b>: 눈으로 보는 검사 과정 (laparoscopy 복강경 검사). -scope는 그 기구.</li></ul>
<p><b>형용사 접미사</b>는 모두 "~의, ~에 관한"입니다: -al(renal 신장의), -ic(hepatic), -ous(venous 정맥의), -ary(pulmonary 폐의), -ac(cardiac 심장의), -ar(vascular 혈관의).</p>
<p>작은 것을 뜻하는 접미사: -ole(arteriole 세동맥), -ule(venule 세정맥).</p>`}
],
solve:`<div class="tbl"><table><tr><th>일정</th><th>접미사</th><th>분류</th><th>뜻</th></tr>
<tr><td>paracentesis</td><td>-centesis</td><td>시술 (바늘)</td><td>복수를 빼는 복강천자</td></tr>
<tr><td>s/p thyroidectomy</td><td>-ectomy</td><td>이미 받은 수술</td><td>갑상선을 떼어 냄</td></tr>
<tr><td>splenomegaly</td><td>-megaly</td><td>상태</td><td>비장이 커짐</td></tr>
<tr><td>s/p cholecystectomy</td><td>-ectomy</td><td>이미 받은 수술</td><td>담낭을 떼어 냄</td></tr>
<tr><td>hydronephrosis</td><td>-osis</td><td>상태</td><td>신장에 소변이 고여 부음</td></tr>
<tr><td>carotid stenosis</td><td>-stenosis</td><td>상태</td><td>경동맥이 좁아짐</td></tr></table></div>
<p>바늘을 쓰는 것은 <b>1:00 복강천자</b>. 장기를 떼어 낸 환자는 <b>1:45(갑상선)</b>과 <b>3:15(담낭)</b>. s/p = status post, "~을 받은 뒤".</p>`,
sono:`<p>"s/p cholecystectomy" 환자의 담낭이 안 보인다고 "담낭을 찾을 수 없음"으로 기록하면 오해를 부릅니다. 접미사 하나가 무엇을 찾고 무엇을 찾지 않아도 되는지 알려 줍니다.</p>`,
quiz:[
 {q:`"잘라 떼어 냄"을 뜻하는 접미사는?`, o:[`-tomy`,`-ectomy`,`-stomy`,`-plasty`], a:1, e:`-ectomy = excision. -tomy는 절개, -stomy는 입구 만들기.`},
 {q:`복수를 바늘로 빼내는 시술은?`, o:[`thoracentesis`,`amniocentesis`,`paracentesis`,`laparotomy`], a:2, e:`paracentesis(abdominocentesis)는 복강천자.`},
 {q:`sonogram은?`, o:[`초음파 기계`,`초음파 검사 과정`,`초음파 영상(결과물)`,`초음파 검사자`], a:2, e:`-gram = 기록된 결과물. 기계는 -graph, 과정은 -graphy.`},
 {q:`hematoma는?`, o:[`혈액암`,`피가 고인 덩어리`,`혈관 종양`,`적혈구 증가`], a:1, e:`hemat/o + -oma지만 종양이 아니라 혈종, 피가 고인 덩어리다.`},
 {q:`"s/p appendectomy"의 뜻은?`, o:[`충수염 의심`,`충수 절제술을 받은 뒤`,`충수 절제술 예정`,`충수 주위 고름`], a:1, e:`s/p = status post, 이미 받은 시술.`}
],
terms:[[`복강천자`,`paracentesis`,`para- + -centesis`],[`갑상선 절제술`,`thyroidectomy`,`thyroid/o + -ectomy`],[`비장비대`,`splenomegaly`,`splen/o + -megaly`],[`수신증`,`hydronephrosis`,`hydr/o + nephr/o + -osis`],[`협착`,`stenosis`,`-stenosis`],[`결장루술`,`colostomy`,`col/o + -stomy`],[`개복술`,`laparotomy`,`lapar/o + -tomy`],[`혈관성형술`,`angioplasty`,`angi/o + -plasty`],[`혈종`,`hematoma`,`hemat/o + -oma`],[`초음파 검사 / 영상`,`sonography / sonogram`,`son/o + -graphy / -gram`]],
parts:[[`-osis`,`비정상 상태`,`abnormal condition`,`hydronephrosis`],[`-oma`,`종양, 덩어리`,`tumor, mass`,`lipoma`],[`-algia`,`통증`,`pain`,`arthralgia`],[`-pathy`,`질병`,`disease`,`nephropathy`],[`-stenosis`,`좁아짐`,`narrowing`,`carotid stenosis`],[`-cele`,`탈출, 부풀어 나옴`,`hernia, swelling`,`hydrocele`],[`-ectasis`,`늘어남`,`dilation`,`bronchiectasis`],[`-malacia`,`물러짐`,`softening`,`osteomalacia`],[`-ectomy`,`절제`,`excision, removal`,`thyroidectomy`],[`-tomy`,`절개`,`incision`,`laparotomy`],[`-stomy`,`입구 만들기`,`new opening`,`colostomy`],[`-centesis`,`천자`,`surgical puncture to remove fluid`,`paracentesis`],[`-plasty`,`성형, 재건`,`surgical repair`,`angioplasty`],[`-pexy`,`고정`,`fixation`,`orchiopexy`],[`-rrhaphy`,`봉합`,`suture`,`herniorrhaphy`],[`-graphy`,`기록하는 과정`,`process of recording`,`sonography`],[`-gram`,`기록 결과물`,`record`,`sonogram`],[`-graph`,`기록하는 기계`,`instrument for recording`,`electrocardiograph`],[`son/o`,`소리`,`sound`,`sonography`],[`hydr/o`,`물`,`water`,`hydronephrosis`],[`lapar/o`,`복벽`,`abdominal wall`,`laparoscopy`],[`-ole, -ule`,`작은 것`,`small`,`arteriole, venule`]],
check:[]
},
/* ---------------- 4 ---------------- */
{
id:`u04`, no:4, title:`접두사: 밝기와 위치를 말하는 말`, en:`Prefixes`, topic:`Ch.4 Prefixes (Unit 1)`,
problem:{
 title:`보고서에 줄줄이 나오는 "-echoic"`,
 scene:`<p>판독의의 초음파 보고서 일부입니다.</p>
<div class="doc">Liver: 1.5 cm <b>an</b>echoic simple cyst, right lobe. 8 mm <b>hyper</b>echoic focus, <b>sub</b>capsular, likely hemangioma.<br>Gallbladder: <b>peri</b>cholecystic fluid. No <b>intra</b>hepatic biliary dilatation.<br>Spleen: <b>iso</b>echoic to liver, <b>homo</b>geneous.<br><b>Retro</b>peritoneum: no <b>para</b>-aortic lymph nodes.</div>
<p>지도 교수: "-echoic 앞에 붙은 말만 보고 영상에서 무엇이 까맣고 무엇이 하얗게 보일지 말해 봐. 그리고 액체와 림프절이 어디 있다는(없다는) 건지도."</p>`,
 mission:`(1) anechoic, hypoechoic, isoechoic, hyperechoic를 어두운 것부터 밝은 순서로 늘어놓으라. (2) subcapsular, pericholecystic, intrahepatic, para-aortic이 가리키는 위치를 말하라.`
},
guess:`힌트: echo는 되돌아온 소리입니다. 되돌아오는 소리가 "없다, 적다, 같다, 많다"를 뜻하는 접두사는 무엇일까요?`,
tools:[
 [`양과 정도의 접두사`,`a-/an-, hypo-, iso-, hyper-, homo-, hetero-, poly-, oligo-.`],
 [`위치의 접두사`,`sub-, peri-, intra-, inter-, para-, retro-, epi-, supra-, infra-, trans-.`],
 [`시간·속도의 접두사`,`pre-, post-, brady-, tachy-, neo-.`],
 [`상태의 접두사`,`dys-, mal-, eu-, anti-, contra-.`]
],
steps:[
 {q:`an-, hypo-, iso-, hyper-는 각각 무슨 뜻이고, 초음파 밝기에서는 어떻게 읽을까?`,
  hint:`없음, 아래(적음), 같음, 위(많음).`,
  title:`에코의 양: an-, hypo-, iso-, hyper-`,
  body:`<p>초음파 영상의 밝기는 되돌아온 소리(echo)의 양입니다. 많이 돌아오면 하얗고, 없으면 까맣습니다.</p>
<div class="tbl"><table><tr><th>용어</th><th>접두사 뜻</th><th>영상</th><th>흔한 예</th></tr>
<tr><td><b>anechoic</b></td><td>an- 없음</td><td>까맣다</td><td>맑은 액체: 단순 낭종, 담즙, 소변</td></tr>
<tr><td><b>hypoechoic</b></td><td>hypo- 아래, 적음</td><td>주변보다 어둡다</td><td>많은 고형 결절</td></tr>
<tr><td><b>isoechoic</b></td><td>iso- 같음</td><td>주변과 같다</td><td>주변과 구별이 어려운 병변</td></tr>
<tr><td><b>hyperechoic (echogenic)</b></td><td>hyper- 위, 많음</td><td>주변보다 밝다</td><td>지방, 돌, 석회화, 많은 혈관종</td></tr></table></div>
<p>hypo-, iso-, hyper-는 <b>비교하는 말</b>이라 "무엇에 비해"가 따라옵니다: "spleen isoechoic to liver".</p>
<p>같은 짝: <b>homogeneous</b>(homo- 같은, 고른) ↔ <b>heterogeneous</b>(hetero- 다른, 고르지 않은).</p>`},
 {q:`subcapsular, intrahepatic, pericholecystic, para-aortic. 각 접두사가 가리키는 위치는?`,
  hint:`sub- 아래, intra- 안, peri- 둘레, para- 옆.`,
  title:`위치의 접두사`,
  body:`<div class="tbl"><table><tr><th>접두사</th><th>뜻</th><th>예</th></tr>
<tr><td>sub-</td><td>아래, 밑</td><td>subcapsular 피막 바로 아래</td></tr>
<tr><td>intra-</td><td>안</td><td>intrahepatic 간 안의</td></tr>
<tr><td>inter-</td><td>사이</td><td>intercostal 갈비뼈 사이</td></tr>
<tr><td>peri-</td><td>둘레</td><td>pericholecystic 담낭 둘레의</td></tr>
<tr><td>para-</td><td>옆, 곁</td><td>para-aortic 대동맥 옆의</td></tr>
<tr><td>epi- / supra-</td><td>위</td><td>epigastric, suprarenal</td></tr>
<tr><td>infra-</td><td>아래</td><td>infrarenal 신장 아래의</td></tr>
<tr><td>retro-</td><td>뒤</td><td>retroperitoneal</td></tr>
<tr><td>trans-</td><td>가로질러, 통해</td><td>transvaginal 질을 통한</td></tr>
<tr><td>endo- / ecto-, exo-</td><td>안 / 밖</td><td>endometrium / ectopic</td></tr></table></div>
<p><b>헷갈리는 짝</b>: intra-(안) ↔ inter-(사이). intravenous는 정맥 안, intervertebral은 척추뼈 사이.</p>`},
 {q:`tachycardia와 bradycardia, preprandial과 postprandial. 접두사가 바꾸는 것은?`,
  hint:`tachy- 빠름, brady- 느림, pre- 전, post- 후. prandial = 식사.`,
  title:`시간과 속도의 접두사`,
  body:`<ul><li><b>tachy-</b> 빠른: tachycardia 빈맥, tachypnea 빠른 호흡.</li>
<li><b>brady-</b> 느린: bradycardia 서맥.</li>
<li><b>pre- / ante-</b> 앞, 전: prenatal 출산 전, antepartum 분만 전.</li>
<li><b>post-</b> 뒤, 후: postprandial 식후, postpartum 분만 후, post-void 배뇨 후.</li>
<li><b>neo-</b> 새로운: neonate 신생아, neoplasm 신생물(종양).</li></ul>
<p>"post-void residual"(PVR)은 소변을 본 뒤 방광에 남은 양입니다(16단원).</p>`},
 {q:`dysuria, dysphagia, eupnea, contraindication. dys-, eu-, contra-는 무슨 뜻일까?`,
  hint:`dys- 나쁜·어려운, eu- 좋은·정상, contra- 반대.`,
  title:`상태와 수의 접두사`,
  body:`<ul><li><b>dys-</b> 나쁜, 어려운, 아픈: dysuria 배뇨통, dysphagia 삼킴 곤란, dysmenorrhea 월경통.</li>
<li><b>eu-</b> 좋은, 정상: eupnea 정상 호흡, euthyroid 갑상선 기능 정상.</li>
<li><b>mal-</b> 나쁜: malignant 악성, malabsorption 흡수 장애.</li>
<li><b>anti- / contra-</b> 반대: anticoagulant 항응고제, contraindication 금기.</li>
<li><b>a-/an-</b> 없음: apnea 무호흡, anuria 무뇨.</li></ul>
<p><b>수와 양</b>: uni- 하나, bi- 둘, tri- 셋, quadri- 넷, hemi-/semi- 반, poly- 많은, oligo- 적은, pan- 전부, micro-/macro- 작은/큰.</p>`}
],
solve:`<ol><li><b>밝기 순서</b>(어두움 → 밝음): <b>anechoic</b>(에코 없음, 까맣다) → <b>hypoechoic</b>(주변보다 어둡다) → <b>isoechoic</b>(주변과 같다) → <b>hyperechoic</b>(주변보다 밝다). 이 보고서에서 낭종은 까맣고, 8 mm 병변은 하얗다.</li>
<li><b>위치</b>: subcapsular = 간 피막 바로 아래. pericholecystic = 담낭 둘레(그 둘레에 액체가 있다). intrahepatic = 간 안(간 안 담관은 늘어나 있지 않다). para-aortic = 대동맥 옆(림프절이 없다).</li></ol>`,
sono:`<p>초음파 보고서의 밝기 표현은 거의 모두 접두사 + echoic입니다. 판독의에게 구두로 설명할 때도 "주변 간보다 어둡다"처럼 비교 대상을 함께 말하는 습관이 필요합니다.</p>`,
quiz:[
 {q:`맑은 액체로 찬 단순 낭종은 보통 어떻게 표현하나?`, o:[`hyperechoic`,`isoechoic`,`anechoic`,`heterogeneous`], a:2, e:`맑은 액체는 소리를 거의 되돌리지 않아 까맣다: anechoic.`},
 {q:`"intercostal"의 뜻은?`, o:[`갈비뼈 안의`,`갈비뼈 사이의`,`갈비뼈 아래의`,`갈비뼈 둘레의`], a:1, e:`inter- = 사이. intra-(안)와 헷갈리기 쉽다.`},
 {q:`심박이 느린 상태는?`, o:[`tachycardia`,`bradycardia`,`dyscardia`,`eucardia`], a:1, e:`brady- = 느린.`},
 {q:`"주변보다 밝다"는 뜻의 단어는?`, o:[`hypoechoic`,`anechoic`,`hyperechoic`,`isoechoic`], a:2, e:`hyper- = 위, 많음. echogenic이라고도 쓴다.`},
 {q:`"contraindication"의 뜻은?`, o:[`적응증`,`금기`,`부작용`,`합병증`], a:1, e:`contra-(반대) + indication(적응증) = 하면 안 되는 이유, 금기.`}
],
terms:[[`무에코`,`anechoic`,`an- + echo + -ic`],[`저에코`,`hypoechoic`,`hypo- + echo + -ic`],[`등에코`,`isoechoic`,`iso- + echo + -ic`],[`고에코`,`hyperechoic (echogenic)`,`hyper- + echo + -ic`],[`균질한 / 불균질한`,`homogeneous / heterogeneous`,`homo- / hetero-`],[`피막 아래의`,`subcapsular`,`sub- + capsul/o + -ar`],[`담낭 둘레의`,`pericholecystic`,`peri- + cholecyst/o + -ic`],[`빈맥 / 서맥`,`tachycardia / bradycardia`,`tachy- / brady- + cardi/o + -ia`],[`배뇨통`,`dysuria`,`dys- + ur/o + -ia`],[`금기`,`contraindication`,`contra- + indication`]],
parts:[[`a-, an-`,`없음`,`no, not, without`,`anechoic`],[`hypo-`,`아래, 적음`,`under, below, deficient`,`hypoechoic`],[`hyper-`,`위, 많음`,`above, excessive`,`hyperechoic`],[`iso-`,`같음`,`same, equal`,`isoechoic`],[`homo-`,`같은`,`same`,`homogeneous`],[`hetero-`,`다른`,`different`,`heterogeneous`],[`sub-`,`아래`,`under, below`,`subcapsular`],[`intra-`,`안`,`within`,`intrahepatic`],[`inter-`,`사이`,`between`,`intercostal`],[`peri-`,`둘레`,`surrounding`,`pericholecystic`],[`para-`,`옆, 곁`,`beside, near`,`para-aortic`],[`supra-`,`위`,`above`,`suprarenal`],[`infra-`,`아래`,`below`,`infrarenal`],[`trans-`,`가로질러, 통해`,`across, through`,`transvaginal`],[`endo-`,`안`,`within`,`endometrium`],[`ecto-, exo-`,`밖`,`out, outside`,`ectopic`],[`tachy-`,`빠른`,`fast`,`tachycardia`],[`brady-`,`느린`,`slow`,`bradycardia`],[`pre-, ante-`,`앞, 전`,`before`,`prenatal`],[`post-`,`뒤, 후`,`after, behind`,`postprandial`],[`neo-`,`새로운`,`new`,`neonate`],[`dys-`,`나쁜, 어려운`,`bad, painful, difficult`,`dysuria`],[`eu-`,`좋은, 정상`,`good, normal`,`euthyroid`],[`mal-`,`나쁜`,`bad`,`malignant`],[`anti-, contra-`,`반대`,`against`,`anticoagulant`],[`hemi-, semi-`,`반`,`half`,`hemiplegia`],[`poly-`,`많은`,`many`,`polyuria`],[`oligo-`,`적은`,`few, scanty`,`oliguria`],[`pan-`,`전부`,`all`,`pancytopenia`],[`cardi/o`,`심장`,`heart`,`tachycardia`],[`-ia`,`상태`,`condition`,`dysuria`]],
check:[`"likely hemangioma"처럼 고에코 간 병변을 특정 질환으로 부르는 기준은 판독의가 정합니다. 이 교재에서는 용어 연습용 예문입니다.`]
},
/* ---------------- 5 ---------------- */
{
id:`u05`, no:5, title:`피부와 그 아래`, en:`Integumentary System`, topic:`Ch.16 Skin (Unit 1)`,
problem:{
 title:`"등에 혹이 만져져요"`,
 scene:`<p>연조직 초음파(soft tissue US) 오더입니다.</p>
<div class="doc">Indication: palpable lump, upper back, 3 months. No <b>erythema</b>.<br>Findings: 3 cm oval, well-circumscribed mass in the <b>subcutaneous</b> fat, parallel to the skin, isoechoic to fat. No internal vascularity.<br>Impression: likely <b>lipoma</b>. Ddx: <b>epidermal</b> inclusion cyst. No sonographic evidence of <b>abscess</b> or <b>cellulitis</b>.</div>
<p>환자가 묻습니다. "선생님, 이게 피부 어디쯤 있는 거예요? 고름은 아니죠?"</p>`,
 mission:`(1) 피부의 세 층을 바깥부터 말하고, 혹이 어느 층에 있는지 고르라. (2) lipoma, epidermal cyst, abscess, cellulitis, erythema를 쪼개어 뜻을 말하라.`
},
guess:`힌트: lip/o는 지방, cutane/o는 피부, epi-는 위. "피부 아래"라는 말은 어떻게 조립될까요?`,
tools:[
 [`피부의 층`,`epidermis, dermis, subcutaneous layer.`],
 [`피부 어근`,`derm/o, dermat/o, cutane/o, kerat/o, hidr/o, seb/o, onych/o.`],
 [`지방 어근`,`lip/o, adip/o, steat/o.`],
 [`색깔 어근`,`erythr/o, leuk/o, melan/o, cyan/o, xanth/o.`],
 [`감염과 염증`,`abscess, cellulitis, -itis.`]
],
steps:[
 {q:`피부를 바깥부터 세 층으로 나누면? 각 이름은 어떻게 조립되었을까?`,
  hint:`epi- 위 + derm/o 피부. sub- 아래 + cutane/o 피부.`,
  title:`피부의 세 층`,
  body:`<ol><li><b>epidermis (표피)</b>: epi-(위) + derm/o. 가장 바깥, 혈관이 없다. 각질(keratin)과 멜라닌 세포가 있다.</li>
<li><b>dermis (진피)</b>: 혈관, 신경, 땀샘(sweat gland), 피지샘(sebaceous gland), 모낭이 있다.</li>
<li><b>subcutaneous layer (피하층, hypodermis)</b>: sub- + cutane/o + -ous. 주로 지방 조직(adipose tissue).</li></ol>
<p>피부를 뜻하는 어근은 셋: <span class="wp">derm/o</span>, <span class="wp">dermat/o</span>(그리스어), <span class="wp">cutane/o</span>(라틴어). dermatology 피부과학, subcutaneous 피하의.</p>`},
 {q:`lipoma, adipose, steatosis. 셋 다 지방과 관련 있다. 어근은 각각?`,
  hint:`lip/o, adip/o, steat/o 모두 fat.`,
  title:`지방을 뜻하는 세 어근`,
  body:`<ul><li><span class="wp">lip/o</span>: <b>lipoma</b> 지방종(양성 종양). liposuction 지방흡입.</li>
<li><span class="wp">adip/o</span>: <b>adipose</b> tissue 지방 조직.</li>
<li><span class="wp">steat/o</span>: <b>hepatic steatosis</b> 지방간(간에 지방이 쌓인 상태, fatty liver). 초음파에서 간이 밝아지는 원인 중 하나.</li></ul>
<p>같은 뜻의 어근이 여럿이면, 어떤 단어에 어떤 어근이 붙는지는 관용입니다. 단어째 같이 기억하세요.</p>`},
 {q:`erythema, cyanosis, jaundice. 모두 "색"으로 진단하는 말이다. 어근은?`,
  hint:`erythr/o 빨강, cyan/o 파랑, xanth/o 노랑, leuk/o 하양, melan/o 검정.`,
  title:`색깔 어근`,
  body:`<div class="tbl"><table><tr><th>어근</th><th>색</th><th>예</th></tr>
<tr><td>erythr/o</td><td>빨강</td><td>erythema 홍반, erythrocyte 적혈구</td></tr>
<tr><td>leuk/o</td><td>하양</td><td>leukocyte 백혈구, leukoplakia 백반증</td></tr>
<tr><td>melan/o</td><td>검정</td><td>melanoma 흑색종, melanocyte</td></tr>
<tr><td>cyan/o</td><td>파랑</td><td>cyanosis 청색증 (산소 부족)</td></tr>
<tr><td>xanth/o</td><td>노랑</td><td>xanthoma 황색종</td></tr>
<tr><td>jaund/o (프랑스어 jaune)</td><td>노랑</td><td>jaundice 황달 = icterus</td></tr></table></div>
<p>황달(jaundice)은 피부보다 간·담도 문제 신호라서 RUQ 초음파 오더에 자주 나옵니다.</p>`},
 {q:`abscess와 cellulitis는 둘 다 감염이다. 무엇이 다를까?`,
  hint:`하나는 고름이 한곳에 고인 주머니, 다른 하나는 퍼진 염증이다.`,
  title:`감염과 그 밖의 피부 용어`,
  body:`<ul><li><b>abscess (농양)</b>: 고름(pus)이 한곳에 고인 덩어리. 초음파에서는 대개 경계가 있는 액체 고임으로 보인다.</li>
<li><b>cellulitis (봉와직염)</b>: 피부와 피하 조직에 퍼진 세균 감염. cellul/o(작은 방, 세포) + -itis.</li>
<li><b>epidermal inclusion cyst (표피 봉입 낭종)</b>: 표피 조직이 피부 속에 갇혀 생긴 낭종.</li>
<li><b>edema (부종)</b>: 조직 사이에 액체가 고여 부음.</li></ul>
<p>그 밖의 어근: <span class="wp">kerat/o</span> 단단함·각질(그리고 각막, 10단원), <span class="wp">hidr/o</span> 땀 (hydr/o 물과 다르다), <span class="wp">seb/o</span> 피지, <span class="wp">onych/o</span> 손발톱, <span class="wp">trich/o</span> 털.</p>`}
],
solve:`<ol><li><b>세 층</b>: epidermis(표피) → dermis(진피) → subcutaneous layer(피하층). 혹은 <b>피하 지방층</b>에 있다.</li>
<li><b>lipoma</b> = lip/o(지방) + -oma(덩어리) → 지방종, 양성.<br><b>epidermal inclusion cyst</b> = epi- + derm/o + -al → 표피 조직이 갇혀 생긴 낭종 (감별 진단, Ddx).<br><b>abscess</b> = 고름이 고인 덩어리, <b>cellulitis</b> = cellul/o + -itis 퍼진 피부 감염 → 둘 다 "보이지 않음".<br><b>erythema</b> = erythr/o(빨강) → 피부가 붉어짐, 없다고 적혀 있다.</li></ol>
<p>환자에게는 "고름 주머니나 퍼진 염증은 보이지 않는다고 적혀 있다" 정도로만 전하고, 결과 설명은 의사가 한다.</p>`,
sono:`<p>환자에게 결과를 직접 설명하는 것은 보통 초음파사의 역할이 아닙니다. 다만 용어를 알면 환자의 질문을 담당 의사에게 정확히 전달할 수 있습니다. Ddx(differential diagnosis, 감별 진단)는 "이것일 가능성도 있다"는 후보 목록입니다.</p>`,
quiz:[
 {q:`subcutaneous의 뜻은?`, o:[`피부 위의`,`피부 아래의`,`피부 사이의`,`피부를 통한`], a:1, e:`sub-(아래) + cutane/o(피부) + -ous.`},
 {q:`erythema는?`, o:[`피부가 붉어짐`,`피부가 노래짐`,`피부가 파래짐`,`피부가 하얘짐`], a:0, e:`erythr/o = 빨강.`},
 {q:`지방간을 뜻하는 말은?`, o:[`hepatic steatosis`,`hepatoma`,`hepatic lipolysis`,`hepatic cyanosis`], a:0, e:`steat/o = 지방, -osis = 비정상 상태.`},
 {q:`땀샘과 관련된 어근은?`, o:[`hydr/o`,`hidr/o`,`hemat/o`,`hepat/o`], a:1, e:`hidr/o = sweat. hydr/o는 water.`},
 {q:`고름이 한곳에 고인 덩어리는?`, o:[`cellulitis`,`abscess`,`edema`,`lipoma`], a:1, e:`abscess(농양). cellulitis는 퍼진 감염.`}
],
terms:[[`표피`,`epidermis`,`epi- + derm/o + -is`],[`진피`,`dermis`,`derm/o`],[`피하의`,`subcutaneous`,`sub- + cutane/o + -ous`],[`지방종`,`lipoma`,`lip/o + -oma`],[`지방간`,`hepatic steatosis`,`steat/o + -osis`],[`홍반`,`erythema`,`erythr/o`],[`청색증`,`cyanosis`,`cyan/o + -osis`],[`황달`,`jaundice (icterus)`,``],[`농양`,`abscess`,``],[`봉와직염`,`cellulitis`,`cellul/o + -itis`],[`부종`,`edema`,``],[`감별 진단`,`differential diagnosis (Ddx)`,``]],
parts:[[`derm/o, dermat/o`,`피부`,`skin`,`dermatology`],[`cutane/o`,`피부`,`skin`,`subcutaneous`],[`kerat/o`,`단단함, 각질 / 각막`,`hard, horny tissue / cornea`,`keratin`],[`hidr/o`,`땀`,`sweat`,`anhidrosis`],[`seb/o`,`피지`,`sebum`,`sebaceous`],[`onych/o`,`손발톱`,`nail`,`onychomycosis`],[`trich/o`,`털`,`hair`,`trichology`],[`lip/o`,`지방`,`fat`,`lipoma`],[`adip/o`,`지방`,`fat`,`adipose`],[`steat/o`,`지방`,`fat`,`steatosis`],[`erythr/o`,`빨강`,`red`,`erythema`],[`leuk/o`,`하양`,`white`,`leukocyte`],[`melan/o`,`검정`,`black`,`melanoma`],[`cyan/o`,`파랑`,`blue`,`cyanosis`],[`xanth/o`,`노랑`,`yellow`,`xanthoma`],[`cellul/o`,`작은 방, 세포`,`little cell`,`cellulitis`]],
check:[`지방종과 표피 봉입 낭종의 초음파 모양은 다양해서 이 예문의 소견은 한 가지 예일 뿐입니다 (확인 필요).`]
}
);
