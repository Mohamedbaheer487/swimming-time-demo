/* Swimming Time - level check: 4 yes/no questions about the swimmer place them on a 5-step level ladder; then book an assessment in the right group. Lands in the academy's dashboard. */
window.FEATURE = (() => {
 const LV = [
  { id: 'l1', ar: 'ثقة', en: 'Splash', svc: 'starter', dAr: 'نلعب في المية ونتعود عليها ونتعلم النفخ.', dEn: 'Play in the water, get comfortable and learn to blow bubbles.' },
  { id: 'l2', ar: 'طفو', en: 'Float', svc: 'learn', dAr: 'نطفو على البطن والضهر ونتعلم ضربات الرجلين.', dEn: 'Float on front and back and learn to kick.' },
  { id: 'l3', ar: 'أول سباحة', en: 'First swim', svc: 'learn', dAr: 'نعدي عرض الحمام لوحدنا بالسباحة الحرة.', dEn: 'Swim a full width alone in freestyle.' },
  { id: 'l4', ar: 'السباحات', en: 'Strokes', svc: 'strokes', dAr: 'الحرة والظهر والصدر بتكنيك صح ونَفَس.', dEn: 'Freestyle, backstroke and breaststroke with technique and breathing.' },
  { id: 'l5', ar: 'الفريق', en: 'Squad', svc: 'team', dAr: 'لياقة ومسافات ودورانات وتجهيز للبطولات.', dEn: 'Fitness, distance, turns and competition prep.' }
 ];
 const Q = [
  { ar: 'بيحط وشه في المية من غير خوف؟', en: 'Puts their face in the water without fear?' },
  { ar: 'بيطفو لوحده كام ثانية؟', en: 'Floats alone for a few seconds?' },
  { ar: 'بيعدي عرض الحمام لوحده؟', en: 'Swims a full width alone?' },
  { ar: 'بيعوم أكتر من سباحة بتكنيك؟', en: 'Swims more than one stroke properly?' }
 ];
 const st = { age: 6, ans: [null, null, null, null], days: 'sat', time: '16:00' };
 const L = {
  ar: { kick: 'اعرف المستوى', title: '4 أسئلة، <em>ونعرف يبدأ منين.</em>', sub: 'جاوب عن السباح (ابنك أو إنت) وشوف المستوى المناسب، وبعدها احجز حصة تقييم مع المدرب.', age: 'السن', yes: 'أيوه', no: 'لأ', lvl: 'المستوى المقترح', next: 'الهدف الجاي', days: 'الأيام', time: 'الساعة', name: 'اسم السباح', phone: 'واتساب ولي الأمر', book: 'احجز حصة تقييم', need: 'اكتب الاسم والرقم', ok: 'اتحجزت! رقم الحجز', wa: 'تأكيد على واتساب', adult: 'للكبار عندنا برنامج خاص، والمدرب هيحدد البداية.', dl: [['sat', 'سبت / ثلاثاء'], ['sun', 'حد / أربع'], ['mon', 'اتنين / خميس'], ['fri', 'جمعة']], note: 'المدرب بيأكد المستوى في حصة التقييم.' },
  en: { kick: 'Level check', title: '4 questions. <em>We know where to start.</em>', sub: 'Answer about the swimmer (your child or you) to see the right level, then book an assessment with a coach.', age: 'Age', yes: 'Yes', no: 'No', lvl: 'Suggested level', next: 'Next goal', days: 'Days', time: 'Time', name: 'Swimmer\'s name', phone: 'Parent WhatsApp', book: 'Book an assessment', need: 'Add the name and number', ok: 'Booked! Ref.', wa: 'Confirm on WhatsApp', adult: 'Adults have their own program; the coach sets the starting point.', dl: [['sat', 'Sat / Tue'], ['sun', 'Sun / Wed'], ['mon', 'Mon / Thu'], ['fri', 'Friday']], note: 'The coach confirms the level in the assessment.' }
 };
 const level = () => { let i = 0; for (const a of st.ans) { if (a === true) i++; else break; } return Math.min(i, 4); };
 function draw(ctx) {
  const l = L[ctx.lang], i = level(), lv = LV[i];
  ctx.$('#lvLadder').innerHTML = LV.map((x, k) => `<li class="${k < i ? 'pass' : ''} ${k === i ? 'here' : ''}"><span>${k + 1}</span><b>${ctx.nm(x)}</b></li>`).join('');
  ctx.$('#lvOut').innerHTML = `<p class="kick">${l.lvl}</p><h3><span>${i + 1}</span>${ctx.nm(lv)}</h3><p>${ctx.lang === 'ar' ? lv.dAr : lv.dEn}</p>${i < 4 ? `<p class="lv-next">${l.next}: <b>${ctx.nm(LV[i + 1])}</b></p>` : ''}${st.age >= 16 ? `<p class="lv-ad">${l.adult}</p>` : ''}<p class="mut lv-note">${l.note}</p>`;
  ctx.$('#lvAge').textContent = st.age;
  ctx.$$('[data-qa]').forEach(b => { const [q, v] = b.dataset.qa.split(':'); b.classList.toggle('on', st.ans[q] === (v === '1')); });
  ctx.$('#lvWater').style.setProperty('--lv', (i + 1) / 5);
 }
 return {
  render(ctx) {
   const l = L[ctx.lang];
   return `<div class="feat lv-w"><div class="head"><p class="kick">${l.kick}</p><h2>${l.title}</h2><p class="lead">${l.sub}</p></div>
   <div class="lv"><div class="lv-q"><div class="lv-age"><span>${l.age}</span><button type="button" id="lvM">−</button><b id="lvAge"></b><button type="button" id="lvP">+</button></div>
    ${Q.map((q, k) => `<div class="lv-row"><p>${ctx.nm(q)}</p><div><button type="button" data-qa="${k}:1">${l.yes}</button><button type="button" data-qa="${k}:0">${l.no}</button></div></div>`).join('')}
    <ol class="lv-lad" id="lvLadder"></ol></div>
   <div class="lv-res"><div class="lv-water" id="lvWater"><div class="lv-out" id="lvOut"></div></div>
    <div class="lv-book"><div class="lv-2"><label><span>${l.days}</span><select id="lvDays">${l.dl.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></label><label><span>${l.time}</span><select id="lvTime">${['09:00', '11:00', '13:00', '16:00', '18:00', '20:00'].map(t => `<option ${t === st.time ? 'selected' : ''}>${t}</option>`).join('')}</select></label></div>
    <div class="lv-2"><label><span>${l.name}</span><input id="lvName"></label><label><span>${l.phone}</span><input id="lvPhone" dir="ltr" inputmode="tel"></label></div>
    <button type="button" class="btn pri wide" id="lvBook">${l.book}</button><p class="err" id="lvErr" hidden>${l.need}</p><div class="lv-ok" id="lvOk" hidden></div></div></div></div></div>`;
  },
  after(ctx) {
   const $ = ctx.$; draw(ctx);
   $('#lvM').onclick = () => { st.age = Math.max(3, st.age - 1); draw(ctx); };
   $('#lvP').onclick = () => { st.age = Math.min(70, st.age + 1); draw(ctx); };
   ctx.$$('[data-qa]').forEach(b => b.onclick = () => { const [q, v] = b.dataset.qa.split(':'); st.ans[+q] = v === '1'; if (v === '0') for (let k = +q + 1; k < 4; k++) st.ans[k] = false; draw(ctx); });
   $('#lvBook').onclick = () => {
    const l = L[ctx.lang], n = $('#lvName').value.trim(), ph = $('#lvPhone').value.replace(/\D/g, '');
    if (n.length < 2 || ph.length < 8) { $('#lvErr').hidden = false; return; }
    $('#lvErr').hidden = true;
    const lv = LV[level()], days = $('#lvDays').value, svc = st.age >= 16 ? 'adults' : lv.svc;
    const off = { sat: 6, sun: 0, mon: 1, fri: 5 }[days], dd = ((off - new Date().getDay() + 7) % 7) || 7;
    const it = ctx.DB.add({ name: n, phone: ph, services: [svc], date: ctx.DB.off(dd), time: $('#lvTime').value, lvl: lv.id, age: st.age, days, status: 'assess', source: 'website' });
    $('#lvOk').hidden = false; $('#lvOk').innerHTML = `<b>✓ ${l.ok} ${it.id}</b><a class="btn ghost sm" target="_blank" rel="noopener" href="${ctx.wa(`Swimming Time assessment ${it.id}: ${n}, age ${st.age}, level ${level() + 1} (${lv.en}), ${it.date} ${it.time}`)}">${l.wa}</a>`;
   };
  }
 };
})();
