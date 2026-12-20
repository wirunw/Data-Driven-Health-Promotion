import io
R=lambda p:open('src/'+p,encoding='utf8').read()
head=R('head.html').replace('</style>\n</head>',R('extra.css')+'\n</style>\n</head>')
logo=R('logo.txt'); masc=R('mascot.txt')
body=f'''<body>
<header class="band">
  <div class="wrap">
    <div class="logochip"><img alt="คณะเภสัชศาสตร์ มหาวิทยาลัยธรรมศาสตร์" src="{logo}"></div>
    <div class="titles">
      <div class="kicker">ThaiHealth Academy · Data-Driven Health Promotion</div>
      <h1>จากกองข้อมูล สู่การตัดสินใจ</h1>
      <p>สตูดิโอฝึกใช้ AI วิเคราะห์ข้อมูลงานสร้างเสริมสุขภาพ ทีละรอบ จนได้ข้อเสนอและสไลด์ 10 หน้า</p>
      <span class="casebadge" id="caseBadge"></span>
    </div>
    <button type="button" class="themebtn" id="themeBtn" aria-label="เปลี่ยนโหมดสี"></button>
    <img class="mascot" alt="อ.หมี" src="{masc}">
  </div>
</header>
<nav class="tabs" aria-label="ขั้นตอนของ workshop"><div class="wrap" id="tabbar"></div></nav>
<main><div class="wrap" id="app"></div></main>
<footer class="site"><div class="wrap">Workshop โดย ดร.ภก.วิรุณ เวชศิริ · คณะเภสัชศาสตร์ มหาวิทยาลัยธรรมศาสตร์ · ข้อมูลที่กรอกเก็บไว้ในเบราว์เซอร์เครื่องนี้เท่านั้น · ทุกเคสเป็นข้อมูลสมมติเพื่อการฝึก ไม่ได้มาจากพื้นที่จริง</div></footer>
<div id="pshow" hidden role="dialog" aria-label="นำเสนอสไลด์"><div id="pstage"></div><div class="bar"><button type="button" id="pPrev" aria-label="สไลด์ก่อนหน้า">←</button><span id="pN"></span><span class="rot">หมุนจอเป็นแนวนอนเพื่อดูชัดขึ้น</span><button type="button" id="pNext" aria-label="สไลด์ถัดไป">→</button><button type="button" id="pClose">ปิด (Esc)</button></div></div>
'''
js=R('gate.html')+'''<script>
(function(){
  const MASCOT_SRC=document.querySelector('.mascot').src;
  const $=s=>document.querySelector(s);
  const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const SK='ddhp-studio-v1', TK='ddhp-studio-theme';
'''+R('cases.js')+R('rounds.js')+R('examples.js')+R('engine.js')+R('intro.js')+R('deck.js')+'''
})();
</script>
</body>
</html>
'''
open('index.html','w',encoding='utf8').write(head+body+js)
print('ok', len(head+body+js))
