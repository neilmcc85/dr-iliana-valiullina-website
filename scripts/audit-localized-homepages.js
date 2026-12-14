const fs = require('fs');
const path = require('path');

const pages = ['ar', 'zh', 'fr', 'ru', 'es'];
const expected = { sections: 3, h2: 4, h3: 5, forms: 1, fields: 7, cards: 4 };
const count = (source, regex) => (source.match(regex) || []).length;
const hedge = /lower end of the proposed range|where fixed package prices are ready/;
const lessonPackagePriceCopy = /Package prices are listed on the language lessons page|Les forfaits figurent sur la page des cours de langues|Los paquetes aparecen en la página de clases de idiomas|Пакеты указаны на странице языковых занятий|套餐价格见语言课程页面|أسعار الباقات على صفحة دروس اللغة/;
const singleLessonNote = {
  ar: 'الدروس الفردية لمدة 60 دقيقة على صفحة دروس اللغة، وتتوفر استشارة مجانية لمدة 15 دقيقة.',
  zh: '60 分钟单节课见语言课程页面，并可预约免费 15 分钟咨询。',
  fr: 'Les leçons individuelles de 60 minutes figurent sur la page des cours de langues, et une consultation gratuite de 15 minutes est disponible.',
  ru: 'Отдельные занятия по 60 минут указаны на странице языковых занятий, и доступна бесплатная консультация на 15 минут.',
  es: 'Las clases individuales de 60 minutos aparecen en la página de clases de idiomas, y hay una consulta gratuita de 15 minutos.',
};
const featuredChipCopy = {
  ar: 'الروسية للمحامين · 120 $/60 دقيقة',
  zh: '律师俄语 · 120 美元/60分钟',
  fr: 'Russe pour juristes · 120 $/60 min',
  ru: 'Русский для юристов · 120 $/60 мин',
  es: 'Ruso para juristas · 120 $/60 min',
};
const businessVersusLawyersPrice = {
  ar: 'الروسية للأعمال 90 دولاراً (روسية مهنية للعملاء والشركات والمفاوضات). الروسية للمحامين 120 دولاراً (روسية قانونية).',
  zh: '商务俄语为 90 美元（面向客户、公司与谈判的专业俄语）。律师俄语为 120 美元（法律俄语）。',
  fr: 'Le russe des affaires est à 90 $ (russe professionnel pour les clients, les entreprises et les négociations). Le russe pour juristes est à 120 $ (russe juridique).',
  ru: 'Русский для бизнеса — 90 $ (профессиональный русский для клиентов, компаний и переговоров). Русский для юристов — 120 $ (юридический русский).',
  es: 'El ruso para negocios cuesta 90 $ (ruso profesional para clientes, empresas y negociaciones). El ruso para juristas cuesta 120 $ (ruso jurídico).',
};
const featuredFromPrice = {
  ar: 'من 120 $',
  zh: '120 美元起',
  fr: 'dès 120 $',
  ru: 'от 120 $',
  es: 'desde 120 $',
};

const englishHome = fs.readFileSync('public/index.html', 'utf8');
if (lessonPackagePriceCopy.test(englishHome)) {
  throw new Error('public/index.html: lesson package price copy must be removed');
}
if (!englishHome.includes('Single 60-minute lessons are listed on the language lessons page, and a free 15-minute consultation is available.')) {
  throw new Error('public/index.html: public prices must name single lessons and the free consultation');
}
if (!englishHome.includes('class="lesson-chip lesson-chip-featured">Legal English $75/60min')) {
  throw new Error('public/index.html: featured chip must be Legal English $75/60min');
}
if (!englishHome.includes('Russian for Lawyers · $120/60min')) {
  throw new Error('public/index.html: Russian for Lawyers chip must keep the flat price');
}
if (englishHome.includes('Russian for Lawyers · from $120')) {
  throw new Error('public/index.html: featured chip must not say from $120');
}
if (!englishHome.includes('Russian for Business is $90 (professional Russian for clients, companies, and negotiations). Russian for Lawyers is $120 (legal Russian).')) {
  throw new Error('public/index.html: public prices must distinguish Russian for Business $90 from Russian for Lawyers $120');
}

