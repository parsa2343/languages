// Farsi (Persian) curriculum tailored for a Heritage Speaker
// Focuses on Persian script reading fluency, elevating spoken colloquial Farsi (تهرونی/محاوره‌ای)
// into rich written/literary register (کتابی/رسمی), idioms, and contemporary prose.

import { FARSI_POEMS } from './farsi-poems.js';

export const FARSI_DATA = {
  id: 'farsi',
  name: 'Farsi',
  nativeName: 'فارسی',
  speechLang: 'fa-IR',
  altSpeechLangs: ['fa-IR', 'fa'],
  dir: 'rtl',
  profileNote: 'Tailored for heritage speakers — bridges everyday spoken Farsi to fluent reading and richer written vocabulary.',
  poems: FARSI_POEMS,

  passages: [
    {
      id: 'fa-teahouse',
      title: 'صبح در قهوه‌خانه‌ی قدیمی',
      subtitle: 'Morning in an old Tehran teahouse — bridging spoken & written prose',
      level: 'Heritage · Reading Fluency',
      minutes: 6,
      paragraphs: [
        {
          text: 'هوای صبح پاییزی خنک و دلپذیر بود. نور آفتاب از پشت پنجره‌های رنگی به داخل قهوه‌خانه می‌تابید و بوی چای تازه و هل در فضا می‌پیچید.',
          translit: 'Havâ-ye sobh-e pâyizi khonak o delpazir bud. Nur-e âftâb az posht-e panjere-hâ-ye rangi be dâkhel-e qahve-khâne mi-tâbid o bu-ye chây-e tâze o hel dar fazâ mi-pichid.',
          translation: 'The autumn morning air was cool and pleasant. Sunlight shone through the stained-glass windows into the teahouse, and the scent of fresh tea and cardamom filled the air.',
          registerNote: 'Written vs. Spoken: «می‌تابید / می‌پیچید» (shone / drifted) are classic literary descriptive verbs; notice «به داخل» (into) vs. spoken «تو».'
        },
        {
          text: 'مرد مسنی در گوشه‌ای نشسته بود و روزنامه می‌خواند. با لبخندی مهربان گفت: «در این شهر شلوغ، هیچ چیز مانند یک استکان چای داغ آرامش نمی‌آورد.»',
          translit: 'Mard-e mosenni dar gushe-i neshaste bud o ruznâme mi-khând. Bâ labkhand-i mehrabân goft: "Dar in shahr-e sholugh, hich chiz mânand-e yek estekân chây-e dâgh ârâmesh nemi-âvarad."',
          translation: 'An elderly man was sitting in a corner reading the newspaper. With a warm smile he said: "In this busy city, nothing brings peace like a glass of hot tea."',
          registerNote: 'Spoken bridge: Written «می‌خواند / نمی‌آورد / مانند» corresponds to spoken «می‌خوند / نمی‌یاره / مثل».'
        },
        {
          text: 'من نیز فنجان خود را برداشتم و به گفت‌وگوی آرام مردم گوش سپردم. گاهی مکث کردن در میان روزمرگی، بهترین راه برای لذت بردن از زندگی است.',
          translit: 'Man niz fenjân-e khod râ bardâshtam o be goft-o-gu-ye ârâm-e mardom gush sepordam. Gâhi maks kardan dar miyân-e ruzmaregi, behtarin râh barâ-ye lezzat bordan az zendegi ast.',
          translation: 'I too picked up my cup and listened closely to the quiet conversation of the people. Sometimes pausing in the middle of daily routine is the best way to enjoy life.',
          registerNote: 'Vocabulary upgrade: «نیز» (also = هم), «گوش سپردن» (to listen attentively = گوش دادن), «روزمرگی» (daily routine).'
        }
      ],
      glosses: {
        'دلپذیر': { pron: 'del-pa-ZIR', meaning: 'pleasant, delightful (lit. heart-accepting)', bridge: 'Spoken equivalent: خیلی خوب / باحال', example: 'موسیقی بسیار دلپذیری بود.' },
        'آفتاب': { pron: 'âf-TÂB', meaning: 'sunlight, sunshine', bridge: 'Written & spoken (also خورشید = sun)', example: 'امروز آفتاب گرمی می‌تابد.' },
        'می‌تابید': { pron: 'mi-tâ-BID', meaning: 'was shining (تابیدن)', bridge: 'Root: تاب (shine/glow)', example: 'نور ماه روی دریا می‌تابید.' },
        'هل': { pron: 'hel', meaning: 'cardamom', bridge: 'Classic Persian tea spice', example: 'چای با عطر هل و دارچین.' },
        'می‌پیچید': { pron: 'mi-pi-CHID', meaning: 'was drifting / wafting (پیچیدن)', bridge: 'Lit. twisting/winding through the air', example: 'بوی نان تازه در کوچه می‌پیچید.' },
        'مسنی': { pron: 'mo-SEN-ni', meaning: 'an elderly (person)', bridge: 'Formal for «پیر» (respectful register)', example: 'آن استاد مسن تجربه زیادی دارد.' },
        'می‌خواند': { pron: 'mi-KHÂND', meaning: 'was reading (خواندن)', bridge: 'Spoken: می‌خوند · Silent «و» in خواندن!', example: 'هر شب کتاب می‌خواند.' },
        'مانند': { pron: 'mâ-NAND', meaning: 'like, similar to', bridge: 'Spoken: مثلِ (mesl-e)', example: 'هیچ جا مانند خانه نیست.' },
        'آرامش': { pron: 'â-râ-MESH', meaning: 'peace, serenity, calm', bridge: 'Noun from آرام (calm)', example: 'طبیعت به من آرامش می‌دهد.' },
        'نمی‌آورد': { pron: 'ne-mi-â-va-RAD', meaning: 'does not bring (آوردن)', bridge: 'Spoken: نمی‌یاره (nemi-yâre)', example: 'عجله نتیجه‌ی خوبی نمی‌آورد.' },
        'نیز': { pron: 'niz', meaning: 'also, too', bridge: 'Formal written equivalent of «هم»', example: 'او نیز با ما موافق بود.' },
        'گفت‌وگوی': { pron: 'goft-o-GU-ye', meaning: 'conversation, dialogue', bridge: 'Spoken: حرف زدن / صحبت', example: 'گفت‌وگوی بسیار جالبی داشتیم.' },
        'سپردم': { pron: 'se-por-DAM', meaning: 'I entrusted / lent (گوش سپردن = listen closely)', bridge: 'Elevated idiom for «گوش دادم»', example: 'با دقت به سخنانش گوش سپردم.' },
        'مکث': { pron: 'maks', meaning: 'pause, brief stop', bridge: 'Spoken: یه لحظه وایستادن', example: 'پس از کمی مکث پاسخ داد.' },
        'روزمرگی': { pron: 'ruz-mar-re-GI', meaning: 'daily routine, monotony', bridge: 'From روزمره (everyday)', example: 'سفر ما را از روزمرگی دور می‌کند.' }
      }
    },
    {
      id: 'fa-proverbs',
      title: 'راز ضرب‌المثل‌های فارسی',
      subtitle: 'The wisdom and imagery hidden inside Persian proverbs',
      level: 'Heritage · Vocabulary Builder',
      minutes: 6,
      paragraphs: [
        {
          text: 'زبان فارسی سرشار از ضرب‌المثل‌هایی است که در چند کلمه‌ی کوتاه، تجربه‌ی قرن‌ها را خلاصه می‌کنند. هر مثل مانند تصویری زنده در ذهن شنونده باقی می‌ماند.',
          translit: 'Zabân-e fârsi sarshâr az zarbolmasal-hâ-i ast ke dar chand kalame-ye kutâh, tajrobe-ye qarn-hâ râ kholâse mi-konand. Har masal mânand-e tasvir-i zende dar zehn-e shenavande bâqi mi-mânad.',
          translation: 'The Persian language is rich with proverbs that summarize centuries of experience in a few short words. Every proverb stays like a vivid picture in the listener’s mind.',
          registerNote: 'Great written words: «سرشار از» (brimming with), «خلاصه می‌کنند» (summarize), «شنونده» (listener).'
        },
        {
          text: 'برای نمونه، وقتی کسی می‌خواهد بگوید صبر و پشتکار نتیجه می‌دهد، می‌گوید: «گر صبر کنی ز غوره حلوا سازی.» این جمله یادآور آن است که مهارت‌های بزرگ یک‌شبه به دست نمی‌آیند.',
          translit: 'Barâ-ye nemune, vaqti kasi mi-khâhad beguyad sabr o poshtkâr natije mi-dehad, mi-guyad: "Gar sabr koni ze ghure halvâ sâzi." In jomle yâdâvar-e ân ast ke mahârat-hâ-ye bozorg yek-shabe be dast nemi-âyand.',
          translation: 'For example, when someone wants to say that patience and perseverance pay off, they say: "If you are patient, from sour grapes you will make halva." This sentence reminds us that great skills are not gained overnight.',
          registerNote: 'Spoken bridge: «می‌خواهد بگوید» = spoken «می‌خواد بگه»; «برای نمونه» = formal for «مثلاً».'
        },
        {
          text: 'یادگیری این اصطلاحات نه تنها دایره‌ی واژگان ما را گسترده‌تر می‌کند، بلکه پیوند عمیق‌تری با ادبیات و فرهنگ ایران می‌سازد.',
          translit: 'Yâdgiri-ye in estelâhât na tanhâ dâyere-ye vâzhegân-e mâ râ gostarde-tar mi-konad, balke peyvand-e amiqtari bâ adabiyât o farhang-e Irân mi-sâzad.',
          translation: 'Learning these idioms not only widens our vocabulary range, but also builds a deeper connection with Iranian literature and culture.',
          registerNote: 'Structure to steal: «نه تنها ... بلکه ...» (not only ... but also ...).'
        }
      ],
      glosses: {
        'سرشار': { pron: 'sar-SHÂR', meaning: 'brimming, abundant, rich in', bridge: 'Elevated form of «پر از»', example: 'این کتاب سرشار از نکات آموزنده است.' },
        'ضرب‌المثل‌هایی': { pron: 'zar-bol-ma-sal-HÂ-i', meaning: 'proverbs', bridge: 'Singular: ضرب‌المثل', example: 'ضرب‌المثل‌های فارسی بسیار شیرین‌اند.' },
        'قرن‌ها': { pron: 'qarn-HÂ', meaning: 'centuries', bridge: 'Singular: قرن (century)', example: 'این بنا قرن‌هاست که پابرجاست.' },
        'خلاصه': { pron: 'kho-lâ-SE', meaning: 'summary; to summarize (خلاصه کردن)', bridge: 'Used in both formal & spoken', example: 'لطفاً داستان را خلاصه کنید.' },
        'شنونده': { pron: 'she-na-van-DE', meaning: 'listener', bridge: 'From شنیدن (to hear) + ـنده (-er)', example: 'شنونده باید عاقل باشد.' },
        'نمونه': { pron: 'ne-mu-NE', meaning: 'example, sample (برای نمونه = for example)', bridge: 'Formal alternative to «مثلاً»', example: 'برای نمونه می‌توان به شعر حافظ اشاره کرد.' },
        'پشتکار': { pron: 'posht-KÂR', meaning: 'perseverance, grit, persistence', bridge: 'Essential advanced vocab!', example: 'موفقیت بدون پشتکار ممکن نیست.' },
        'غوره': { pron: 'ghu-RE', meaning: 'unripe / sour grape', bridge: 'Classic Persian culinary & poetic image', example: 'گر صبر کنی ز غوره حلوا سازی.' },
        'یادآور': { pron: 'yâd-â-VAR', meaning: 'reminder of, evocative of', bridge: 'From یاد (memory) + آور (bringing)', example: 'این بو یادآور دوران کودکی است.' },
        'مهارت‌های': { pron: 'ma-hâ-rat-HÂ-ye', meaning: 'skills', bridge: 'Singular: مهارت (skill)', example: 'مهارت خواندن با تمرین بهتر می‌شود.' },
        'اصطلاحات': { pron: 'es-te-lâ-HÂT', meaning: 'idioms, expressions, terms', bridge: 'Singular: اصطلاح', example: 'اصطلاحات روزمره را یادداشت می‌کنم.' },
        'دایره‌ی': { pron: 'dâ-ye-re-YE', meaning: 'circle / range (دایره‌ی واژگان = vocabulary range)', bridge: 'Standard idiom for vocabulary breadth', example: 'خواندن کتاب دایره‌ی واژگان را بزرگ می‌کند.' },
        'واژگان': { pron: 'vâ-zhe-GÂN', meaning: 'vocabulary, lexicon', bridge: 'Formal for «کلمات / لغات»', example: 'واژگان ادبی زیبایی خاصی دارند.' },
        'گسترده‌تر': { pron: 'gos-tar-de-TAR', meaning: 'wider, broader', bridge: 'From گسترده (wide/extensive)', example: 'دیدگاه گسترده‌تری پیدا کردم.' },
        'پیوند': { pron: 'pey-VAND', meaning: 'bond, connection, link', bridge: 'More poetic than «ارتباط»', example: 'پیوند میان زبان و فرهنگ ناگسستنی است.' }
      }
    },
    {
      id: 'fa-nowruz',
      title: 'نوروز و سفره‌ی هفت‌سین',
      subtitle: 'Poetic vocabulary of renewal, spring, and tradition',
      level: 'Heritage · Cultural Essay',
      minutes: 5,
      paragraphs: [
        {
          text: 'با فرا رسیدن بهار و شکوفا شدن درختان، جشن باستانی نوروز آغاز می‌شود. نوروز تنها تغییر یک عدد در تقویم نیست، بلکه نماد نوزایی طبیعت و امید به روزهای روشن‌تر است.',
          translit: 'Bâ farâ residan-e bahâr o shokufâ shodan-e derakhtân, jashn-e bâstâni-ye Nowruz âghâz mi-shavad. Nowruz tanhâ taghyir-e yek adad dar taqvim nist, balke namâd-e nowzâyi-ye tabiat o omid be ruz-hâ-ye rowshantar ast.',
          translation: 'With the arrival of spring and the blossoming of trees, the ancient celebration of Nowruz begins. Nowruz is not merely the change of a number on the calendar, but a symbol of nature’s rebirth and hope for brighter days.',
          registerNote: 'Written markers: «فرا رسیدن» (arrival of a season/event), «آغاز می‌شود» (begins = شروع می‌شه), «نماد» (symbol).'
        },
        {
          text: 'بر سر سفره‌ی هفت‌سین، هر نشانه معنای ویژه‌ای دارد: سبزه نشانه‌ی سرزندگی است، سمنو نماد فراوانی و برکت، و سیب نشانه‌ی تندرستی و زیبایی.',
          translit: 'Bar sar-e sofre-ye haft-sin, har neshâne ma’nâ-ye vizhe-i dârad: sabze neshâne-ye sarzendegi ast, samanu namâd-e farâvâni o barakat, o sib neshâne-ye tandorosti o zibâyi.',
          translation: 'On the Haft-Sin table, each emblem holds a special meaning: sabzeh is a sign of vitality, samanu a symbol of abundance and blessing, and apple a sign of health and beauty.',
          registerNote: 'Pure Persian vocabulary: «ویژه» (special = مخصوص), «سرزندگی» (vitality), «تندرستی» (health = سلامتی).'
        },
        {
          text: 'در لحظه‌ی تحویل سال، خانواده‌ها در کنار هم آرزوهای نیک می‌کنند و به دیدار بزرگ‌ترها می‌روند. این سنت کهن، گرمای همبستگی را در دل‌ها زنده نگه می‌دارد.',
          translit: 'Dar lahze-ye tahvil-e sâl, khânevâde-hâ dar kenâr-e ham ârezu-hâ-ye nik mi-konand o be didâr-e bozorgtar-hâ mi-ravand. In sonnat-e kohan, garmâ-ye hambastegi râ dar del-hâ zende negah mi-dârad.',
          translation: 'At the moment of the new year’s turn, families gather to make good wishes and visit their elders. This ancient tradition keeps the warmth of solidarity alive in hearts.',
          registerNote: 'Spoken bridge: Written «می‌روند» = spoken «می‌رن»; «کهن» (ancient/time-honored) is a favorite literary adjective.'
        }
      ],
      glosses: {
        'فرا': { pron: 'fa-RÂ re-si-DAN', meaning: 'to arrive / dawn (فرا رسیدن)', bridge: 'Formal for «رسیدن» (for seasons/moments)', example: 'زمان سفر فرا رسید.' },
        'شکوفا': { pron: 'sho-ku-FÂ', meaning: 'blossoming, flourishing', bridge: 'From شکوفه (blossom)', example: 'استعداد او خیلی زود شکوفا شد.' },
        'باستانی': { pron: 'bâs-tâ-NI', meaning: 'ancient, antique', bridge: 'From باستان (antiquity)', example: 'تخت جمشید یک اثر باستانی است.' },
        'آغاز': { pron: 'â-GHÂZ', meaning: 'beginning (آغاز شدن = to begin)', bridge: 'Formal Persian for «شروع»', example: 'فصل جدیدی در زندگی‌ام آغاز شد.' },
        'تقویم': { pron: 'taq-VIM', meaning: 'calendar', bridge: 'Used in everyday & formal Farsi', example: 'تاریخ را در تقویم یادداشت کردم.' },
        'نماد': { pron: 'na-MÂD', meaning: 'symbol, emblem', bridge: 'Modern standard Persian', example: 'کبوتر نماد صلح است.' },
        'نوزایی': { pron: 'now-zâ-YI', meaning: 'rebirth, renaissance', bridge: 'نو (new) + زایی (birth)', example: 'بهار فصل نوزایی زمین است.' },
        'ویژه‌ای': { pron: 'vi-ZHE-i', meaning: 'special, particular', bridge: 'Pure Persian equivalent of «مخصوص»', example: 'این مکان جایگاه ویژه‌ای دارد.' },
        'سرزندگی': { pron: 'sar-zen-de-GI', meaning: 'vitality, liveliness', bridge: 'سر + زنده + گی', example: 'ورزش باعث سرزندگی می‌شود.' },
        'فراوانی': { pron: 'fa-râ-vâ-NI', meaning: 'abundance, plenty', bridge: 'From فراوان (plentiful)', example: 'آرزوی شادی و فراوانی دارم.' },
        'تندرستی': { pron: 'tan-do-ros-TI', meaning: 'health, well-being', bridge: 'Pure Persian for «سلامتی» (تن = body + درست = sound)', example: 'تندرستی بزرگ‌ترین نعمت است.' },
        'سنت': { pron: 'son-NAT', meaning: 'tradition, custom', bridge: 'Plural: سنت‌ها', example: 'سنت‌های قدیمی را حفظ می‌کنیم.' },
        'کهن': { pron: 'ko-HAN', meaning: 'ancient, age-old', bridge: 'Literary synonym for «قدیمی»', example: 'ایران تاریخی کهن دارد.' },
        'همبستگی': { pron: 'ham-bas-te-GI', meaning: 'solidarity, unity, togetherness', bridge: 'هم (together) + بستگی (binding)', example: 'همبستگی خانواده ارزشمند است.' }
      }
    },
    {
      id: 'fa-ai-persian',
      title: 'هوش مصنوعی و آینده‌ی زبان فارسی',
      subtitle: 'Contemporary tech & news Persian prose',
      level: 'Heritage · Modern News Register',
      minutes: 6,
      paragraphs: [
        {
          text: 'در سال‌های اخیر، پیشرفت سریع هوش مصنوعی شیوه‌ی یادگیری زبان‌ها را دگرگون کرده است. امروز هر فرد می‌تواند با کمک ابزارهای هوشمند، متن‌های پیچیده را بخواند و تلفظ خود را فوراً ارزیابی کند.',
          translit: 'Dar sâl-hâ-ye akhir, pishraft-e sari’-e hush-e masnu’i shive-ye yâdgiri-ye zabân-hâ râ degargun karde ast. Emruz har fard mi-tavânad bâ komak-e abzâr-hâ-ye hushmand, matn-hâ-ye pichide râ bekhânad o talaffoz-e khod râ fowran arzyâbi konad.',
          translation: 'In recent years, the rapid progress of artificial intelligence has transformed the way languages are learned. Today anyone can use smart tools to read complex texts and evaluate their pronunciation immediately.',
          registerNote: 'News/Tech vocab: «هوش مصنوعی» (AI), «دگرگون کرده است» (has transformed), «ارزیابی کند» (evaluate).'
        },
        {
          text: 'با این حال، پژوهشگران تأکید می‌کنند که فناوری جایگزین تمرین پیوسته و خواندن روزانه نمی‌شود. مغز انسان برای تثبیت واژگان تازه به تکرار فاصله‌دار و گفتار واقعی نیاز دارد.',
          translit: 'Bâ in hâl, pazhuheshgarân ta’kid mi-konand ke fanâvari jâygozin-e tamrin-e peyvaste o khândan-e ruzâne nemi-shavad. Maghz-e ensân barâ-ye tasbit-e vâzhegân-e tâze be tekrâr-e fâseledâr o goftâr-e vâqe’i niyâz dârad.',
          translation: 'However, researchers emphasize that technology does not replace consistent practice and daily reading. The human brain needs spaced repetition and real speech to consolidate new vocabulary.',
          registerNote: 'High-value connectors: «با این حال» (however / nevertheless), «پژوهشگران» (researchers), «فناوری» (technology).'
        },
        {
          text: 'وقتی فارسی‌زبانان در سراسر جهان به خواندن و نوشتن به خط فارسی ادامه می‌دهند، این زبان پویا و زنده باقی می‌ماند و برای نسل‌های آینده نیز غنی‌تر می‌شود.',
          translit: 'Vaqti fârsi-zabânân dar sarâsar-e jahân be khândan o neveshtan be khatt-e fârsi edâme mi-dehand, in zabân puyâ o zende bâqi mi-mânad o barâ-ye nasl-hâ-ye âyande niz ghanitar mi-shavad.',
          translation: 'When Persian speakers around the world continue reading and writing in the Persian script, the language remains dynamic and alive, and grows even richer for future generations.',
          registerNote: 'Look how clean these modern words are: «پویا» (dynamic), «سراسر جهان» (around the world), «نسل‌های آینده» (future generations).'
        }
      ],
      glosses: {
        'اخیر': { pron: 'a-KHIR', meaning: 'recent (سال‌های اخیر = recent years)', bridge: 'Common in news & essays', example: 'در ماه‌های اخیر پیشرفت زیادی داشتم.' },
        'شیوه‌ی': { pron: 'shi-ve-YE', meaning: 'method, way, style', bridge: 'Formal Persian for «روش / طرز»', example: 'شیوه‌ی جدیدی برای مطالعه پیدا کردم.' },
        'دگرگون': { pron: 'de-gar-GUN', meaning: 'transformed, revolutionized', bridge: 'دگر (other) + گون (form)', example: 'اینترنت ارتباطات را دگرگون کرد.' },
        'پیچیده': { pron: 'pi-chi-DE', meaning: 'complex, intricate', bridge: 'Opposite of ساده (simple)', example: 'موضوع چندان پیچیده نیست.' },
        'تلفظ': { pron: 'ta-laf-FOZ', meaning: 'pronunciation', bridge: 'Essential language-learning word', example: 'تلفظ این کلمه کمی دشوار است.' },
        'ارزیابی': { pron: 'arz-yâ-BI', meaning: 'evaluation, assessment', bridge: 'Formal for «سنجیدن / بررسی»', example: 'هر هفته پیشرفت خود را ارزیابی می‌کنم.' },
        'پژوهشگران': { pron: 'pa-zhu-hesh-ga-RÂN', meaning: 'researchers', bridge: 'Pure Persian for «محققان»', example: 'پژوهشگران نتیجه‌ی جالبی یافتند.' },
        'تأکید': { pron: 'ta’-KID', meaning: 'emphasis (تأکید کردن = emphasize)', bridge: 'Very frequent in news/articles', example: 'او بر اهمیت خواندن تأکید کرد.' },
        'فناوری': { pron: 'fan-â-va-RI', meaning: 'technology', bridge: 'Standard Persian for تکنولوژی', example: 'فناوری کارها را ساده‌تر کرده است.' },
        'جایگزین': { pron: 'jây-go-ZIN', meaning: 'replacement, substitute', bridge: 'جای (place) + گزین (choosing)', example: 'هیچ چیز جایگزین تمرین نمی‌شود.' },
        'پیوسته': { pron: 'pey-vas-TE', meaning: 'consistent, continuous', bridge: 'Formal for «مداوم / همیشگی»', example: 'تلاش پیوسته کلید موفقیت است.' },
        'تثبیت': { pron: 'tas-BIT', meaning: 'consolidation, fixing in memory', bridge: 'Used in science & learning contexts', example: 'مرور منظم به تثبیت حافظه کمک می‌کند.' },
        'پویا': { pron: 'pu-YÂ', meaning: 'dynamic, vibrant, active', bridge: 'Great word for describing culture/language', example: 'جامعه‌ای پویا و خلاق.' },
        'غنی‌تر': { pron: 'gha-ni-TAR', meaning: 'richer', bridge: 'From غنی (rich in content/culture)', example: 'ادبیات فارسی بسیار غنی است.' }
      }
    }
  ],

  flashcards: [
    { id: 'fa-c1', term: 'با این حال', pron: 'bâ in hâl', meaning: 'however, nevertheless', bridge: 'Written connector (spoken: ولی خب / با این وجود)', example: 'هوا سرد بود؛ با این حال پیاده‌روی کردیم.' },
    { id: 'fa-c2', term: 'پشتکار', pron: 'posht-KÂR', meaning: 'perseverance, grit', bridge: 'High-value abstract noun', example: 'با پشتکار می‌توان هر زبانی را آموخت.' },
    { id: 'fa-c3', term: 'دگرگون کردن', pron: 'de-gar-GUN kar-dan', meaning: 'to transform, revolutionize', bridge: 'Elevated form of «عوض کردن»', example: 'این کتاب نگاه مرا دگرگون کرد.' },
    { id: 'fa-c4', term: 'گوش سپردن', pron: 'gush se-por-DAN', meaning: 'to listen attentively', bridge: 'Literary form of «گوش دادن»', example: 'به صدای باران گوش سپردم.' },
    { id: 'fa-c5', term: 'ارزیابی کردن', pron: 'arz-yâ-BI kar-dan', meaning: 'to evaluate, assess', bridge: 'Common in news & academic Farsi', example: 'عملکرد خود را ارزیابی کن.' },
    { id: 'fa-c6', term: 'سرشار از', pron: 'sar-SHÂR az', meaning: 'brimming with, full of', bridge: 'Elevated form of «پر از»', example: 'سخنرانی او سرشار از امید بود.' },
    { id: 'fa-c7', term: 'پژوهشگر', pron: 'pa-zhu-hesh-GAR', meaning: 'researcher', bridge: 'Pure Persian for «محقق»', example: 'پژوهشگران این روش را تأیید کردند.' },
    { id: 'fa-c8', term: 'فرا رسیدن', pron: 'fa-RÂ re-si-DAN', meaning: 'to arrive (season, moment, era)', bridge: 'Formal for «رسیدن»', example: 'بهار بالاخره فرا رسید.' },
    { id: 'fa-c9', term: 'دلپذیر', pron: 'del-pa-ZIR', meaning: 'pleasant, delightful', bridge: 'Lit. "heart-accepting"', example: 'عصر بسیار دلپذیری در پارک بود.' },
    { id: 'fa-c10', term: 'روزمرگی', pron: 'ruz-mar-re-GI', meaning: 'daily routine, monotony', bridge: 'From روزمره (everyday)', example: 'گاهی باید از روزمرگی فاصله گرفت.' },
    { id: 'fa-c11', term: 'نیز', pron: 'niz', meaning: 'also, too', bridge: 'Written equivalent of «هم»', example: 'او نیز در این جلسه حضور داشت.' },
    { id: 'fa-c12', term: 'مانند', pron: 'mâ-NAND', meaning: 'like, similar to', bridge: 'Written equivalent of «مثلِ»', example: 'این شهر مانند موزه است.' },
    { id: 'fa-c13', term: 'تندرستی', pron: 'tan-do-ros-TI', meaning: 'health, well-being', bridge: 'Pure Persian for «سلامتی»', example: 'برای شما تندرستی آرزو می‌کنم.' },
    { id: 'fa-c14', term: 'همبستگی', pron: 'ham-bas-te-GI', meaning: 'solidarity, unity', bridge: 'Common in essays & news', example: 'همبستگی اجتماعی بسیار مهم است.' },
    { id: 'fa-c15', term: 'پویا', pron: 'pu-YÂ', meaning: 'dynamic, lively', bridge: 'Describes systems, languages, people', example: 'فرهنگ فارسی بسیار پویا است.' },
    { id: 'fa-c16', term: 'واژگان', pron: 'vâ-zhe-GÂN', meaning: 'vocabulary, lexicon', bridge: 'Formal for «لغات / کلمات»', example: 'دایره‌ی واژگان فارسی‌ام گسترده‌تر شده است.' },
    { id: 'fa-c17', term: 'نه تنها ... بلکه ...', pron: 'na tan-HÂ ... bal-KE ...', meaning: 'not only ... but also ...', bridge: 'Great connector for articulate speech', example: 'نه تنها می‌خوانم، بلکه می‌نویسم.' },
    { id: 'fa-c18', term: 'مکث کردن', pron: 'maks kar-DAN', meaning: 'to pause briefly', bridge: 'Formal for «یه لحظه صبر کردن»', example: 'پیش از پاسخ دادن کمی مکث کرد.' }
  ],

  hvptPairs: [
    {
      id: 'fa-hv1',
      focus: 'Script Reading: Silent و (خو)',
      tip: 'In Persian script, «خوا» is often pronounced «khâ» (silent و) — distinguishing homophones in reading!',
      a: { word: 'خواست', pron: 'khâst', meaning: 'wanted / wish (خواستن)' },
      b: { word: 'خاست', pron: 'khâst', meaning: 'rose up (برخاستن)' }
    },
    {
      id: 'fa-hv2',
      focus: 'Unwritten Short Vowels (Homographs)',
      tip: 'Context decides the unwritten short vowel! «شیر» has three famous meanings depending on vowel/context.',
      a: { word: 'شیرِ جنگل', pron: 'shir-e jangal', meaning: 'lion of the jungle' },
      b: { word: 'شیرِ تازه', pron: 'shir-e tâze', meaning: 'fresh milk (or faucet!)' }
    },
    {
      id: 'fa-hv3',
      focus: 'Script Contrast: س vs. ص',
      tip: 'Both sound like /s/ in modern Farsi, so visual recognition in reading is what separates their meanings!',
      a: { word: 'سفر', pron: 'sa-FAR', meaning: 'journey, travel' },
      b: { word: 'صفر', pron: 'sefr', meaning: 'zero' }
    },
    {
      id: 'fa-hv4',
      focus: 'Script Contrast: ت vs. ط',
      tip: 'Identical /t/ sound, completely different words in Persian reading.',
      a: { word: 'حیات', pron: 'ha-YÂT', meaning: 'life, existence' },
      b: { word: 'حیاط', pron: 'ha-YÂT', meaning: 'courtyard, yard' }
    },
    {
      id: 'fa-hv5',
      focus: 'Stress Shift: Indicative vs. Subjunctive',
      tip: 'In «می‌رَوَم» stress lands on the prefix «می» (or stem); in «بِرَوَم» stress jumps sharply to «بِ».',
      a: { word: 'می‌روم', pron: 'MI-ra-vam', meaning: 'I go / I am going' },
      b: { word: 'بروم', pron: 'BE-ra-vam', meaning: '(that) I go (subjunctive)' }
    }
  ],

  shadowing: [
    {
      id: 'fa-sh1',
      title: 'Articulate formal phrasing',
      text: 'خواندن روزانه نه تنها دایره‌ی واژگان را گسترده‌تر می‌کند، بلکه آرامش عمیقی به ذهن می‌بخشد.',
      stressGuide: 'Khân-dan-e ru-zâ-NE na tan-HÂ dâ-ye-re-ye vâ-zhe-GÂN râ gos-tar-de-TAR mi-ko-nad...',
      translation: 'Daily reading not only widens vocabulary range, but also grants deep calm to the mind.',
      rhythmTip: 'Keep the ezafe (-e) links light and crisp: «خواندنِ روزانه»، «دایره‌ی واژگان»، «آرامشِ عمیقی».'
    },
    {
      id: 'fa-sh2',
      title: 'Using a classic proverb naturally',
      text: 'همان‌طور که می‌گویند، گر صبر کنی ز غوره حلوا سازی؛ هر مهارتی به زمان نیاز دارد.',
      stressGuide: 'Ha-mân-TOWR ke mi-gu-YAND, gar SABR ko-ni ze ghu-RE hal-VÂ sâ-zi...',
      translation: 'As they say, with patience sour grapes become halva; every skill takes time.',
      rhythmTip: 'Pause briefly after «می‌گویند» and let the proverb flow rhythmically.'
    },
    {
      id: 'fa-sh3',
      title: 'Modern tech & language',
      text: 'با این حال، فناوری نمی‌تواند جایگزین تمرین پیوسته و گفت‌وگوی واقعی شود.',
      stressGuide: 'Bâ in HÂL, fan-â-va-RI ne-mi-ta-vâ-nad jây-go-ZIN-e tam-RIN-e pey-vas-TE shavad.',
      translation: 'However, technology cannot replace consistent practice and real conversation.',
      rhythmTip: 'Pronounce the formal «نمی‌تواند» smoothly rather than dropping into spoken «نمی‌تونه».'
    }
  ],

  speakingPrompts: [
    {
      id: 'fa-sp1',
      topic: 'یک خاطره‌ی شیرین از نوروز یا خانواده',
      prompt: 'Tell a story about a favorite family or Nowruz memory — challenge yourself to include 3 formal/rich words (e.g., دلپذیر، همبستگی، یادآور، آرامش).',
      starters: ['یکی از خاطرات دلپذیر من...', 'این لحظه همیشه یادآور... است', 'با این حال، بهترین بخش آن...']
    },
    {
      id: 'fa-sp2',
      topic: 'نقش فناوری در زندگی روزمره',
      prompt: 'Discuss how technology has changed daily life in 4 → 3 → 2 minutes using elevated vocabulary (فناوری، دگرگون کردن، پیوسته، با این حال).',
      starters: ['در سال‌های اخیر، فناوری زندگی ما را دگرگون کرده است...', 'نه تنها... بلکه...', 'از سوی دیگر...']
    },
    {
      id: 'fa-sp3',
      topic: 'کتابی یا فیلمی که دیدگاه شما را تغییر داد',
      prompt: 'Describe a book, poem, or film that stayed with you and why.',
      starters: ['اثری که تأثیر عمیقی بر من گذاشت...', 'این داستان سرشار از...', 'به نظر من، پیام اصلی آن...']
    }
  ],

  quizBank: [
    {
      id: 'fa-q1',
      type: 'bridge',
      prompt: 'Register Bridge: What is the formal written equivalent of spoken «می‌خوام برم خونه»?',
      sentence: 'Choose the standard written Persian form:',
      options: ['می‌خواهم به خانه بروم', 'می‌خوام به خونه برم', 'خواستم خانه رفتم', 'می‌خوانم به خانه بروم'],
      answer: 'می‌خواهم به خانه بروم',
      hint: 'In written Farsi, «خوام» expands to «خواهم» and «خونه» returns to «خانه».',
      explanation: 'Bridging colloquial «آ ← و» shifts (خونه/خانه، نون/نان) is the fastest way to read Farsi fluently.'
    },
    {
      id: 'fa-q2',
      type: 'cloze',
      prompt: 'Choose the elevated word meaning "brimming with / rich in":',
      sentence: 'ادبیات فارسی ______ ضرب‌المثل‌های زیبا و آموزنده است.',
      options: ['سرشار از', 'مکث', 'تقویم', 'غوره'],
      answer: 'سرشار از',
      hint: 'Think of the formal, poetic upgrade to «پر از».',
      explanation: '«سرشار از» (sarshâr az) means "brimming with / rich in".'
    },
    {
      id: 'fa-q3',
      type: 'bridge',
      prompt: 'Script Reading Challenge: Which word means "journey / travel"?',
      sentence: 'Both sound like /safar/ or /sefr/ — trust your eyes!',
      options: ['سفر', 'صفر', 'ثمر', 'سحر'],
      answer: 'سفر',
      hint: 'Look for the letter «س» (sin), not «ص» (sâd).',
      explanation: '«سفر» (safar) = journey; «صفر» (sefr) = zero.'
    },
    {
      id: 'fa-q4',
      type: 'cloze',
      prompt: 'Complete the sentence with the formal connector meaning "however":',
      sentence: 'خواندن خط فارسی در آغاز کمی زمان می‌برد؛ ______، با تمرین روزانه بسیار لذت‌بخش می‌شود.',
      options: ['با این حال', 'برای نمونه', 'تندرستی', 'آفتاب'],
      answer: 'با این حال',
      hint: 'Literally "with this state" = nevertheless / however.',
      explanation: '«با این حال» (bâ in hâl) is one of the most useful formal connectors.'
    },
    {
      id: 'fa-q5',
      type: 'audio',
      prompt: 'Listen to the Persian sentence and pick the accurate meaning:',
      audioText: 'خواندن کتاب دایره‌ی واژگان ما را گسترده‌تر می‌کند.',
      options: [
        'Reading books widens our vocabulary range.',
        'Listening to music helps us sleep faster.',
        'Traveling in autumn is very pleasant.',
        'Technology replaces daily practice.'
      ],
      answer: 'Reading books widens our vocabulary range.',
      hint: 'Listen for «خواندن کتاب» (reading books) and «واژگان» (vocabulary).',
      explanation: '«دایره‌ی واژگان» = vocabulary range; «گسترده‌تر» = wider.'
    },
    {
      id: 'fa-q6',
      type: 'speak',
      prompt: 'Read this elevated Persian sentence aloud:',
      targetText: 'هوای صبح پاییزی خنک و دلپذیر بود',
      translation: 'The autumn morning air was cool and pleasant',
      hint: 'Pronunciation: Havâ-ye sobh-e pâyizi khonak o delpazir bud.',
      explanation: 'Reading formal prose aloud strengthens the bridge between your fluent spoken Farsi and Persian script.'
    },
    {
      id: 'fa-q7',
      type: 'bridge',
      prompt: 'Pure Persian Vocabulary: What does «پژوهشگر» (pazhuheshgar) mean?',
      sentence: 'Common in modern Persian news and science articles.',
      options: ['Researcher', 'Painter', 'Traveler', 'Poet'],
      answer: 'Researcher',
      hint: 'From «پژوهش» (research) + «گر» (doer).',
      explanation: '«پژوهشگر» is the standard modern Persian word for researcher.'
    },
    {
      id: 'fa-q8',
      type: 'speak',
      prompt: 'Read this proverb aloud in Persian:',
      targetText: 'گر صبر کنی ز غوره حلوا سازی',
      translation: 'If you are patient, from sour grapes you will make halva',
      hint: 'Gar sabr koni ze ghure halvâ sâzi.',
      explanation: 'Classic Persian proverb celebrating patience and steady mastery.'
    }
  ]
};
