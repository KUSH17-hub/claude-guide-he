const NAMES = { g: 'מטרה', b: 'רקע', d: 'פרטים', f: 'צורה' };
const $ = (s, r = document) => r.querySelector(s);
const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text) n.textContent = text;
  return n;
};
const segments = (parts) => Object.entries(parts).map(([k, text]) => {
  const row = el('div', 'seg');
  const span = el('span');
  span.append(el('mark', k, text));
  row.append(el('b', '', NAMES[k]), span);
  return row;
});

/* הדגמה בראש הדף */
const ASK = {
  g: 'תכנן מסיבת יום הולדת.',
  b: 'המסיבה לאמא שלי, בת 60. היא אוהבת לבשל ולא אוהבת רעש.',
  d: 'עשרה אורחים, אצלנו בבית, עד 600 ש״ח. שניים צמחונים.',
  f: 'תן 3 רעיונות, שורה או שתיים לכל אחד, עם מחיר משוער.'
};
const REPLIES = [
  ['בשמחה! כדאי לבחור מקום, אוכל, מוזיקה ופעילות. מומלץ לקבוע תקציב ולהזמין את האורחים מראש.'],
  ['ערב רגוע סביב אוכל יכול להתאים לה. אפשר לבשל יחד מתכון שהיא אוהבת, או לצאת לארוחה במסעדה שקטה.'],
  ['ערב פסטה בבית לעשרה: מכינים יחד בצק, שני רטבים צמחוניים וקינוח. המצרכים יעלו בערך 450 ש״ח, ויישאר תקציב לפרחים.'],
  ['ערב פסטה: מכינים יחד בצק ושני רטבים צמחוניים. בערך 450 ש״ח.',
   'המתכונים של אמא: כל אורח מכין מנה אחת מהמחברת שלה. בערך 300 ש״ח.',
   'בראנץ׳ שקט: גבינות, סלטים ומאפים, עם מוזיקה חלשה. בערך 550 ש״ח.']
];
const keys = Object.keys(ASK);
function showStep(n) {
  $('#steps').querySelectorAll('button').forEach((b, i) => {
    b.classList.toggle('on', i <= n);
    b.setAttribute('aria-pressed', i <= n);
  });
  $('#demo-ask').replaceChildren(...segments(Object.fromEntries(keys.slice(0, n + 1).map(k => [k, ASK[k]]))));
  const r = REPLIES[n];
  if (r.length === 1) $('#demo-reply').replaceChildren(el('p', '', r[0]));
  else {
    const ol = el('ol');
    r.forEach(t => ol.append(el('li', '', t)));
    $('#demo-reply').replaceChildren(ol);
  }
}
keys.forEach((k, i) => {
  const b = el('button', '', (i ? '+ ' : '') + NAMES[k]);
  b.type = 'button';
  b.dataset.c = k;
  b.onclick = () => showStep(i);
  $('#steps').append(b);
});
showStep(0);

