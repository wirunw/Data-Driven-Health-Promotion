  // ---------- state ----------
  const TEAM_DEF={name:'',members:'',own_brief:'',own_who:'',own_files:'',own_qual:'',own_note:''};
  function load(){try{return JSON.parse(localStorage.getItem(SK))||{}}catch(e){return{}}}
  const blank=()=>({cs:'',team:Object.assign({},TEAM_DEF),f:{},score:{},keep:{},ai:{}});
  function norm(st){const S=Object.assign(blank(),st||{});S.team=Object.assign({},TEAM_DEF,(st&&st.team)||{});['f','score','keep','ai'].forEach(k=>{if(!S[k]||typeof S[k]!=='object')S[k]={}});if(S.cs&&!CASES[S.cs]&&S.cs!=='own')S.cs='';return S}
  const st=load(); let S=norm(st); let tab=Number.isInteger(st.tab)?st.tab:0;
  function save(){try{localStorage.setItem(SK,JSON.stringify(Object.assign({},S,{tab})))}catch(e){}}
  const C=()=>CASES[S.cs]||null, own=()=>S.cs==='own';
  const names=arr=>arr.map(x=>x[1]).join(' และ ');
  function caseVar(k){const c=C();
    if(own()) return ({c_brief:S.team.own_brief,c_who:S.team.own_who,c_files:S.team.own_files,c_raw:S.team.own_files,c_clean:'ไฟล์ที่ทีมทำความสะอาดแล้วในรอบที่ 2',c_qual:S.team.own_qual,c_note:S.team.own_note,c_name:'งานของทีมเอง'})[k]||'';
    if(!c) return '';
    return ({c_brief:c.story,c_who:c.who,c_files:c.raw.map(x=>x[1]+' ('+x[2]+')').join(' · ')+' · ข้อความเชิงคุณภาพ '+c.qualDesc,c_raw:names(c.raw),c_clean:names(c.clean),c_qual:c.qual[1]+' ('+c.qualDesc+')',c_note:c.note,c_name:c.name})[k]||'';}
  const v=k=>String(k.startsWith('c_')?caseVar(k):k in S.team?S.team[k]:S.f[k]||'').trim();
  const LBL={c_brief:'สถานการณ์ของเคส',c_who:'ผู้ตัดสินใจ',c_files:'รายชื่อไฟล์',c_raw:'ชื่อไฟล์ข้อมูลดิบ',c_clean:'ไฟล์สะอาด',c_qual:'ไฟล์ข้อความ',c_note:'ข้อมูลจากเจ้าของข้อมูล',name:'ชื่อกลุ่ม',members:'สมาชิก'};
  const PRODUCER={};
  ROUNDS.forEach(r=>(r.pre||[]).concat(r.fields).forEach(f=>{LBL[f[0]]=f[1];PRODUCER[f[0]]=r.n}));
  const keysOf=s=>{const set=[];(s.T.join(' ')).replace(/\{\??(\w+)\}/g,(m,k)=>{if(!set.includes(k))set.push(k)});return set};

  // ---------- theme ----------
  const SUN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>';
  const MOON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>';
  const AUTO='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor"/></svg>';
  const TM=[['auto','ตามเครื่อง',AUTO],['light','สว่าง',SUN],['dark','มืด',MOON]];
  let theme='auto'; try{theme=localStorage.getItem(TK)||'auto'}catch(e){}
  function applyTheme(){const r=document.documentElement; theme==='auto'?r.removeAttribute('data-theme'):r.setAttribute('data-theme',theme);
    const m=TM.find(x=>x[0]===theme)||TM[0], b=$('#themeBtn'); b.innerHTML=m[2]+'<span class="tl">'+m[1]+'</span>'; b.setAttribute('aria-label','โหมดสี: '+m[1]+' กดเพื่อเปลี่ยน')}
  applyTheme(); $('#themeBtn').addEventListener('click',()=>{const i=TM.findIndex(x=>x[0]===theme);theme=TM[(i+1)%3][0];try{localStorage.setItem(TK,theme)}catch(e){}applyTheme()});

  // ---------- helpers ----------
  function copy(txt,flag,box,msg){
    const ok=()=>{flag.textContent=msg;flag.hidden=false;clearTimeout(flag._t);flag._t=setTimeout(()=>flag.hidden=true,2500)};
    const fb=()=>{let ta=box.querySelector('textarea.fallback');if(!ta){ta=document.createElement('textarea');ta.className='fallback';ta.setAttribute('aria-label','ข้อความสำหรับคัดลอก');box.appendChild(ta)}ta.value=txt;ta.focus();ta.select();try{if(document.execCommand('copy')){ok();return}}catch(e){} flag.textContent='เลือกข้อความไว้ให้แล้ว กด Ctrl/Cmd+C เพื่อคัดลอก';flag.hidden=false};
    try{navigator.clipboard.writeText(txt).then(ok,fb)}catch(e){fb()}
  }
  const tip=t=>'<div class="tip"><img alt="" src="'+MASCOT_SRC+'"><div><b>อ.หมี แนะนำ</b><p>'+t+'</p></div></div>';
  function promptText(s,html){
    const fill=t=>t.replace(/\{(\?)?(\w+)\}/g,(m,o,k)=>{const x=v(k);const miss=!x&&!o;const y=x||(o?'(ไม่มี)':'[ยังไม่มี: '+(LBL[k]||k)+']');return html?'<span class="fill'+(miss?' miss':'')+'">'+esc(y)+'</span>':y});
    const body=s.T.map(l=>html?fill(esc(l)):fill(l)).join('\n\n');
    return html?'<span class="lbl">บทบาทของ AI:</span> '+esc(s.R)+'\n\n<span class="lbl">งานที่ให้ทำ:</span>\n'+body+'\n\n<span class="lbl">รูปแบบคำตอบ:</span> '+esc(s.F)
               :'บทบาทของ AI: '+s.R+'\n\nงานที่ให้ทำ:\n'+body+'\n\nรูปแบบคำตอบ: '+s.F;
  }
  const templateText=s=>'บทบาทของ AI: '+s.R+'\n\nงานที่ให้ทำ:\n'+s.T.map(l=>l.replace(/\{\??(\w+)\}/g,(m,k)=>'['+(LBL[k]||k)+']')).join('\n\n')+'\n\nรูปแบบคำตอบ: '+s.F;
  const roundDone=n=>{const r=ROUNDS[n];const fs=r.fields.filter(f=>!['evidence','decq2','subans'].includes(f[0]));return fs.filter(f=>v(f[0])).length>=Math.ceil(fs.length*0.6)};
  const hasData=()=>!!(Object.values(S.f).some(Boolean)||S.team.name);
  function twoClick(b,armTxt,need,act){const orig=b.textContent;let t=null;b.addEventListener('click',()=>{if(need()&&!t){b.textContent=armTxt;b.classList.add('armed');t=setTimeout(()=>{t=null;b.textContent=orig;b.classList.remove('armed')},4000);return}clearTimeout(t);t=null;b.textContent=orig;b.classList.remove('armed');act()})}
  let DL=null; try{if(window.claude&&typeof window.claude.use==='function')window.claude.use('downloads').then(d=>{DL=d}).catch(()=>{})}catch(e){}
  async function saveBlob(name,blob,show,okMsg){
    if(DL){try{await DL.save({filename:name,data:blob});show(okMsg)}catch(e){show(e&&e.code==='declined'?'ยกเลิกการบันทึก':'บันทึกไฟล์ไม่สำเร็จ')}return}
    try{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);show(okMsg)}catch(e){show('เบราว์เซอร์นี้บันทึกไฟล์ไม่ได้')}
  }
  async function getFile(path,name,show){
    try{const r=await fetch(path);if(!r.ok)throw 0;const b=await r.blob();await saveBlob(name,b,show,'ดาวน์โหลด '+name+' แล้ว')}
    catch(e){show('ดาวน์โหลดจากหน้านี้ไม่ได้ ให้ใช้ไฟล์ zip ที่วิทยากรแจก หรือกดลิงก์ “เปิด” แล้วบันทึกเอง')}
  }
  const fname=ext=>{const slug=v('name').replace(/[^A-Za-z0-9ก-๙]+/g,'-').replace(/^-+|-+$/g,'').slice(0,30);const d=new Date(),z=n=>String(n).padStart(2,'0');return 'data-studio-'+(slug?slug+'-':'')+d.getFullYear()+z(d.getMonth()+1)+z(d.getDate())+ext};
  const ZIPOK=/vercel\.app$|^localhost$|^127\./.test(location.hostname);
  // file chips: kind = raw | clean | qual | all
  function fileChips(kind){
    if(own()) return '<p class="note" style="margin:6px 0 0">ใช้ไฟล์ของทีมเอง: '+esc(kind==='qual'?(S.team.own_qual||'ข้อความเชิงคุณภาพของทีม'):(S.team.own_files||'ไฟล์ข้อมูลของทีม'))+'</p>';
    const c=C(); if(!c) return '<p class="note">ยังไม่ได้เลือกเคส กลับไปเลือกที่หน้าเริ่มต้น</p>';
    const list=kind==='raw'||kind==='all'?c.raw:kind==='clean'?c.clean:kind==='qual'?[c.qual]:[];
    const items=list.map(x=>'<span class="fchip"><b>'+esc(x[1])+'</b><i>'+esc(x[2])+'</i><button type="button" class="ghost sm" data-get="data/'+c.id+'/'+x[0]+'" data-name="'+esc(x[1])+'">ดาวน์โหลด</button><a class="sm" href="data/'+c.id+'/'+x[0]+'" target="_blank" rel="noopener">เปิด</a></span>');
    if(kind==='all') items.push('<span class="fchip zip"><b>'+esc(c.zip)+'</b><i>ไฟล์ทั้งเคสแบบ zip (บทนำ ข้อมูลดิบ และข้อความ 9 ชิ้น)'+(ZIPOK?'':' วิทยากรแจกผ่านลิงก์หรือ QR ในห้อง')+'</i>'+(ZIPOK?'<button type="button" class="ghost sm" data-get="data/'+c.id+'/case.zip" data-name="'+esc(c.zip)+'">ดาวน์โหลด</button>':'')+'</span>');
    if(kind==='all') items.unshift(...[c.qual].map(x=>'<span class="fchip"><b>'+esc(x[1])+'</b><i>'+esc(c.qualDesc)+' รวมไว้ในไฟล์เดียว</i><button type="button" class="ghost sm" data-get="data/'+c.id+'/'+x[0]+'" data-name="'+esc(x[1])+'">ดาวน์โหลด</button><a class="sm" href="data/'+c.id+'/'+x[0]+'" target="_blank" rel="noopener">เปิด</a></span>'));
    return '<div class="fchips">'+items.join('')+'</div><span class="copied gmsg" role="status" hidden></span>';
  }
  function wireGets(root){root.querySelectorAll('[data-get]').forEach(b=>b.addEventListener('click',()=>{const m=b.closest('.card,.prompt,section').querySelector('.gmsg')||$('#app .gmsg');const show=t=>{if(m){m.textContent=t;m.hidden=false}};getFile(b.dataset.get,b.dataset.name,show)}))}

  // ---------- tabs ----------
  const TABS=['หลักการ','เริ่มต้น'].concat(ROUNDS.map(r=>r.short),['สไลด์ของทีม','พากลับบ้าน']);
  const SL=TABS.length-2, HOME=TABS.length-1, START=1, RT=n=>n+2;
  function renderTabs(){
    $('#tabbar').innerHTML=TABS.map((t,i)=>{const n=i-2;const done=i>=2&&i<SL&&roundDone(n);return '<button type="button" data-tab="'+i+'"'+(i===tab?' aria-current="page"':'')+'><span class="n">'+(done?'✓':i===0?'?':i===1?'⌂':i===SL?'★':i===HOME?'↗':n)+'</span>'+t+'</button>'}).join('');
    const c=$('#tabbar [aria-current]'); if(c&&c.scrollIntoView){try{c.scrollIntoView({block:'nearest',inline:'nearest'})}catch(e){}}
  }
  $('#tabbar').addEventListener('click',e=>{const b=e.target.closest('[data-tab]');if(b)go(+b.dataset.tab)});
  function go(i){tab=i;save();renderTabs();render();window.scrollTo({top:0})}
  function nav(app){if(tab>=HOME)return;if(tab===0)return;app.querySelector('.panel').insertAdjacentHTML('beforeend','<div class="row navnext"><span style="flex:1"></span><button type="button" class="primary" data-next>ไปขั้นถัดไป: '+TABS[tab+1]+' →</button></div>');app.querySelector('[data-next]').addEventListener('click',()=>go(tab+1))}
  function render(){const app=$('#app'); if(tab===0)renderIntro(app); else if(tab===START)renderStart(app); else if(tab<SL)renderRound(app,ROUNDS[tab-2]); else if(tab===SL)renderSlides(app); else renderHome(app); updCaseBadge()}
  function updCaseBadge(){const b=$('#caseBadge');if(!b)return;const c=C();b.textContent=own()?'งานของทีมเอง':c?'เคส '+c.no+' · '+c.name:'ยังไม่ได้เลือกเคส'}

  // ---------- start ----------
  const tfld=(k,l,ph,area,help)=>'<div class="field'+(area?' wide':'')+'"><label for="t_'+k+'">'+l+'</label>'+(area?'<textarea id="t_'+k+'" data-team="'+k+'" placeholder="'+esc(ph)+'">'+esc(S.team[k])+'</textarea>':'<input id="t_'+k+'" data-team="'+k+'" value="'+esc(S.team[k])+'" placeholder="'+esc(ph)+'">')+(help?'<div class="help">'+help+'</div>':'')+'</div>';
  function dikwStrip(active){return '<div class="dikw">'+DIKW.map(d=>'<div class="'+(d[0]===active?'on':'')+'"><b>'+d[1]+'</b><span>'+d[2]+'</span></div>').join('<i>→</i>')+'</div>'}
  function renderStart(app){
    const cards=Object.values(CASES).map(c=>'<button type="button" class="casecard'+(S.cs===c.id?' on':'')+'" data-case="'+c.id+'"><span class="ci">'+c.icon+'</span><b>เคส '+c.no+' · '+esc(c.name)+'</b><span>'+esc(c.persona)+'</span></button>').join('')+
      '<button type="button" class="casecard own'+(own()?' on':'')+'" data-case="own"><span class="ci">🏠</span><b>ใช้กับงานของฉัน</b><span>ใช้ข้อมูลของหน่วยงานตัวเอง (หลังเวิร์กช็อป)</span></button>';
    app.innerHTML='<section class="panel">'+
      '<div class="card"><h2>จากกองข้อมูล สู่การตัดสินใจหนึ่งเรื่อง</h2><p class="lead">ทีมจะพาเคสหนึ่งเคสเดินทีละรอบ 8 รอบ ตั้งแต่เลือกโจทย์ เตรียมข้อมูลให้ปลอดภัย อ่านตัวเลข ฟังเสียงพื้นที่ จนได้ข้อเสนอและสไลด์ 10 หน้า ข้อสรุปที่ทีมบันทึกในแต่ละรอบจะถูกใส่ลงใน prompt ของรอบถัดไปให้เอง</p>'+
      dikwStrip('')+
      '<div class="flow7">'+BLOCKS.map(([b,ns])=>'<div class="blk">'+b+'</div>'+ns.map(n=>{const r=ROUNDS[n];return '<button type="button" data-tab="'+RT(n)+'"><i>รอบที่ '+n+' · '+r.min+' นาที · '+r.ppdac+'</i><b>'+r.short+'</b><span>'+r.tag+'</span></button>'}).join('')).join('')+'<div class="blk">ปิดท้าย</div><button type="button" data-tab="'+SL+'"><i>★ 16.10 น.</i><b>สไลด์ของทีม</b><span>นำเสนอ 2 นาที · PowerPoint</span></button></div></div>'+
      '<div class="card"><h3>1 · เลือกเคสของทีม</h3><p class="note" style="margin:0 0 10px">ทุกเคสเป็นข้อมูลสมมติที่ตั้งใจทำให้เหมือนข้อมูลจริงของภาคี รวมทั้งความรกและข้อมูลที่ชี้ตัวคน สองทีมที่ได้เคสเดียวกันให้เลือกโจทย์ต่างกัน</p><div class="cases">'+cards+'</div>'+
      (own()?'<div class="fields" style="margin-top:14px">'+tfld('own_brief','สถานการณ์ของงานเรา','เล่าสั้น ๆ ว่าทำโครงการอะไร กับใคร นานเท่าไร',true)+tfld('own_who','ใครเป็นผู้ตัดสินใจหรือผู้ฟัง','เช่น คณะกรรมการกองทุน')+tfld('own_files','ไฟล์ข้อมูลที่มี (ชื่อไฟล์และคอลัมน์สำคัญ)','เช่น แบบสอบถามก่อน.csv (ตำบล อายุ นาทีต่อสัปดาห์)',true,'ตัดคอลัมน์ที่ชี้ตัวคนออกก่อนแนบให้ AI ทุกครั้ง')+tfld('own_qual','ข้อความเชิงคุณภาพที่มี','เช่น บันทึกเยี่ยมบ้าน 12 ฉบับ')+tfld('own_note','นิยาม เกณฑ์ หรือข้อมูลที่เจ้าของข้อมูลบอก','เช่น เกณฑ์ 150 นาทีต่อสัปดาห์',true)+'</div>':'')+'</div>'+
      '<div class="card"><h3>2 · ข้อมูลของทีม</h3><div class="fields">'+tfld('name','ชื่อกลุ่ม','เช่น กลุ่มที่ 3')+
      tfld('members','สมาชิกและหน้าที่ (บรรทัดละคน)','หัวหน้ากลุ่ม (ผู้ตัดสินใจ): …\nผู้นำเสนอ: …\nผู้คีย์: …\nผู้ตรวจตัวเลข: …',true,'ใช้ชื่อเล่นก็ได้ ผู้ตรวจตัวเลขเป็นคนนับซ้ำใน Sheets ทุกรอบ')+'</div>'+
      '<div class="row" style="margin-top:12px"><button type="button" id="loadEx">โหลดตัวอย่างที่ทำครบทุกรอบของเคสนี้</button><span class="note" id="exMsg" role="status"></span></div><p class="note" style="margin:6px 0 0">ใช้ดูภาพรวมก่อนเริ่ม หรือเมื่อทีมตามไม่ทัน ตัวอย่างจะเขียนทับข้อมูลที่ทีมกรอกไว้</p></div>'+
      '<div class="card safe"><h3>กติกาข้อมูลของวันนี้</h3><ul><li>ก่อนแนบไฟล์ให้ AI ทุกครั้ง ตัดคอลัมน์ที่ชี้ตัวคนออกใน Google Sheets ก่อน เช่น ชื่อ บ้านเลขที่ HN ชื่อเล่นของเด็ก</li><li>ไฟล์ที่มีข้อมูลสุขภาพของคนรายบุคคล (เช่นไฟล์ ER ในเคส 4) ห้ามแนบทั้งไฟล์ ให้นับเป็นตัวเลขรวมเองก่อน</li><li>ปิดการนำข้อมูลไปใช้ฝึกโมเดลในบัญชีของตัวเองก่อนเริ่ม (Gemini Apps Activity)</li><li>คำตอบของ AI เป็นร่าง ทีมเป็นคนตัดสิน และผู้ตรวจตัวเลขนับซ้ำอย่างน้อยหนึ่งตัวทุกรอบ</li></ul></div>'+
      '<div class="card datacard"><h3>เก็บงาน ย้ายเครื่อง และล้างข้อมูล</h3><p class="lead">ข้อมูลเก็บไว้ในเบราว์เซอร์เครื่องนี้เท่านั้น ถ้าจะทำต่อเครื่องอื่น ให้บันทึกไฟล์งานแล้วไปเปิดในเครื่องใหม่</p><div class="row" style="margin-top:10px"><button type="button" id="saveJ">บันทึกไฟล์งาน</button><button type="button" id="openJ">เปิดไฟล์งาน</button><input type="file" id="fileJ" accept="application/json,.json" hidden><button type="button" class="danger" id="clearAll">ล้างข้อมูลทั้งหมด</button><span class="note" id="clearMsg" role="status"></span></div></div>'+
      '</section>';
    app.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>go(+b.dataset.tab)));
    app.querySelectorAll('[data-case]').forEach(b=>b.addEventListener('click',()=>{S.cs=b.dataset.case;save();render();renderTabs()}));
    app.querySelectorAll('[data-team]').forEach(el=>el.addEventListener('input',()=>{S.team[el.dataset.team]=el.value;save()}));
    const ex=$('#loadEx');
    twoClick(ex,'กดอีกครั้งเพื่อเขียนทับด้วยตัวอย่าง',()=>Object.values(S.f).some(Boolean),()=>{const c=C();if(!c){$('#exMsg').textContent=own()?'โหมดงานของทีมไม่มีตัวอย่าง เลือกเคส 1–4 ก่อน':'เลือกเคสก่อน';return}const E=EXAMPLES[c.id];S.f=Object.assign({},E.f);S.team.name=E.team.name;S.team.members=E.team.members;S.keep=Object.assign({},EX_KEEP);S.score=JSON.parse(JSON.stringify(EX_SCORE));save();render();renderTabs();$('#exMsg').textContent='โหลดตัวอย่างของเคส '+c.no+' แล้ว ดูได้ทุกรอบและหน้าสไลด์'});
    const msg=t=>{$('#clearMsg').textContent=t};
    twoClick($('#clearAll'),'กดอีกครั้งเพื่อยืนยันการล้างข้อมูล',()=>true,()=>{S=blank();try{localStorage.removeItem(SK)}catch(e){}render();renderTabs();$('#clearMsg').textContent='ล้างข้อมูลเรียบร้อยแล้ว'});
    $('#saveJ').addEventListener('click',()=>saveBlob(fname('.json'),new Blob([JSON.stringify(S,null,1)],{type:'application/json'}),msg,'บันทึกไฟล์งานแล้ว'));
    $('#openJ').addEventListener('click',()=>$('#fileJ').click());
    $('#fileJ').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{try{S=norm(JSON.parse(rd.result));save();render();renderTabs();msg('เปิดไฟล์งานแล้ว')}catch(err){msg('ไฟล์นี้เปิดไม่ได้ ต้องเป็นไฟล์งานที่บันทึกจากหน้านี้')}};rd.readAsText(f)});
    nav(app);
  }

  // ---------- rounds ----------
  const fieldHTML=([k,l,t,ph])=>'<div class="field'+(t==='area'?' wide':'')+'"><label for="f_'+k+'">'+l+'</label>'+(t==='input'?'<input id="f_'+k+'" data-f="'+k+'" value="'+esc(S.f[k]||'')+'" placeholder="'+esc(ph)+'">':'<textarea id="f_'+k+'" data-f="'+k+'" placeholder="'+esc(ph)+'">'+esc(S.f[k]||'')+'</textarea>')+'</div>';
  function feedsFrom(s){const ks=keysOf(s);const byR={};ks.forEach(k=>{if(k.startsWith('c_')){(byR.c=byR.c||[]).push(LBL[k]||k)}else if(PRODUCER[k]!==undefined){(byR[PRODUCER[k]]=byR[PRODUCER[k]]||[]).push(LBL[k].split(' (')[0])}});
    return Object.keys(byR).sort((a,b)=>a==='c'?-1:b==='c'?1:a-b).map(r=>'<span class="from'+(r==='c'?' fc':'')+'">'+(r==='c'?'เคส':'รอบ '+r)+'<em>'+byR[r].map(esc).join(' · ')+'</em></span>').join('')}
  function caseCard(){
    if(own()) return '<div class="card brief"><h3>งานของทีมเอง</h3><p>'+esc(S.team.own_brief||'ยังไม่ได้เล่าสถานการณ์ กลับไปกรอกที่หน้าเริ่มต้น')+'</p><p class="note">ผู้ตัดสินใจ: '+esc(S.team.own_who||'—')+'</p></div>';
    const c=C(); if(!c) return '<div class="card"><p class="lead">ยังไม่ได้เลือกเคส</p><button type="button" class="primary" data-tab="1">ไปเลือกเคส</button></div>';
    return '<div class="card brief"><div class="bhead"><span class="ci">'+c.icon+'</span><div><div class="kick">เคส '+c.no+'</div><h3>'+esc(c.name)+'</h3></div></div>'+
      '<div class="bmeta"><div><b>ตัวละคร</b>'+esc(c.persona)+'</div><div><b>เส้นตาย</b>'+esc(c.deadline)+'</div></div>'+
      '<p>'+esc(c.story)+'</p><h4>โจทย์ของเคส · เลือกโจทย์หลัก 1 ข้อ และเพิ่มโจทย์รองได้ไม่เกิน 2 ข้อ</h4><div class="qpick" id="qpick">'+qpickHTML()+'</div>'+
      '<h4>ไฟล์ที่มีในมือ</h4><ul class="flist">'+c.raw.map(x=>'<li><code>'+esc(x[1])+'</code> '+esc(x[2])+'</li>').join('')+'<li><code>04_…/</code> '+esc(c.qualDesc)+'</li><li><code>'+esc(c.clean.map(x=>x[1]).join(', '))+'</code> ไฟล์สำรองเมื่อทำความสะอาดไม่ทัน</li></ul>'+
      '<h4>ข้อมูลเพิ่มเติมจากเจ้าของข้อมูล</h4><p class="note" style="margin:0">'+esc(c.note)+'</p>'+fileChips('all')+'</div>';
  }
  const subList=()=>String(S.f.decq2||'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
  function qpickHTML(){const c=C();if(!c)return '';const sub=subList();return c.qs.map((q,i)=>{const main=v('decq')===q, isSub=sub.includes(q);
    return '<div class="qrow'+(main?' main':isSub?' sub':'')+'"><span class="qn">'+(i+1)+'</span><span class="qt">'+esc(q)+(main?' <em class="qb m">โจทย์หลัก</em>':isSub?' <em class="qb s">โจทย์รอง</em>':'')+'</span><span class="qa"><button type="button" class="sm'+(main?' primary':'')+'" data-qm="'+i+'" aria-pressed="'+main+'">โจทย์หลัก</button><button type="button" class="sm ghost" data-qs="'+i+'" aria-pressed="'+isSub+'"'+(main?' disabled':'')+'>'+(isSub?'− ไม่เป็นโจทย์รอง':'+ โจทย์รอง')+'</button></span></div>'}).join('')+'<p class="note" style="margin:4px 0 0">โจทย์หลักเป็นแกนของทุก prompt และสไลด์ ส่วนโจทย์รองจะถูกถามเพิ่มในรอบที่ 1, 5 และ 6 ว่าข้อมูลชุดเดียวกันตอบได้แค่ไหน</p>'}
  function wireQpick(app){const box=app.querySelector('#qpick');if(!box)return;const c=C();
    box.addEventListener('click',e=>{const m=e.target.closest('[data-qm]'),s2=e.target.closest('[data-qs]');if(!m&&!s2)return;
      if(m){const q=c.qs[+m.dataset.qm];S.f.decq=q;S.f.decq2=subList().filter(x=>x!==q).join('\n')}
      else{const q=c.qs[+s2.dataset.qs];let sub=subList();if(sub.includes(q))sub=sub.filter(x=>x!==q);else{if(sub.length>=2)sub.shift();sub.push(q)}S.f.decq2=sub.join('\n')}
      save();box.innerHTML=qpickHTML();['decq','decq2'].forEach(k=>{const t=app.querySelector('#f_'+k);if(t)t.value=S.f[k]||''});renderTabs()})}
  function renderRound(app,r){
    const sc=S.score[r.n]||[0,0,0], c=C();
    let h='<section class="panel">'+
      '<div class="card roundhead"><div class="rn">รอบที่ '+r.n+'</div><div><h2>'+r.t+'</h2><p class="lead">'+r.q+'</p><p class="note" style="margin:6px 0 0">PPDAC: '+r.ppdac+' · เครื่องมือ: '+r.tool+' · ราว '+r.min+' นาที</p></div></div>'+
      dikwStrip(r.dikw)+
      '<div class="card"><h3>หลักการที่ใช้ในรอบนี้ <span class="tag">'+r.tag+'</span></h3><ol class="learn">'+r.learn.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol></div>';
    if(r.n===0) h+=caseCard();
    if(r.pre) h+='<div class="step"><span>ก่อนเปิด AI</span>ทีมคิดเองก่อน</div><div class="prefields">'+(r.preNote?'<p class="note" style="margin:0 0 8px">'+esc(r.preNote)+'</p>':'')+(r.n===2?fileChips('raw'):'')+'<div class="fields">'+r.pre.map(fieldHTML).join('')+'</div></div>';
    if(r.steps){
      h+='<div class="step"><span>ขั้นที่ 1</span>ให้ AI ช่วยทำงาน · คัดลอก prompt ทีละอันตามลำดับ</div>';
      h+=r.steps.map((s,i)=>'<article class="prompt'+(s.canvas?' f':' m')+(s.optional?' opt':'')+'"><header><span class="code">'+r.n+'.'+(i+1)+'</span><div class="ttl"><b>'+esc(s.h)+(s.optional?' <small>(ไม่บังคับ)</small>':'')+'</b><span>'+esc(s.where)+'</span></div></header><div class="body">'+
        '<div class="feeds2"><span class="fl">prompt นี้ดึงมาจาก</span>'+feedsFrom(s)+'</div>'+
        (s.att?fileChips(s.att):'')+
        '<div class="promptbox" data-pb="'+i+'">'+promptText(s,true)+'</div><div class="row"><button type="button" class="primary" data-cp="'+i+'">คัดลอก prompt '+r.n+'.'+(i+1)+'</button><button type="button" data-ex="'+i+'">แสดงทั้งหมด</button><span class="copied" hidden></span></div></div></article>').join('');
      h+='<p class="note" style="margin:6px 2px 0">ข้อความสีน้ำเงินมาจากที่ทีมบันทึกไว้ ข้อความสีแดง [ยังไม่มี: …] คือช่องที่ยังไม่ได้กรอก ให้กลับไปเติมก่อนคัดลอก</p>';
      if(c&&c.ref[r.n]) h+='<details class="card refbox"><summary><b>ตัวเลขอ้างอิงสำหรับเช็กคำตอบของ AI</b> <span class="note">เคส '+c.no+'</span></summary><p style="margin:8px 0 0">'+esc(c.ref[r.n])+'</p></details>';
      h+=tip('ตรวจเล็ก ๆ หนึ่งอย่างก่อนบันทึก: '+esc(r.chk));
    }
    h+='<div class="step"><span>'+(r.steps?'ขั้นที่ 2':'บันทึก')+'</span>บันทึกข้อสรุปของทีม</div><div class="card"><div class="fields">'+r.fields.map(fieldHTML).join('')+'</div><p class="feeds" style="margin:12px 0 0"><b>ส่งต่อ:</b> '+r.out+'</p></div>';
    if(r.fallback&&!own()&&c) h+='<div class="card fallback2"><h3>ทำความสะอาดไม่ทัน?</h3><p class="note" style="margin:0 0 6px">ใช้ไฟล์สำรองที่สะอาดแล้วในรอบที่ 3 ได้เลย แต่ให้ทีมเขียนกฎและบันทึกการทำความสะอาดจากผลของ prompt 2.1 ไว้ เพราะต้องใช้ในสไลด์หน้า 3</p>'+fileChips('clean')+'</div>';
    if(r.noai) h+=tip(esc(r.chk));
    if(r.steps){
      h+='<div class="step"><span>ขั้นที่ 3</span>ทบทวนการใช้ AI ของรอบนี้</div>'+
      '<div class="card score">'+CRIT.map((cr,i)=>'<div class="crit"><div><b>'+cr[1]+'</b><span>'+cr[2]+'</span></div><div class="seg" role="radiogroup" aria-label="'+cr[1]+'">'+[1,2,3].map(x=>'<button type="button" role="radio" data-c="'+i+'" data-x="'+x+'" aria-checked="'+(sc[i]===x)+'">'+LV[x]+'</button>').join('')+'</div></div>').join('')+
      '<div class="field" style="margin-top:10px"><label for="keep">AI เสนออะไรที่ทีมเก็บไว้ แก้ไข หรือทิ้งไป และเพราะอะไร</label><textarea id="keep" placeholder="หนึ่งถึงสองบรรทัดก็พอ ข้อความนี้จะไปอยู่ในสไลด์หน้าสุดท้าย">'+esc(S.keep[r.n]||'')+'</textarea></div>'+
      '<details style="margin-top:8px"><summary class="note">เก็บคำตอบเต็มของ AI ไว้ย้อนดู (ไม่แสดงในสไลด์)</summary><textarea id="aiAns" class="aians" style="margin-top:6px" placeholder="วางคำตอบทั้งหมดจาก AI">'+esc(S.ai[r.n]||'')+'</textarea></details></div>';
    }
    h+='</section>';
    app.innerHTML=h;
    const refresh=()=>{if(!r.steps)return;app.querySelectorAll('[data-pb]').forEach(b=>{b.innerHTML=promptText(r.steps[+b.dataset.pb],true)})};
    app.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>go(+b.dataset.tab)));
    wireQpick(app);
    app.querySelectorAll('[data-cp]').forEach(b=>b.addEventListener('click',()=>{const s=r.steps[+b.dataset.cp];copy(promptText(s,false),b.parentNode.querySelector('.copied'),b.closest('.body'),s.canvas?'คัดลอกแล้ว นำไปวางใน Gemini แล้วเลือก Canvas':'คัดลอกแล้ว นำไปวางได้เลย')}));
    app.querySelectorAll('[data-ex]').forEach(b=>b.addEventListener('click',()=>{const p=app.querySelector('[data-pb="'+b.dataset.ex+'"]');p.classList.toggle('open');b.textContent=p.classList.contains('open')?'ย่อ':'แสดงทั้งหมด'}));
    app.querySelectorAll('[data-c]').forEach(b=>b.addEventListener('click',()=>{const s=S.score[r.n]||[0,0,0];s[+b.dataset.c]=+b.dataset.x;S.score[r.n]=s;save();b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-checked',x===b))}));
    const k=$('#keep'); if(k) k.addEventListener('input',e=>{S.keep[r.n]=e.target.value;save()});
    const a=$('#aiAns'); if(a) a.addEventListener('input',e=>{S.ai[r.n]=e.target.value;save()});
    app.querySelectorAll('[data-f]').forEach(el=>el.addEventListener('input',()=>{S.f[el.dataset.f]=el.value;save();if((el.dataset.f==='decq'||el.dataset.f==='decq2')&&app.querySelector('#qpick')){clearTimeout(el._q);el._q=setTimeout(()=>{app.querySelector('#qpick').innerHTML=qpickHTML()},300)}clearTimeout(el._r);el._r=setTimeout(refresh,250);clearTimeout(el._t);el._t=setTimeout(renderTabs,400)}));
    wireGets(app);
    nav(app);
  }
