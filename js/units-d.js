window.UNITS = window.UNITS || [];
window.UNITS.push(
/* ---------------- 16 ---------------- */
{
id:`u16`, no:16, title:`비뇨기: 콩팥에서 방광까지`, en:`Urinary System`, topic:`Ch.7 Urinary System (Unit 5)`,
problem:{
 title:`옆구리 통증 환자의 신장 초음파`,
 scene:`<div class="doc">Hx: R flank pain, <b>hematuria</b>, <b>dysuria</b>.<br>R kidney: moderate <b>hydronephrosis</b> with dilated proximal <b>ureter</b> (<b>hydroureter</b>). 6 mm echogenic focus at the right <b>UVJ</b> with twinkling artifact, c/w <b>ureterolithiasis</b>.<br>L kidney: normal size, <b>cortical</b> echogenicity normal.<br><b>Bladder</b>: <b>PVR</b> 250 mL.</div>
<p>실습생이 노트에 "ureter = urethra?"라고 적었다가 지웁니다. 두 단어는 철자가 비슷하지만 다른 관입니다.</p>`,
 mission:`(1) 소변이 만들어져 몸 밖으로 나가는 길을 장기 이름과 어근으로 이으라. (2) hydronephrosis, hydroureter, ureterolithiasis를 쪼개고, 돌 하나가 왜 이 세 소견을 함께 만들었는지 말하라. (3) hematuria, dysuria, UVJ, PVR, c/w를 풀어 쓰라.`
},
guess:`힌트: 신장은 nephr/o와 ren/o, 방광은 cyst/o와 vesic/o, 소변은 ur/o와 -uria. 물(hydr/o)이 고였다는 말은 무엇이 막혔다는 신호일까요?`,
tools:[
 [`비뇨기 어근`,`nephr/o, ren/o, pyel/o, cali/o, ureter/o, cyst/o, vesic/o, urethr/o.`],
 [`소변 접미사`,`-uria: hematuria, dysuria, oliguria, anuria, polyuria, nocturia.`],
 [`막힘과 늘어남`,`hydro-, -lithiasis, -ectasis.`],
 [`비뇨기 약어`,`UPJ, UVJ, PVR, UTI, BUN, Cr.`]
],
steps:[
 {q:`소변이 만들어져 나가는 길: 신장 → ? → ? → ? → 몸 밖. 각 이름과 어근은?`,
  hint:`kidney → ureter → bladder → urethra.`,
  title:`소변의 길과 어근`,
  body:`<p class="f">kidney (nephr/o, ren/o) → renal pelvis (pyel/o) → ureter (ureter/o) → urinary bladder (cyst/o, vesic/o) → urethra (urethr/o) → 몸 밖</p>
<ul><li><b>ureter (요관)</b>: 신장과 방광을 잇는 관, 양쪽에 하나씩.</li>
<li><b>urethra (요도)</b>: 방광에서 몸 밖으로 나가는 관, 하나.</li>
<li>외우는 법: ureter는 둘이고 철자에 e가 두 번, urethra는 하나.</li>
<li>신장 안: <b>cortex</b>(겉질), <b>medulla</b>(속질), <b>calyx</b>(신배, 복수 calyces) <span class="wp">cali/o, calic/o</span>, <b>renal pelvis</b>(신우) <span class="wp">pyel/o</span>.</li></ul>
<p>신장의 두 어근: <span class="wp">nephr/o</span>(nephrectomy, hydronephrosis)와 <span class="wp">ren/o</span>(renal). 방광도 둘: <span class="wp">cyst/o</span>(cystitis)와 <span class="wp">vesic/o</span>(vesical).</p>`},
 {q:`hydronephrosis는 "신장에 물"이다. 어떤 물이 왜 고였을까?`,
  hint:`소변이 내려가는 길 어딘가가 막히면 그 위가 부푼다.`,
  title:`막힘이 만드는 소견들`,
  body:`<ul><li><b>hydronephrosis</b> = hydr/o + nephr/o + -osis: 소변이 신우와 신배에 고여 늘어난 상태(수신증).</li>
<li><b>hydroureter</b> = hydr/o + ureter: 요관이 늘어남.</li>
<li><b>ureterolithiasis</b> = ureter/o + lith/o + -iasis: 요관 결석. 신장 결석은 <b>nephrolithiasis</b>.</li>
<li>막힌 곳 <b>아래</b>는 정상, <b>위</b>는 부푼다. 그래서 요관 끝(UVJ)의 돌 하나가 요관과 신장을 함께 부풀린다.</li></ul>
<p>그 밖의 질환: <b>pyelonephritis</b> 신우신염(pyel/o + nephr/o + -itis), <b>glomerulonephritis</b> 사구체신염, <b>polycystic kidney disease</b> 다낭성 신장병, <b>renal cyst</b>.</p>`},
 {q:`hematuria, dysuria, oliguria, anuria, polyuria, nocturia. -uria 앞의 말만 바꿔 읽어 보자.`,
  hint:`피, 아픔, 적음, 없음, 많음, 밤.`,
  title:`-uria 가족`,
  body:`<div class="tbl"><table><tr><th>용어</th><th>쪼개기</th><th>뜻</th></tr>
<tr><td>hematuria</td><td>hemat/o + -uria</td><td>혈뇨</td></tr>
<tr><td>dysuria</td><td>dys- + -uria</td><td>배뇨통</td></tr>
<tr><td>oliguria</td><td>olig/o + -uria</td><td>소변량 감소</td></tr>
<tr><td>anuria</td><td>an- + -uria</td><td>무뇨</td></tr>
<tr><td>polyuria</td><td>poly- + -uria</td><td>다뇨</td></tr>
<tr><td>nocturia</td><td>noct/o (밤) + -uria</td><td>야간뇨</td></tr>
<tr><td>pyuria</td><td>py/o + -uria</td><td>농뇨</td></tr></table></div>
<p>urinalysis = urin/o + -lysis(분해, 분석): 소변 검사.</p>`},
 {q:`UPJ, UVJ, PVR, UTI, BUN/Cr, c/w는 무엇의 약자일까?`,
  hint:`J는 junction(이음부), V는 vesico(방광).`,
  title:`비뇨기 약어`,
  body:`<div class="tbl"><table><tr><th>약어</th><th>원말</th><th>뜻</th></tr>
<tr><td>UPJ</td><td>ureteropelvic junction</td><td>신우와 요관이 만나는 곳</td></tr>
<tr><td>UVJ</td><td>ureterovesical junction</td><td>요관과 방광이 만나는 곳</td></tr>
<tr><td>PVR</td><td>post-void residual</td><td>배뇨 후 잔뇨량</td></tr>
<tr><td>UTI</td><td>urinary tract infection</td><td>요로 감염</td></tr>
<tr><td>BUN / Cr</td><td>blood urea nitrogen / creatinine</td><td>신장 기능 혈액검사</td></tr>
<tr><td>c/w</td><td>consistent with</td><td>~에 부합하는</td></tr></table></div>
<p>요관은 신장에서 나올 때(UPJ), 골반 가장자리를 넘을 때, 방광에 들어갈 때(UVJ) 좁아져서 돌이 잘 걸립니다.</p>`}
],
solve:`<ol><li><b>길</b>: 신장(nephr/o, ren/o) → 신우(pyel/o) → 요관(ureter/o) → 방광(cyst/o, vesic/o) → 요도(urethr/o) → 몸 밖.</li>
<li><b>hydronephrosis</b> = 신장에 소변이 고여 늘어남, <b>hydroureter</b> = 요관이 늘어남, <b>ureterolithiasis</b> = 요관 결석. 요관 끝(UVJ)의 6 mm 돌이 소변 길을 막아 그 <b>위쪽</b>인 요관과 신장이 함께 부풀었다.</li>
<li><b>hematuria</b> = 혈뇨, <b>dysuria</b> = 배뇨통, <b>UVJ</b> = 요관과 방광 이음부, <b>PVR</b> = 배뇨 후 잔뇨량(여기서 250 mL), <b>c/w</b> = consistent with, ~에 부합하는.</li></ol>`,
sono:`<p>PVR은 환자에게 소변을 보게 한 직후 방광 크기를 재서 부피를 계산합니다. 기계가 길이 × 폭 × 높이에 계수를 곱해 부피를 내 줍니다. "twinkling artifact"는 컬러 도플러에서 돌 뒤로 반짝이는 색 신호로, 작은 돌을 찾는 단서로 씁니다.</p>`,
quiz:[
 {q:`방광에서 몸 밖으로 소변이 나가는 관은?`, o:[`ureter`,`urethra`,`renal pelvis`,`calyx`], a:1, e:`urethra(요도). ureter(요관)는 신장과 방광을 잇는다.`},
 {q:`신우의 어근은?`, o:[`pyel/o`,`py/o`,`ren/o`,`cali/o`], a:0, e:`pyel/o = renal pelvis. py/o는 고름.`},
 {q:`oliguria는?`, o:[`무뇨`,`소변량 감소`,`다뇨`,`야간뇨`], a:1, e:`olig/o = 적은.`},
 {q:`요관 끝의 돌 때문에 늘어나는 곳은?`, o:[`요도와 방광`,`요관과 신장`,`방광만`,`반대쪽 신장`], a:1, e:`막힌 곳 위쪽이 부푼다.`},
 {q:`PVR은?`, o:[`신장 혈류 저항`,`배뇨 후 잔뇨량`,`방광 벽 두께`,`요로 감염`], a:1, e:`post-void residual.`}
],
terms:[[`신장`,`kidney`,`nephr/o, ren/o`],[`신우`,`renal pelvis`,`pyel/o`],[`요관 / 요도`,`ureter / urethra`,`ureter/o / urethr/o`],[`방광`,`urinary bladder`,`cyst/o, vesic/o`],[`수신증`,`hydronephrosis`,`hydr/o + nephr/o + -osis`],[`요관 결석`,`ureterolithiasis`,`ureter/o + lith/o + -iasis`],[`신우신염`,`pyelonephritis`,`pyel/o + nephr/o + -itis`],[`혈뇨`,`hematuria`,`hemat/o + -uria`],[`배뇨 후 잔뇨`,`post-void residual (PVR)`,``],[`요관방광 이음부`,`ureterovesical junction (UVJ)`,``],[`요로 감염`,`urinary tract infection (UTI)`,``]],
parts:[[`nephr/o`,`신장`,`kidney`,`nephrolithiasis`],[`pyel/o`,`신우`,`renal pelvis`,`pyelonephritis`],[`cali/o, calic/o`,`신배`,`calyx`,`caliectasis`],[`glomerul/o`,`사구체`,`glomerulus`,`glomerulonephritis`],[`ureter/o`,`요관`,`ureter`,`hydroureter`],[`vesic/o`,`방광`,`urinary bladder`,`ureterovesical`],[`urethr/o`,`요도`,`urethra`,`urethritis`],[`ur/o, urin/o`,`소변`,`urine`,`urinalysis`],[`-uria`,`소변 상태`,`urination, urine condition`,`hematuria`],[`noct/o`,`밤`,`night`,`nocturia`],[`olig/o`,`적은`,`scanty`,`oliguria`]],
check:[`잔뇨량, 수신증 정도(경도·중등도·고도) 같은 기준은 교재와 기관마다 다릅니다 (확인 필요).`]
},
/* ---------------- 17 ---------------- */
{
id:`u17`, no:17, title:`남성 생식기: 응급 음낭 초음파`, en:`Male Reproductive System`, topic:`Ch.8 Male Reproductive System (Unit 5)`,
problem:{
 title:`"왼쪽 음낭이 갑자기 아파요"`,
 scene:`<div class="doc">15 y/o M, acute L scrotal pain x 3 hours.<br>L <b>testis</b>: enlarged, heterogeneous; no <b>intratesticular</b> flow on color Doppler → findings c/w <b>testicular torsion</b>.<br>R testis: normal flow. Small R <b>hydrocele</b>. L <b>varicocele</b>. <b>Epididymis</b> unremarkable bilaterally.<br>PMH: <b>cryptorchidism</b>, s/p <b>orchiopexy</b>.</div>
<p>판독의가 결과를 받자마자 비뇨기과에 전화합니다. 초음파사는 왜 이 검사가 "기다리면 안 되는" 검사인지 알아야 합니다.</p>`,
 mission:`(1) testicular torsion이 무엇이고 왜 급한지 말하라. (2) hydrocele, varicocele, cryptorchidism, orchiopexy를 쪼개어 뜻을 말하라. (3) 고환과 부고환을 뜻하는 어근을 모두 적으라.`
},
guess:`힌트: -cele 부풀어 나옴, varic/o 늘어난 정맥, crypt/o 숨은, orchi/o 고환, -pexy 고정.`,
tools:[
 [`남성 생식기 어근`,`orch/o, orchi/o, orchid/o, test/o, epididym/o, vas/o, prostat/o, scrot/o.`],
 [`-cele 가족`,`hydrocele, varicocele, spermatocele.`],
 [`위치와 시술`,`crypt-, -pexy, -ectomy.`],
 [`약어`,`BPH, PSA, TRUS.`]
],
steps:[
 {q:`정자가 만들어져 나가는 길과 그 어근은?`,
  hint:`testis → epididymis → vas deferens → urethra.`,
  title:`정자의 길과 어근`,
  body:`<p class="f">testis (orch/o, orchi/o, orchid/o, test/o) → epididymis (epididym/o) → vas deferens (vas/o) → seminal vesicle, prostate (prostat/o) → urethra</p>
<ul><li>고환을 뜻하는 어근이 넷: orchitis 고환염, orchiectomy(orchidectomy) 고환 절제, testicular.</li>
<li><b>epididymis</b> = epi-(위) + didym(쌍둥이, 고환): 고환 위·뒤에 붙은 관. epididymitis 부고환염.</li>
<li><span class="wp">vas/o</span>: 정관(vas deferens). vasectomy 정관 절제. 14단원의 "혈관" vas/o와 같은 철자.</li>
<li><span class="wp">scrot/o</span> 음낭. <span class="wp">spermat/o</span>, <span class="wp">sperm/o</span> 정자.</li></ul>`},
 {q:`testicular torsion은 무엇이 비틀린 것이고, 왜 응급일까?`,
  hint:`고환에 피를 대는 끈(정삭)이 꼬이면 피가 끊긴다.`,
  title:`고환 염전과 도플러`,
  body:`<ul><li><b>torsion</b>: 비틀림. testicular torsion = 고환을 매단 정삭(spermatic cord)이 꼬여 고환으로 가는 피가 끊긴 상태.</li>
<li>피가 끊기면 고환 조직이 죽을 수 있어 몇 시간 안에 수술이 필요한 응급이다.</li>
<li>초음파에서는 컬러 도플러로 고환 안(intratesticular) 혈류를 양쪽 비교한다. 아픈 쪽 혈류가 없으면 염전을 강하게 시사한다.</li>
<li>비슷한 통증의 다른 원인: <b>epididymitis</b>(부고환염)에서는 오히려 혈류가 늘어날 수 있다.</li></ul>`},
 {q:`hydrocele, varicocele, spermatocele. 모두 -cele인데 무엇이 부푼 것일까?`,
  hint:`hydr/o 물, varic/o 늘어난 정맥, spermat/o 정자.`,
  title:`-cele 가족`,
  body:`<ul><li><b>hydrocele</b> 음낭수종: 고환 둘레 막 사이에 액체(물)가 고임. 초음파에서 고환 둘레의 까만 액체.</li>
<li><b>varicocele</b> 정계정맥류: 음낭의 정맥 덩굴이 늘어나 구불구불해짐. varic/o = varix(늘어난 정맥). 다리의 varicose veins와 같은 뿌리. 왼쪽에 흔하다.</li>
<li><b>spermatocele</b> 정액류: 부고환의 정자가 든 낭종.</li></ul>
<p>-cele은 탈장(hernia)에도 씁니다: cystocele 방광류(방광이 질 쪽으로 처짐), rectocele 직장류.</p>`},
 {q:`cryptorchidism과 orchiopexy, BPH와 PSA는 무엇일까?`,
  hint:`crypt/o 숨은, -pexy 고정. B = benign.`,
  title:`잠복고환과 전립선 용어`,
  body:`<ul><li><b>cryptorchidism</b> = crypt/o(숨은) + orchid/o + -ism: 고환이 음낭으로 내려오지 않고 배나 샅에 남은 상태(잠복고환).</li>
<li><b>orchiopexy</b> = orchi/o + -pexy: 고환을 음낭에 고정하는 수술.</li>
<li><b>BPH</b> = benign prostatic hyperplasia: 양성 전립선 비대(hyper- + -plasia 세포가 많아짐). 소변 줄기가 약해지고 잔뇨(PVR)가 늘 수 있다.</li>
<li><b>PSA</b> = prostate-specific antigen: 전립선 특이 항원 혈액검사.</li>
<li><b>TRUS</b> = transrectal ultrasound: 직장을 통한 전립선 초음파.</li></ul>
<p>철자 주의: prostate(전립선) vs prostrate(엎드린).</p>`}
],
solve:`<ol><li><b>testicular torsion</b>: 고환을 매단 정삭이 꼬여 고환으로 가는 피가 끊긴 상태. 컬러 도플러에서 왼쪽 고환 안 혈류가 없다. 피가 끊긴 채 시간이 지나면 고환 조직이 죽을 수 있어 곧바로 수술팀에 알리는 응급이다.</li>
<li><b>hydrocele</b> = hydr/o + -cele, 고환 둘레에 물이 고임. <b>varicocele</b> = varic/o + -cele, 음낭 정맥이 늘어남. <b>cryptorchidism</b> = crypt/o + orchid/o + -ism, 잠복고환. <b>orchiopexy</b> = orchi/o + -pexy, 고환 고정술(이미 받음, s/p).</li>
<li><b>고환</b>: orch/o, orchi/o, orchid/o, test/o. <b>부고환</b>: epididym/o.</li></ol>`,
sono:`<p>응급 음낭 초음파에서는 아프지 않은 쪽부터 보고 양쪽 혈류를 같은 설정으로 비교합니다. 의심 소견은 판독의에게 즉시 알리는 것이 보통의 절차입니다(critical result).</p>`,
quiz:[
 {q:`고환을 뜻하지 않는 어근은?`, o:[`orchi/o`,`test/o`,`orchid/o`,`oophor/o`], a:3, e:`oophor/o는 난소(18단원).`},
 {q:`고환 둘레에 액체가 고인 것은?`, o:[`varicocele`,`hydrocele`,`spermatocele`,`cystocele`], a:1, e:`hydr/o = 물.`},
 {q:`cryptorchidism의 crypt/o는?`, o:[`두 개의`,`숨은`,`비틀린`,`커진`], a:1, e:`crypt/o = hidden.`},
 {q:`고환 염전이 응급인 이유는?`, o:[`감염이 퍼져서`,`고환으로 가는 피가 끊겨서`,`출혈이 많아서`,`정관이 막혀서`], a:1, e:`정삭이 꼬여 혈류가 끊긴다.`},
 {q:`BPH의 B는?`, o:[`bilateral`,`benign`,`biopsy`,`bladder`], a:1, e:`benign prostatic hyperplasia.`}
],
terms:[[`고환`,`testis (testicle)`,`orchi/o, test/o`],[`부고환`,`epididymis`,`epididym/o`],[`정관`,`vas deferens`,`vas/o`],[`고환 염전`,`testicular torsion`,``],[`음낭수종`,`hydrocele`,`hydr/o + -cele`],[`정계정맥류`,`varicocele`,`varic/o + -cele`],[`잠복고환`,`cryptorchidism`,`crypt/o + orchid/o + -ism`],[`고환 고정술`,`orchiopexy`,`orchi/o + -pexy`],[`양성 전립선 비대`,`benign prostatic hyperplasia (BPH)`,`hyper- + -plasia`],[`전립선 특이 항원`,`PSA`,``],[`경직장 초음파`,`TRUS`,`trans- + rect/o`]],
parts:[[`orch/o, orchi/o, orchid/o`,`고환`,`testis`,`orchitis`],[`test/o`,`고환`,`testis`,`testicular`],[`epididym/o`,`부고환`,`epididymis`,`epididymitis`],[`scrot/o`,`음낭`,`scrotum`,`scrotal`],[`prostat/o`,`전립선`,`prostate`,`prostatitis`],[`spermat/o, sperm/o`,`정자`,`sperm`,`spermatocele`],[`varic/o`,`늘어난 정맥`,`varicose vein`,`varicocele`],[`crypt/o`,`숨은`,`hidden`,`cryptorchidism`],[`andr/o`,`남성`,`male`,`androgen`],[`-plasia`,`형성, 세포 증식`,`development, formation`,`hyperplasia`]],
check:[`고환 염전에서 수술까지 허용되는 시간에 대한 수치는 자료마다 다르게 제시됩니다 (확인 필요).`]
},
/* ---------------- 18 ---------------- */
{
id:`u18`, no:18, title:`여성 생식기와 산과`, en:`Female Reproductive System and Obstetrics`, topic:`Ch.9 Female Reproductive System (Unit 5)`,
problem:{
 title:`"G2P1, LMP 6주 전, hCG 양성, 질 출혈"`,
 scene:`<div class="doc">28 y/o <b>G2P1</b>. <b>LMP</b> 6 weeks ago. Serum <b>hCG</b> positive. Vaginal bleeding, LLQ pain.<br><b>TVUS</b>: no <b>intrauterine</b> gestational sac. Complex left <b>adnexal</b> mass separate from the <b>ovary</b>. Moderate free fluid in the <b>cul-de-sac</b>.<br>Incidental: 3 cm intramural <b>leiomyoma</b>. <b>Endometrium</b> 12 mm.<br>Impression: findings concerning for <b>ectopic pregnancy</b>.</div>
<p>산부인과 초음파는 오스틴 초음파 과정에서도 큰 비중을 차지합니다. 이 보고서 한 장에 산과와 부인과 용어가 다 들어 있습니다.</p>`,
 mission:`(1) G2P1, LMP, hCG, TVUS를 풀어 쓰라. (2) intrauterine, adnexal, ectopic을 쪼개어, 왜 "자궁 안에 아기집이 없다"는 소견이 중요한지 말하라. (3) leiomyoma와 endometrium을 쪼개라.`
},
guess:`힌트: gravida 임신 횟수, para 출산 횟수. ec- 밖 + top/o 장소. lei/o 매끈한 + my/o 근육 + -oma.`,
tools:[
 [`여성 생식기 어근`,`hyster/o, metr/o, uter/o, oophor/o, ovari/o, salping/o, cervic/o, colp/o, vagin/o.`],
 [`월경 용어`,`men/o, -rrhea, -rrhagia.`],
 [`임신 용어`,`gravida, para, -cyesis, gestation, amni/o, chori/o.`],
 [`약어`,`LMP, hCG, IUP, TVUS, TAUS, G/P.`]
],
steps:[
 {q:`자궁, 난소, 난관, 질을 뜻하는 어근은? 자궁 어근은 왜 셋이나 될까?`,
  hint:`그리스어(hyster/o, metr/o)와 라틴어(uter/o).`,
  title:`여성 생식기 어근`,
  body:`<div class="tbl"><table><tr><th>구조</th><th>어근</th><th>예</th></tr>
<tr><td>자궁 uterus</td><td>hyster/o, metr/o, uter/o</td><td>hysterectomy, endometrium, intrauterine</td></tr>
<tr><td>난소 ovary</td><td>oophor/o, ovari/o</td><td>oophorectomy, ovarian cyst</td></tr>
<tr><td>난관 fallopian tube</td><td>salping/o</td><td>salpingitis, hydrosalpinx</td></tr>
<tr><td>자궁경부 cervix</td><td>cervic/o</td><td>cervical length</td></tr>
<tr><td>질 vagina</td><td>colp/o, vagin/o</td><td>colposcopy, transvaginal</td></tr>
<tr><td>여성</td><td>gyn/o, gynec/o</td><td>gynecology (GYN)</td></tr></table></div>
<p><b>adnexa</b>: 자궁 옆에 "딸린 것", 곧 난소와 난관. adnexal mass = 자궁 옆 덩어리.</p>
<p>자궁 벽 세 층: <b>endometrium</b>(자궁내막, endo- + metr/o), <b>myometrium</b>(근육층), <b>perimetrium</b>(바깥 막).</p>`},
 {q:`G2P1은 무슨 뜻일까? LMP와 hCG는?`,
  hint:`gravida = 임신한 적 있는 횟수(지금 포함), para = 출산 횟수.`,
  title:`임신 용어와 약어`,
  body:`<ul><li><b>gravida (G)</b>: 임신한 횟수(현재 임신 포함). <b>para (P)</b>: 일정 주수 이상까지 간 임신을 출산한 횟수. G2P1 = 지금이 두 번째 임신이고 한 번 출산했다.</li>
<li>primigravida 첫 임신, nulligravida 임신한 적 없음, multipara 여러 번 출산.</li>
<li><b>LMP</b> = last menstrual period: 마지막 월경 시작일. 임신 주수를 셀 때 기준.</li>
<li><b>hCG</b> = human chorionic gonadotropin: 임신 호르몬(chori/o 융모막 + gonad/o + -tropin). 임신 검사에 쓴다.</li>
<li><b>IUP</b> = intrauterine pregnancy 자궁내 임신. <b>TVUS / TAUS</b> = transvaginal / transabdominal US.</li>
<li><b>gestational sac</b> 아기집, <b>-cyesis</b> 임신: pseudocyesis 상상 임신.</li></ul>`},
 {q:`ectopic pregnancy는 어떻게 조립되었고, cul-de-sac의 액체는 왜 언급될까?`,
  hint:`ec- 밖 + top/o 장소. cul-de-sac은 자궁 뒤, 골반에서 가장 낮은 주머니.`,
  title:`자궁외 임신과 골반 공간`,
  body:`<ul><li><b>ectopic</b> = ec-(밖) + top/o(장소) + -ic: 제자리가 아닌 곳. ectopic pregnancy = 수정란이 자궁 안이 아닌 곳(대개 난관)에 자리 잡은 임신.</li>
<li>hCG가 양성인데 자궁 안(intrauterine)에 아기집이 없으면, 임신이 다른 곳에 있을 가능성을 함께 생각해야 한다(시기가 이르거나 유산일 수도 있다). 난관이 터지면 출혈로 위험해질 수 있다.</li>
<li><b>cul-de-sac</b> (rectouterine pouch, pouch of Douglas): 자궁과 직장 사이 주머니. 누웠을 때 골반에서 가장 낮아 피나 액체가 먼저 고인다.</li></ul>`},
 {q:`leiomyoma, menorrhagia, amenorrhea, dysmenorrhea. -oma와 men/o 가족을 쪼개 보자.`,
  hint:`lei/o 매끈한. men/o 월경, -rrhagia 많이 쏟아짐, -rrhea 흐름.`,
  title:`부인과 질환과 월경 용어`,
  body:`<ul><li><b>leiomyoma</b> = lei/o(매끈한) + my/o(근육) + -oma: 자궁 평활근에 생기는 양성 종양(자궁근종, fibroid). 위치에 따라 intramural(벽 안), subserosal(바깥 막 아래), submucosal(점막 아래).</li>
<li><b>endometriosis</b>: 자궁내막 조직이 자궁 밖에 자람. 난소에 생기면 endometrioma.</li>
<li><b>amenorrhea</b> = a- + men/o + -rrhea: 무월경. <b>dysmenorrhea</b>: 월경통. <b>menorrhagia</b>: 월경 과다. <b>menopause</b>: 폐경.</li>
<li>산과 단어: <b>amni/o</b> 양막(amniotic fluid 양수), <b>placenta</b> 태반, <b>fet/o</b> 태아(fetal), <b>-partum</b> 분만(postpartum).</li></ul>`}
],
solve:`<ol><li><b>G2P1</b> = 두 번째 임신, 한 번 출산. <b>LMP</b> = last menstrual period, 마지막 월경 시작일(6주 전). <b>hCG</b> = 임신 호르몬, 양성. <b>TVUS</b> = 질을 통한 초음파.</li>
<li><b>intrauterine</b> = intra- + uter/o, 자궁 안. <b>adnexal</b> = 자궁 옆(난소·난관) 부위. <b>ectopic</b> = ec- + top/o, 제자리가 아닌. 임신 호르몬은 있는데 자궁 안에 아기집이 없고, 자궁 옆에 덩어리와 골반 아래(cul-de-sac)에 액체가 있으면 자궁 밖 임신을 걱정해야 한다. 그래서 판독의가 "concerning for ectopic pregnancy"라고 썼다.</li>
<li><b>leiomyoma</b> = lei/o + my/o + -oma, 자궁근종(우연히 발견, 벽 안). <b>endometrium</b> = endo- + metr/o, 자궁내막(12 mm).</li></ol>`,
sono:`<p>산과 초음파에서는 임신 주수를 LMP와 초음파 측정값으로 함께 계산합니다. 자궁외 임신이 의심되면 판독의에게 바로 알리는 결과입니다. 환자에게 결과를 말하는 것은 의사의 몫이라 검사 중 말을 조심해야 합니다.</p>`,
quiz:[
 {q:`난소의 어근은?`, o:[`salping/o`,`oophor/o`,`hyster/o`,`colp/o`], a:1, e:`oophor/o, ovari/o = ovary.`},
 {q:`ectopic의 top/o는?`, o:[`위`,`장소`,`관`,`시간`], a:1, e:`top/o = place.`},
 {q:`G3P2의 뜻은?`, o:[`세 번 출산, 두 번 임신`,`세 번째 임신, 두 번 출산`,`세 아이, 두 번 유산`,`3주, 2일`], a:1, e:`gravida = 임신 횟수, para = 출산 횟수.`},
 {q:`자궁근종을 뜻하는 말은?`, o:[`leiomyoma`,`endometrioma`,`adenomyoma`,`teratoma`], a:0, e:`lei/o + my/o + -oma: 평활근 종양.`},
 {q:`amenorrhea는?`, o:[`월경통`,`무월경`,`월경 과다`,`폐경`], a:1, e:`a- + men/o + -rrhea.`}
],
terms:[[`자궁`,`uterus`,`hyster/o, metr/o, uter/o`],[`난소`,`ovary`,`oophor/o, ovari/o`],[`난관`,`fallopian tube`,`salping/o`],[`부속기`,`adnexa`,``],[`자궁내막`,`endometrium`,`endo- + metr/o`],[`자궁근종`,`leiomyoma (fibroid)`,`lei/o + my/o + -oma`],[`자궁외 임신`,`ectopic pregnancy`,`ec- + top/o + -ic`],[`자궁내 임신`,`intrauterine pregnancy (IUP)`,`intra- + uter/o`],[`임신 / 출산 횟수`,`gravida / para`,``],[`마지막 월경일`,`last menstrual period (LMP)`,``],[`무월경 / 월경통`,`amenorrhea / dysmenorrhea`,`men/o + -rrhea`],[`더글러스와`,`cul-de-sac (rectouterine pouch)`,``]],
parts:[[`hyster/o`,`자궁`,`uterus`,`hysterectomy`],[`metr/o`,`자궁`,`uterus`,`endometrium`],[`uter/o`,`자궁`,`uterus`,`intrauterine`],[`oophor/o`,`난소`,`ovary`,`oophorectomy`],[`ovari/o`,`난소`,`ovary`,`ovarian`],[`salping/o`,`난관`,`fallopian tube`,`salpingitis`],[`colp/o, vagin/o`,`질`,`vagina`,`colposcopy`],[`gyn/o, gynec/o`,`여성`,`woman`,`gynecology`],[`men/o`,`월경`,`menses`,`amenorrhea`],[`-rrhea`,`흐름`,`flow, discharge`,`amenorrhea`],[`-rrhagia`,`많이 쏟아짐`,`excessive flow`,`menorrhagia`],[`-cyesis`,`임신`,`pregnancy`,`pseudocyesis`],[`-gravida`,`임신한 여성`,`pregnant woman`,`primigravida`],[`-para`,`출산한 여성`,`to bear, bring forth`,`multipara`],[`amni/o`,`양막`,`amnion`,`amniotic`],[`chori/o`,`융모막`,`chorion`,`chorionic`],[`fet/o`,`태아`,`fetus`,`fetal`],[`top/o`,`장소`,`place`,`ectopic`],[`lei/o`,`매끈한`,`smooth`,`leiomyoma`]],
check:[`para를 세는 주수 기준(흔히 20주)과 자궁내막 두께의 정상 범위는 교재와 기관마다 표현이 다릅니다 (확인 필요).`]
},
/* ---------------- 19 ---------------- */
{
id:`u19`, no:19, title:`약과 오더지 약어`, en:`Pharmacology and Order Abbreviations`, topic:`Ch.21 Pharmacology (Unit 5)`,
problem:{
 title:`조직검사 전날 받은 요청서`,
 scene:`<div class="doc">Exam: US-guided renal biopsy, <b>STAT</b>? No — scheduled AM.<br>Pt <b>NPO</b> after midnight. <b>IV</b> access required.<br>Meds: metformin 500 mg <b>PO bid</b>; warfarin daily (<b>anticoagulant</b>); insulin <b>subcut</b> <b>ac</b> meals; ondansetron 4 mg IV <b>q8h prn</b> N/V (<b>antiemetic</b>).<br>Allergies: iodinated contrast (<b>hives</b>). <b>NKDA</b> otherwise? — see note.</div>
<p>간호사가 말합니다. "이 줄들은 의사가 확인할 거예요. 그래도 초음파팀이 시술 전 점검(time-out)에서 같이 읽을 수 있어야 해요."</p>`,
 mission:`(1) PO, bid, subcut, ac, q8h, prn, IV, STAT를 풀어 쓰라. (2) anticoagulant, antiemetic을 쪼개라. (3) 이 요청서에서 시술 전 점검 때 특히 짚어야 할 줄 두 개를 고르라.`
},
guess:`힌트: 약 처방 약어는 라틴어에서 왔습니다. per os(입으로), bis in die(하루 두 번), pro re nata(필요할 때).`,
tools:[
 [`투여 경로`,`PO, IV, IM, subcut, SL, topical.`],
 [`횟수와 시간`,`daily, bid, tid, qid, q8h, prn, ac, pc, STAT.`],
 [`약 종류 이름`,`anti-, -emetic, analgesic, diuretic, anticoagulant.`],
 [`쓰지 말아야 할 약어`,`의료기관의 금지 약어 목록.`]
],
steps:[
 {q:`PO, IV, IM, subcut, SL은 약이 어디로 들어가는 길일까?`,
  hint:`per os 입, intravenous 정맥, intramuscular 근육, subcutaneous 피하, sublingual 혀 밑.`,
  title:`투여 경로`,
  body:`<div class="tbl"><table><tr><th>약어</th><th>원말</th><th>뜻</th></tr>
<tr><td>PO</td><td>per os</td><td>입으로 먹음</td></tr>
<tr><td>IV</td><td>intravenous</td><td>정맥 주사 (intra- + ven/o)</td></tr>
<tr><td>IM</td><td>intramuscular</td><td>근육 주사</td></tr>
<tr><td>subcut</td><td>subcutaneous</td><td>피하 주사 (SC, SQ보다 풀어 쓰는 것이 권장됨)</td></tr>
<tr><td>SL</td><td>sublingual</td><td>혀 밑 (lingu/o 혀)</td></tr>
<tr><td>topical</td><td></td><td>피부에 바름</td></tr></table></div>
<p>NPO(입으로 금식)와 PO(입으로 먹음)는 같은 라틴어 per os에서 왔습니다.</p>`},
 {q:`bid, tid, qid, q8h, prn, ac, pc, STAT은 언제 주라는 뜻일까?`,
  hint:`bis 둘, ter 셋, quater 넷, quaque 마다, pro re nata 필요할 때, ante/post cibum 식전/식후, statim 즉시.`,
  title:`횟수와 시간`,
  body:`<div class="tbl"><table><tr><th>약어</th><th>라틴어</th><th>뜻</th></tr>
<tr><td>bid</td><td>bis in die</td><td>하루 두 번</td></tr>
<tr><td>tid</td><td>ter in die</td><td>하루 세 번</td></tr>
<tr><td>qid</td><td>quater in die</td><td>하루 네 번</td></tr>
<tr><td>q8h</td><td>quaque 8 hora</td><td>8시간마다</td></tr>
<tr><td>prn</td><td>pro re nata</td><td>필요할 때</td></tr>
<tr><td>ac / pc</td><td>ante / post cibum</td><td>식전 / 식후</td></tr>
<tr><td>STAT</td><td>statim</td><td>즉시</td></tr></table></div>
<p>"daily"는 예전에 qd로 쓰기도 했지만 qid(하루 네 번)와 헷갈리는 오류가 많아 지금은 풀어 쓰라고 권합니다(다음 개념).</p>`},
 {q:`anticoagulant, antiemetic, analgesic, diuretic, antibiotic. 이름만 보고 하는 일을 맞혀 보자.`,
  hint:`anti- 반대, emet 구토, an- + alges 통증, di- + ur/o 소변, bi/o 생명.`,
  title:`약 종류 이름 읽기`,
  body:`<ul><li><b>anticoagulant</b> 항응고제: 피가 덜 굳게 함 (12단원). 바늘 시술 전 중요.</li>
<li><b>antiemetic</b> 진토제: 구토를 막음 (emesis 구토, 8단원).</li>
<li><b>analgesic</b> 진통제: an- + alges/o(통증).</li>
<li><b>anesthetic</b> 마취제: an- + esthesi/o(감각).</li>
<li><b>diuretic</b> 이뇨제: 소변을 늘림.</li>
<li><b>antibiotic</b> 항생제, <b>antihypertensive</b> 혈압약, <b>antipyretic</b> 해열제(pyr/o 열).</li>
<li><b>contraindication</b> 금기, <b>adverse reaction</b> 이상 반응, <b>anaphylaxis</b> 중증 알레르기 반응, <b>hives (urticaria)</b> 두드러기.</li></ul>
<p>약 이름 자체(metformin, warfarin)는 조립품이 아니라 외워야 하는 고유 이름입니다. 이 교재의 목표는 "무슨 종류의 약인지"를 읽는 것입니다.</p>`},
 {q:`왜 어떤 약어는 "쓰지 말라"고 할까? NKDA와 time-out은 무엇일까?`,
  hint:`U는 0으로, qd는 qid로 잘못 읽히곤 했다.`,
  title:`금지 약어와 시술 전 점검`,
  body:`<p>미국 의료기관은 잘못 읽히기 쉬운 약어를 쓰지 않도록 목록을 둡니다. The Joint Commission의 "Do Not Use" 목록에는 U(unit), IU, QD·QOD, 소수점 뒤 0(1.0 mg), 소수점 앞 0 생략(.5 mg), MS·MSO4·MgSO4 같은 표기가 들어 있습니다. 대신 "unit", "daily", "every other day", "0.5 mg"처럼 풀어 씁니다.</p>
<ul><li><b>NKDA</b> = no known drug allergies: 알려진 약물 알레르기 없음.</li>
<li><b>time-out</b>: 시술 직전 팀 전체가 환자, 시술 부위, 시술 이름, 알레르기, 항응고제 같은 항목을 함께 확인하는 절차.</li>
<li>초음파 조영제(ultrasound enhancing agent, 미세기포)는 CT의 요오드 조영제와 다른 약이지만, 알레르기 기록은 의사가 함께 확인한다.</li></ul>`}
],
solve:`<ol><li><b>PO</b> = 입으로, <b>bid</b> = 하루 두 번, <b>subcut</b> = 피하 주사, <b>ac</b> = 식전, <b>q8h</b> = 8시간마다, <b>prn</b> = 필요할 때, <b>IV</b> = 정맥으로, <b>STAT</b> = 즉시(이 오더는 STAT이 아니라 아침 예약).</li>
<li><b>anticoagulant</b> = anti- + coagul/o, 피가 덜 굳게 하는 약. <b>antiemetic</b> = anti- + emet(구토), 구토를 막는 약.</li>
<li>시술 전 점검에서 짚을 줄: <b>warfarin(항응고제)</b> — 바늘 시술의 출혈 위험과 관련, 중단 여부는 의사가 정함. <b>알레르기(요오드 조영제, 두드러기)</b>와 그 아래 "NKDA? see note"처럼 서로 맞지 않는 기록 — 확인이 필요하다고 말해야 한다.</li></ol>`,
sono:`<p>초음파사가 약을 처방하거나 투여 결정을 하지는 않습니다. 다만 요청서의 약어를 읽을 줄 알아야 금식, 시술 일정, 알레르기 같은 정보를 놓치지 않고, 이상한 기록을 보면 담당자에게 물어볼 수 있습니다.</p>`,
quiz:[
 {q:`prn은?`, o:[`하루 두 번`,`필요할 때`,`식후`,`즉시`], a:1, e:`pro re nata.`},
 {q:`PO의 뜻은?`, o:[`정맥으로`,`입으로`,`항문으로`,`수술 후`], a:1, e:`per os = by mouth.`},
 {q:`analgesic은?`, o:[`진통제`,`마취제`,`항생제`,`해열제`], a:0, e:`an- + alges/o(통증).`},
 {q:`"daily" 대신 qd를 쓰지 말라는 이유는?`, o:[`너무 길어서`,`qid로 잘못 읽힐 수 있어서`,`라틴어라서`,`법으로 금지된 약이라서`], a:1, e:`오해로 투약 오류가 생겼던 약어라 풀어 쓴다.`},
 {q:`NKDA는?`, o:[`신장 질환 없음`,`알려진 약물 알레르기 없음`,`금식 아님`,`응급 아님`], a:1, e:`no known drug allergies.`}
],
terms:[[`입으로`,`PO (per os)`,``],[`정맥 주사`,`IV (intravenous)`,`intra- + ven/o`],[`피하 주사`,`subcut (subcutaneous)`,`sub- + cutane/o`],[`하루 두 번 / 세 번`,`bid / tid`,``],[`필요할 때`,`prn`,``],[`식전 / 식후`,`ac / pc`,``],[`즉시`,`STAT`,``],[`항응고제`,`anticoagulant`,`anti- + coagul/o`],[`진토제`,`antiemetic`,`anti- + emet`],[`진통제`,`analgesic`,`an- + alges/o`],[`이뇨제`,`diuretic`,``],[`알려진 약물 알레르기 없음`,`NKDA`,``],[`두드러기`,`hives (urticaria)`,``]],
parts:[[`pharmac/o`,`약`,`drug`,`pharmacology`],[`alges/o`,`통증`,`sensitivity to pain`,`analgesic`],[`esthesi/o`,`감각`,`feeling, sensation`,`anesthetic`],[`pyr/o`,`열, 불`,`fever, fire`,`antipyretic`],[`lingu/o`,`혀`,`tongue`,`sublingual`],[`bi/o`,`생명`,`life`,`antibiotic`],[`tox/o`,`독`,`poison`,`toxicology`]],
check:[`금지 약어 목록은 기관마다 추가 항목이 있고 개정될 수 있으니 실습 기관의 목록을 따르세요 (확인 필요).`]
},
/* ---------------- 20 ---------------- */
{
id:`u20`, no:20, title:`(종합) 보고서 한 장을 끝까지 읽기`, en:`Capstone: Reading a Full Report`, topic:`종합 (전 단원)`,
problem:{
 title:`처음부터 끝까지 영어로 된 복부 초음파 보고서`,
 scene:`<div class="doc"><b>EXAMINATION</b>: US abdomen complete.<br><b>INDICATION</b>: 54 y/o F with RUQ pain, elevated LFTs. Hx HTN, s/p hysterectomy.<br><b>TECHNIQUE</b>: Real-time grayscale and color Doppler sonography.<br><b>COMPARISON</b>: None.<br><b>FINDINGS</b>:<br>Liver: 17 cm, diffusely increased echogenicity with posterior attenuation, c/w hepatic steatosis. No focal lesion.<br>Gallbladder: multiple mobile echogenic stones with posterior acoustic shadowing. No wall thickening or pericholecystic fluid. Sonographic Murphy sign negative.<br>CBD: 5 mm. No intrahepatic biliary dilatation.<br>Pancreas: partially obscured by bowel gas; visualized portions unremarkable.<br>Kidneys: R 11.2 cm, L 11.5 cm. No hydronephrosis or nephrolithiasis. 2 cm anechoic simple cyst, L upper pole, with posterior acoustic enhancement.<br>Spleen: 10 cm, unremarkable. Aorta: normal caliber. IVC: patent.<br><b>IMPRESSION</b>:<br>1. Cholelithiasis without sonographic evidence of acute cholecystitis.<br>2. Hepatomegaly with hepatic steatosis.<br>3. Simple left renal cyst, likely benign; no follow-up needed per radiologist.</div>`,
 mission:`이 보고서를 처음 보는 친구에게 한국어로 세 문장 이내로 요약하라. 그리고 보고서에서 (1) 판독의가 단정하지 않은 표현 두 개, (2) 그림자(shadowing)와 증강(enhancement) 소견이 각각 무엇을 알려 주는지 찾아라.`
},
guess:`힌트: 보고서는 순서가 정해져 있습니다. 바쁠 때는 어느 칸을 먼저 읽을까요? 그리고 1단원부터 익힌 부품으로 모든 단어를 쪼갤 수 있습니다.`,
tools:[
 [`보고서의 구조`,`Examination, Indication, Technique, Comparison, Findings, Impression.`],
 [`묘사 단어`,`echogenicity, echotexture, attenuation, shadowing, enhancement, caliber, patent, unremarkable.`],
 [`단정의 정도`,`c/w, likely, suggestive of, concerning for, cannot be excluded, no evidence of.`],
 [`앞 단원 전부`,`어근, 접두사, 접미사, 약어.`]
],
steps:[
 {q:`보고서의 여섯 칸은 각각 무엇을 담을까? 결론은 어디에 있을까?`,
  hint:`검사 이름 → 왜 → 어떻게 → 비교 → 본 것 → 결론.`,
  title:`보고서의 구조`,
  body:`<ol><li><b>Examination</b>: 검사 이름.</li>
<li><b>Indication (History)</b>: 왜 검사하는지, 증상과 병력.</li>
<li><b>Technique</b>: 어떻게 검사했는지 (grayscale, Doppler, TVUS 등).</li>
<li><b>Comparison</b>: 비교한 이전 검사.</li>
<li><b>Findings</b>: 장기별로 본 것.</li>
<li><b>Impression (Conclusion)</b>: 판독의의 결론, 번호를 매겨 중요한 순서로.</li></ol>
<p>바쁠 때는 Impression을 먼저 읽고, 궁금한 항목만 Findings로 내려가 확인합니다. Indication과 Impression을 나란히 놓으면 "질문에 답했는가"가 보입니다.</p>`},
 {q:`posterior acoustic shadowing과 posterior acoustic enhancement는 무엇이 다를까?`,
  hint:`돌은 소리를 막고, 맑은 액체는 소리를 잘 통과시킨다.`,
  title:`초음파 묘사 단어`,
  body:`<ul><li><b>posterior acoustic shadowing</b>: 구조물 뒤가 까맣게 그늘짐. 소리를 강하게 반사하거나 흡수하는 것(돌, 석회화, 뼈) 뒤에 생긴다.</li>
<li><b>posterior acoustic enhancement</b>: 구조물 뒤가 더 밝아짐. 맑은 액체(낭종)는 소리를 덜 줄여서 그 뒤가 밝게 보인다. 단순 낭종의 특징 중 하나.</li>
<li><b>attenuation</b>: 깊이 갈수록 소리가 약해짐. 지방간에서는 뒤쪽이 어두워진다(posterior attenuation).</li>
<li><b>echotexture</b>: 장기 안의 결. <b>caliber</b>: 관(혈관)의 굵기. <b>patent</b>: 막히지 않고 열려 있는(혈관). <b>unremarkable</b>: 특별한 소견 없음, WNL(within normal limits)과 비슷하게 쓴다.</li>
<li><b>mobile</b>: 자세를 바꾸면 움직이는 (돌이 벽에 붙은 혹과 구별).</li></ul>`},
 {q:`c/w, likely, concerning for, no evidence of. 판독의는 왜 이런 말을 붙일까?`,
  hint:`초음파 소견만으로 확정할 수 없는 경우가 많다.`,
  title:`단정의 정도를 나타내는 말`,
  body:`<p>판독의는 영상만으로 확정할 수 있는지에 따라 단어를 고릅니다. 대략 강한 것부터:</p>
<div class="tbl"><table><tr><th>표현</th><th>뜻</th></tr>
<tr><td>diagnostic of</td><td>진단적인 (거의 확정)</td></tr>
<tr><td>c/w (consistent with)</td><td>~에 부합하는</td></tr>
<tr><td>likely, probable</td><td>~일 가능성이 높은</td></tr>
<tr><td>suggestive of, concerning for</td><td>~을 시사하는, ~가 걱정되는</td></tr>
<tr><td>cannot be excluded</td><td>배제할 수 없는</td></tr>
<tr><td>no (sonographic) evidence of</td><td>초음파상 ~의 근거가 없는</td></tr></table></div>
<p>"no sonographic evidence of acute cholecystitis"는 "담낭염이 절대 없다"가 아니라 "초음파 소견으로는 근거가 없다"입니다. 이 차이를 지키는 것이 정확한 의사소통입니다.</p>`},
 {q:`예비 기록(preliminary)과 최종 보고서(final report)는 누가 쓸까? 초음파사의 글은 어디에 들어갈까?`,
  hint:`초음파사는 기술 소견을 적고, 진단적 해석은 판독의가 서명한다.`,
  title:`초음파사의 기록과 판독의의 보고서`,
  body:`<ul><li><b>sonographer's worksheet / technical findings</b>: 초음파사가 측정값, 본 것, 보이지 않은 것, 환자 상태(금식 여부, 통증 위치)를 적는 기록.</li>
<li><b>final report</b>: 판독의(radiologist 등)가 영상과 기록을 보고 해석해 서명한 보고서.</li>
<li><b>critical result</b>: 염전, 자궁외 임신 의심처럼 즉시 알려야 하는 결과. 기관마다 알리는 절차가 있다.</li></ul>
<p>그래서 초음파사의 기록은 "무엇이 보였다"를 정확한 용어로 쓰고, 진단명은 판독의가 고릅니다. 이 교재의 모든 단어는 그 정확한 기록을 위한 도구입니다.</p>`}
],
solve:`<p><b>세 문장 요약</b>: 오른쪽 윗배가 아프고 간 수치가 높은 54세 여성의 복부 초음파다. 담낭에 돌이 여러 개 있지만 담낭염 소견은 없고, 간은 커져 있으며 지방간 모양이다. 왼쪽 신장에 2 cm 단순 낭종이 있는데 양성으로 보여 추적 검사는 필요 없다고 판독의가 적었다.</p>
<ol><li><b>단정하지 않은 표현</b>: "c/w hepatic steatosis"(지방간에 부합), "likely benign"(양성일 가능성이 높음), "without sonographic evidence of acute cholecystitis"(초음파상 담낭염 근거 없음).</li>
<li><b>shadowing</b>: 담낭 안의 밝은 것들 뒤가 그늘짐 → 소리를 막는 단단한 것, 곧 돌이라는 단서. <b>enhancement</b>: 신장 낭종 뒤가 밝아짐 → 속이 맑은 액체라는 단서(단순 낭종).</li></ol>
<p>그 밖의 단어도 모두 앞 단원 도구로 풀린다: LFTs(8), HTN(14), s/p hysterectomy(3, 18), hepatomegaly(1), cholelithiasis(1), intrahepatic(4), hydronephrosis·nephrolithiasis(16), anechoic(4), patent(20).</p>`,
sono:`<p>ARDMS의 SPI(초음파 물리) 시험과 분야 시험, 그리고 실습 현장 모두 이런 보고서 언어로 진행됩니다. 처음 보는 단어가 나와도 "부품으로 쪼갠다 → 접미사부터 읽는다 → 어느 장기, 어떤 상태인지 말한다"의 순서는 같습니다.</p>`,
quiz:[
 {q:`판독의의 결론이 번호를 매겨 적힌 칸은?`, o:[`Indication`,`Technique`,`Findings`,`Impression`], a:3, e:`Impression(Conclusion).`},
 {q:`돌 뒤가 까맣게 그늘지는 소견은?`, o:[`posterior acoustic enhancement`,`posterior acoustic shadowing`,`twinkling`,`isoechoic`], a:1, e:`돌은 소리를 강하게 막아 뒤에 그림자를 만든다.`},
 {q:`"patent"는 혈관에 대해 무엇을 뜻하나?`, o:[`막힌`,`열려 있는`,`늘어난`,`좁아진`], a:1, e:`patent = 열려 있는, 막히지 않은.`},
 {q:`"no sonographic evidence of acute cholecystitis"의 가장 정확한 뜻은?`, o:[`담낭염이 절대 없다`,`초음파 소견으로는 담낭염 근거가 없다`,`담낭염이 의심된다`,`담낭을 볼 수 없었다`], a:1, e:`초음파로 본 범위에서 근거가 없다는 뜻이다.`},
 {q:`맑은 액체 낭종 뒤가 더 밝게 보이는 것은?`, o:[`attenuation`,`shadowing`,`enhancement`,`reverberation`], a:2, e:`posterior acoustic enhancement.`}
],
terms:[[`적응증, 검사 이유`,`indication`,``],[`판독 결론`,`impression`,``],[`음영 (후방 음향 음영)`,`posterior acoustic shadowing`,``],[`증강 (후방 음향 증강)`,`posterior acoustic enhancement`,``],[`감쇠`,`attenuation`,``],[`에코 결`,`echotexture`,``],[`열려 있는 (혈관)`,`patent`,``],[`특이 소견 없음`,`unremarkable`,``],[`정상 범위 내`,`WNL (within normal limits)`,``],[`~에 부합하는`,`c/w (consistent with)`,``],[`배제할 수 없는`,`cannot be excluded`,``],[`긴급 보고 결과`,`critical result`,``]],
parts:[[`echo-`,`되돌아온 소리`,`reflected sound`,`echogenic`],[`-genic`,`만드는, 생기는`,`producing`,`echogenic`]],
check:[`예문 보고서의 숫자(간 17 cm, 신장 길이 등)는 용어 연습용입니다. 정상 크기 기준은 교재와 기관 기준을 따르세요 (확인 필요).`]
}
);
