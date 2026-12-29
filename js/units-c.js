window.UNITS = window.UNITS || [];
window.UNITS.push(
/* ---------------- 11 ---------------- */
{
id:`u11`, no:11, title:`내분비: 갑상선 결절 보고서`, en:`Endocrine System`, topic:`Ch.18 Endocrine System (Unit 3)`,
problem:{
 title:`"multinodular goiter, dominant nodule, taller-than-wide"`,
 scene:`<div class="doc">Hx: <b>hyperthyroidism</b>? TSH low. Also r/o <b>parathyroid adenoma</b> (calcium ↑).<br><b>Thyroid</b> US: enlarged gland with multiple nodules, consistent with <b>multinodular goiter</b>. Dominant 1.8 cm solid <b>hypoechoic</b> nodule, right lobe, <b>taller-than-wide</b>, with punctate echogenic foci. <b>Isthmus</b> 4 mm.<br>No discrete <b>parathyroid</b> lesion seen.</div>
<p>환자 보호자가 대기실에서 묻습니다. "갑상선이랑 부갑상선은 다른 거예요? 이름이 거의 똑같은데." 설명은 의사가 하겠지만, 초음파사는 둘이 어디에 있고 무엇을 만드는지 알아야 그 자리를 빠짐없이 찍습니다.</p>`,
 mission:`(1) hyperthyroidism, parathyroid adenoma, multinodular goiter를 쪼개어 뜻을 말하라. (2) 갑상선과 부갑상선의 위치 관계를 말하라. (3) 보고서에서 결절의 모양을 묘사하는 단어들을 골라 쉬운 말로 옮기라.`
},
guess:`힌트: para- 옆, aden/o 샘(gland), -oma 종양. endo- 안 + crin/o 분비.`,
tools:[
 [`내분비샘 어근`,`thyr/o, thyroid/o, parathyroid/o, adren/o, adrenal/o, pancreat/o, pituitar/o, gonad/o.`],
 [`샘과 분비`,`aden/o, crin/o, endocrine vs exocrine.`],
 [`기능 항진과 저하`,`hyper-, hypo-, eu- + -ism.`],
 [`결절 묘사 단어`,`solid, cystic, echogenicity, shape, margin, echogenic foci.`]
],
steps:[
 {q:`endocrine과 exocrine은 무엇이 다를까? 내분비샘 이름을 모아 보자.`,
  hint:`endo- 안(혈액 속으로), exo- 밖(관을 통해).`,
  title:`내분비샘과 어근`,
  body:`<p><b>endocrine</b> = endo-(안) + crin/o(분비): 호르몬을 관 없이 혈액으로 분비. <b>exocrine</b> = exo-(밖): 관(duct)을 통해 밖으로 분비 (땀샘, 췌장의 소화 효소).</p>
<div class="tbl"><table><tr><th>샘</th><th>어근</th><th>대표 호르몬</th></tr>
<tr><td>갑상선 thyroid</td><td>thyr/o, thyroid/o</td><td>T4, T3 (thyroxine)</td></tr>
<tr><td>부갑상선 parathyroid</td><td>parathyroid/o</td><td>PTH (칼슘 조절)</td></tr>
<tr><td>부신 adrenal gland</td><td>adren/o, adrenal/o</td><td>cortisol, epinephrine</td></tr>
<tr><td>췌장 pancreas (섬)</td><td>pancreat/o</td><td>insulin, glucagon</td></tr>
<tr><td>뇌하수체 pituitary</td><td>pituitar/o, hypophys/o</td><td>TSH 등 "-tropin" 호르몬</td></tr>
<tr><td>생식샘 gonads</td><td>gonad/o</td><td>estrogen, testosterone</td></tr></table></div>
<p>TSH = thyroid-stimulating hormone. -tropin은 "~를 자극하는". adrenal = ad-(가까이) + ren/o(신장): 신장 위에 있다.</p>`},
 {q:`hyperthyroidism과 hypothyroidism, euthyroid는 각각 무엇일까?`,
  hint:`-ism = 상태. hyper- 많음, hypo- 적음, eu- 정상.`,
  title:`기능 항진·저하`,
  body:`<ul><li><b>hyperthyroidism</b> 갑상선 기능 항진증: 호르몬이 너무 많음.</li>
<li><b>hypothyroidism</b> 갑상선 기능 저하증: 너무 적음.</li>
<li><b>euthyroid</b>: 기능 정상.</li>
<li><b>hyperparathyroidism</b>: 부갑상선 호르몬 과다 → 혈중 칼슘 상승. 흔한 원인이 parathyroid adenoma.</li>
<li><b>-ism</b> = 상태, 과정. <b>-emia</b> = 혈액 상태: hypercalcemia 고칼슘혈증, hyperglycemia 고혈당(glyc/o 당).</li></ul>
<p>보고서의 TSH low는 뇌하수체가 "그만 만들라"고 신호를 줄였다는 뜻이라 갑상선 기능 항진 쪽을 가리킵니다(혈액검사 해석은 의사의 몫).</p>`},
 {q:`goiter, adenoma, isthmus는 무슨 뜻일까? 부갑상선은 어디에 있을까?`,
  hint:`aden/o 샘 + -oma. 갑상선 두 엽을 잇는 다리가 isthmus.`,
  title:`갑상선 구조와 병명`,
  body:`<ul><li>갑상선은 목 앞, 기관(trachea) 앞에 있는 나비 모양 샘. 좌·우 엽(lobe)을 <b>isthmus(협부)</b>가 잇는다.</li>
<li><b>parathyroid glands</b>: 보통 4개, 갑상선 뒤쪽 <b>옆</b>(para-)에 붙어 있는 쌀알만 한 샘.</li>
<li><b>goiter</b>: 갑상선이 커진 것. <b>multinodular goiter</b>: 결절이 여러 개(multi-)인 갑상선종.</li>
<li><b>adenoma</b> = aden/o + -oma: 샘에 생긴 양성 종양. <b>carcinoma</b>는 악성. thyroid carcinoma, adrenal adenoma.</li>
<li><b>thyroiditis</b> 갑상선염 (예: Hashimoto thyroiditis).</li></ul>`},
 {q:`"solid hypoechoic, taller-than-wide, punctate echogenic foci"는 결절의 무엇을 묘사한 것일까?`,
  hint:`내용물, 밝기, 모양, 안의 밝은 점.`,
  title:`결절 묘사 단어`,
  body:`<p>갑상선 결절 보고서는 몇 가지 항목을 정해진 단어로 적습니다. 미국에서 많이 쓰는 ACR TI-RADS도 이런 항목(구성, 에코, 모양, 경계, 밝은 점)에 점수를 매깁니다.</p>
<ul><li><b>composition</b> 구성: cystic(액체), solid(고형), mixed, spongiform(해면 모양).</li>
<li><b>echogenicity</b> 에코: anechoic, hyperechoic, isoechoic, hypoechoic, very hypoechoic.</li>
<li><b>shape</b> 모양: <b>taller-than-wide</b> = 횡단면에서 앞뒤 길이가 가로 길이보다 긴 모양.</li>
<li><b>margin</b> 경계: smooth, ill-defined, lobulated, irregular.</li>
<li><b>echogenic foci</b> 밝은 점: punctate(점 같은) echogenic foci, macrocalcifications 등.</li></ul>
<p>점수 매기기와 조직검사 권고는 판독의가 합니다. 초음파사는 각 항목이 보이도록 두 면에서 찍고 크기를 잽니다.</p>`}
],
solve:`<ol><li><b>hyperthyroidism</b> = hyper- + thyroid/o + -ism, 갑상선 호르몬이 많은 상태. <b>parathyroid adenoma</b> = para- + thyroid/o / aden/o + -oma, 부갑상선의 양성 샘종(칼슘을 올릴 수 있다). <b>multinodular goiter</b> = 결절이 여럿인 커진 갑상선.</li>
<li><b>위치</b>: 부갑상선은 갑상선 뒤쪽 옆(para-)에 붙은 작은 샘들이다. 이름은 비슷하지만 다른 샘이고, 갑상선은 대사 호르몬, 부갑상선은 칼슘 조절 호르몬을 만든다.</li>
<li><b>묘사 단어</b>: solid(속이 찬), hypoechoic(주변보다 어두운), taller-than-wide(가로보다 세로가 긴), punctate echogenic foci(작은 밝은 점들). 오른쪽 엽에 1.8 cm로 가장 큰 결절이다.</li></ol>`,
sono:`<p>갑상선 초음파는 목을 뒤로 젖힌 자세로 하며, 결절마다 위치(오른쪽·왼쪽 엽, 위·중간·아래)와 세 방향 크기를 기록합니다. 부갑상선은 정상일 때는 잘 보이지 않습니다.</p>`,
quiz:[
 {q:`관 없이 혈액으로 호르몬을 분비하는 샘은?`, o:[`exocrine`,`endocrine`,`sebaceous`,`lacrimal`], a:1, e:`endo- + crin/o.`},
 {q:`갑상선의 두 엽을 잇는 부분은?`, o:[`hilum`,`isthmus`,`capsule`,`apex`], a:1, e:`isthmus(협부).`},
 {q:`adenoma는?`, o:[`샘의 양성 종양`,`샘의 염증`,`샘의 악성 종양`,`샘의 비대`], a:0, e:`aden/o + -oma. 악성은 carcinoma.`},
 {q:`갑상선 기능이 정상인 상태는?`, o:[`hyperthyroid`,`hypothyroid`,`euthyroid`,`parathyroid`], a:2, e:`eu- = 좋은, 정상.`},
 {q:`hypercalcemia는?`, o:[`저칼슘혈증`,`고칼슘혈증`,`고혈당`,`고칼륨혈증`], a:1, e:`hyper- + calc/o + -emia.`}
],
terms:[[`내분비 / 외분비`,`endocrine / exocrine`,`endo-, exo- + crin/o`],[`갑상선 기능 항진증`,`hyperthyroidism`,`hyper- + thyroid/o + -ism`],[`갑상선 기능 저하증`,`hypothyroidism`,`hypo- + thyroid/o + -ism`],[`부갑상선`,`parathyroid gland`,`para- + thyroid/o`],[`샘종`,`adenoma`,`aden/o + -oma`],[`다결절성 갑상선종`,`multinodular goiter`,``],[`협부`,`isthmus`,``],[`부신`,`adrenal gland`,`ad- + ren/o + -al`],[`고칼슘혈증`,`hypercalcemia`,`hyper- + calc/o + -emia`],[`갑상선 자극 호르몬`,`TSH`,``]],
parts:[[`thyr/o, thyroid/o`,`갑상선`,`thyroid gland`,`thyroiditis`],[`parathyroid/o`,`부갑상선`,`parathyroid gland`,`hyperparathyroidism`],[`adren/o, adrenal/o`,`부신`,`adrenal gland`,`adrenalectomy`],[`pituitar/o, hypophys/o`,`뇌하수체`,`pituitary gland`,`hypophysectomy`],[`gonad/o`,`생식샘`,`sex glands`,`gonadotropin`],[`aden/o`,`샘`,`gland`,`adenoma`],[`crin/o`,`분비`,`secrete`,`endocrine`],[`calc/o`,`칼슘`,`calcium`,`hypercalcemia`],[`glyc/o`,`당`,`sugar`,`hyperglycemia`],[`-emia`,`혈액 상태`,`blood condition`,`hypercalcemia`],[`-ism`,`상태, 과정`,`condition, process`,`hyperthyroidism`],[`-tropin`,`자극하는 (호르몬)`,`stimulating`,`gonadotropin`],[`ren/o`,`신장`,`kidney`,`renal`]],
check:[`ACR TI-RADS의 점수표와 조직검사 기준 크기는 판본에 따라 바뀔 수 있으니 최신 원문을 보세요 (확인 필요).`]
},
/* ---------------- 12 ---------------- */
{
id:`u12`, no:12, title:`혈액: 시술 전 검사표 읽기`, en:`Blood System`, topic:`Ch.13 Blood System + Ch.3 blood cell suffixes (Unit 4)`,
problem:{
 title:`간 조직검사 전 차트`,
 scene:`<p>오후에 초음파 유도 간 조직검사(US-guided liver biopsy)가 잡혀 있습니다. 차트에 이렇게 적혀 있습니다.</p>
<div class="doc">CBC: Hgb ↓ (<b>anemia</b>), WBC ↑ (<b>leukocytosis</b>), PLT ↓ (<b>thrombocytopenia</b>).<br>Coags: PT/INR ↑. Meds: <b>anticoagulant</b>.<br>Hematology note: possible <b>hemolytic</b> anemia with <b>splenomegaly</b>.</div>
<p>선배: "바늘을 찌르기 전에 이 줄들이 왜 중요한지 말해 볼래? 결정은 의사가 하지만, 우리가 이상한 줄을 보면 먼저 물어봐야 해."</p>`,
 mission:`(1) anemia, leukocytosis, thrombocytopenia, hemolytic을 쪼개어 뜻을 말하라. (2) 바늘 시술 전에 PLT와 INR, 항응고제가 왜 중요한지 한 문장으로 말하라. (3) CBC, Hgb, WBC, PLT를 풀어 쓰라.`
},
guess:`힌트: -cyte 세포, -cytosis 세포가 많아짐, -penia 모자람, -lysis 부숨. thromb/o는 덩어리(혈전), 혈소판(thrombocyte)도 여기서 왔습니다.`,
tools:[
 [`혈액 어근`,`hem/o, hemat/o, erythr/o, leuk/o, thromb/o, coagul/o.`],
 [`세포 수 접미사`,`-cyte, -cytosis, -penia, -poiesis.`],
 [`파괴와 멈춤`,`-lysis, -stasis.`],
 [`혈액검사 약어`,`CBC, RBC, WBC, Hgb, Hct, PLT, PT/INR.`]
],
steps:[
 {q:`혈액 세포 세 종류의 이름과 어근은? -cyte는 무엇일까?`,
  hint:`붉은 세포, 흰 세포, 덩어리 세포.`,
  title:`혈액 세포와 어근`,
  body:`<ul><li><b>erythrocyte</b> = erythr/o(빨강) + -cyte(세포): 적혈구, RBC. 산소를 운반(hemoglobin).</li>
<li><b>leukocyte</b> = leuk/o(하양) + -cyte: 백혈구, WBC. 감염과 싸운다.</li>
<li><b>thrombocyte</b> = thromb/o(덩어리) + -cyte: 혈소판, platelet, PLT. 피를 굳게 해 지혈.</li></ul>
<p><span class="wp">hem/o</span>, <span class="wp">hemat/o</span> = 피. hematology 혈액학, hematocrit(Hct) 적혈구 용적률.</p>
<p><b>plasma</b>: 혈구를 뺀 액체. <b>serum</b>: 굳은 뒤 남은 액체.</p>`},
 {q:`leukocytosis와 leukopenia, thrombocytopenia는 무엇을 말할까?`,
  hint:`-cytosis 많아짐, -penia 모자람.`,
  title:`많아짐과 모자람`,
  body:`<div class="tbl"><table><tr><th>세포</th><th>많아짐 (-cytosis, -philia)</th><th>모자람 (-penia)</th></tr>
<tr><td>적혈구</td><td>erythrocytosis (polycythemia)</td><td>erythropenia, 보통 anemia라고 부름</td></tr>
<tr><td>백혈구</td><td>leukocytosis</td><td>leukopenia</td></tr>
<tr><td>혈소판</td><td>thrombocytosis</td><td>thrombocytopenia</td></tr>
<tr><td>전부</td><td></td><td>pancytopenia (pan- 전부)</td></tr></table></div>
<p><b>anemia</b> = an-(없음) + -emia(혈액 상태): 적혈구나 헤모글로빈이 모자라 산소 운반이 줄어든 상태.</p>
<p>leukocytosis는 감염이나 염증 때 흔해서 8단원 충수염 오더의 "WBC ↑"와 같은 뜻입니다. leukemia(백혈병)는 혈액암으로, 다른 말입니다.</p>`},
 {q:`hemolysis, hemostasis, hematopoiesis는 어떻게 다를까?`,
  hint:`-lysis 부숨, -stasis 멈춤, -poiesis 만듦.`,
  title:`부수기, 멈추기, 만들기`,
  body:`<ul><li><b>hemolysis</b> = hem/o + -lysis: 적혈구가 깨짐. hemolytic anemia = 적혈구가 깨져 생긴 빈혈. 비장이 깨진 세포를 처리하느라 커질 수 있다(splenomegaly).</li>
<li><b>hemostasis</b> = hem/o + -stasis: 피가 멈춤, 지혈.</li>
<li><b>hematopoiesis</b> = hemat/o + -poiesis: 혈액 세포를 만듦(주로 골수, myel/o).</li>
<li><b>coagulation</b> = 응고. anticoagulant = anti- + coagul/o: 항응고제(피가 덜 굳게 하는 약).</li>
<li><b>thrombus</b> 혈전(그 자리에 생긴 덩어리) vs <b>embolus</b> 색전(떠돌다 막는 덩어리) (14단원).</li></ul>`},
 {q:`CBC, Hgb, Hct, PLT, PT/INR은 무엇의 약자일까? 바늘 시술 전에 왜 보는 걸까?`,
  hint:`complete blood count. INR은 피가 굳는 데 걸리는 시간을 표준화한 수치.`,
  title:`혈액검사 약어와 시술 전 확인`,
  body:`<div class="tbl"><table><tr><th>약어</th><th>원말</th><th>무엇</th></tr>
<tr><td>CBC</td><td>complete blood count</td><td>혈구 수 전체 검사</td></tr>
<tr><td>RBC / WBC</td><td>red / white blood cell (count)</td><td>적혈구 / 백혈구 수</td></tr>
<tr><td>Hgb (Hb)</td><td>hemoglobin</td><td>혈색소</td></tr>
<tr><td>Hct</td><td>hematocrit</td><td>적혈구 용적률</td></tr>
<tr><td>PLT</td><td>platelets</td><td>혈소판 수</td></tr>
<tr><td>PT / INR</td><td>prothrombin time / international normalized ratio</td><td>응고 시간</td></tr></table></div>
<p>혈소판이 적거나(thrombocytopenia), INR이 높거나, 항응고제를 먹으면 피가 잘 멈추지 않아 바늘 시술 뒤 출혈 위험이 커집니다. 시술을 할지, 약을 언제 멈출지는 의사가 정하고, 검사팀은 이 정보가 확인됐는지 시술 전 점검(time-out)에서 함께 봅니다.</p>`}
],
solve:`<ol><li><b>anemia</b> = an- + -emia, 혈색소가 모자람. <b>leukocytosis</b> = leuk/o + -cytosis, 백혈구가 많아짐. <b>thrombocytopenia</b> = thromb/o + -cyte + -penia, 혈소판이 모자람. <b>hemolytic</b> = hem/o + -lytic, 적혈구가 깨지는.</li>
<li>혈소판이 적고 INR이 높고 항응고제를 먹으면 바늘 자리에서 피가 잘 멈추지 않는다. 그래서 시술 전에 의사가 확인해야 하고, 초음파팀은 이 줄을 보면 시술 전 점검에서 짚는다.</li>
<li><b>CBC</b> = complete blood count, <b>Hgb</b> = hemoglobin, <b>WBC</b> = white blood cell, <b>PLT</b> = platelets.</li></ol>`,
sono:`<p>초음파 유도 시술은 초음파사가 영상과 기구를 준비하고 시술자는 의사입니다. 혈액검사 수치의 기준값과 시술 가능 여부는 기관 지침과 의사가 정합니다.</p>`,
quiz:[
 {q:`thrombocytopenia는?`, o:[`혈소판 증가`,`혈소판 감소`,`적혈구 감소`,`혈전`], a:1, e:`thromb/o + -cyte + -penia.`},
 {q:`-poiesis의 뜻은?`, o:[`부숨`,`멈춤`,`만듦`,`흐름`], a:2, e:`hematopoiesis = 혈액 세포를 만듦.`},
 {q:`적혈구가 깨지는 것은?`, o:[`hemostasis`,`hemolysis`,`hematoma`,`hemoptysis`], a:1, e:`-lysis = 부숨, 분해.`},
 {q:`leukocytosis가 흔히 뜻하는 것은?`, o:[`출혈`,`감염이나 염증`,`탈수`,`빈혈`], a:1, e:`백혈구 증가는 감염·염증 때 흔하다.`},
 {q:`anticoagulant는?`, o:[`지혈제`,`항응고제`,`항생제`,`진통제`], a:1, e:`anti- + coagul/o: 피가 굳는 것을 막는 약.`}
],
terms:[[`적혈구`,`erythrocyte (RBC)`,`erythr/o + -cyte`],[`백혈구`,`leukocyte (WBC)`,`leuk/o + -cyte`],[`혈소판`,`thrombocyte, platelet (PLT)`,`thromb/o + -cyte`],[`빈혈`,`anemia`,`an- + -emia`],[`백혈구 증가`,`leukocytosis`,`leuk/o + -cytosis`],[`혈소판 감소`,`thrombocytopenia`,`thromb/o + -cyte + -penia`],[`범혈구 감소`,`pancytopenia`,`pan- + cyt/o + -penia`],[`용혈`,`hemolysis`,`hem/o + -lysis`],[`지혈`,`hemostasis`,`hem/o + -stasis`],[`조혈`,`hematopoiesis`,`hemat/o + -poiesis`],[`항응고제`,`anticoagulant`,`anti- + coagul/o`],[`혈구 수 검사`,`complete blood count (CBC)`,``]],
parts:[[`thromb/o`,`덩어리, 혈전`,`clot`,`thrombocyte`],[`coagul/o`,`응고`,`clotting`,`anticoagulant`],[`cyt/o`,`세포`,`cell`,`cytology`],[`-cyte`,`세포`,`cell`,`erythrocyte`],[`-cytosis`,`세포 증가`,`increase in cells`,`leukocytosis`],[`-penia`,`모자람`,`deficiency`,`thrombocytopenia`],[`-poiesis`,`만듦`,`formation`,`hematopoiesis`],[`-lysis`,`부숨, 분해`,`breakdown, destruction`,`hemolysis`],[`-stasis`,`멈춤, 머묾`,`stopping, controlling`,`hemostasis`],[`-philia`,`끌림, 증가`,`attraction`,`neutrophilia`],[`-globin`,`단백질`,`protein`,`hemoglobin`]],
check:[`바늘 시술 전 혈소판·INR 기준값과 항응고제 중단 시점은 기관 지침마다 다르고 의사가 정합니다 (확인 필요).`]
},
/* ---------------- 13 ---------------- */
{
id:`u13`, no:13, title:`림프와 면역: 목의 림프절`, en:`Lymphatic and Immune System`, topic:`Ch.14 Lymphatic and Immune System (Unit 4)`,
problem:{
 title:`"cervical lymphadenopathy"`,
 scene:`<div class="doc">Indication: neck swelling, fever. Hx: r/o <b>lymphoma</b>.<br>Findings: multiple enlarged <b>cervical lymph nodes</b>. Most are oval with a preserved echogenic fatty <b>hilum</b> (likely <b>reactive</b>). One 2.1 cm round hypoechoic node without hilum, level II right.<br>Abdomen: <b>splenomegaly</b>. Bilateral <b>axillary</b> and <b>inguinal</b> nodes not examined.<br>Impression: <b>cervical lymphadenopathy</b>.</div>
<p>실습생: "lymphadenopathy라면 림프샘이 병들었다는 거예요, 아니면 커졌다는 거예요?"</p>`,
 mission:`(1) lymphadenopathy와 lymphoma를 쪼개어 차이를 말하라. (2) cervical, axillary, inguinal은 몸의 어디인가? (3) "reactive"와 "hilum"은 이 보고서에서 무슨 뜻으로 쓰였나?`
},
guess:`힌트: lymph/o 림프, aden/o 샘, -pathy 질병. cervic/o는 목(그리고 자궁 목, 18단원).`,
tools:[
 [`림프·면역 어근`,`lymph/o, lymphaden/o, splen/o, thym/o, tonsill/o, immun/o.`],
 [`위치 어근`,`cervic/o, axill/o, inguin/o, submandibul/o.`],
 [`림프절 묘사 단어`,`hilum, cortex, reactive, round vs oval.`],
 [`면역 용어`,`antigen, antibody, immunocompromised.`]
],
steps:[
 {q:`lymph node를 lymph gland라고도 한다. 그럼 lymphadenopathy는 어떻게 조립되었을까?`,
  hint:`lymph/o + aden/o + -pathy.`,
  title:`림프절과 림프계 어근`,
  body:`<ul><li><b>lymph</b>: 조직 사이 액체가 림프관으로 모인 것. <span class="wp">lymph/o</span>.</li>
<li><b>lymph node</b>: 림프가 지나며 걸러지는 작은 콩 모양 기관. 옛 이름이 lymph gland라서 <span class="wp">lymphaden/o</span>(lymph/o + aden/o)로 쓴다.</li>
<li><b>lymphadenopathy</b>: 림프절 질환. 실제로는 "림프절이 커져 있다"는 뜻으로 가장 많이 쓴다. 원인(감염, 염증, 암)은 말하지 않는다.</li>
<li><b>lymphoma</b> = lymph/o + -oma: 림프 조직의 악성 종양(림프종).</li>
<li><b>lymphedema</b>: 림프가 고여 붓는 것.</li></ul>`},
 {q:`spleen, thymus, tonsils도 림프 기관이다. 각각 어근과 하는 일은?`,
  hint:`splen/o, thym/o, tonsill/o.`,
  title:`림프 기관`,
  body:`<ul><li><b>spleen</b> <span class="wp">splen/o</span>: LUQ에 있는 기관. 낡은 적혈구를 거르고 면역 세포를 담는다. splenomegaly 비장비대, splenectomy 비장 절제.</li>
<li><b>thymus</b> <span class="wp">thym/o</span>: 가슴 위쪽, T세포가 자라는 곳. 아이 때 크고 어른이 되면 줄어든다.</li>
<li><b>tonsils</b> <span class="wp">tonsill/o</span>: 목구멍의 편도. tonsillectomy(l 두 개 주의).</li>
<li><b>adenoids</b>: 코 뒤의 인두편도.</li></ul>`},
 {q:`cervical, axillary, inguinal, submandibular. 림프절이 모이는 곳의 위치 어근은?`,
  hint:`cervic/o 목, axill/o 겨드랑이, inguin/o 사타구니, sub- + mandibul/o 아래턱 아래.`,
  title:`림프절이 모이는 곳`,
  body:`<ul><li><span class="wp">cervic/o</span> 목: cervical lymph nodes. (자궁의 목, cervix에도 같은 어근을 쓴다.)</li>
<li><span class="wp">axill/o</span> 겨드랑이: axillary nodes, 유방 초음파에서 함께 본다.</li>
<li><span class="wp">inguin/o</span> 사타구니: inguinal nodes, inguinal hernia.</li>
<li><span class="wp">mandibul/o</span> 아래턱: submandibular nodes.</li>
<li><span class="wp">clavicul/o</span> 빗장뼈: supraclavicular nodes.</li></ul>
<p>목 림프절은 위치에 따라 level I~VI처럼 번호로 나눠 부르기도 합니다.</p>`},
 {q:`보고서의 "fatty hilum"과 "reactive"는 어떤 뜻일까?`,
  hint:`hilum = 장기에 혈관이 드나드는 오목한 입구. reactive = 무언가에 반응해 커진.`,
  title:`림프절 묘사 단어와 면역 용어`,
  body:`<ul><li><b>hilum (문)</b>: 혈관과 관이 장기에 드나드는 곳. 림프절에서는 가운데 밝은(echogenic) 지방으로 보이는 경우가 많다. 신장, 폐, 비장에도 hilum이 있다.</li>
<li><b>cortex</b>: 바깥 겉질. 림프절 겉질이 두꺼워졌는지 본다.</li>
<li><b>reactive</b>: 감염이나 염증에 "반응해서" 커진. 흔히 양성 변화를 가리킨다.</li>
<li>모양: <b>oval</b>(타원)과 hilum 보존은 흔히 양성 쪽, <b>round</b>(둥근)와 hilum 소실은 더 의심스러운 쪽 소견으로 본다. 판단은 판독의가 한다.</li></ul>
<p>면역 용어: <b>immun/o</b>, <b>antigen</b>(항원), <b>antibody</b>(항체), <b>immunocompromised</b>(면역 저하), <b>autoimmune</b>(자가면역, auto- 자기).</p>`}
],
solve:`<ol><li><b>lymphadenopathy</b> = lymph/o + aden/o + -pathy: 림프절 질환, 보통 "림프절이 커져 있다"는 묘사. 원인은 말하지 않는다. <b>lymphoma</b> = lymph/o + -oma: 림프 조직의 악성 종양. 하나는 소견, 하나는 진단명이다.</li>
<li><b>cervical</b> = 목, <b>axillary</b> = 겨드랑이, <b>inguinal</b> = 사타구니.</li>
<li><b>hilum</b> = 림프절 가운데 혈관이 드나드는 곳, 여기서는 밝은 지방으로 보존돼 있다. <b>reactive</b> = 감염·염증에 반응해 커진 것으로 보인다는 뜻. 다만 hilum이 없는 둥근 2.1 cm 림프절 하나는 따로 언급됐다.</li></ol>`,
sono:`<p>림프절은 크기만 재지 않고 모양(둥근지 타원인지), hilum, 겉질 두께, 혈류 모양을 함께 기록합니다. 위치를 정확히 적어야 다음 검사나 조직검사 때 같은 림프절을 다시 찾을 수 있습니다.</p>`,
quiz:[
 {q:`lymphadenopathy가 보통 묘사하는 것은?`, o:[`림프종`,`림프절이 커짐`,`림프관 막힘`,`비장 비대`], a:1, e:`원인을 말하지 않는 묘사 용어다.`},
 {q:`axillary의 뜻은?`, o:[`목의`,`겨드랑이의`,`사타구니의`,`턱의`], a:1, e:`axill/o = 겨드랑이.`},
 {q:`hilum은?`, o:[`장기의 겉질`,`혈관이 드나드는 오목한 입구`,`림프절의 피막`,`악성 소견`], a:1, e:`신장, 폐, 비장, 림프절에 있다.`},
 {q:`편도 절제술의 바른 철자는?`, o:[`tonsilectomy`,`tonsillectomy`,`tonsilitomy`,`tonsillotomy`], a:1, e:`tonsill/o: l이 두 개.`},
 {q:`cervic/o가 뜻하지 않는 것은?`, o:[`목`,`자궁경부`,`겨드랑이`,`목뼈 부위 (cervical spine)`], a:2, e:`cervic/o = 목(목뼈 부위 포함), 그리고 자궁의 목(cervix). 겨드랑이는 axill/o.`}
],
terms:[[`림프절`,`lymph node`,`lymphaden/o`],[`림프절병증`,`lymphadenopathy`,`lymph/o + aden/o + -pathy`],[`림프종`,`lymphoma`,`lymph/o + -oma`],[`림프부종`,`lymphedema`,`lymph/o + edema`],[`비장 절제`,`splenectomy`,`splen/o + -ectomy`],[`편도 절제`,`tonsillectomy`,`tonsill/o + -ectomy`],[`경부의 / 액와의 / 서혜부의`,`cervical / axillary / inguinal`,``],[`문`,`hilum`,``],[`반응성`,`reactive`,``],[`면역 저하`,`immunocompromised`,`immun/o`],[`자가면역`,`autoimmune`,`auto- + immun/o`]],
parts:[[`lymph/o`,`림프`,`lymph`,`lymphoma`],[`lymphaden/o`,`림프절`,`lymph node`,`lymphadenopathy`],[`splen/o`,`비장`,`spleen`,`splenomegaly`],[`thym/o`,`가슴샘`,`thymus`,`thymoma`],[`tonsill/o`,`편도`,`tonsils`,`tonsillectomy`],[`immun/o`,`면역`,`immune, protection`,`immunology`],[`cervic/o`,`목 / 자궁경부`,`neck / cervix`,`cervical`],[`axill/o`,`겨드랑이`,`armpit`,`axillary`],[`mandibul/o`,`아래턱`,`lower jaw`,`submandibular`],[`clavicul/o`,`빗장뼈`,`collarbone`,`supraclavicular`],[`auto-`,`자기`,`self`,`autoimmune`]],
check:[`림프절의 양성·악성 감별 기준(크기, 모양 비율, 혈류)과 비장 크기 기준은 교재마다 다릅니다 (확인 필요).`]
},
/* ---------------- 14 ---------------- */
{
id:`u14`, no:14, title:`심장과 혈관`, en:`Cardiovascular System`, topic:`Ch.11 Cardiovascular System (Unit 4)`,
problem:{
 title:`심장초음파 오더와 혈관 오더가 한 장씩`,
 scene:`<div class="doc"><b>#1 Echocardiogram (TTE)</b>. Hx: <b>MR</b>, <b>AS</b>. Sx: <b>dyspnea</b>, <b>tachycardia</b>. R/O <b>pericardial effusion</b>. Prior <b>EF</b> 45%.</div>
<div class="doc"><b>#2 LLE venous duplex</b>, r/o <b>DVT</b>. Also <b>AAA</b> screening. PMH: <b>atherosclerosis</b>, <b>HTN</b>, s/p <b>CABG</b>.</div>
<p>심장초음파사(echocardiographer)와 혈관 초음파사(vascular sonographer)는 다른 전공이지만, 두 오더의 약어는 모두 읽을 줄 알아야 합니다.</p>`,
 mission:`(1) 오더 #1의 MR, AS, EF, pericardial effusion을 풀어 쓰라. (2) 오더 #2의 LLE, DVT, AAA, CABG, HTN을 풀어 쓰라. (3) atherosclerosis를 쪼개어 뜻을 말하라.`
},
guess:`힌트: 심장 판막의 이름(mitral, aortic)과 "새다(regurgitation), 좁다(stenosis)"가 약어 두 글자에 들어 있습니다. ather/o는 죽 같은 기름 덩어리.`,
tools:[
 [`심장 어근`,`cardi/o, atri/o, ventricul/o, valv/o, valvul/o, coron/o.`],
 [`심장 벽과 막`,`endocardium, myocardium, pericardium.`],
 [`혈관 어근`,`angi/o, vas/o, vascul/o, arteri/o, phleb/o, ven/o, aort/o.`],
 [`혈관 병`,`ather/o, scler/o, aneurysm, thrombosis, embolism, stenosis, regurgitation.`]
],
steps:[
 {q:`심장의 방 네 개와 판막 네 개의 이름은?`,
  hint:`right/left atrium, right/left ventricle. tricuspid, pulmonary, mitral, aortic.`,
  title:`심장의 방과 판막`,
  body:`<ul><li>방: <b>atrium</b>(심방, 위, 받는 방) <span class="wp">atri/o</span>, <b>ventricle</b>(심실, 아래, 내보내는 방) <span class="wp">ventricul/o</span>. 오른쪽·왼쪽에 하나씩.</li>
<li>판막 <span class="wp">valv/o</span>, <span class="wp">valvul/o</span>: <b>tricuspid</b>(삼첨판, tri- 셋 + cusp 끝), <b>pulmonary</b>(폐동맥판), <b>mitral</b>(승모판, 주교의 모자 mitre 모양), <b>aortic</b>(대동맥판).</li>
<li>판막 이상 두 가지: <b>stenosis</b> 협착(잘 안 열림), <b>regurgitation (insufficiency)</b> 역류(잘 안 닫혀 피가 거꾸로 샘).</li></ul>
<p>그래서 <b>MR</b> = mitral regurgitation 승모판 역류, <b>AS</b> = aortic stenosis 대동맥판 협착.</p>`},
 {q:`endocardium, myocardium, pericardium은 각각 심장의 어느 층일까? pericardial effusion은 어디에 고인 액체일까?`,
  hint:`endo- 안, my/o 근육, peri- 둘레.`,
  title:`심장 벽과 기능 용어`,
  body:`<ul><li><b>endocardium</b> 심내막(안쪽 막), <b>myocardium</b> 심근(근육 층), <b>pericardium</b> 심낭(심장을 싸는 주머니).</li>
<li><b>pericardial effusion</b>: 심낭 안에 액체가 고임. 심장 둘레의 까만(anechoic) 띠로 보인다. 많아서 심장을 누르면 tamponade(심장눌림증).</li>
<li><b>EF</b> (ejection fraction): 박출률, 한 번 수축할 때 좌심실 피 중 내보내는 비율(%).</li>
<li><b>-cardia</b> 심장 상태: tachycardia, bradycardia. <b>cardiomegaly</b> 심장비대, <b>cardiomyopathy</b> 심근병증.</li>
<li><b>-pnea</b> 숨: dyspnea 호흡 곤란 (15단원).</li></ul>
<p>TTE = transthoracic echocardiogram(가슴 위에서 하는 심장초음파), TEE = transesophageal(식도를 통한).</p>`},
 {q:`artery와 vein의 어근은? phlebitis와 arteritis는 무엇이 다를까?`,
  hint:`arteri/o 동맥, phleb/o·ven/o 정맥, angi/o·vas/o 혈관.`,
  title:`혈관 어근`,
  body:`<ul><li>혈관 일반: <span class="wp">angi/o</span>(angiography), <span class="wp">vas/o</span>(vasoconstriction 혈관 수축), <span class="wp">vascul/o</span>(vascular).</li>
<li>동맥 <b>artery</b>: <span class="wp">arteri/o</span>. 심장에서 나가는 혈관. arteriole 세동맥.</li>
<li>정맥 <b>vein</b>: <span class="wp">phleb/o</span>, <span class="wp">ven/o</span>. 심장으로 돌아오는 혈관. phlebitis 정맥염, venous 정맥의.</li>
<li>대동맥 <span class="wp">aort/o</span>, 관상동맥 <span class="wp">coron/o</span>(심장을 왕관처럼 두름).</li></ul>
<p>방향: 다리 정맥 초음파는 피부에서 가까운 표재 정맥(superficial)과 근육 사이 깊은 정맥(deep)을 나눠 봅니다. DVT의 D가 deep입니다.</p>`},
 {q:`DVT, AAA, atherosclerosis, CABG를 쪼개 보자. 덩어리가 생기는 병과 혈관이 부푸는 병은 무엇일까?`,
  hint:`thromb/o 혈전, aneurysm 부풂, ather/o 죽 덩어리 + scler/o 굳음.`,
  title:`혈관 병과 약어`,
  body:`<ul><li><b>DVT</b> = deep vein thrombosis: 깊은 정맥에 혈전(thrombus)이 생김. 떨어져 폐로 가면 <b>PE</b>(pulmonary embolism, 폐색전증).</li>
<li><b>thrombus</b> 그 자리에서 생긴 덩어리, <b>embolus</b> 떠돌다가 막는 덩어리.</li>
<li><b>aneurysm</b>: 혈관 벽이 약해져 부풀어 오름. <b>AAA</b> = abdominal aortic aneurysm 복부 대동맥류.</li>
<li><b>atherosclerosis</b> = ather/o(죽 같은 기름 덩어리, plaque) + scler/o(굳음) + -osis: 동맥 벽에 기름 덩어리가 쌓여 굳고 좁아짐.</li>
<li><b>CABG</b> = coronary artery bypass graft: 관상동맥 우회술. <b>HTN</b> = hypertension 고혈압. <b>MI</b> = myocardial infarction 심근경색(infarct 조직이 죽음).</li>
<li><b>duplex</b>: 회색 영상과 도플러를 함께 쓰는 혈관 검사. <b>LLE</b> = left lower extremity 왼쪽 다리.</li></ul>`}
],
solve:`<ol><li><b>MR</b> = mitral regurgitation 승모판 역류, <b>AS</b> = aortic stenosis 대동맥판 협착, <b>EF</b> = ejection fraction 박출률(이전 45%), <b>pericardial effusion</b> = 심낭 안에 액체가 고임(있는지 확인).</li>
<li><b>LLE</b> = left lower extremity 왼쪽 다리, <b>DVT</b> = deep vein thrombosis 심부정맥 혈전, <b>AAA</b> = abdominal aortic aneurysm 복부 대동맥류, <b>CABG</b> = coronary artery bypass graft 관상동맥 우회술, <b>HTN</b> = hypertension 고혈압.</li>
<li><b>atherosclerosis</b> = ather/o + scler/o + -osis: 동맥 벽에 기름 덩어리(plaque)가 쌓여 굳고 좁아지는 병. 관상동맥에 생기면 우회술(CABG)까지 갈 수 있다.</li></ol>`,
sono:`<p>ARDMS 자격도 분야별로 나뉩니다. 복부·산부인과는 RDMS, 심장은 RDCS, 혈관은 RVT. 어느 분야로 가든 이 단원의 약어는 매일 씁니다.</p>`,
quiz:[
 {q:`판막이 잘 닫히지 않아 피가 거꾸로 새는 것은?`, o:[`stenosis`,`regurgitation`,`aneurysm`,`embolism`], a:1, e:`regurgitation(insufficiency). stenosis는 잘 안 열림.`},
 {q:`정맥의 어근은?`, o:[`arteri/o`,`phleb/o`,`aort/o`,`coron/o`], a:1, e:`phleb/o, ven/o = vein.`},
 {q:`AAA는?`, o:[`acute aortic attack`,`abdominal aortic aneurysm`,`atrial arrhythmia`,`aortic artery atherosclerosis`], a:1, e:`복부 대동맥류.`},
 {q:`심장을 싸는 주머니는?`, o:[`endocardium`,`myocardium`,`pericardium`,`epicardium`], a:2, e:`peri- = 둘레.`},
 {q:`떠돌다가 혈관을 막는 덩어리는?`, o:[`thrombus`,`embolus`,`plaque`,`aneurysm`], a:1, e:`embolus. thrombus는 그 자리에서 생긴 혈전.`}
],
terms:[[`심방 / 심실`,`atrium / ventricle`,`atri/o / ventricul/o`],[`승모판 역류`,`mitral regurgitation (MR)`,``],[`대동맥판 협착`,`aortic stenosis (AS)`,``],[`심낭 삼출`,`pericardial effusion`,`peri- + cardi/o`],[`박출률`,`ejection fraction (EF)`,``],[`심부정맥 혈전증`,`deep vein thrombosis (DVT)`,`thromb/o + -osis`],[`폐색전증`,`pulmonary embolism (PE)`,``],[`복부 대동맥류`,`abdominal aortic aneurysm (AAA)`,``],[`죽상경화증`,`atherosclerosis`,`ather/o + scler/o + -osis`],[`관상동맥 우회술`,`CABG`,``],[`고혈압`,`hypertension (HTN)`,`hyper- + tension`],[`경흉부 심장초음파`,`transthoracic echocardiogram (TTE)`,`trans- + thorac/o`]],
parts:[[`atri/o`,`심방`,`atrium`,`atrial`],[`valv/o, valvul/o`,`판막`,`valve`,`valvuloplasty`],[`coron/o`,`관상 (심장)`,`heart, crown`,`coronary`],[`angi/o`,`혈관`,`vessel`,`angiography`],[`vas/o`,`혈관 / 정관`,`vessel / vas deferens`,`vasoconstriction`],[`vascul/o`,`혈관`,`blood vessel`,`vascular`],[`arteri/o`,`동맥`,`artery`,`arteriole`],[`phleb/o, ven/o`,`정맥`,`vein`,`phlebitis`],[`aort/o`,`대동맥`,`aorta`,`aortic`],[`ather/o`,`죽 같은 기름 덩어리`,`yellowish plaque`,`atherosclerosis`],[`embol/o`,`색전, 막는 덩어리`,`plug`,`embolism`],[`sphygm/o`,`맥박`,`pulse`,`sphygmomanometer`],[`-cardia`,`심장 상태`,`heart condition`,`tachycardia`],[`tri-`,`셋`,`three`,`tricuspid`],[`my/o`,`근육`,`muscle`,`myocardium`]],
check:[`심장초음파의 EF 정상 범위와 혈관 협착 판정 기준(도플러 속도 등)은 학회 지침 판본마다 다릅니다 (확인 필요).`]
},
/* ---------------- 15 ---------------- */
{
id:`u15`, no:15, title:`호흡기: 흉수와 흉강천자`, en:`Respiratory System`, topic:`Ch.12 Respiratory System (Unit 4)`,
problem:{
 title:`ICU 침대 옆 초음파`,
 scene:`<div class="doc">Pt: <b>SOB</b>, <b>tachypnea</b>, <b>COPD</b> Hx.<br>Bedside US: large right <b>pleural effusion</b> with compressive <b>atelectasis</b> of the right lower <b>lobe</b>. Mark site for US-guided <b>thoracentesis</b>.<br>Left: absent lung sliding at the anterior chest → r/o <b>pneumothorax</b>.</div>
<p>중환자실 의사가 바늘을 준비하며 묻습니다. "<b>diaphragm</b>이 어디 있는지 표시해 줘요. 그 아래로 찌르면 안 되니까."</p>`,
 mission:`(1) pleural effusion, atelectasis, pneumothorax, thoracentesis를 쪼개어 뜻을 말하라. (2) SOB, tachypnea, COPD를 풀어 쓰라. (3) 흉강천자 전에 왜 횡격막 위치가 중요할까?`
},
guess:`힌트: pleur/o는 폐를 싸는 막, pneum/o는 공기·폐, thorac/o는 가슴, atel-은 불완전, -ectasis는 늘어남.`,
tools:[
 [`호흡기 어근`,`nas/o, rhin/o, pharyng/o, laryng/o, trache/o, bronch/o, pulmon/o, pneum/o.`],
 [`가슴과 막`,`thorac/o, pleur/o, phren/o.`],
 [`숨 접미사`,`-pnea, -ptysis, -thorax.`],
 [`호흡기 약어`,`SOB, COPD, CXR, URI.`]
],
steps:[
 {q:`공기가 코에서 폐 끝까지 가는 길을 어근으로 적어 보자.`,
  hint:`코 → 인두 → 후두 → 기관 → 기관지 → 세기관지 → 폐포.`,
  title:`기도의 길`,
  body:`<p class="f">nas/o, rhin/o (코) → pharyng/o (인두) → laryng/o (후두) → trache/o (기관) → bronch/o (기관지) → bronchiol/o (세기관지) → alveol/o (폐포)</p>
<ul><li>폐: <span class="wp">pulmon/o</span>(pulmonary), <span class="wp">pneum/o</span>, <span class="wp">pneumon/o</span>(공기, 폐). pneumonia 폐렴.</li>
<li>폐는 <b>lobe</b>(엽)로 나뉜다: 오른쪽 3개, 왼쪽 2개. lobectomy 폐엽 절제.</li>
<li>rhinitis 비염, laryngitis 후두염, tracheostomy 기관절개(3단원), bronchitis 기관지염.</li></ul>`},
 {q:`pleura는 무엇이고, pleural effusion과 pneumothorax는 그 사이에 무엇이 들어간 것일까?`,
  hint:`pleura = 폐와 가슴벽을 싸는 두 겹 막. 그 사이 공간에 액체 또는 공기.`,
  title:`흉막과 -thorax`,
  body:`<p><b>pleura (흉막)</b> <span class="wp">pleur/o</span>: 폐 표면(visceral)과 가슴벽 안쪽(parietal)을 덮는 두 겹 막. 그 사이가 pleural space.</p>
<ul><li><b>pleural effusion</b>: 흉막 사이에 액체가 고임(흉수). 초음파에서 횡격막 위 까만 액체로 보인다.</li>
<li><b>-thorax</b> = 가슴(흉강) 안의 무엇: <b>pneumothorax</b> 기흉(공기), <b>hemothorax</b> 혈흉(피), <b>pyothorax</b> = empyema 농흉(고름, py/o).</li>
<li><b>lung sliding</b>: 숨쉴 때 두 겹 흉막이 미끄러지는 움직임. 사이에 공기가 끼면 이 움직임이 보이지 않을 수 있다.</li></ul>`},
 {q:`atelectasis는 왜 "불완전 + 늘어남"일까? -pnea가 붙는 말들은?`,
  hint:`폐가 다 펴지지 못한 상태.`,
  title:`atelectasis와 숨 용어`,
  body:`<ul><li><b>atelectasis</b> = atel-(불완전) + -ectasis(늘어남, 펴짐): 폐가 다 펴지지 못하고 쪼그라든 상태. 큰 흉수가 폐를 누르면 compressive atelectasis.</li>
<li><b>-pnea</b> 숨: apnea 무호흡, dyspnea 호흡 곤란, tachypnea 빠른 호흡, orthopnea 누우면 숨참(orth/o 곧은).</li>
<li><b>-ptysis</b> 뱉음: hemoptysis 객혈.</li>
<li><b>-oxia</b> 산소: hypoxia 저산소.</li></ul>`},
 {q:`thoracentesis는 어떻게 조립되었고, phren/o는 무엇일까? 호흡기 약어도 정리하자.`,
  hint:`thorac/o + -centesis. phren/o = 횡격막(그리고 마음).`,
  title:`흉강천자와 약어`,
  body:`<ul><li><b>thoracentesis</b> = thorac/o + -centesis: 흉강에 바늘을 넣어 흉수를 빼는 시술. (thoracocentesis라고도 한다.)</li>
<li><b>diaphragm (횡격막)</b> <span class="wp">phren/o</span>: 가슴과 배를 나누는 근육. 그 아래에는 간(오른쪽)과 비장(왼쪽)이 있어 바늘이 내려가면 안 된다. phrenic nerve 횡격막 신경.</li></ul>
<div class="tbl"><table><tr><th>약어</th><th>원말</th></tr>
<tr><td>SOB</td><td>shortness of breath 숨참</td></tr>
<tr><td>COPD</td><td>chronic obstructive pulmonary disease 만성 폐쇄성 폐질환</td></tr>
<tr><td>CXR</td><td>chest x-ray 흉부 엑스레이</td></tr>
<tr><td>URI</td><td>upper respiratory infection 상기도 감염</td></tr>
<tr><td>PE</td><td>pulmonary embolism 폐색전증 (14단원)</td></tr></table></div>`}
],
solve:`<ol><li><b>pleural effusion</b> = 흉막 사이에 액체가 고임. <b>atelectasis</b> = atel- + -ectasis, 폐가 다 펴지지 못함(여기서는 흉수가 눌러서). <b>pneumothorax</b> = pneum/o + -thorax, 흉막 사이에 공기가 들어감. <b>thoracentesis</b> = thorac/o + -centesis, 흉수를 빼는 흉강천자.</li>
<li><b>SOB</b> = shortness of breath, <b>tachypnea</b> = 빠른 호흡, <b>COPD</b> = chronic obstructive pulmonary disease.</li>
<li>횡격막(phren/o) 아래에는 간과 비장이 있다. 바늘이 횡격막 아래로 가면 이 장기를 다칠 수 있어서, 초음파로 횡격막과 액체 위치를 표시해 둔다.</li></ol>`,
sono:`<p>폐는 공기 때문에 초음파로 속을 보기 어렵지만, 흉수와 흉막 움직임은 잘 보입니다. 그래서 응급실과 중환자실에서 침대 옆 초음파(point-of-care US)가 많이 쓰입니다.</p>`,
quiz:[
 {q:`흉막 사이에 공기가 들어간 것은?`, o:[`hemothorax`,`pneumothorax`,`pyothorax`,`atelectasis`], a:1, e:`pneum/o = 공기.`},
 {q:`횡격막의 어근은?`, o:[`pleur/o`,`phren/o`,`thorac/o`,`pharyng/o`], a:1, e:`phren/o = diaphragm.`},
 {q:`dyspnea는?`, o:[`무호흡`,`빠른 호흡`,`호흡 곤란`,`객혈`], a:2, e:`dys- + -pnea.`},
 {q:`폐가 다 펴지지 못하고 쪼그라든 상태는?`, o:[`emphysema`,`atelectasis`,`bronchiectasis`,`pneumonia`], a:1, e:`atel-(불완전) + -ectasis.`},
 {q:`COPD의 O는?`, o:[`oxygen`,`obstructive`,`oral`,`organic`], a:1, e:`chronic obstructive pulmonary disease.`}
],
terms:[[`흉수`,`pleural effusion`,`pleur/o + -al`],[`기흉`,`pneumothorax`,`pneum/o + -thorax`],[`혈흉`,`hemothorax`,`hem/o + -thorax`],[`농흉`,`empyema (pyothorax)`,`py/o + -thorax`],[`무기폐`,`atelectasis`,`atel- + -ectasis`],[`흉강천자`,`thoracentesis`,`thorac/o + -centesis`],[`횡격막`,`diaphragm`,`phren/o`],[`폐엽`,`lobe`,`lob/o`],[`호흡 곤란 / 빠른 호흡`,`dyspnea / tachypnea`,`-pnea`],[`객혈`,`hemoptysis`,`hem/o + -ptysis`],[`숨참`,`shortness of breath (SOB)`,``],[`만성 폐쇄성 폐질환`,`COPD`,``]],
parts:[[`nas/o, rhin/o`,`코`,`nose`,`rhinitis`],[`pharyng/o`,`인두`,`pharynx`,`pharyngitis`],[`laryng/o`,`후두`,`larynx, voice box`,`laryngitis`],[`trache/o`,`기관`,`trachea`,`tracheostomy`],[`bronch/o`,`기관지`,`bronchus`,`bronchitis`],[`alveol/o`,`폐포`,`alveolus`,`alveolar`],[`pulmon/o`,`폐`,`lung`,`pulmonary`],[`pneum/o, pneumon/o`,`공기, 폐`,`air, lung`,`pneumothorax`],[`pleur/o`,`흉막`,`pleura`,`pleural`],[`thorac/o`,`가슴`,`chest`,`thoracentesis`],[`phren/o`,`횡격막`,`diaphragm`,`phrenic`],[`lob/o`,`엽`,`lobe`,`lobectomy`],[`py/o`,`고름`,`pus`,`pyothorax`],[`-pnea`,`숨`,`breathing`,`dyspnea`],[`-ptysis`,`뱉음`,`spitting`,`hemoptysis`],[`-thorax`,`가슴, 흉강`,`chest, pleural cavity`,`pneumothorax`],[`atel-`,`불완전`,`incomplete`,`atelectasis`],[`orth/o`,`곧은`,`straight`,`orthopnea`]],
check:[`폐 초음파에서 lung sliding이 보이지 않는 것은 기흉 말고도 원인이 여럿이라 판정은 판독의가 합니다 (확인 필요).`]
}
);
