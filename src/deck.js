  const CRIT=[['fit','ตรงกับคำถามของเรา','ตอบสิ่งที่ถาม และใช้บริบทของเคส'],['trust','ตัวเลขมาจากข้อมูลจริง','มี n กำกับ ตรงกับที่ทีมนับซ้ำ ไม่แต่งเพิ่ม'],['use','ใช้ต่อได้จริง','ใช้ในรอบถัดไปได้โดยไม่ต้องแก้มาก']];
  const LV=['','ยังไม่ดี','พอใช้','ดี'];

  // ---------- team slides ----------
  const lines=t=>String(t||'').split(/\r?\n/).map(x=>x.replace(/^[-•*]\s+|^\d+[.)]\s+/,'').trim()).filter(Boolean);
  function deck(){
    const B=(x,y,w,h,label,k,opt)=>Object.assign({x,y,w,h,label,text:typeof k==='function'?k():v(k)},opt||{});
    const keeps=ROUNDS.map(r=>S.keep[r.n]?'รอบ '+r.n+' '+r.short+': '+S.keep[r.n].trim():'').filter(Boolean).join('\n');
    const rated=ROUNDS.filter(r=>r.steps);
    const ratingRows=(()=>{if(!rated.some(r=>(S.score[r.n]||[]).some(x=>x>0)))return null;return [['รอบ','ตรงคำถาม','ตัวเลขจริง','ใช้ต่อได้']].concat(rated.map(r=>{const sc=S.score[r.n]||[0,0,0];return [r.n+' '+r.short].concat([0,1,2].map(i=>LV[sc[i]]||'–'))}))})();
    const ratingSum=()=>{const c={1:0,2:0,3:0};rated.forEach(r=>(S.score[r.n]||[]).forEach(x=>{if(x)c[x]++}));const n=c[1]+c[2]+c[3];return n?'ดี '+c[3]+' · พอใช้ '+c[2]+' · ยังไม่ดี '+c[1]+' (จาก '+n+' ช่อง)':''};
    const usedFiles=()=>own()?v('own_files'):C()?names(C().raw):'';
    return [
      {cover:true,title:v('title')||v('decq')||'ชื่อเรื่องของทีม',sub:v('scqa_a'),meta:[v('name'),v('c_name')].filter(Boolean).join(' · ')},
      {title:'สถานการณ์ และคำถามที่เราตอบ',blocks:[B(4,17,44,35,'สถานการณ์','scqa_s',{empty:'กรอก S ในรอบที่ 7'}),B(50,17,46,35,'คำถามของเรา',()=>[v('q_final'),v('decq2')?'โจทย์รอง: '+v('decq2').replace(/\n/g,' · '):''].filter(Boolean).join('\n'),{s:'big'}),B(4,55,44,35,'ผู้ตัดสินใจ และทางเลือก','decider'),B(50,55,46,35,'ตัวชี้วัดหลัก และกฎการตัดสินใจ',()=>[v('indicator'),v('decrule')].filter(Boolean).join('\n'),{s:'navy'})]},
      {title:'ข้อมูลที่ใช้ และสิ่งที่ตัดออก',blocks:[B(4,17,44,30,'ไฟล์ที่ใช้',usedFiles,{s:'navy'}),B(50,17,46,30,'ตัดออกก่อนส่ง AI (สีแดง) และทำให้หยาบลง',()=>[v('redcols'),v('yellowcols')].filter(Boolean).join('\n'),{s:'red'}),B(4,50,44,40,'ปัญหาที่เจอในข้อมูล','dataissues',{list:1}),B(50,50,46,40,'บันทึกการทำความสะอาด','cleanlog',{list:1,s:'green'})]},
      {title:'ตัวเลขบอกอะไร',blocks:[B(4,17,58,73,'ตัวเลขสำคัญ (พร้อม n)','quantres',{list:1,s:'big'}),B(64,17,32,38,'สิ่งที่ตัวเลขชวนสงสัย','surprise',{s:'quote'}),B(64,57,32,33,'ใครหายไปจากข้อมูล','missing',{s:'red'})]},
      {title:'เสียงจากพื้นที่ และสาเหตุราก',blocks:[B(4,17,38,46,'ธีมหลัก','themes',{list:1}),B(44,17,52,46,'ผังก้างปลา: '+(v('fishhead')||'ปัญหาที่หัวปลา'),'fishbone',{list:1,s:'navy'}),B(4,66,92,24,'เสียงที่ยืนยัน','quotes',{s:'quote'})]},
      {title:'ข้อค้นพบ',blocks:[B(4,17,60,50,'ข้อค้นพบ 3 ข้อ','insights',{list:2,s:'big'}),B(4,69,60,21,'คำตอบของโจทย์รอง','subans',{empty:'ไม่มีโจทย์รอง'}),B(66,17,30,36,'ข้อความที่ขัดกับตัวเลข','contra',{s:'quote'}),B(66,55,30,35,'เทียบกับที่เราเดาไว้','guesscheck',{s:'green'})]},
      {title:'ทางเลือก และเกณฑ์ที่ใช้เลือก',blocks:[B(4,17,56,73,'ทางเลือกทั้งหมด และคะแนน /20','options',{list:1}),B(62,17,34,40,'เกณฑ์ให้คะแนน',()=>'ผลต่อปัญหา\nทำได้ใน 3–6 เดือน\nต้นทุน\nความเป็นธรรมต่อกลุ่มเปราะบาง',{list:1,s:'navy'}),B(62,59,34,31,'ทางเลือกที่ทีมคิดเองก่อน','myopts',{list:1})]},
      {title:'ข้อเสนอของเรา และวิธีวัดผล',blocks:[B(4,17,92,22,'ข้อเสนอ','choice',{s:'red'}),B(4,42,44,48,'ทำไมเลือกข้อนี้','why'),B(50,42,46,23,'ตัวชี้วัดนำ','kpi_lead',{list:1,s:'green'}),B(50,67,46,23,'ตัวชี้วัดตาม','kpi_lag',{list:1,s:'green'})]},
      {title:'สิ่งที่เราขอ และแผนต่อจากนี้',blocks:[B(4,17,42,46,'สิ่งที่ขอจากผู้ตัดสินใจ','ask',{list:1,s:'red'}),B(48,17,48,46,'แผนเก็บข้อมูลรอบหน้า','nextdata',{list:1}),B(4,66,92,24,'ความเสี่ยง และวิธีรับมือ','risk',{list:1})]},
      {title:'ข้อจำกัด และการใช้ AI',blocks:[B(4,17,44,34,'ข้อมูลบอกได้แค่ไหน','limits',{s:'quote'}),B(4,54,44,36,'เราใช้ AI ช่วยตรงไหน และตรวจอย่างไร','aiuse'),B(50,17,46,45,'คะแนนที่ทีมให้คำตอบของ AI · '+(ratingSum()||'รอบ 1–7'),()=>'',{rows:ratingRows,rt:1,empty:'ยังไม่ได้ให้คะแนนในขั้นที่ 3 ของแต่ละรอบ'}),B(50,65,46,25,'สิ่งที่ทีมเก็บ แก้ หรือทิ้ง','',{list:1,keepsText:1})]}
    ].map(sl=>{(sl.blocks||[]).forEach(b=>{if(b.keepsText)b.text=keeps});return sl});
  }
  function slideHTML(sl,i,N){
    if(sl.cover) return '<div class="tsw"><div class="tsl cv"><div class="k">Data-Driven Health Promotion · ThaiHealth Academy</div><h1>'+esc(sl.title)+'</h1><div class="ln"></div><p>'+(sl.sub?esc(sl.sub):'<span style="opacity:.6">ข้อเสนอของเราในหนึ่งประโยค</span>')+'</p><div class="mm">'+esc(sl.meta||'ชื่อกลุ่ม · เคส')+'</div><img alt="" src="'+MASCOT_SRC+'"></div></div>';
    const LVC={'ดี':'l3','พอใช้':'l2','ยังไม่ดี':'l1'};
    const body=b=>{if(b.rows) return '<table class="ft rt">'+b.rows.map((r,i)=>'<tr>'+r.map((c,k)=>i===0?'<th>'+esc(c)+'</th>':'<td'+(k?' class="lv '+(LVC[c]||'l0')+'"':'')+'>'+esc(c)+'</td>').join('')+'</tr>').join('')+'</table>'; if(b.rows===null&&b.rt) return '<span class="phx">'+b.empty+'</span>'; const L=lines(b.text); if(!L.length) return '<span class="phx">'+(b.empty||'ยังไม่ได้บันทึก')+'</span>'; if(b.list) return '<'+(b.list===2?'ol':'ul')+'>'+L.map(x=>'<li>'+esc(x)+'</li>').join('')+'</'+(b.list===2?'ol':'ul')+'>'; return esc(b.text)};
    return '<div class="tsw"><div class="tsl"><div class="th"><h2>'+esc(sl.title)+'</h2><span>'+esc(v('title')||'')+'</span></div>'+
      sl.blocks.map(b=>'<div class="bk '+(b.s||'')+'" style="left:'+b.x+'%;top:'+b.y+'%;width:'+b.w+'%;height:'+b.h+'%"><b>'+esc(b.label)+'</b><div class="tx" data-fit>'+body(b)+'</div></div>').join('')+
      '<div class="tf"><span>'+esc([v('name'),v('c_name')].filter(Boolean).join(' · ')||'ชื่อกลุ่ม')+'</span><span>'+(i+1)+' / '+N+'</span></div></div></div>';
  }
  function fit(root){root.querySelectorAll('[data-fit]').forEach(el=>{el.style.fontSize='';let n=0;let f=parseFloat(getComputedStyle(el).fontSize);while(el.scrollHeight>el.clientHeight+1&&n<14){f*=0.93;el.style.fontSize=f+'px';n++}})}
  function outlineText(){
    const D=deck(); let t='';
    D.forEach((sl,i)=>{ if(sl.cover){t+='สไลด์ 1 · หน้าปก\nชื่อเรื่อง: '+sl.title+'\nข้อเสนอในหนึ่งประโยค: '+(sl.sub||'[ต้องเติม]')+'\nทีม: '+(sl.meta||'[ต้องเติม]')+'\n\n';return}
      t+='สไลด์ '+(i+1)+' · '+sl.title+'\n'+sl.blocks.map(b=>'- '+b.label+': '+(b.rows?b.rows.slice(1).map(r=>r.join(' ')).join(' / '):(String(b.text||'').trim().replace(/\n/g,' / ')||'[ต้องเติม]'))).join('\n')+'\n\n'});
    return t.trim();
  }
  const P_SLIDE=()=>'บทบาทของ AI: คุณคือนักออกแบบสไลด์นำเสนอผลการวิเคราะห์ข้อมูลงานสร้างเสริมสุขภาพ ให้ผู้ตัดสินใจ\n\nงานที่ให้ทำ:\nสร้างสไลด์นำเสนอ 10 หน้า สำหรับ '+(v('c_who')||'ผู้ตัดสินใจ')+' จากเนื้อหาด้านล่าง ใช้เนื้อหาตามนี้เท่านั้น ห้ามเพิ่มตัวเลขหรือข้อมูลใหม่\n\n'+outlineText()+'\n\nรูปแบบคำตอบ: สไลด์ 16:9 ภาษาไทย หัวสไลด์เป็นประโยคข้อสรุปของหน้านั้น ข้อความต่อหน้าไม่เกิน 40 คำ หน้า 4 ทำเป็นกราฟจากตัวเลขที่ให้ หน้า 5 ทำเป็นผังก้างปลา หน้า 7 ทำเป็นตารางคะแนน โทนสีสุภาพ อ่านง่ายจากหลังห้อง ช่องที่เขียนว่า [ต้องเติม] ให้คงไว้ตามนั้น';

  function renderSlides(app){
    const D=deck(), N=D.length, miss=ROUNDS.filter(r=>!roundDone(r.n));
    app.innerHTML='<section class="panel">'+
      '<div class="card exportcard"><h2>สไลด์ของทีม</h2><p class="lead">สไลด์ 10 หน้านี้ประกอบจากข้อสรุปที่ทีมบันทึกไว้ทั้ง 8 รอบ ถ้าจะแก้ข้อความ ให้กลับไปแก้ในรอบนั้นแล้วกลับมาหน้านี้ นำเสนอ 2 นาที เน้นหน้า 1, 6, 8 และ 9</p>'+
      (miss.length?'<p class="note" style="margin:8px 0 0">รอบที่ยังกรอกไม่ครบ: '+miss.map(r=>'<button type="button" class="ghost" data-tab="'+RT(r.n)+'" style="padding:2px 8px;font-size:13px">'+r.n+' '+r.short+'</button>').join(' ')+'</p>':'')+
      '<div class="row" style="margin-top:12px"><button type="button" class="primary" id="present">นำเสนอแบบเต็มจอ</button><button type="button" class="primary" id="pptx">ส่งออกเป็น PowerPoint</button><button type="button" id="cpAll">คัดลอกเนื้อหาทั้งหมด</button><span class="copied" id="sMsg" role="status" hidden></span></div></div>'+
      '<p class="note phone-only" style="margin:0 2px 8px">บนมือถือ กดที่สไลด์เพื่อดูเต็มจอ แล้วหมุนเครื่องเป็นแนวนอน ปัดซ้ายขวาเพื่อเปลี่ยนหน้า</p><div class="slgrid" id="slgrid">'+D.map((s,i)=>slideHTML(s,i,N)).join('')+'</div>'+
      '<div class="step"><span>ทำต่อได้อีก</span>ให้ AI ช่วยแต่งสไลด์ให้สวยขึ้น</div>'+
      '<article class="prompt f"><header><span class="code">★</span><div class="ttl"><b>ให้ AI สร้างสไลด์ที่ตกแต่งแล้ว</b><span>วางใน Gemini แล้วเลือก Canvas หรือวางเป็นแหล่งข้อมูลใน Notebook แล้วสั่งสร้างสไลด์</span></div></header><div class="body"><div class="promptbox" id="pA"></div><div class="row"><button type="button" class="primary" id="cpA">คัดลอก prompt</button><span class="copied" id="fA" hidden></span></div></div></article>'+
      tip('สไลด์ที่ AI แต่งให้ ต้องอ่านทวนทุกหน้าก่อนขึ้นจอ ตัวเลขต้องตรงกับที่ทีมบันทึกไว้ และต้องไม่มีชื่อหรือข้อมูลที่ชี้ตัวคนได้')+'</section>';
    fit($('#slgrid'));
    $('#pA').textContent=P_SLIDE();
    const show=t=>{const m=$('#sMsg');m.textContent=t;m.hidden=false};
    app.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>go(+b.dataset.tab)));
    $('#cpAll').addEventListener('click',()=>copy(outlineText(),$('#sMsg'),$('#cpAll').closest('.card'),'คัดลอกเนื้อหาทั้ง 10 หน้าแล้ว'));
    $('#cpA').addEventListener('click',()=>copy(P_SLIDE(),$('#fA'),$('#cpA').closest('.body'),'คัดลอกแล้ว'));
    $('#present').addEventListener('click',()=>openShow(0));
    $('#pptx').addEventListener('click',()=>exportPPTX(show));
    app.querySelectorAll('#slgrid .tsw').forEach((el,i)=>{el.style.cursor='pointer';el.addEventListener('click',()=>openShow(i))});
    nav(app);
  }

  // ---------- take home ----------
  function renderHome(app){
    const chain=ROUNDS.map(r=>{const ins=[];(r.steps||[]).forEach(s=>keysOf(s).forEach(k=>{if(!k.startsWith('c_')&&PRODUCER[k]!==undefined&&PRODUCER[k]!==r.n){const t='รอบ '+PRODUCER[k];if(!ins.includes(t))ins.push(t)}}));ins.sort();
      return '<div class="chain"><div class="cn">'+r.n+'</div><div><b>'+r.short+'</b> <span class="note">'+r.ppdac+' · '+esc(r.tool)+'</span><p>'+esc(r.t)+'</p><div class="cio"><span><i>รับจาก</i>'+(ins.length?ins.join(' · '):(r.n===0?'เรื่องย่อของเคส':'เคสและรอบ 0'))+'</span><span><i>ได้ออกมา</i>'+esc(r.tag)+'</span></div></div></div>'}).join('');
    app.innerHTML='<section class="panel">'+
      '<div class="card"><h2>พาโซ่นี้กลับไปใช้กับงานของตัวเอง</h2><p class="lead">สิ่งที่ฝึกวันนี้คือโซ่ 8 ข้อ แต่ละข้อรับผลจากข้อก่อนหน้า ถ้ากลับไปทำงานจริง ให้เดินตามโซ่เดิม เปลี่ยนแค่ไฟล์และโจทย์</p>'+dikwStrip('')+'<div class="chains">'+chain+'</div></div>'+
      '<div class="card"><h3>สามทางที่จะใช้ต่อ</h3><div class="three"><div><h3>1 · ใช้หน้านี้กับงานของตัวเอง</h3><p>เลือก “ใช้กับงานของฉัน” ที่หน้าเริ่มต้น แล้วกรอกสถานการณ์และรายชื่อไฟล์ของหน่วยงาน prompt ทุกอันจะเปลี่ยนตามให้</p><button type="button" class="primary" id="goOwn">เริ่มโหมดงานของฉัน</button></div><div><h3>2 · เก็บชุดคำสั่งไว้ใช้เอง</h3><p>ดาวน์โหลด prompt ทั้ง 16 อันเป็นไฟล์ข้อความ ช่องที่ต้องเติมอยู่ในวงเล็บเหลี่ยม เอาไปวางใน Gemini หรือเก็บเป็น Gem ได้</p><button type="button" id="dlPack">ดาวน์โหลดชุดคำสั่ง (.txt)</button></div><div><h3>3 · การ์ดหนึ่งหน้า</h3><p>สรุปโซ่ 8 ข้อ คำถามที่ต้องถามในแต่ละข้อ และจุดตรวจ ใช้แปะข้างโต๊ะหรือแชร์ให้ทีม</p><button type="button" id="dlCard">ดาวน์โหลดการ์ด (.txt)</button></div></div><span class="copied" id="hMsg" role="status" hidden></span></div>'+
      tip('ข้อมูลจริงของหน่วยงานใช้กับบัญชี AI ส่วนตัวได้เฉพาะเมื่อตัดทุกอย่างที่ชี้ตัวคนออกแล้ว ถ้าข้อมูลสุขภาพรายบุคคล ให้สรุปเป็นตัวเลขรวมก่อน หรือใช้ระบบที่องค์กรอนุมัติ')+
      '</section>';
    const show=t=>{const m=$('#hMsg');m.textContent=t;m.hidden=false};
    $('#goOwn').addEventListener('click',()=>{if(S.cs!=='own'){S.cs='own';S.f={};S.keep={};S.score={};S.ai={};save()}go(START)});
    $('#dlPack').addEventListener('click',()=>{let t='ชุดคำสั่ง Data-Driven Health Promotion Studio\nดร.ภก.วิรุณ เวชศิริ · ThaiHealth Academy\nข้อความใน [ ] คือสิ่งที่ต้องเติมจากรอบก่อนหน้า\n\n';ROUNDS.forEach(r=>{t+='==============================\nรอบที่ '+r.n+' · '+r.short+' ('+r.tool+')\n==============================\n';if(r.pre)t+='ก่อนเปิด AI: '+r.pre.map(f=>f[1]).join(' · ')+'\n\n';(r.steps||[]).forEach((s,i)=>{t+='--- '+r.n+'.'+(i+1)+' '+s.h+'\nวิธีใช้: '+s.where+'\n\n'+templateText(s)+'\n\n'});t+='บันทึกของทีม: '+r.fields.map(f=>f[1]).join(' · ')+'\nตรวจเล็ก ๆ: '+r.chk+'\n\n'});saveBlob('ชุดคำสั่ง_DataStudio.txt',new Blob([t],{type:'text/plain;charset=utf-8'}),show,'ดาวน์โหลดชุดคำสั่งแล้ว')});
    $('#dlCard').addEventListener('click',()=>{let t='โซ่ 8 ข้อ จากกองข้อมูลสู่การตัดสินใจ\n\n';ROUNDS.forEach(r=>{t+=r.n+'. '+r.short+' — '+r.t+'\n   ได้ออกมา: '+r.tag+'\n   ตรวจ: '+r.chk+'\n\n'});t+='กติกา: ตัดคอลัมน์ที่ชี้ตัวคนก่อนแนบไฟล์ · ทุกตัวเลขมี n · นับซ้ำหนึ่งตัวทุกรอบ · คนตัดสิน AI ช่วยร่าง\n';saveBlob('การ์ดโซ่8ข้อ_DataStudio.txt',new Blob([t],{type:'text/plain;charset=utf-8'}),show,'ดาวน์โหลดการ์ดแล้ว')});
  }

  // ---------- present ----------
  let showI=0;
  function drawShow(){const D=deck();showI=Math.max(0,Math.min(D.length-1,showI));$('#pstage').innerHTML=slideHTML(D[showI],showI,D.length);$('#pN').textContent=(showI+1)+' / '+D.length;fit($('#pstage'))}
  function openShow(i){showI=i;$('#pshow').hidden=false;drawShow();try{if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>{})}catch(e){}}
  function closeShow(){$('#pshow').hidden=true;try{if(document.fullscreenElement)document.exitFullscreen()}catch(e){}}
  $('#pPrev').addEventListener('click',()=>{showI--;drawShow()}); $('#pNext').addEventListener('click',()=>{showI++;drawShow()}); $('#pClose').addEventListener('click',closeShow);
  $('#pstage').addEventListener('click',()=>{showI++;drawShow()});
  let tx=null; $('#pstage').addEventListener('touchstart',e=>{tx=e.touches[0].clientX},{passive:true});
  $('#pstage').addEventListener('touchend',e=>{if(tx===null)return;const dx=e.changedTouches[0].clientX-tx;tx=null;if(Math.abs(dx)>40){e.preventDefault();showI+=dx<0?1:-1;drawShow()}});
  document.addEventListener('keydown',e=>{if($('#pshow').hidden)return; if(e.key==='Escape')closeShow(); else if(e.key==='ArrowRight'||e.key==='PageDown'||e.key===' '){e.preventDefault();showI++;drawShow()} else if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();showI--;drawShow()}});
  window.addEventListener('resize',()=>{if(!$('#pshow').hidden)drawShow(); else if(tab===SL&&$('#slgrid'))fit($('#slgrid'))});

  // ---------- PowerPoint ----------
  async function exportPPTX(show){
    if(!window.PptxGenJS){show('โหลดเครื่องมือสร้าง PowerPoint ไม่สำเร็จ ตรวจอินเทอร์เน็ตแล้วรีเฟรชหน้าอีกครั้ง หรือใช้ปุ่ม “คัดลอกเนื้อหาทั้งหมด” แทน');return}
    try{
      const P=new window.PptxGenJS(); P.layout='LAYOUT_WIDE'; const W=13.333,H=7.5, FONT='Tahoma';
      const K={red:'C8102E',crim:'8B0000',gold:'F4CD00',green:'006838',navy:'1D2D5F',parch:'FDF8EE',ink:'2C2C2C',line:'E2DFD8',white:'FFFFFF',greenT:'E5F2EA',goldT:'FFF6CC',ph:'B8B2A6'};
      const D=deck(), N=D.length, foot=[v('name'),v('c_name')].filter(Boolean).join(' · ')||' ';
      P.title=D[0].title; P.author=v('name')||'';
      D.forEach((sl,i)=>{
        const s=P.addSlide();
        if(sl.cover){
          s.background={color:K.red};
          s.addText('Data-Driven Health Promotion · ThaiHealth Academy',{x:0.9,y:1.9,w:11,h:0.4,fontFace:FONT,fontSize:16,bold:true,color:K.gold});
          s.addText(sl.title,{x:0.9,y:2.3,w:11.5,h:1.5,fontFace:FONT,fontSize:40,bold:true,color:K.white,valign:'top',fit:'shrink'});
          s.addShape(P.ShapeType.rect,{x:0.9,y:3.95,w:2.2,h:0.07,fill:{color:K.gold},line:{color:K.gold}});
          s.addText(sl.sub||' ',{x:0.9,y:4.15,w:10.5,h:1.5,fontFace:FONT,fontSize:20,color:K.white,valign:'top',fit:'shrink'});
          s.addText(sl.meta||' ',{x:0.9,y:6.5,w:10,h:0.4,fontFace:FONT,fontSize:14,color:K.white});
          return;
        }
        s.background={color:K.parch};
        s.addShape(P.ShapeType.rect,{x:0,y:0,w:W,h:H*0.13,fill:{color:K.red},line:{color:K.red}});
        s.addShape(P.ShapeType.rect,{x:0,y:H*0.13,w:W,h:0.05,fill:{color:K.gold},line:{color:K.gold}});
        s.addText(sl.title,{x:W*0.04,y:0,w:W*0.92,h:H*0.13,fontFace:FONT,fontSize:26,bold:true,color:K.white,valign:'middle'});
        sl.blocks.forEach(b=>{
          const x=W*b.x/100,y=H*b.y/100,w=W*b.w/100,h=H*b.h/100;
          const sty={red:[K.red,K.red,K.gold,K.white],navy:[K.navy,K.navy,K.gold,K.white],green:[K.greenT,K.green,K.green,K.ink],quote:[K.goldT,K.gold,K.crim,K.ink],big:[K.white,K.line,K.crim,K.navy]}[b.s]||[K.white,K.line,K.crim,K.ink];
          s.addShape(P.ShapeType.roundRect,{x,y,w,h,rectRadius:0.08,fill:{color:sty[0]},line:{color:sty[1],width:1}});
          s.addText(b.label,{x:x+0.12,y:y+0.06,w:w-0.24,h:0.32,fontFace:FONT,fontSize:11,bold:true,color:sty[2],valign:'middle',margin:0});
          const L=lines(b.text), base={x:x+0.12,y:y+0.4,w:w-0.24,h:Math.max(0.3,h-0.5),fontFace:FONT,fontSize:b.s==='big'||b.s==='red'?16:13,color:sty[3],bold:b.s==='red',italic:b.s==='quote',valign:'top',margin:0,fit:'shrink'};
          const LF={'ดี':K.greenT,'พอใช้':K.goldT,'ยังไม่ดี':'FBE9EC'};
          if(b.rows) s.addTable(b.rows.map((r,ri)=>r.map((c,ci)=>({text:c,options:{bold:ri===0||ci>0,color:ri===0?K.white:K.ink,fill:{color:ri===0?K.navy:(ci>0&&LF[c])||K.white},align:ci?'center':'left'}}))),{x:x+0.12,y:y+0.42,w:w-0.24,colW:[(w-0.24)*0.37,(w-0.24)*0.21,(w-0.24)*0.21,(w-0.24)*0.21],fontFace:FONT,fontSize:11,border:{type:'solid',color:K.line,pt:0.75},margin:[2,5,2,5]});
          else if(b.rt) s.addText(b.empty,Object.assign({},base,{color:K.ph,italic:true,bold:false}));
          else if(!L.length) s.addText(b.empty||'ยังไม่ได้บันทึก',Object.assign({},base,{color:K.ph,italic:true,bold:false}));
          else if(b.list) s.addText(L.map(t=>({text:t,options:{bullet:b.list===2?{type:'number'}:true,breakLine:true}})),base);
          else s.addText(String(b.text).trim(),base);
        });
        s.addShape(P.ShapeType.rect,{x:0,y:H*0.945,w:W,h:H*0.055,fill:{color:K.crim},line:{color:K.crim}});
        s.addText(foot,{x:W*0.04,y:H*0.945,w:W*0.7,h:H*0.055,fontFace:FONT,fontSize:10,color:K.white,valign:'middle',margin:0});
        s.addText((i+1)+' / '+N,{x:W*0.76,y:H*0.945,w:W*0.2,h:H*0.055,fontFace:FONT,fontSize:10,color:K.white,align:'right',valign:'middle',margin:0});
      });
      const blob=await P.write({outputType:'blob'});
      await saveBlob(fname('.pptx'),blob,show,'บันทึกไฟล์ PowerPoint แล้ว เปิดแก้ต่อใน PowerPoint หรือ Google Slides ได้');
    }catch(e){show('สร้างไฟล์ไม่สำเร็จ ลองอีกครั้ง หรือใช้ปุ่ม “คัดลอกเนื้อหาทั้งหมด” แทน')}
  }

  renderTabs(); render();
