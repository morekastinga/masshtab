'use strict';
const app=document.getElementById('app');
const total=SPHERES.reduce((n,s)=>n+s.qs.length,0);
let answers=SPHERES.map(s=>s.qs.map(()=>null)),notes=SPHERES.map(()=>''),step=0,mode='home',priority=null,toastTimer;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>n.toLocaleString('ru-RU',{maximumFractionDigits:1});
const count=()=>answers.flat().filter(x=>x!==null).length;
const complete=i=>answers[i].every(x=>x!==null);
const btn=(label,action,style='')=>'<button class="btn '+style+'" data-act="'+action+'">'+label+'</button>';
const link=(label,url,style='')=>'<a class="btn '+style+'" target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+label+'</a>';
function toast(t){const el=document.getElementById('toast');el.textContent=t;el.style.display='block';clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.style.display='none',3600)}
function display(html){app.innerHTML='<div class="screen-enter">'+html+'</div>';window.scrollTo({top:0,behavior:'instant'});}
function reset(){answers=SPHERES.map(s=>s.qs.map(()=>null));notes=SPHERES.map(()=> '');step=0;priority=null;quiz()}
function wheel(values,example=false){
 const cx=225,cy=186,R=123; const angle=i=>-Math.PI/2+i*Math.PI/4;const pt=(i,r)=>[cx+r*Math.cos(angle(i)),cy+r*Math.sin(angle(i))]; const line=(x,y)=>x.toFixed(2)+','+y.toFixed(2); 
 const polygon=(r)=>SPHERES.map((_,i)=>line(...pt(i,r))).join(' ');
 let grids=[2,4,6,8,10].map(v=>'<polygon points="'+polygon(R*v/10)+'" fill="none" stroke="'+(v===10?'#aebdb0':'#dce4d9')+'" stroke-width="'+(v===10?1.5:1)+'"/>').join('');
 let axes=SPHERES.map((_,i)=>'<line x1="'+cx+'" y1="'+cy+'" x2="'+pt(i,R)[0]+'" y2="'+pt(i,R)[1]+'" stroke="#d3ddd1" stroke-width="1"/>').join('');
 let wedge=SPHERES.map((s,i)=>{const a=angle(i)-Math.PI/8,b=angle(i)+Math.PI/8;const x1=cx+R*Math.cos(a),y1=cy+R*Math.sin(a),x2=cx+R*Math.cos(b),y2=cy+R*Math.sin(b);return '<path d="M '+cx+' '+cy+' L '+x1+' '+y1+' A '+R+' '+R+' 0 0 1 '+x2+' '+y2+' Z" fill="'+s.color+'" opacity=".055"/>'}).join('');
 let vals=SPHERES.map((_,i)=>line(...pt(i,R*values[i]/10))).join(' ');
 let texts=[['Карьера'],['Деньги'],['Окружение'],['Любовь'],['Развитие'],['Вклад'],['Удовлетво-','рённость'],['Личный','ресурс']];
 let nodes=SPHERES.map((s,i)=>{let [x,y]=pt(i,R*values[i]/10);let [lx,ly]=pt(i,R+16);let anchor=i===0||i===4?'middle':(i<4?'start':'end');let ty=ly+(i===0?-8:i===4?8:-6);let label=texts[i].map((t,j)=>'<tspan x="'+lx+'" dy="'+(j?13:0)+'">'+t+'</tspan>').join('');return '<circle cx="'+x+'" cy="'+y+'" r="4.3" fill="'+s.color+'" stroke="#fff" stroke-width="1.6"/><text x="'+lx+'" y="'+ty+'" text-anchor="'+anchor+'" font-family="system-ui,sans-serif" font-size="12" font-weight="600" fill="#314c43">'+label+'<tspan x="'+lx+'" dy="18" font-size="15" font-weight="750" fill="'+s.color+'">'+fmt(values[i])+'</tspan></text>'}).join('');
 const title=example?'Пример колеса баланса':'Ваше колесо баланса';
 return '<svg class="wheel" role="img" aria-label="'+title+': '+SPHERES.map((s,i)=>s.short+' '+fmt(values[i])).join(', ')+'" viewBox="0 0 450 370" xmlns="http://www.w3.org/2000/svg"><title>'+title+'</title>'+wedge+grids+axes+'<polygon points="'+vals+'" fill="#548879" fill-opacity=".29" stroke="#28665b" stroke-width="2.4" stroke-linejoin="round"/>'+nodes+'<circle cx="'+cx+'" cy="'+cy+'" r="3" fill="#28665b"/></svg>';
}
function home(){
 mode='home';
 display('<section class="hero"><div><p class="eyebrow">Авторская карта потенциала</p><h1>На что вы<br>действительно <em>способны?</em></h1><p class="lead">Вы можете много работать, быть успешным и всё ещё чувствовать, что живёте не на весь свой потенциал. Посмотрите на себя со стороны — без оценок личности, ярлыков и чужих представлений об успехе.</p><div class="meta"><span>20 точных вопросов</span><span>8 сфер жизни</span><span>Бесплатно · 5–10 минут</span></div><div class="actions">'+btn(count()>0?'Продолжить самооценку':'Увидеть свою точку роста','start')+'</div><p class="fine">Результат сразу, без регистрации. Ответы не отправляются на сервер.</p></div><div class="wheel-card"><div class="wheel-head"><strong>Ваше колесо баланса</strong><span>Пример результата</span></div>'+wheel([8,6,7,5,8,6,4,5],true)+'<p class="wheel-note">Каждая ось — от 0 до 10. У каждого человека своя форма колеса и свои приоритеты.</p></div></section><section class="below"><div><p class="eyebrow">Не просто тест</p><h2>От осознания<br>к действию</h2><div class="steps"><div class="step"><span class="num">1</span><div><h3>Посмотрите на реальность</h3><p>Оцените реальные решения и привычки, а не идеальную версию себя.</p></div></div><div class="step"><span class="num">2</span><div><h3>Увидьте, где есть резерв</h3><p>Получите оценки и объяснение по каждой сфере в зависимости от ваших ответов.</p></div></div><div class="step"><span class="num">3</span><div><h3>Выберите следующий шаг</h3><p>Унесите конкретный план на неделю — и решите, нужна ли вам поддержка.</p></div></div></div></div><div class="profile"><img src="marina.jpg" alt="Марина Кирина"><div><h3>Марина Кирина</h3><p>20 лет профессиональной работы с людьми, опытом, решениями и потенциалом. Помогаю увидеть свои сильные стороны, противоречия и возможности, которые изнутри часто трудно заметить.</p><p><strong>Мой подход: увидеть, что вы уже можете, и начать использовать это.</strong></p></div></div></section>');
}
function quiz(){
 mode='quiz';const s=SPHERES[step];const completed=count();
 const tabs=SPHERES.map((x,i)=>'<button aria-label="'+esc(x.label)+(i===step?', текущая сфера':'')+'" title="'+esc(x.label)+'" class="sphere-tab '+(i===step?'current':complete(i)?'done':'')+'" data-tab="'+i+'" '+(i>step&&!answers.slice(0,i).every((a,j)=>complete(j))?'disabled':'')+'></button>').join('');
 const qs=s.qs.map((q,j)=>'<section class="q-card"><p class="q-label" id="q'+j+'">'+esc(q[0])+'</p><div class="scale" role="group" aria-labelledby="q'+j+'">'+Array.from({length:11},(_,n)=>'<button type="button" class="rating" data-q="'+j+'" data-n="'+n+'" aria-label="'+n+' из 10" aria-pressed="'+(answers[step][j]===n)+'">'+n+'</button>').join('')+'</div><div class="scale-ends"><span>0 — совсем не про меня</span><span>10 — полностью про меня</span></div></section>').join('');
 display('<div class="quiz-layout"><div class="quiz-nav"><span id="progressLabel">Сфера '+(step+1)+' из 8</span><span id="counter">'+completed+' / '+total+' ответов</span></div><div class="track" role="progressbar" aria-label="Прогресс" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+completed+'"><span style="width:'+completed/total*100+'%"></span></div><div class="sphere-tabs">'+tabs+'</div><div class="quiz-heading"><p class="eyebrow">Ваша точка сегодня</p><h1>'+esc(s.label)+'</h1><p>'+esc(s.intro)+'</p><p class="fine">Ориентируйтесь на последние 30 дней. Выберите оценку для каждого утверждения.</p></div>'+qs+'<section class="q-card"><label class="note-label" for="note">'+esc(s.note)+' <small>— по желанию</small></label><textarea id="note" maxlength="700" placeholder="Напишите своими словами…">'+esc(notes[step])+'</textarea><p class="fine">Заметка отобразится в вашем отчёте. Она не влияет на числовую оценку.</p></section><div class="quiz-bottom">'+btn(step===0?'На главную':'Назад','back','secondary')+btn(step===7?'Получить результаты':'Следующая сфера','next')+'</div><p id="error" class="error" role="alert"></p></div>');
 document.getElementById('note').addEventListener('input',e=>notes[step]=e.target.value);
}
function reportData(){
 return SPHERES.map((s,i)=>{
 const values=answers[i];const score=Math.round(values.reduce((a,b)=>a+b,0)/values.length*10)/10;
 const low=values.map((v,j)=>({v,j})).sort((a,b)=>a.v-b.v||a.j-b.j)[0];
 return {...s,i,score,lowest:low.v,q:s.qs[low.j],values,note:notes[i]};
 });
}
function assessment(s){
 if(s.score===10)return 'Вы оценили все утверждения на максимум. Сохраняйте то, что уже работает; не требуется специально искать недостатки.';
 if(s.lowest>=8)return 'Это сильная сфера по вашей самооценке. Не максимальная оценка не означает проблему: возможно, есть небольшой резерв или просто другой приоритет.';
 return s.q[1];
}
function nextAction(s){return s.score===10?'Сохраните одну привычку, которая поддерживает этот результат. Вернитесь к оценке через месяц.':s.q[2]}
function result(){
 if(count()!==total){step=answers.findIndex((a,i)=>!complete(i));quiz();return}
 mode='result';const d=reportData();const sorted=[...d].sort((a,b)=>a.score-b.score||a.i-b.i);const weak=sorted[0],strong=sorted[sorted.length-1];const avg=Math.round(d.reduce((a,b)=>a+b.score,0)/8*10)/10;
 if(priority===null)priority=weak.i;
 const cards=d.map(s=>'<article class="analysis-card"><header><h3>'+esc(s.label)+'</h3><span class="pill" style="color:'+s.color+'">'+fmt(s.score)+' / 10</span></header><p>'+esc(assessment(s))+'</p>'+(s.score!==10?'<p class="question-ref">Самая низкая оценка: '+s.lowest+'/10. «'+esc(s.q[0])+'»</p>':'')+'<p class="action"><strong>Следующий шаг</strong><br>'+esc(nextAction(s))+'</p>'+(s.note.trim()?'<blockquote><strong>Ваша заметка</strong><br>'+esc(s.note)+'</blockquote>':'')+'<details><summary>Из чего сложилась оценка</summary><ul>'+s.qs.map((q,j)=>'<li>'+esc(q[0])+' — <strong>'+s.values[j]+'/10</strong>'+(s.values[j]<8?'<div style="margin-top:5px">'+esc(q[1])+'<br><strong>Попробуйте:</strong> '+esc(q[2])+'</div>':'')+'</li>').join('')+'</ul></details></article>').join('');
 const chosen=d[priority];
 display('<div class="result-intro"><div><p class="eyebrow">Ваш персональный результат</p><h1>Точка, в которой<br>вы сейчас</h1><p class="lead">Ваши сегодняшние решения, привычки и обстоятельства привели вас в эту точку. Это не приговор и не мера вашей ценности: теперь можно увидеть, на что вы способны повлиять и с чего начать.</p></div><div class="actions">'+btn('Сохранить / печать','print','secondary')+btn('Изменить ответы','edit','secondary')+'</div></div><div class="result-top"><div class="wheel-card"><div class="wheel-head"><strong>Ваше колесо баланса</strong><span>0–10 баллов</span></div>'+wheel(d.map(s=>s.score))+'<p class="wheel-note">Оценки — среднее арифметическое ответов внутри сферы. У всех сфер одинаковый вес; это не научно валидированный тест.</p></div><div class="score-summary"><div class="score-main"><b>'+fmt(avg)+'</b><span>/ 10 · средняя самооценка</span></div><p class="fine">Цифры отражают ваш текущий взгляд на жизнь, а не объективный уровень потенциала.</p><div class="score-bars">'+d.map(s=>'<div class="bar-row"><span>'+esc(s.label)+'</span><strong style="color:'+s.color+'">'+fmt(s.score)+'</strong><div class="bar"><i style="width:'+s.score*10+'%;background:'+s.color+'"></i></div></div>').join('')+'</div></div></div><div class="insights"><div class="insight focus"><p class="eyebrow">Сфера для внимания</p><h3>'+esc(weak.label)+' · '+fmt(weak.score)+'</h3><p>'+(weak.score===10?'Все сферы оценены на 10. Выберите направление, которое хотите сохранить или развить.':esc(assessment(weak)))+'</p></div><div class="insight"><p class="eyebrow">На что можно опереться</p><h3>'+esc(strong.label)+' · '+fmt(strong.score)+'</h3><p>'+(strong.score>=7?esc(strong.strength):'Это ваша относительно наиболее высокая оценка. Что уже помогает вам здесь и можно перенести в другую сферу?')+'</p></div></div><div class="section-title"><h2>Что стоит за цифрами</h2><p>Не все сферы должны быть на 10. У каждого свои обстоятельства, ценности и фокус. Ниже — гипотезы и действия, основанные на ваших собственных оценках.</p></div><div class="analysis-grid">'+cards+'</div><div class="section-title"><h2>Ваш следующий шаг</h2><p>Не пытайтесь изменить всё одновременно. Выберите одну сферу, где действие сейчас имеет для вас смысл.</p></div><div class="route"><div><h3>Куда направим внимание?</h3><p>Вы можете оставить предложенную сферу или выбрать ту, которая важнее вам прямо сейчас.</p><label for="priority" class="fine" style="color:#e1e9dd">Мой приоритет</label><select id="priority">'+d.map(s=>'<option value="'+s.i+'" '+(s.i===priority?'selected':'')+'>'+esc(s.label)+' · '+fmt(s.score)+'</option>').join('')+'</select></div><div id="routeTask"><h3>План на 7 дней</h3><div class="task"><strong>Первое действие</strong><p id="selectedAction">'+esc(nextAction(chosen))+'</p></div><p>День 7: вернитесь к своим наблюдениям. Что удалось сделать? Что мешало? Какой следующий шаг реалистичен?</p></div></div><div class="section-title offer-title"><h2>Как продолжить</h2><p>Выберите формат, который подходит вам. Самостоятельная работа и личный разговор — разные пути к ясности.</p></div><div class="offer-grid"><article class="offer"><p class="eyebrow">Самостоятельно</p><h3>Гайд «Твой масштаб»</h3><div class="price">1 990 ₽</div><p>Рабочий материал для углубления в 8 сфер и сборки персональной стратегии.</p><ul><li>Вопросы для более глубокого самоанализа</li><li>Выбор приоритетов и доступных ресурсов</li><li>Планирование конкретных действий</li></ul>'+btn('Получить гайд','guide-open')+'<p class="fine">Короткая анкета перед оплатой. После оплаты пришлите чек в Telegram.</p>'+guideFormHtml()+'</article><article class="offer featured"><p class="eyebrow">Вместе с Мариной</p><h3>Личная встреча</h3><div class="price">Бесплатный первичный разговор</div><p>Обсудим вашу текущую точку и выбранную сферу. Поймём, какой формат работы может подойти. Марина лично рассматривает обращения.</p><ul><li>Взгляд со стороны на вашу ситуацию</li><li>Прояснение конкретного запроса</li><li>Выбор дальнейшего формата, если он нужен</li></ul>'+link('Написать в Telegram',CONFIG.bookingUrl)+'<a id="wa" class="btn secondary" style="margin-top:8px" target="_blank" rel="noopener noreferrer" href="'+CONFIG.whatsapp+'?text='+encodeURIComponent('Марина, добрый день! Я прошёл(ла) колесо баланса «Твой масштаб» и хочу обсудить сферу: '+chosen.label+'.')+'">Написать в WhatsApp</a><p class="fine">Вы сами отправляете сообщение; ваши ответы не передаются автоматически.</p></article></div><div class="actions">'+btn('Скопировать мой план','copy','secondary')+btn('Пройти заново','restart','secondary')+'</div>');
 document.getElementById('priority').addEventListener('change',e=>{priority=Number(e.target.value);document.getElementById('selectedAction').textContent=nextAction(d[priority]);document.getElementById('wa').href=CONFIG.whatsapp+'?text='+encodeURIComponent('Марина, добрый день! Я прошёл(ла) колесо баланса «Твой масштаб» и хочу обсудить сферу: '+d[priority].label+'.')});
}

let buyerDraft='';
function guideFormHtml(){
 return '<section id="guide-checkout" class="guide-checkout" hidden aria-label="Оформление гайда"><form id="guide-form"><h3>Оформление гайда</h3><p>Заполните два поля. Анкета откроется в Telegram — отправьте её Марине, затем оплатите гайд.</p><label for="buyer-name">Ваше имя</label><input id="buyer-name" name="name" required maxlength="100" autocomplete="given-name" placeholder="Например, Анна"><label for="buyer-contact">Ваш Telegram или ВКонтакте</label><input id="buyer-contact" name="contact" required maxlength="200" autocomplete="off" placeholder="@username или ссылка на профиль"><p class="fine">Имя и указанный контакт будут включены в сообщение Марине для оформления заказа. Сайт не сохраняет эти данные и не отправляет их автоматически.</p><button class="btn" type="submit">Открыть анкету в Telegram</button><button type="button" class="btn secondary guide-cancel" data-act="guide-cancel">Отмена</button></form><div id="guide-payment" hidden><h3>Отправьте анкету, затем оплатите</h3><p>В Telegram нажмите «Отправить». Когда сообщение уйдёт Марине, вернитесь сюда.</p><a id="buyer-telegram" class="btn secondary" target="_blank" rel="noopener noreferrer" href="'+esc(CONFIG.bookingUrl)+'">Открыть Telegram ещё раз</a><button type="button" class="btn secondary" data-act="buyer-copy">Скопировать анкету</button><label class="guide-confirm"><input id="buyer-confirm" type="checkbox">Я отправил(а) анкету Марине в Telegram.</label><a id="buyer-pay" class="btn guide-pay" aria-disabled="true" tabindex="-1" target="_blank" rel="noopener noreferrer">Перейти к оплате — 1 990 ₽</a><p class="fine guide-receipt">После оплаты пришлите чек в тот же диалог Telegram. Марина сверит платёж и отправит вам гайд.</p><button type="button" class="btn secondary guide-cancel" data-act="guide-edit">Изменить анкету</button></div></section>';
}
function showGuideForm(){
 const panel=document.getElementById('guide-checkout');if(!panel)return;
 panel.hidden=false;document.getElementById('guide-form').hidden=false;document.getElementById('guide-payment').hidden=true;document.getElementById('buyer-name').focus();panel.scrollIntoView({block:'nearest',behavior:'smooth'});
}
function closeGuideForm(){
 const panel=document.getElementById('guide-checkout');if(panel)panel.hidden=true;
 const opener=app.querySelector('[data-act="guide-open"]');if(opener)opener.focus();
}
app.addEventListener('submit',e=>{
 if(e.target.id!=='guide-form')return;e.preventDefault();
 const form=e.target,name=form.elements.name.value.trim(),contact=form.elements.contact.value.trim();
 if(!name||!contact){const empty=!name?form.elements.name:form.elements.contact;empty.setCustomValidity('Пожалуйста, заполните это поле.');empty.reportValidity();return;}
 buyerDraft='Марина, добрый день! Хочу приобрести гайд «Твой масштаб» за 1 990 ₽.\n\nИмя: '+name+'\nМой Telegram / ВКонтакте: '+contact+'\n\nПосле оплаты пришлю чек в этот диалог.';
 const tg=CONFIG.bookingUrl+'?text='+encodeURIComponent(buyerDraft);
 document.getElementById('buyer-telegram').href=tg;
 document.getElementById('buyer-confirm').checked=false;
 const pay=document.getElementById('buyer-pay');pay.removeAttribute('href');pay.setAttribute('aria-disabled','true');pay.tabIndex=-1;
 form.hidden=true;const payment=document.getElementById('guide-payment');payment.hidden=false;document.getElementById('buyer-telegram').focus();payment.scrollIntoView({block:'nearest',behavior:'smooth'});
 window.open(tg,'_blank','noopener,noreferrer');
});
app.addEventListener('input',e=>{if(e.target.closest('#guide-form')&&typeof e.target.setCustomValidity==='function')e.target.setCustomValidity('')});
app.addEventListener('change',e=>{
 if(e.target.id!=='buyer-confirm')return; const pay=document.getElementById('buyer-pay');
 if(e.target.checked){pay.href=CONFIG.guideUrl;pay.removeAttribute('aria-disabled');pay.tabIndex=0}else{pay.removeAttribute('href');pay.setAttribute('aria-disabled','true');pay.tabIndex=-1}
});

function plainReport(){
 const d=reportData(),s=d[priority];return 'ТВОЙ МАСШТАБ — результаты самооценки\n\n'+d.map(x=>x.label+': '+fmt(x.score)+'/10\n'+assessment(x)+'\nШаг: '+nextAction(x)+(x.note.trim()?'\nМоя заметка: '+x.note:'')).join('\n\n')+'\n\nПриоритет: '+s.label+'\nМой шаг на 7 дней: '+nextAction(s)+'\nНа 7-й день: что сделано, что мешало, что дальше?';
}
app.addEventListener('click',async e=>{
 const rating=e.target.closest('.rating');
 if(rating){
  const j=Number(rating.dataset.q),n=Number(rating.dataset.n);answers[step][j]=n;rating.parentNode.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===rating)));
  const c=count();document.getElementById('counter').textContent=c+' / '+total+' ответов';const tr=document.querySelector('.track');tr.setAttribute('aria-valuenow',c);tr.firstElementChild.style.width=c/total*100+'%';document.getElementById('error').textContent='';return;
 }
 const tab=e.target.closest('[data-tab]');if(tab&&!tab.disabled){step=Number(tab.dataset.tab);quiz();return}
 const b=e.target.closest('[data-act]');if(!b)return;
 switch(b.dataset.act){
 case 'start':step=answers.findIndex((a,i)=>!complete(i));if(step<0)result();else quiz();break;
 case 'back':if(step===0)home();else{step--;quiz()}break;
 case 'next':if(!complete(step)){document.getElementById('error').textContent='Пожалуйста, выберите оценку для каждого утверждения в этой сфере.';let missing=answers[step].findIndex(x=>x===null);document.querySelector('[data-q="'+missing+'"]').focus();break}if(step<7){step++;quiz()}else result();break;
 case 'guide-open':showGuideForm();break;
 case 'guide-cancel':closeGuideForm();break;
 case 'guide-edit':showGuideForm();break;
 case 'buyer-copy':{try{await navigator.clipboard.writeText(buyerDraft);toast('Анкета скопирована. Вставьте её в чат с Мариной.')}catch{toast('Не удалось скопировать. Откройте Telegram ещё раз.')}break;}
 case 'edit':step=0;quiz();break;
 case 'print':window.print();break;
 case 'restart':if(confirm('Начать заново? Текущие ответы будут очищены.'))reset();break;
 case 'copy':{const t=plainReport();try{await navigator.clipboard.writeText(t);toast('Ваш план скопирован')}catch{const blob=new Blob([t],{type:'text/plain;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='moy-masshtab.txt';a.click();URL.revokeObjectURL(url);toast('План сохранён в файл')}break;}
 }
});
document.getElementById('homeLink').addEventListener('click',e=>{e.preventDefault();home()});
home();