/* דוגמאות */
const EXAMPLES = {
  'לימודים': [
    { t: 'להבין חומר קשה', bad: 'תסביר לי סטיית תקן', miss: 'קלוד לא יודע מה כבר למדתם, אז ההסבר עלול להיות קשה מדי או בסיסי מדי.',
      good: { g: 'הסבר לי מהי סטיית תקן.', b: 'זה לקורס מבוא לסטטיסטיקה. למדתי לחשב ממוצע, ולא מעבר לזה.', d: 'השתמש בדוגמה אחת מהחיים. בשלב הראשון בלי נוסחאות.', f: 'בסוף שאל אותי שתי שאלות וחכה לתשובות שלי.' },
      why: 'ההסבר מתחיל מהרמה שלכם, והשאלות מגלות אם באמת הבנתם.' },
    { t: 'לשפר עבודה להגשה', bad: 'תכתוב לי עבודה על המהפכה התעשייתית', miss: 'לא תלמדו מזה, ייתכנו טעויות ומקורות שלא קיימים, וברוב המקומות אסור להגיש עבודה כזו.',
      good: { g: 'עזור לי לשפר את הטיוטה שלי על המהפכה התעשייתית.', b: 'זו עבודה לקורס בהיסטוריה. הטיוטה מצורפת.', d: 'אל תכתוב במקומי. הצבע על טענות חלשות ועל מקומות שחסר בהם מקור.', f: 'עד 5 הערות, מהחשובה ביותר לפחות חשובה.' },
      why: 'העבודה נשארת שלכם, ומקבלים משוב שאפשר לעבוד איתו. בדקו מה מותר במקום הלימודים.' }
  ],
  'יומיום': [
    { t: 'לתכנן טיול', bad: 'מה אפשר לעשות בצפון?', miss: 'תקבלו רשימה כללית, בלי קשר לתקציב, לילדים או לשעות שלכם.',
      good: { g: 'תכנן לנו יום טיול בגליל העליון.', b: 'שני מבוגרים וילדה בת 5. יוצאים מחיפה ברכב.', d: 'עד 300 ש״ח, הליכה של שעה לכל היותר, ומקום מוצל לצהריים.', f: 'לוח זמנים לפי שעות. ציין מה כדאי לבדוק לפני שיוצאים.' },
      why: 'מקבלים תוכנית שמתאימה לכם. שעות פתיחה ומחירים בודקים באתר של המקום.' },
    { t: 'לכתוב פנייה לחברה', bad: 'תכתוב מכתב תלונה לחברת הסלולר', miss: 'בלי העובדות, קלוד ישאיר חורים או ימציא פרטים.',
      good: { g: 'נסח פנייה לחברת הסלולר בבקשה להחזר כספי.', b: 'המנוי בוטל ב־3 בנובמבר, ובכל זאת חויבתי בדצמבר ב־59 ש״ח.', d: 'טון מנומס ותקיף. אל תמציא פרטים או סעיפי חוק. אם חסר משהו, שאל אותי.', f: 'עד 120 מילים, עם שורת נושא.' },
      why: 'יש תאריך, סכום ובקשה ברורה. מספר לקוח מוסיפים לבד לפני השליחה.' }
  ],
  'עבודה ועסק': [
    { t: 'לכתוב מייל ללקוחה', bad: 'תכתוב מייל ללקוח', miss: 'על מה? באיזה טון? קלוד ינחש, והמייל יישמע כמו תבנית.',
      good: { g: 'כתוב מייל ללקוחה שלא ענתה להצעת המחיר שלי.', b: 'העסק שלי הוא צילום אירועים. ההצעה נשלחה לפני שבוע, אחרי שיחה טובה.', d: 'טון חם, בלי לחץ ובלי להציע הנחה.', f: 'עד 5 שורות. שתי גרסאות לבחירה.' },
      why: 'קלוד מבין את המצב ויודע מה לא להציע, ואתם בוחרים את הגרסה שנשמעת כמוכם.' },
    { t: 'להבין מסמך ארוך', bad: 'תסכם את הקובץ', miss: 'קלוד לא יודע מה חשוב לכם, ולכן הסיכום עלול לדלג דווקא על זה.',
      good: { g: 'סכם את החוזה המצורף, כדי שאדע מה לשאול לפני החתימה.', b: 'זה חוזה השכירות הראשון שלי, לחנות קטנה.', d: 'התמקד בתשלומים, בביטול ובקנסות. אם משהו לא כתוב בחוזה, אמור שזה לא כתוב.', f: 'טבלה: נושא, מה כתוב, מספר סעיף, מה לשאול.' },
      why: 'מספר הסעיף מאפשר לבדוק את קלוד מול המקור. לפני שחותמים, מתייעצים עם עורך דין.' }
  ],
  'יצירה': [
    { t: 'לפתח סיפור', bad: 'תכתוב לי סיפור', miss: 'אין כאן שום דבר שלכם, ולכן גם הסיפור יהיה כללי.',
      good: { g: 'עזור לי לפתח רעיון לסיפור קצר.', b: 'הגיבורה היא נהגת אוטובוס לילה שמוצאת מכתב על המושב האחורי.', d: 'מתח עדין, בלי פנטזיה, עם סוף פתוח.', f: 'הצע 3 כיוונים לעלילה, שלוש שורות לכל אחד. אבחר אחד ונמשיך.' },
      why: 'הרעיון שלכם נשאר במרכז. בוחרים כיוון לפני שכותבים סיפור שלם.' },
    { t: 'לבנות משחק פשוט', bad: 'תבנה לי משחק', miss: 'איזה משחק, ולמי? בלי זה קשה לקבל משהו שמתאים.',
      good: { g: 'בנה משחק זיכרון שרץ בדפדפן.', b: 'זה לאחיין שלי, בן 6. הוא אוהב דינוזאורים ועוד לא קורא.', d: '12 קלפים, כפתורים גדולים, בלי טקסט במשחק, מתאים לטלפון.', f: 'התחל מגרסה פשוטה שעובדת. אנסה אותה, ואז נוסיף דברים.' },
      why: 'לא צריך לדעת לתכנת. מתחילים בקטן, מנסים ומשפרים צעד אחר צעד.' }
  ]
};
function copyButton(text, label) {
  const b = el('button', 'copy', label);
  b.type = 'button';
  b.onclick = () => copy(b, text);
  return b;
}
async function copy(b, text) {
  const label = b.dataset.label || (b.dataset.label = b.textContent);
  let ok = true;
  try { await navigator.clipboard.writeText(text); }
  catch {
    const t = el('textarea');
    t.value = text;
    document.body.append(t);
    t.select();
    ok = document.execCommand('copy');
    t.remove();
    b.focus();
  }
  b.textContent = ok ? 'הועתק' : 'סמנו והעתיקו ידנית';
  clearTimeout(b.timer);
  b.timer = setTimeout(() => { b.textContent = label; }, 2000);
}
document.querySelectorAll('[data-copy]').forEach(b => {
  b.onclick = () => copy(b, document.getElementById(b.dataset.copy).textContent);
});
function showTab(name) {
  document.querySelectorAll('#tabs button').forEach(b => {
    const on = b.textContent === name;
    b.setAttribute('aria-selected', on);
    b.tabIndex = on ? 0 : -1;
    if (on) $('#panel').setAttribute('aria-labelledby', b.id);
  });
  $('#panel').replaceChildren(...EXAMPLES[name].map(x => {
    const art = el('article', 'ex');
    const pair = el('div', 'pair');
    const weak = el('div', 'weak');
    weak.append(el('h4', '', '✗ בקשה חלשה'), el('p', 'q', `״${x.bad}״`), el('p', '', x.miss));
    const good = el('div', 'good');
    good.append(el('h4', '', '✓ בקשה טובה'), ...segments(x.good), copyButton(Object.values(x.good).join(' '), 'העתקת הבקשה'));
    pair.append(weak, good);
    const why = el('p', 'why');
    why.append(el('strong', '', 'למה זה עובד: '), x.why);
    art.append(el('h3', '', x.t), pair, why);
    return art;
  }));
}
const names = Object.keys(EXAMPLES);
names.forEach((n, i) => {
  const b = el('button', '', n);
  b.type = 'button';
  b.id = 'tab' + i;
  b.setAttribute('role', 'tab');
  b.setAttribute('aria-controls', 'panel');
  b.onclick = () => showTab(n);
  b.onkeydown = e => {
    const step = { ArrowLeft: 1, ArrowRight: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const j = (i + step + names.length) % names.length;
    showTab(names[j]);
    document.getElementById('tab' + j).focus();
  };
  $('#tabs').append(b);
});
showTab(names[0]);

/* תרגול: התשובה הנכונה מסומנת במספר ok */
const QUIZ = [
  { q: 'ביקשתם ״תכתוב ברכה לחתונה״ ויצא משהו כללי. מה הכי כדאי להוסיף?', ok: 1,
    o: ['״תכתוב הכי טוב שאתה יכול״', 'מי מתחתן, ומה הקשר ביניכם', 'סימני קריאה, כדי להדגיש שזה חשוב'],
    e: 'חסר רקע. סיפור קטן על הזוג ישפר את הברכה יותר מכל בקשה כללית להשקיע.' },
  { q: 'קלוד ציטט מחקר, עם שם ושנה. אתם רוצים להשתמש בו. מה עושים?', ok: 2,
    o: ['משתמשים, כי יש שם ושנה', 'שואלים את קלוד אם הוא בטוח', 'מחפשים את המחקר עצמו וקוראים מה כתוב בו'],
    e: 'גם פרטים מדויקים יכולים להיות שגויים, וקלוד יכול לטעות גם כשהוא אומר שהוא בטוח. בודקים במקור.' },
  { q: 'התשובה טובה, אבל ארוכה ורשמית מדי. מה כותבים?', ok: 0,
    o: ['״קצר לחצי, ונסח כמו הודעה לחבר״', '״לא אהבתי, תנסה שוב״', 'פותחים שיחה חדשה ושואלים אותו דבר'],
    e: 'אמרתם בדיוק מה לשנות. קלוד ישמור על החלק הטוב ויתקן את השאר.' },
  { q: 'אתם רוצים עזרה בהבנת מכתב מהבנק. מה עושים קודם?', ok: 1,
    o: ['מצרפים את המכתב כמו שהוא', 'מסתירים שם, מספר זהות ומספר חשבון', 'מצרפים, ומבקשים מקלוד לשכוח את הפרטים'],
    e: 'כדי להסביר את המכתב קלוד לא צריך פרטים מזהים. מסתירים אותם לפני שמצרפים.' }
];
QUIZ.forEach(({ q, ok, o, e }) => {
  const f = el('fieldset');
  const fb = el('p', 'fb');
  fb.setAttribute('role', 'status');
  f.append(el('legend', '', q));
  const btns = o.map((t, i) => {
    const b = el('button', 'opt', t);
    b.type = 'button';
    b.onclick = () => {
      btns.forEach(x => { x.disabled = true; });
      btns[ok].classList.add('yes');
      btns[ok].prepend('✓ ');
      if (i !== ok) { b.classList.add('no'); b.prepend('✗ '); }
      fb.replaceChildren(el('strong', '', i === ok ? 'נכון. ' : 'לא בדיוק. '), e);
    };
    return b;
  });
  f.append(...btns, fb);
  $('#qs').append(f);
});
