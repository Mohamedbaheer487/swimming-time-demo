/* Swimming Time Academy (Military Factories Club, Salah Salem) - demo content. English opens first.
   Photos: the academy's Google Maps profile (enhanced). Videos: free Pexels stock clips (display only). Reviews: Google (some translated). No prices shown. */
const C = {
 key: 'sw', lang: 'en',
 name: { ar: 'أكاديمية وقت السباحة', en: 'Swimming Time' }, sub: { ar: 'أكاديمية سباحة · صلاح سالم', en: 'Swimming Academy · Salah Salem' },
 title: { ar: 'أكاديمية وقت السباحة | تعليم سباحة للأطفال والكبار', en: 'Swimming Time Academy | Swimming lessons for kids and adults' },
 phone: '01126009166', phoneShow: '011 2600 9166', wa: '201126009166',
 soc: [['Facebook', 'https://www.facebook.com/share/1CvB6ZhQoS/'], ['Google Maps', 'https://www.google.com/maps/search/?api=1&query=Swimming+Time+Academy+Cairo']],
 rating: '4.9', ratingTxt: { ar: '89 تقييمًا على جوجل', en: '89 Google reviews' },
 stats: [{ v: '4.9', ar: 'تقييم جوجل', en: 'Google rating' }, { v: '89', ar: 'تقييمًا', en: 'reviews' }, { v: '5', ar: 'مستويات واضحة', en: 'clear levels' }, { v: 'All', ar: 'الأعمار', en: 'ages' }],
 marquee: { ar: ['أطفال', 'كبار', 'سيدات', 'ثقة في المية', 'سباحات', 'مدربين ملتزمين', 'مكان نضيف', 'صلاح سالم'], en: ['Kids', 'Adults', 'Ladies', 'Water confidence', 'Strokes', 'Committed coaches', 'Clean place', 'Salah Salem'] },
 hero: { mode: 'cine', wide: 'lesson-w', v: ['kid', 'under', 'boy'] },
 cats: [{ id: 'kids', ar: 'الأطفال', en: 'Kids' }, { id: 'more', ar: 'الكبار والتدريب', en: 'Adults & training' }],
 services: [
  { id: 'starter', cat: 'kids', v: 'baby', ar: 'أول مرة في المية', en: 'First time in the water', dAr: 'لعب وثقة ونَفَس تحت المية، بهدوء ومن غير خوف.', dEn: 'Play, confidence and first bubbles, calmly and without fear.', meta: [{ ar: 'للصغيرين', en: 'Little ones' }], incAr: ['ثقة في المية', 'نفخ تحت المية', 'طفو بمساعدة'], incEn: ['Water confidence', 'Blowing bubbles', 'Assisted floating'] },
  { id: 'learn', cat: 'kids', v: 'lesson', ar: 'تعليم السباحة للأطفال', en: 'Learn to swim (kids)', dAr: 'من الطفو والرجلين لحد ما يعدي الحمام لوحده.', dEn: 'From floating and kicking to swimming a full width alone.', meta: [{ ar: 'مجموعات صغيرة', en: 'Small groups' }], incAr: ['طفو', 'ضربات رجلين', 'أول سباحة لوحده'], incEn: ['Floating', 'Kicking', 'First solo swim'] },
  { id: 'strokes', cat: 'kids', v: 'kid', ar: 'السباحات الأربعة', en: 'The four strokes', dAr: 'حرة وظهر وصدر وفراشة، بتكنيك صح ومسافات أطول.', dEn: 'Freestyle, backstroke, breaststroke and butterfly, with proper technique and longer distances.', meta: [{ ar: 'متوسط', en: 'Intermediate' }], incAr: ['تكنيك', 'نَفَس', 'مسافات'], incEn: ['Technique', 'Breathing', 'Distance'] },
  { id: 'adults', cat: 'more', v: 'adult', ar: 'سباحة للكبار', en: 'Adult swimming', dAr: 'عمرك ما اتعلمت؟ مش متأخر. نبدأ من الصفر وبهدوء.', dEn: 'Never learned? It is not too late. We start from zero, calmly.', meta: [{ ar: 'كل الأعمار', en: 'Any age' }], incAr: ['التخلص من الخوف', 'أساسيات', 'سباحة حرة'], incEn: ['Overcome fear', 'Basics', 'Freestyle'] },
  { id: 'ladies', cat: 'more', v: 'under2', ar: 'سيدات وبنات', en: 'Ladies & girls', dAr: 'حصص براحتك مع مدربة، في جو محترم.', dEn: 'Comfortable lessons with a female coach in a respectful setting.', meta: [{ ar: 'بالحجز', en: 'By booking' }], incAr: ['مدربة', 'مواعيد خاصة', 'كل المستويات'], incEn: ['Female coach', 'Dedicated times', 'All levels'] },
  { id: 'team', cat: 'more', v: 'pro', ar: 'تجهيز للفريق', en: 'Squad preparation', dAr: 'تدريب أقوى للي عايز يدخل فريق أو بطولات.', dEn: 'Stronger training for swimmers aiming for a team or competitions.', meta: [{ ar: 'متقدم', en: 'Advanced' }], incAr: ['لياقة', 'بدايات ودورانات', 'توقيت'], incEn: ['Fitness', 'Starts and turns', 'Timing'] }
 ],
 works: [
  { v: 'lesson', ar: 'الحصة', en: 'The lesson', sAr: 'مدرب قريب', sEn: 'Coach close by' },
  { v: 'under', ar: 'تحت المية', en: 'Underwater', sAr: 'من غير خوف', sEn: 'No fear' },
  { v: 'boy', ar: 'أول سباحة', en: 'First swim', sAr: 'لوحده', sEn: 'On his own' },
  { v: 'kid', ar: 'التكنيك', en: 'Technique', sAr: 'ضربة ضربة', sEn: 'Stroke by stroke' },
  { v: 'lane', ar: 'الحارة', en: 'The lane', sAr: 'مسافات أطول', sEn: 'Longer distances' },
  { v: 'pro', ar: 'الفريق', en: 'The squad', sAr: 'للأبطال', sEn: 'For champions' }
 ],
 wall: [{ img: 'media/g5.jpg', ar: 'فرحة', en: 'Joy' }, { img: 'media/g1.jpg' }, { img: 'media/g3.jpg', ar: 'الأكاديمية', en: 'The academy' }, { img: 'media/g8.jpg' }, { img: 'media/g2.jpg' }, { img: 'media/g6.jpg' }, { img: 'media/g4.jpg' }, { img: 'media/g7.jpg' }, { img: 'media/g0.jpg', ar: 'الحمام', en: 'The pool' }],
 why: [
  { ar: 'مدربين ملتزمين', en: 'Committed coaches', dAr: 'أولياء الأمور بيقولوا: مدربين محترفين ومحترمين وشاطرين جدًا.', dEn: 'Parents say it: professional, respectful and very skilled coaches.' },
  { ar: 'هدوء وحنية', en: 'Calm and caring', dAr: 'تعامل هادي وفيه حب مع الأطفال، وده أهم حاجة.', dEn: 'A calm, loving way with children. That is what matters most.' },
  { ar: 'مكان نضيف', en: 'A clean place', dAr: 'فريق ودود ومكان نضيف ومنظم.', dEn: 'A friendly crew and a clean, organised place.' },
  { ar: 'مستويات واضحة', en: 'Clear levels', dAr: 'كل طفل عارف هو في أنهي مستوى، والمستوى الجاي إيه.', dEn: 'Every child knows their level and what comes next.' }
 ],
 reviews: [
  { n: 'Om Aisle Abdullah', en: 'An academy of commitment and respect, and the trainers are amazing. Dealing with them was very good, and their treatment of my daughter was calm and loving. That is the most important thing.', ar: 'أكاديمية التزام واحترام، والمدربين رائعين. التعامل معاهم كان ممتاز، ومعاملتهم لبنتي كانت هادية وفيها حب، ودي أهم حاجة.' },
  { n: 'Nada Atif', en: 'They are truly professional and very respectable coaches, and very skilled in training.', ar: 'مدربين محترفين ومحترمين جدًا وشاطرين جدًا في التدريب.' },
  { n: 'Noura Mostafa', native: true, en: 'Friendly crew, clean place, committed coaches.', ar: 'فريق ودود، مكان نضيف، مدربين ملتزمين.' },
  { n: 'Dr Mohamed Abdelgawad', native: true, en: 'Highly recommended.', ar: 'أنصح بيها جدًا.' }
 ],
 visit: { addr: { ar: 'نادي المصانع الحربية، شارع صلاح سالم، بعد الحرس الجمهوري (أقرب محطة مترو: أرض المعارض)', en: 'Military Factories Club, Salah Salem St, after the Republican Guard (nearest metro: Ard El Maaredh)' }, hours: { ar: 'مواعيد التمرين حسب المجموعة، اسألنا على واتساب', en: 'Training times by group; ask us on WhatsApp' }, map: 'https://www.google.com/maps/search/?api=1&query=30.0821685,31.319042', q: '30.0821685,31.319042' },
 form: {
  svcLabel: { ar: 'مين هيتعلم؟', en: 'Which program?' },
  fields: [
   { k: 'age', type: 'number', min: 2, def: 6, ar: 'السن', en: 'Swimmer\'s age' },
   { k: 'days', type: 'select', ar: 'الأيام المناسبة', en: 'Preferred days', opts: [{ v: 'sat', ar: 'سبت / ثلاثاء', en: 'Sat / Tue' }, { v: 'sun', ar: 'حد / أربع', en: 'Sun / Wed' }, { v: 'mon', ar: 'اتنين / خميس', en: 'Mon / Thu' }, { v: 'fri', ar: 'جمعة', en: 'Friday' }] },
   { k: 'time', type: 'times', opts: ['09:00', '11:00', '13:00', '16:00', '18:00', '20:00'], ar: 'الساعة', en: 'Time' }
  ]
 },
 T: {
  ar: {
   slogan: 'تعليم سباحة للأطفال والكبار في صلاح سالم', navFeat: 'المستوى', navBook: 'احجز تقييم',
   heroKick: 'أكاديمية سباحة · صلاح سالم', heroTitle: 'كل طفل يقدر يعوم. <em>بهدوء وبحب.</em>', heroSub: 'تعليم سباحة للأطفال والكبار، مع مدربين ملتزمين ومستويات واضحة. اعرف مستوى ابنك في 30 ثانية واحجز حصة تقييم.',
   heroCta: 'اعرف المستوى', heroCta2: 'البرامج',
   svKick: 'البرامج', svTitle: 'من أول نقطة مية، <em>لحد البطولة.</em>', svSub: 'الفيديوهات لقطات توضيحية للعرض.',
   wkKick: 'في الحمام', wkTitle: 'كل حصة <em>بتفرق.</em>',
   glKick: 'من الأكاديمية', glTitle: 'صور حقيقية <em>من التمرين.</em>',
   whyKick: 'ليه وقت السباحة', whyTitle: '4.9 من 89 <em>ولي أمر وسباح.</em>',
   rvKick: 'آراء الأهالي', rvTitle: '4.9 على <em>جوجل.</em>',
   bkKick: 'احجز', bkTitle: 'حصة تقييم، <em>ونقولك المستوى.</em>', bkSub: 'ابعت الطلب ونأكدلك الميعاد على واتساب.',
   st1: 'اختار البرنامج والأيام', st2: 'نأكدلك على واتساب', st3: 'أول نزلة مية',
   fNotesPh: 'اسم الطفل، أو أي ملاحظة صحية',
   viKick: 'العنوان', viTitle: 'نادي المصانع الحربية، <em>صلاح سالم.</em>',
   demoNote: 'نموذج تجريبي من Nova Digital Foundry. الصور من صفحة الأكاديمية على خرائط جوجل (محسّنة)، والفيديوهات لقطات مجانية من Pexels للعرض فقط، وأسماء المستويات للعرض، والتقييمات من جوجل.'
  },
  en: {
   slogan: 'Swimming lessons for kids and adults on Salah Salem', navFeat: 'Level check', navBook: 'Book assessment',
   heroKick: 'Swimming academy · Salah Salem', heroTitle: 'Every child can swim. <em>Calmly, with care.</em>', heroSub: 'Swimming lessons for kids and adults, with committed coaches and clear levels. Find your child\'s level in 30 seconds and book an assessment.',
   heroCta: 'Check the level', heroCta2: 'Programs',
   svKick: 'Programs', svTitle: 'From the first splash <em>to the championship.</em>', svSub: 'Videos are illustrative clips for display.',
   wkKick: 'In the pool', wkTitle: 'Every lesson <em>makes a difference.</em>',
   glKick: 'From the academy', glTitle: 'Real photos <em>from training.</em>',
   whyKick: 'Why Swimming Time', whyTitle: '4.9 from 89 <em>parents and swimmers.</em>',
   rvKick: 'Reviews', rvTitle: '4.9 on <em>Google.</em>',
   bkKick: 'Book', bkTitle: 'An assessment session, <em>and we tell you the level.</em>', bkSub: 'Send your request and we confirm the time on WhatsApp.',
   st1: 'Pick the program and days', st2: 'We confirm on WhatsApp', st3: 'First time in the pool',
   fNotesPh: 'Child\'s name, or any health note',
   viKick: 'Address', viTitle: 'Military Factories Club, <em>Salah Salem.</em>',
   demoNote: 'A demo by Nova Digital Foundry. Photos are from the academy\'s Google Maps page (enhanced), videos are free Pexels stock clips for display only, level names are examples, and reviews are from Google.'
  }
 },
 crm: {
  prefix: 'SW', start: 600, money: false,
  item: { ar: 'سباح', en: 'swimmer' },
  flow: [{ id: 'new', ar: 'طلب جديد', en: 'Request' }, { id: 'assess', ar: 'حصة تقييم', en: 'Assessment' }, { id: 'active', ar: 'في مجموعة', en: 'In a group' }, { id: 'done', ar: 'عدّى المستوى', en: 'Level passed' }],
  doneId: 'done', lostId: 'lost', lost: { ar: 'ما كملش', en: 'Stopped' },
  kpi: ['new', 'assess', 'active'],
  kpiExtra: (I, h) => [[h.lang === 'ar' ? 'سباحين النهارده' : 'Swimmers today', I.filter(j => j.date === DB.off(0) && j.status !== 'lost').length]],
  sources: ['website', 'facebook', 'whatsapp', 'instagram', 'google', 'referral', 'walkin'],
  fields: [
   { k: 'lvl', type: 'select', ar: 'المستوى', en: 'Level', card: true, opts: [{ v: 'l1', ar: '1 · ثقة', en: '1 · Splash' }, { v: 'l2', ar: '2 · طفو', en: '2 · Float' }, { v: 'l3', ar: '3 · أول سباحة', en: '3 · First swim' }, { v: 'l4', ar: '4 · السباحات', en: '4 · Strokes' }, { v: 'l5', ar: '5 · الفريق', en: '5 · Squad' }] },
   { k: 'age', type: 'number', ar: 'السن', en: 'Age', card: true },
   { k: 'coach', type: 'select', ar: 'المدرب', en: 'Coach', opts: [{ v: 'c1', ar: 'كابتن 1', en: 'Coach 1' }, { v: 'c2', ar: 'كابتن 2', en: 'Coach 2' }, { v: 'c3', ar: 'كابتنة', en: 'Female coach' }] },
   { k: 'days', type: 'select', ar: 'الأيام', en: 'Days', opts: [{ v: 'sat', ar: 'سبت/ثلاثاء', en: 'Sat/Tue' }, { v: 'sun', ar: 'حد/أربع', en: 'Sun/Wed' }, { v: 'mon', ar: 'اتنين/خميس', en: 'Mon/Thu' }, { v: 'fri', ar: 'جمعة', en: 'Fri' }] },
   { k: 'parent', grp: 'cust', ar: 'ولي الأمر', en: 'Parent' }
  ],
  blank: { lvl: 'l1', coach: 'c1', days: 'sat', source: 'facebook' },
  custCol: 'parent',
  line: (j, h) => h.fv(j, 'lvl') + (j.age ? ' · ' + j.age + (h.lang === 'ar' ? ' سنة' : 'y') : ''),
  msgs: (j, h) => h.lang === 'ar' ? [
   { ar: 'تأكيد التقييم', en: 'Confirm', text: `أهلًا، حصة تقييم ${j.name} ${h.fmtD(j.date)} الساعة ${j.time || ''} في نادي المصانع الحربية، صلاح سالم. هاتوا مايوه وفوطة وشبشب.` },
   { ar: 'عدّى المستوى', en: 'Level passed', text: `مبروك! ${j.name} عدّى ${h.fv(j, 'lvl')}. فخورين بيه جدًا، ونبدأ المستوى الجاي.` }
  ] : [
   { ar: 'تأكيد', en: 'Confirm', text: `Hello, ${j.name}'s assessment is ${h.fmtD(j.date)} at ${j.time || ''} at the Military Factories Club, Salah Salem. Please bring a swimsuit, towel and slippers.` },
   { ar: 'عدّى المستوى', en: 'Level passed', text: `Congratulations! ${j.name} passed ${h.fv(j, 'lvl')}. We are very proud. On to the next level!` }
  ],
  follow: { days: 5, ar: 'شكر وطلب تقييم', en: 'Thanks + review', msg: (j, h) => h.lang === 'en' ? `Hello, congratulations again on ${j.name}'s progress! A quick Google review would help other parents find us.` : `أهلًا، مبروك تاني على تقدم ${j.name}! تقييم صغير على جوجل هيساعد أهالي تانيين يلاقونا.` },
  print: { ar: 'شهادة المستوى', en: 'Level certificate' },
  T: {
   ar: { newItem: '+ سباح جديد', v_board: 'السباحين', s_board: 'من الطلب للمستوى الجاي', v_agenda: 'جدول الحمام', s_agenda: 'المجموعات بالساعة', v_cust: 'كل السباحين', bySvc: 'البرامج الأكثر طلبًا', d_info: 'التمرين' },
   en: { newItem: '+ New swimmer', v_board: 'Swimmers', s_board: 'From request to the next level', v_agenda: 'Pool plan', s_agenda: 'Groups by time', v_cust: 'All swimmers', bySvc: 'Most requested programs', d_info: 'Training' }
  },
  seed: [
   { name: 'Malak Ahmed', phone: '01011223344', services: ['learn'], d: 0, time: '16:00', status: 'active', lvl: 'l2', age: 6, coach: 'c3', days: 'sat', parent: 'Ahmed Fouad', source: 'facebook' },
   { name: 'Yassin Omar', phone: '01122334455', services: ['strokes'], d: 0, time: '18:00', status: 'active', lvl: 'l4', age: 10, coach: 'c1', days: 'sat', parent: 'Omar Lotfy', source: 'referral' },
   { name: 'Hana Sherif', phone: '01233445566', services: ['starter'], d: 0, time: '11:00', status: 'assess', lvl: 'l1', age: 4, coach: 'c3', parent: 'Sherif Nabil', source: 'website' },
   { name: 'Ziad Hassan', phone: '01544556677', services: ['team'], d: 1, time: '20:00', status: 'active', lvl: 'l5', age: 13, coach: 'c2', days: 'sun', source: 'google' },
   { name: 'Mrs. Amal Saber', phone: '01066778899', services: ['adults', 'ladies'], d: 1, time: '09:00', status: 'assess', lvl: 'l1', age: 38, coach: 'c3', days: 'fri', source: 'whatsapp' },
   { name: 'Adam Tarek', phone: '01277889900', services: ['learn'], d: 0, status: 'new', lvl: 'l1', age: 5, parent: 'Tarek Hamdy', source: 'facebook' },
   { name: 'Farida Mostafa', phone: '01188990011', services: ['learn'], d: 2, time: '16:00', status: 'new', lvl: 'l2', age: 7, parent: 'Mostafa Adel', source: 'instagram' },
   { name: 'Omar Wael', phone: '01099001122', services: ['learn'], d: -6, status: 'done', lvl: 'l3', age: 8, coach: 'c1', parent: 'Wael Saad', source: 'referral' },
   { name: 'Jana Karim', phone: '01200112233', services: ['strokes'], d: -5, status: 'done', lvl: 'l4', age: 9, coach: 'c2', parent: 'Karim Zaki', source: 'facebook' },
   { name: 'Seif Ali', phone: '01511223344', services: ['starter'], d: -2, status: 'lost', lvl: 'l1', age: 3, source: 'website' }
  ]
 }
};
