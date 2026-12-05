(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const b64d=s=>JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g,'+').replace(/_/g,'/')))));
const normWa=s=>{let d=String(s||'').replace(/\D/g,'');if(d.length===10||d.length===11)d='55'+d;return d};
const normLogin=s=>{s=String(s||'').trim();const m=s.match(/cadastro\/([^?]+)/i);if(m)s=m[1];try{s=decodeURIComponent(s)}catch(e){}return s.replace(/[\u0000-\u001f\/\\?<>"'`]/g,'').replace(/\s+/g,' ').trim()};
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let C=null;const mh=location.hash.match(/c=([\w-]+)/);if(mh){try{C=b64d(mh[1])}catch(e){}}
if(!C){location.replace('../');return}
const name=(C.n||'').trim()||'Kaiabí',first=name.split(/\s+/)[0],ini=(name.match(/\b\p{L}/gu)||['K']).slice(0,2).join('').toUpperCase();
const login=normLogin(C.l),wa=normWa(C.w),CAD='https://kaiabi.com/cadastro/'+encodeURIComponent(login).replace(/%40/g,'@').replace(/%24/g,'$');
const waMsg=t=>wa?`https://wa.me/${wa}?text=${encodeURIComponent(t)}`:null;
$('#ngAv').textContent=ini;$('#pAv').textContent=ini;$('#ngNm').textContent=name;$('#nxNm').textContent=first;$('#pBy').textContent='— '+name;
if(C.f&&C.f.trim())$('#pFrase').textContent=C.f.trim();
if(C.v&&/^https?:\/\//.test(C.v)){const v=$('#pVid');v.href=C.v;v.hidden=false;v.textContent='▶ Assistir o depoimento de '+first;v.addEventListener('click',()=>pauseUser())}
const pots=$('#pPots');['calmais','omega','curcu','magseven','protector'].forEach(p=>{const im=new Image();im.src='../../apresentacao/p/p-'+p+'.webp';im.alt='';pots.appendChild(im)});
const goCad=e=>{e&&e.preventDefault();track('cadastro');try{navigator.vibrate&&navigator.vibrate([20,40,30])}catch(_){};location.href=CAD};
$('#nGo').href=CAD;$('#nGo').addEventListener('click',goCad);$('#nxGo').addEventListener('click',goCad);
const wh=waMsg(`Oi, ${first}! Assisti à apresentação da Kaiabí e fiquei com uma dúvida.`);if(wh)$('#nWa').href=wh;else $('#nWa').style.display='none';$('#nWa').addEventListener('click',()=>track('whatsapp'));
/* CTA da institucional vira cadastro */
const plant=$('#plant');if(plant)plant.textContent='Quero entrar: plantar a minha floresta';
const acc=$('#accept');if(acc)acc.innerHTML=`<a href="${CAD}" style="color:#d6c691;font-weight:800">Fazer meu cadastro agora →</a>`;
const mc=$('#mclose');if(mc)mc.textContent='Fazer meu cadastro agora';
document.addEventListener('click',e=>{if(e.target.closest('#mclose')){e.preventDefault();e.stopPropagation();goCad()}},true);
$$('#cta .go li b').forEach(b=>{if(/5 pessoas/.test(b.textContent))b.textContent='Compartilhe com quem você gosta'});

/* roteiro */
const T={
n1:"Oi! Que bom que você abriu. Em dois minutos eu vou te mostrar como cuidar de você e de quem você ama gastando menos. E, se você quiser, como transformar isso numa renda. Me diz: o que você quer hoje?",
f1:"Imagina abrir o armário e ver a rotina da família inteira em dia. Ômega, magnésio, cúrcuma... e nenhum aperto no bolso no fim do mês.",
f2:"A Kaiabí é uma marca brasileira de produtos naturais: suplementos, minerais, cuidados com a pele e com a casa. Rótulo claro, e tudo chega na sua porta.",
f3:"Como cliente cadastrado, você paga até 40% menos em tudo que recompra. É como levar cinco potes e pagar só três.",
f4:"Você não paga taxa para entrar. Escolhe R$ 400 em produtos e paga só R$ 280. E não precisa vender nada.",
dep:"Olha o que quem te convidou tem pra te dizer.",
f6:"Toque no botão e fale comigo: o seu cadastro fica pronto em poucos minutos. E se um dia quiser ganhar com isso, o caminho já está aberto.",
r1:"Imagina o celular vibrando: você recebeu um bônus. Todo mês. Uma conta paga sem aperto, uma viagem que sai do papel... e um dia, quem sabe, a sua renda principal.",
r2:"Você ganha de dois jeitos. Comprando com até 50% de desconto e vendendo pelo preço da loja, até a metade de cada venda fica com você. E ganhando sobre tudo que a sua equipe compra para casa, todo mês, até a quinta geração.",
r3:"No dia em que for aprovado, você recebe a sua loja no celular com o seu nome, convites prontos como este, fotos, vídeos e posts de cada produto. Sem estoque, sem montar site e sem precisar aparecer em vídeo.",
r4:"Começa com as suas vendas. Depois, a sua equipe compra para casa, e você ganha junto. Quando ela cresce, o seu mês pode passar de quatro mil reais. É um exemplo, não uma promessa: depende do seu trabalho.",
r5:"Você não paga taxa para entrar: o seu dinheiro vira produto. No Empreendedor, R$ 800 em produtos saem por R$ 560. No Diretor Pró, R$ 1.800 saem por R$ 1.260.",
r7:"Quanto antes você começa, antes a sua equipe começa a crescer. Toque no botão e fale comigo: eu te ajudo a dar o primeiro passo hoje."};
const KEY=/^(metade|bônus|equipe|taxa|cinco|três|quatro|mil|reais\.|zero|loja|família|renda|extra|negócio|Kaiabí:?|Kaiabí\.|saúde|natural|independência|financeira|três|tempo|1\.800|1\.260|400|280|800|560|30%|40%|50%|lucro|produto|agora|entrar|todos|menos\?|disso\?|faz\.)/i;
const SPOKEN={'R$':0,'1.800':20,'1.260':22,'400':17,'280':22,'800':16,'560':24,'30%':16,'40%':18,'50%':18};
function phrases(txt){const words=txt.split(/\s+/);const out=[];let cur=[];
 words.forEach(w=>{cur.push(w);if(/[.?!:]$|\.\.\.$/.test(w)&&cur.length>=3||cur.length>=9){out.push(cur);cur=[]}});
 if(cur.length){if(cur.length<=2&&out.length)out[out.length-1].push(...cur);else out.push(cur)}
 let tot=0;const ws=[];out.forEach((ph,pi)=>ph.forEach(w=>{const wt=SPOKEN[w]!=null?SPOKEN[w]:w.replace(/[^\p{L}\d]/gu,'').length+1.2;const pause=/\.\.\.$/.test(w)?7:/[.?!]$/.test(w)?4.5:/[,:]$/.test(w)?2.2:0;ws.push({w,pi,start:tot});tot+=wt;ws[ws.length-1].end=tot;tot+=pause}));
 ws.forEach(x=>{x.s=x.start/tot});return{out,ws}}
const top=el=>el.getBoundingClientRect().top+scrollY;
const E=id=>document.getElementById(id);
const vh=()=>innerHeight;
let goal=null;
const TEMV=!!(C.v&&/^https?:\/\//.test(C.v));
/* v2 (01/12): duas portas, mesma narração do convite em Stories (voz da Inês, arquivos em convite/a) */
const P1=()=>top(E('produtos'))+(E('produtos').offsetHeight-vh())*.6;
const PF=[
 {a:'f1',from:()=>top(E('dor')),to:()=>top(E('dor'))+E('dor').offsetHeight-vh()},
 {a:'f2',from:()=>top(E('proposito')),to:P1},
 {a:'f3',from:()=>top(E('como'))-vh()*.05,to:()=>Math.max(top(E('como'))-vh()*.05,top(E('como'))+E('como').offsetHeight-vh()*.85)},
 {a:'f4',from:()=>top(E('planos'))-vh()*.04,to:()=>top($('#planos .stackv'))-vh()*.2,bar:true},
 ...(TEMV?[{a:'dep',from:()=>top(E('prova'))-vh()*.1,to:()=>top(E('prova'))+E('prova').offsetHeight/2-vh()/2,hold:6}]:[]),
 {a:'f6',from:()=>top(E('cta')),to:()=>top(E('cta'))+E('cta').offsetHeight-vh(),end:true}];
const PR=[
 {a:'r1',from:()=>top(E('dor')),to:()=>top(E('dor'))+E('dor').offsetHeight-vh()},
 {a:'r2',from:()=>top(E('proposito')),to:P1},
 {a:'r3',from:P1,to:()=>top(E('prova'))+E('prova').offsetHeight/2-vh()/2},
 {a:'r4',from:()=>top(E('como'))-vh()*.05,to:()=>Math.max(top(E('como'))-vh()*.05,top(E('como'))+E('como').offsetHeight-vh()*.85)},
 {a:'r5',from:()=>top(E('planos'))-vh()*.04,to:()=>Math.max(top($('#planos .stackv'))-vh()*.2,top(E('planos'))+E('planos').offsetHeight-vh()),bar:true},
 ...(TEMV?[{a:'dep',from:()=>top(E('prova'))-vh()*.1,to:()=>top(E('prova'))+E('prova').offsetHeight/2-vh()/2,hold:6}]:[]),
 {a:'r7',from:()=>top(E('cta')),to:()=>top(E('cta'))+E('cta').offsetHeight-vh(),end:true}];
const SEG=[{a:'n1',from:()=>0,to:()=>E('hero').offsetHeight*.3,wait:true}];
const val=x=>typeof x==='function'?x():x;
const voice=$('#nvoice'),mus=$('#nmus');
let idx=-1,cap=null,lastPi=-2,running=false,manual=false,muted=false,vol=0,advT=0,ended=false,cur=0;
document.body.classList.add('locked');
function play(i){
 clearTimeout(advT);idx=i;lastPi=-2;const s=SEG[i];const k=val(s.a);if(i>0)track('cena_'+(i+1));
 cap=phrases(T[k]);voice.src='../a/'+k+'.mp3';voice.currentTime=0;voice.play().catch(()=>{});
 if(s.bar){document.body.classList.add('barOn');$('#nbar').classList.add('on')}
 if(s.end){track('fim');$('#plant')?.classList.add('pulse');setTimeout(()=>{idle=setTimeout(openExit,25000)},1000)}
 const n=SEG[i+1];if(n&&typeof n.a==='string'){const a=new Audio();a.preload='auto';a.src='../a/'+n.a+'.mp3'}
}
let idle=0;
function renderCap(p){if(!cap)return;let pi=0,act=-1;cap.ws.forEach((w,k)=>{if(p>=w.s){pi=w.pi;act=k}});
 const P=$('#ncap p');if(pi!==lastPi){lastPi=pi;P.innerHTML=cap.out[pi].map(w=>`<span${KEY.test(w)?' class="k"':''}>${esc(w)}</span>`).join(' ')}
 const base=cap.ws.findIndex(w=>w.pi===pi);P.querySelectorAll('span').forEach((s,k)=>s.classList.toggle('on',base+k<=act))}
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
function frame(){requestAnimationFrame(frame);
 if(!running||idx<0)return;
 const d=voice.duration||0,t=voice.currentTime||0;const p=d?Math.min(1,Math.max(0,(t-.15)/(d-.4))):0;
 renderCap(d?p:-1);
 const s=SEG[idx];
 if(s.wait&&p>.42&&!goal&&!sheetAt)abreEscolha();
 if(!manual){const ft=s.from(),tt=s.to();const target=ft+(tt-ft)*ease(voice.ended?1:p);const y=scrollY;const ny=y+(target-y)*.075;if(Math.abs(target-y)>.6){programmatic=true;scrollTo(0,ny)}}
 if(idx===1){const dor=E('dor');const r=dor.getBoundingClientRect();const dp=Math.min(1,Math.max(0,-r.top/(r.height-vh())));dor.style.setProperty('--dp',dp);dor.style.setProperty('--eo',Math.min(1,Math.max(0,(p-.68)/.15)))}
 const target2=muted?0:(voice.paused||voice.ended?(SEG[idx].end?.4:.3):.12);vol+=(target2-vol)*.05;mus.volume=Math.max(0,Math.min(1,vol));
}
let programmatic=false;
voice.addEventListener('ended',()=>{const s=SEG[idx];if(!s||s.wait&&!goal)return;if(s.end){running=false;ended=true;document.body.classList.remove('locked');$('#ncap').style.opacity='0';return}
 advT=setTimeout(()=>{if(!manual&&!$('#nexit').classList.contains('on'))play(idx+1)},(s.hold||1)*1000)});
/* começar */
$('#ngGo').addEventListener('click',()=>{
 $('#ng').classList.add('off');document.body.classList.remove('locked');$('#nmute').classList.add('on');mus.volume=0;mus.play().catch(()=>{});
 try{const v=E('vid');v&&v.play()}catch(_){}
 scrollTo(0,0);running=true;history.pushState({k:1},'');track('inicio');play(0);
});
/* escolha: só vale toque que COMEÇOU depois que as opções apareceram (evita escolher sozinho) */
let sheetAt=0,chamaT=0,armado=null;
function abreEscolha(){sheetAt=performance.now();$('#nsheet').classList.add('on');document.body.classList.add('choosing');
 chamaT=setTimeout(()=>{if(!goal)$('#nsheet').classList.add('chama')},7000)}
$$('#nsheet .nch').forEach(b=>b.addEventListener('pointerdown',()=>{armado=(sheetAt&&performance.now()-sheetAt>650)?b:null}));
$$('#nsheet .nch').forEach(b=>b.addEventListener('click',e=>{
 if(goal||!sheetAt)return;
 if(e.detail!==0&&armado!==b)return;armado=null;
 clearTimeout(chamaT);$('#nsheet').classList.remove('chama');
 goal=b.dataset.g;$('#nsheet').classList.remove('on');document.body.classList.remove('choosing');
 try{navigator.vibrate&&navigator.vibrate(18)}catch(_){}
 SEG.length=1;SEG.push(...(goal==='fam'?PF:PR));$('#dImg').src='https://kaiabishop.com.br/img/'+(goal==='fam'?'s-omega':'s-coq10')+'.webp';$('#dKick').textContent={fam:'Imagina',renda:'Imagina'}[goal];
 track('objetivo_'+goal);try{window.posthog&&posthog.capture('convite_escolha',{porta:goal==='fam'?'desconto':'renda',versao:'3d'})}catch(_){}setTimeout(()=>play(1),500);
}));
/* rolagem manual pausa a narração */
function pauseUser(){if(!running||manual)return;manual=true;voice.pause();clearTimeout(advT);$('#npill').classList.add('on')}
['wheel','touchmove'].forEach(ev=>addEventListener(ev,e=>{if(running&&!e.target.closest('#nsheet,#nexit'))pauseUser()},{passive:true}));
addEventListener('keydown',e=>{if(running&&/Arrow|Page|Space|Home|End/.test(e.code))pauseUser()});
$('#npill').addEventListener('click',()=>{manual=false;$('#npill').classList.remove('on');if(voice.ended){const s=SEG[idx];if(!(s.wait&&!goal)&&!s.end)play(idx+1)}else voice.play().catch(()=>{})});
$('#nmute').addEventListener('click',()=>{muted=!muted;voice.muted=muted;$('#nmute').style.opacity=muted?.5:1});
document.addEventListener('visibilitychange',()=>{if(document.hidden){voice.pause();mus.pause()}else if(running||ended){mus.play().catch(()=>{});if(running&&!manual&&!voice.ended)voice.play().catch(()=>{})}});
/* pop-up de saída */
let shown=false;
function openExit(){if(shown||!(running||ended))return;shown=true;voice.pause();$('#nexit').classList.add('on');track('popup')}
function closeExit(){$('#nexit').classList.remove('on');if(running&&!manual){if(voice.ended){const s=SEG[idx];if(!s.end&&!(s.wait&&!goal))play(idx+1)}else voice.play().catch(()=>{})}}
addEventListener('popstate',()=>{if(!shown&&(running||ended)){openExit();history.pushState({k:2},'')}});
document.addEventListener('mouseout',e=>{if(!e.relatedTarget&&e.clientY<8&&idx>=1)openExit()});
$('#nxX').addEventListener('click',closeExit);
$('#nxF').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target);const n=String(f.get('n')).trim(),w=String(f.get('w')).trim();track('lead');
 const u=waMsg(`Oi, ${first}! Sou ${n} (${w}). Assisti à apresentação da Kaiabí e quero saber mais sobre a Kaiabí.`);location.href=u||CAD});
const MED=(()=>{const U='https://arkyikyfhuiddpfhvbzf.supabase.co/rest/v1/rpc/registrar',AK='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFya3lpa3lmaHVpZGRwZmh2YnpmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU4NzgyMTEsImV4cCI6MjExMTQ1NDIxMX0.V-rJrAba3eH-lE6eLK3iTJBnxzQQbHXF6dY5LDkF1BQ';
 const ON=/(^|\.)kaiabishop\.com\.br$/.test(location.hostname);let vid='';try{vid=localStorage.getItem('k_vid')||'';if(!vid){vid=(crypto.randomUUID?crypto.randomUUID():Math.random().toString(36).slice(2)+Date.now().toString(36)).replace(/[^A-Za-z0-9]/g,'').slice(0,32);localStorage.setItem('k_vid',vid)}}catch(e){vid='tmp'+Math.random().toString(36).slice(2,14)}
 let q=[],tm=0;const flush=()=>{if(!q.length||!ON||!login){q=[];return}const body=JSON.stringify({app:'convite',vid,dist:login,e:q.splice(0,25)});fetch(U,{method:'POST',keepalive:true,headers:{apikey:AK,Authorization:'Bearer '+AK,'Content-Type':'application/json'},body}).catch(()=>{});if(q.length)flush()};
 addEventListener('pagehide',flush);document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()});
 return{ev(t,x){q.push(x?{t,x}:{t});clearTimeout(tm);tm=setTimeout(flush,2000)}}})();
function track(ev){try{window.dataLayer=window.dataLayer||[];dataLayer.push({event:'kaiabi_convite3d',step:ev,login})}catch(_){}
 try{const V={v:'3d'};let m;if(ev==='inicio')MED.ev('cena',{n:1,...(V||{})});else if((m=/^objetivo_(\w+)/.exec(ev)))MED.ev('objetivo',{g:m[1],...(V||{})});else if((m=/^cena_(\d+)/.exec(ev)))MED.ev('cena',{n:+m[1],...(V||{})});else if(['cadastro','lead','fim','whatsapp'].includes(ev))MED.ev(ev,V)}catch(_){}}
try{MED.ev('abriu',{v:'3d'})}catch(_){}
window.__n={play:i=>{running=true;document.body.classList.remove('locked');$('#ng').classList.add('off');play(i)},seek:f=>{voice.currentTime=(voice.duration||10)*f},pick:g=>{if(!sheetAt)sheetAt=1;$('#nsheet .nch[data-g='+(g==='neg'?'renda':g)+']').click()}};
frame();
})();
