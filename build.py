import io
R=lambda p:open('src/'+p,encoding='utf8').read()
head=R('head.html').replace('<title>','<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2214%22%20fill%3D%22%23C8102E%22/%3E%3Crect%20x%3D%2212%22%20y%3D%2236%22%20width%3D%229%22%20height%3D%2216%22%20rx%3D%222%22%20fill%3D%22%23fff%22/%3E%3Crect%20x%3D%2227.5%22%20y%3D%2227%22%20width%3D%229%22%20height%3D%2225%22%20rx%3D%222%22%20fill%3D%22%23fff%22/%3E%3Crect%20x%3D%2243%22%20y%3D%2216%22%20width%3D%229%22%20height%3D%2236%22%20rx%3D%222%22%20fill%3D%22%23fff%22/%3E%3Cpath%20d%3D%22M12%2026%20L30%2017%20L40%2021%20L53%209%22%20fill%3D%22none%22%20stroke%3D%22%23F4CD00%22%20stroke-width%3D%224%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22/%3E%3Ccircle%20cx%3D%2253%22%20cy%3D%229%22%20r%3D%224%22%20fill%3D%22%23F4CD00%22/%3E%3C/svg%3E">\n<link rel="apple-touch-icon" href="apple-touch-icon.png">\n<meta name="theme-color" content="#C8102E">\n<title>',1).replace('</style>\n</head>',R('extra.css')+'\n</style>\n</head>')
logo=R('logo.txt'); masc=R('mascot.txt')
body=f'''<body>
<header class="band">
  <div class="wrap">
    <div class="logochip"><img alt="คณะเภสัชศาสตร์ มหาวิทยาลัยธรรมศาสตร์" src="{logo}"></div>
    <div class="titles">
      <div class="kicker">Data-Driven Health Promotion</div>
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