for (const code of pages) {
  const file = `public/${code}/index.html`;
  const source = fs.readFileSync(file, 'utf8');
  const main = (source.match(/<main[\s\S]*?<\/main>/) || [''])[0];
  const actual = {
    sections: count(main, /<section/g),
    h2: count(main, /<h2/g),
    h3: count(main, /<h3/g),
    forms: count(main, /<form/g),
    fields: count(main, /<input|<textarea|<select/g),
    cards: count(main, /service-card/g),
  };

  for (const [key, value] of Object.entries(expected)) {
    if (actual[key] !== value) {
      throw new Error(`${file}: expected ${value} ${key}, found ${actual[key]}`);
    }
  }

  if (!source.includes('mailto:contact@drilianavaliullina.com')) {
    throw new Error(`${file}: missing contact email`);
  }

  if (hedge.test(source)) {
    throw new Error(`${file}: hedge copy still present`);
  }

  if (lessonPackagePriceCopy.test(source)) {
    throw new Error(`${file}: lesson package price copy must be removed`);
  }

  if (!source.includes(singleLessonNote[code])) {
    throw new Error(`${file}: public prices must name single lessons and the free consultation`);
  }

  if (!source.includes(featuredChipCopy[code])) {
    throw new Error(`${file}: Russian for Lawyers chip must keep the flat price`);
  }

  if (source.includes(featuredFromPrice[code])) {
    throw new Error(`${file}: featured chip must not use a from-price`);
  }

  if (!source.includes(businessVersusLawyersPrice[code])) {
    throw new Error(`${file}: public prices must distinguish Russian for Business $90 from Russian for Lawyers $120`);
  }

  if (source.includes('href="/lessons/"')) {
    throw new Error(`${file}: homepage consult CTAs should use /${code}/lessons/, not EN /lessons/`);
  }

  if (!source.includes(`href="/${code}/lessons/"`)) {
    throw new Error(`${file}: lead nav should point to /${code}/lessons/`);
  }

  const heroCta = source.match(/<header[\s\S]*?<\/header>/);
  if (!heroCta) {
    throw new Error(`${file}: missing hero header`);
  }
  const heroPrimary = [...heroCta[0].matchAll(/<a href="([^"]+)"[^>]*btn-primary/g)].map((match) => match[1]);
  if (heroPrimary.length !== 1 || heroPrimary[0] !== `/${code}/lessons/`) {
    throw new Error(`${file}: hero should have one primary CTA to /${code}/lessons/`);
  }

  if (!source.includes('lesson-chip-featured') || !source.includes('lesson-chips-secondary')) {
    throw new Error(`${file}: missing featured + secondary lesson chips`);
  }

  const featuredLegalChip = {
    ar: 'الإنجليزية القانونية 75 $/60 دقيقة',
    zh: '法律英语 75 美元/60分钟',
    fr: 'Anglais juridique 75 $/60 min',
    ru: 'Юридический английский 75 $/60 мин',
    es: 'Inglés jurídico 75 $/60 min',
  };
  const featuredChip = source.match(/<a href="([^"]+)" class="lesson-chip lesson-chip-featured">([^<]*)</);
  const featuredHref = 'https://cal.com/iliana-valiullina/legal-english-lesson?utm_source=site&amp;utm_medium=homepage&amp;utm_campaign=legal-english-lesson';
  if (!featuredChip || featuredChip[1] !== featuredHref || featuredChip[2] !== featuredLegalChip[code]) {
    throw new Error(`${file}: featured chip should be Legal English $75 on the legal-english-lesson Cal.com event`);
  }

  const mobilePrimary = [...source.matchAll(/<a href="([^"]+)" class="w-full text-center py-3 text-sm font-semibold rounded-2xl bg-\[#0D3B66\] text-white/g)].map((match) => match[1]);
  if (mobilePrimary.length !== 1 || mobilePrimary[0] !== `/${code}/lessons/`) {
    throw new Error(`${file}: mobile primary CTA should point to /${code}/lessons/`);
  }

  if (!source.includes('nav-secondary') || !source.includes('mobile-nav-secondary')) {
    throw new Error(`${file}: secondary nav grouping missing`);
  }

  const homeHreflang = [
    ['en', 'https://drilianavaliullina.com/'],
    ['ar', 'https://drilianavaliullina.com/ar/'],
    ['zh', 'https://drilianavaliullina.com/zh/'],
    ['fr', 'https://drilianavaliullina.com/fr/'],
    ['ru', 'https://drilianavaliullina.com/ru/'],
    ['es', 'https://drilianavaliullina.com/es/'],
    ['x-default', 'https://drilianavaliullina.com/'],
  ];
  for (const [lang, href] of homeHreflang) {
    if (!source.includes(`hreflang="${lang}" href="${href}"`)) {
      throw new Error(`${file}: hreflang ${lang} must be ${href}`);
    }
  }
  if (/rel="alternate" hreflang="[^"]+" href="\//.test(source)) {
    throw new Error(`${file}: hreflang hrefs must be absolute https://drilianavaliullina.com URLs`);
  }

  if (/<a [^>]*href="https:\/\/drilianavaliullina\.com/.test(source)) {
    throw new Error(`${file}: language/nav links must not point at production`);
  }

  if (source.includes('CLIENT FEEDBACK') || source.includes('Leave feedback')) {
    throw new Error(`${file}: empty client feedback block should be hidden`);
  }

  if (!source.includes(`href="/${code}/academic/"`)) {
    throw new Error(`${file}: missing localized academic profile link`);
  }

  if (!fs.existsSync(path.join('public', code, 'academic', 'index.html'))) {
    throw new Error(`${file}: missing localized academic page`);
  }

  if (/I am an Associate Professor|Je suis[^<]*professeure associée et|Soy académica de derecho internacional, profesora asociada/.test(source)) {
    throw new Error(`${file}: stale present-tense CEUB appointment`);
  }

  if (code === 'ru' && !source.includes('Иляна Валиуллина')) {
    throw new Error('Russian homepage is missing the corrected spelling Иляна Валиуллина');
  }

  const hrefs = [...source.matchAll(/href="([^"]+)"/g)].map((match) => match[1]);
  for (const href of hrefs) {
    if (href.startsWith(`/${code}/`) && !href.includes('#')) {
      const target = path.join('public', href.replace(/^\//, '').replace(/\/$/, '/index.html'));
      if (!fs.existsSync(target)) {
        throw new Error(`${file}: broken localized link ${href}`);
      }
    }
  }

  const academicFile = `public/${code}/academic/index.html`;
  const academic = fs.readFileSync(academicFile, 'utf8');
  if (!academic.includes('hreflang="en" href="https://drilianavaliullina.com/academic/"')) {
    throw new Error(`${academicFile}: English hreflang must stay https://drilianavaliullina.com/academic/`);
  }
  if (!academic.includes('hreflang="x-default" href="https://drilianavaliullina.com/academic/"')) {
    throw new Error(`${academicFile}: x-default hreflang must stay https://drilianavaliullina.com/academic/`);
  }
  if (!academic.includes('<a href="/academic/" class="block rounded-2xl px-4 py-2.5 hover:bg-[#FAF9F6] text-[#0D3B66] font-semibold">EN · English</a>')) {
    throw new Error(`${academicFile}: EN language switcher must stay on /academic/`);
  }
  if (academic.includes('href="/lessons/"')) {
    throw new Error(`${academicFile}: booking links should point to /${code}/lessons/`);
  }
  if (!academic.includes(`href="/${code}/lessons/"`)) {
    throw new Error(`${academicFile}: lead nav should point to /${code}/lessons/`);
  }
  if (/rel="alternate" hreflang="[^"]+" href="\//.test(academic)) {
    throw new Error(`${academicFile}: hreflang hrefs must be absolute https://drilianavaliullina.com URLs`);
  }
  if (/<a [^>]*href="https:\/\/drilianavaliullina\.com/.test(academic)) {
    throw new Error(`${academicFile}: language/nav links must not point at production`);
  }

  console.log(`${file} ok`, actual);
  console.log(`${academicFile} ok`);
}
