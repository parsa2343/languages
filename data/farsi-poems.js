// Classical Persian Poetry Studio — Hafez, Rumi (Molana), and Ferdowsi
// Authentic, canonical couplets (بیت) with English phonetic guides, line-by-line translations,
// literary notes, and clickable poetic vocabulary glosses.

export const FARSI_POEMS = [
  {
    id: 'poem-hafez-yusuf',
    poet: 'Hafez',
    poetFarsi: 'حافظ شیرازی',
    title: 'یوسف گمگشته بازآید به کنعان غم مخور',
    englishTitle: 'Lost Joseph Shall Return to Canaan — Grieve Not',
    era: '14th Century · Ghazal (غزل)',
    difficultyMult: 1.35,
    intro: 'One of Hafez’s most beloved ghazals of hope and resilience. Notice the rhythmic refrain «غم مخور» (gham makhor — grieve not) anchoring every couplet.',
    couplets: [
      {
        line1: 'یوسف گمگشته بازآید به کنعان غم مخور',
        line2: 'کلبه احزان شود روزی گلستان غم مخور',
        phonetics: 'Yusef-e gom-gashte bâz-âyad be Kan’ân, gham makhor / Kolbe-ye ahzân shavad ruzi golestân, gham makhor',
        translation: 'Lost Joseph shall return to Canaan — grieve not; the hut of sorrows will one day become a rose garden — grieve not.',
        note: 'Alludes to the story of Prophet Joseph (یوسف) returning to Jacob in Canaan; «کلبه احزان» (hut of sorrows) transforms into «گلستان» (rose garden).'
      },
      {
        line1: 'ای دل غمدیده حالت به شود دل بد مکن',
        line2: 'وین سر شوریده باز آید به سامان غم مخور',
        phonetics: 'Ey del-e gham-dide hâlat beh shavad, del bad makon / Vin sar-e shuride bâz âyad be sâmân, gham makhor',
        translation: 'O sorrowful heart, your state will improve — do not lose heart; and this bewildered mind will find order again — grieve not.',
        note: 'Classical contractions: «وین» = «و این» (and this); «به شود» = «بهتر می‌شود» (will become better).'
      },
      {
        line1: 'دور گردون گر دو روزی بر مراد ما نرفت',
        line2: 'دائماً یکسان نباشد حال دوران غم مخور',
        phonetics: 'Dowr-e gardun gar do ruzi bar morâd-e mâ naraft / Dâ’eman yeksân nabâshad hâl-e dowrân, gham makhor',
        translation: 'If the turning of the heavens for a couple of days went not as we wished, the state of the times does not remain the same forever — grieve not.',
        note: '«دور گردون» = the turning wheel of the sky/fortune; «بر مراد ما» = according to our wish.'
      },
      {
        line1: 'هان مشو نومید چون واقف نه‌ای از سر غیب',
        line2: 'باشد اندر پرده بازی‌های پنهان غم مخور',
        phonetics: 'Hân mashow nowmid chon vâqef ne-i az serr-e gheyb / Bâshad andar parde bâzi-hâ-ye penhân, gham makhor',
        translation: 'Beware, do not despair, for you do not know the secret of the unseen; behind the curtain there are hidden plays unfolding — grieve not.',
        note: '«نومید» = «ناامید» (hopeless); «اندر پرده» = behind the veil/curtain.'
      }
    ],
    glosses: {
      'گمگشته': { pron: 'gom-gash-TE', meaning: 'lost, gone astray', bridge: 'Poetic form of «گم‌شده»', example: 'گنج گمگشته را یافتیم.' },
      'مخور': { pron: 'ma-KHOR', meaning: 'do not grieve / do not partake (غم مخور)', bridge: 'Classical negative imperative («مـ» instead of «نـ»)', example: 'غم مخور، همه چیز درست می‌شود.' },
      'احزان': { pron: 'ah-ZÂN', meaning: 'sorrows, griefs (plural of حزن)', bridge: 'Classical poetic plural', example: 'کلبه احزان به گلستان تبدیل شد.' },
      'گلستان': { pron: 'go-les-TÂN', meaning: 'rose garden', bridge: 'گل (flower) + ستان (place of)', example: 'بهار زمین را گلستان می‌کند.' },
      'شوریده': { pron: 'shu-ri-DE', meaning: 'passionate, bewildered, restless', bridge: 'Classic Sufi/Hafez adjective for the lover’s mind', example: 'دل شوریده آرام گرفت.' },
      'سامان': { pron: 'sâ-MÂN', meaning: 'order, peace, stability', bridge: 'به سامان آمدن = to settle into order', example: 'کارها دوباره به سامان رسید.' },
      'گردون': { pron: 'gar-DUN', meaning: 'the revolving heavens, fate', bridge: 'From گشتن/گردیدن (to turn)', example: 'چرخ گردون همیشه در چرخش است.' },
      'مراد': { pron: 'mo-RÂD', meaning: 'wish, desire, aim', bridge: 'بر مراد = as wished', example: 'به مراد دل خود رسید.' },
      'نومید': { pron: 'now-MID', meaning: 'hopeless, despairing', bridge: 'Poetic contraction of «ناامید»', example: 'هرگز نومید مشو.' },
      'غیب': { pron: 'gheyb', meaning: 'the unseen, mystery', bridge: 'سرّ غیب = secret of the unseen', example: 'از اسرار غیب آگاه نیستیم.' }
    }
  },
  {
    id: 'poem-hafez-saki',
    poet: 'Hafez',
    poetFarsi: 'حافظ شیرازی',
    title: 'الا یا ایها الساقی',
    englishTitle: 'Love Seemed Easy at First',
    era: '14th Century · Opening Ghazal of Divan-e Hafez',
    difficultyMult: 1.4,
    intro: 'The celebrated opening ghazal of Hafez’s Divan, blending Persian lyricism with mystical longing and the famous image of the «شب تاریک و بیم موج» (dark night and fear of waves).',
    couplets: [
      {
        line1: 'الا یا ایها الساقی ادر کاساً و ناولها',
        line2: 'که عشق آسان نمود اول ولی افتاد مشکل‌ها',
        phonetics: 'Alâ yâ ayyohas-sâqi ader ka’san va nâvelhâ / Ke eshq âsân nemud avval, vali oftâd moshkel-hâ',
        translation: 'O cupbearer, pass around the cup and hand it to me — for love seemed easy at first, yet hardships fell upon the path.',
        note: 'The first hemistich is Arabic (a classic literary device called ملمّع / molamma’) and the second is pure Persian.'
      },
      {
        line1: 'به بوی نافه‌ای کاخر صبا زان طره بگشاید',
        line2: 'ز تاب جعد مشکینش چه خون افتاد در دل‌ها',
        phonetics: 'Be bu-ye nâfe-i k-âkhar sabâ z-ân torre bogshâyad / Ze tâb-e ja’d-e moshkinash che khun oftâd dar del-hâ',
        translation: 'In hope of the musk-scent that the morning breeze will release from those locks, what longing fell into hearts from the curl of those dark tresses.',
        note: '«صبا» (sabâ) is the gentle dawn breeze — the messenger between lovers in Persian poetry.'
      },
      {
        line1: 'شب تاریک و بیم موج و گردابی چنین هایل',
        line2: 'کجا دانند حال ما سبکباران ساحل‌ها',
        phonetics: 'Shab-e târik o bim-e mowj o gerdâb-i chenin hâyel / Kojâ dânand hâl-e mâ sabok-bârân-e sâhel-hâ',
        translation: 'A dark night, the terror of waves, and so dreadful a whirlpool — how could the lightly burdened ones upon the shore ever know our state?',
        note: 'One of the most quoted couplets in Persian! «سبکباران ساحل‌ها» = those standing safely on the shore.'
      },
      {
        line1: 'حضوری گر همی‌خواهی از او غایب مشو حافظ',
        line2: 'متی ما تلق من تهوی دع الدنیا و اهملها',
        phonetics: 'Hozuri gar hami-khâhi az u ghâyeb mashow Hâfez / Matâ mâ talqa man tahwâ da’id-donyâ va ahmelhâ',
        translation: 'If you desire presence, O Hafez, do not be absent from Him; when you meet the one you love, let go of the world and leave it behind.',
        note: '«همی‌خواهی» is the classical poetic form of «می‌خواهی».'
      }
    ],
    glosses: {
      'ساقی': { pron: 'sâ-QI', meaning: 'cupbearer, wine-bringer (spiritual guide)', bridge: 'Central symbol in Hafez’s poetry', example: 'ساقی جام را پر کرد.' },
      'نمود': { pron: 'ne-MUD', meaning: 'appeared, seemed (نمودن)', bridge: 'In poetry, نمودن often means «به نظر رسیدن» (to seem)', example: 'راه در آغاز آسان نمود.' },
      'صبا': { pron: 'sa-BÂ', meaning: 'the gentle morning / east breeze', bridge: 'باد صبا = poetic messenger breeze', example: 'باد صبا پیام بهار را آورد.' },
      'بیم': { pron: 'bim', meaning: 'fear, dread', bridge: 'Literary synonym for «ترس»', example: 'بی‌بیم و هراس سخن گفت.' },
      'گردابی': { pron: 'ger-dâ-BI', meaning: 'a whirlpool', bridge: 'گرد (spinning) + آب (water)', example: 'کشتی از گرداب گذشت.' },
      'هایل': { pron: 'hâ-YEL', meaning: 'terrifying, immense, dreadful', bridge: 'Classical dramatic adjective', example: 'موجی هایل برخاست.' },
      'سبکباران': { pron: 'sa-bok-bâ-RÂN', meaning: 'the lightly burdened, carefree ones', bridge: 'سبک (light) + بار (load)', example: 'سبکباران ساحل‌ها از طوفان بی‌خبرند.' }
    }
  },
  {
    id: 'poem-rumi-ney',
    poet: 'Rumi',
    poetFarsi: 'مولانا جلال‌الدین بلخی',
    title: 'بشنو از نی چون حکایت می‌کند (نی‌نامه)',
    englishTitle: 'Listen to the Reed Flute (Opening of the Masnavi)',
    era: '13th Century · Masnavi-ye Ma’navi (مثنوی معنوی)',
    difficultyMult: 1.3,
    intro: 'The iconic opening of Rumi’s Masnavi. Read aloud with a gentle, storytelling cadence — the reed flute sings of separation from its reed-bed home.',
    couplets: [
      {
        line1: 'بشنو از نی چون حکایت می‌کند',
        line2: 'از جدایی‌ها شکایت می‌کند',
        phonetics: 'Beshnow az ney chon hekâyat mi-konad / Az jodâyi-hâ shekâyat mi-konad',
        translation: 'Listen to the reed flute, how it tells its tale, complaining of separations.',
        note: 'Notice the smooth rhythm: «بشنو» (beshnow — listen!) opens the entire 25,000-couplet Masnavi.'
      },
      {
        line1: 'کز نیستان تا مرا ببریده‌اند',
        line2: 'در نفیرم مرد و زن نالیده‌اند',
        phonetics: 'K-az neyestân tâ marâ bobride-and / Dar nafiram mard o zan nâlide-and',
        translation: 'Ever since they cut me from the reed-bed, men and women have wept in my lament.',
        note: '«کز» = «که از» (that from); «نیستان» = reed-bed; «نفیر» = plaintive cry/melody.'
      },
      {
        line1: 'سینه خواهم شرحه‌شرحه از فراق',
        line2: 'تا بگویم شرح درد اشتیاق',
        phonetics: 'Sine khâham sharhe-sharhe az ferâq / Tâ beguyam sharh-e dard-e eshtiyâq',
        translation: 'I seek a heart torn open by separation, so that I may tell the story of the ache of longing.',
        note: '«فراق» (ferâq) = separation; «اشتیاق» (eshtiyâq) = deep yearning/passion.'
      },
      {
        line1: 'هر کسی کو دور ماند از اصل خویش',
        line2: 'باز جوید روزگار وصل خویش',
        phonetics: 'Har kasi k-u dur mând az asl-e khish / Bâz juyad ruzgâr-e vasl-e khish',
        translation: 'Whoever remains far from their own origin seeks once again the time of their union.',
        note: '«کو» = «که او» (who); «خویش» = «خود» (one’s own); «وصل» = union (opposite of فراق).'
      }
    ],
    glosses: {
      'حکایت': { pron: 'he-kâ-YAT', meaning: 'tale, story, narrative', bridge: 'Also used in modern Farsi', example: 'حکایت جالبی تعریف کرد.' },
      'نیستان': { pron: 'ne-yes-TÂN', meaning: 'reed-bed', bridge: 'نی (reed) + ستان (place of)', example: 'نی از نیستان جدا شد.' },
      'نفیر': { pron: 'na-FIR', meaning: 'wail, plaintive melody', bridge: 'Classical poetic noun', example: 'نفیر نی در شب پیچید.' },
      'فراق': { pron: 'fe-RÂQ', meaning: 'separation, parting', bridge: 'Opposite of «وصل» (union)', example: 'درد فراق سنگین است.' },
      'اشتیاق': { pron: 'esh-ti-YÂQ', meaning: 'intense longing, eagerness', bridge: 'Common in elevated modern Farsi too!', example: 'با اشتیاق منتظر دیدار شما هستم.' },
      'خویش': { pron: 'khish', meaning: 'one’s own, self (silent و!)', bridge: 'Literary synonym for «خود»', example: 'به اصل خویش بازگشت.' },
      'وصل': { pron: 'vasl', meaning: 'union, reunion', bridge: 'Opposite of «فراق»', example: 'روزگار وصل نزدیک است.' }
    }
  },
  {
    id: 'poem-rumi-bihamegan',
    poet: 'Rumi',
    poetFarsi: 'مولانا جلال‌الدین بلخی',
    title: 'بی همگان به سر شود، بی‌تو به سر نمی‌شود',
    englishTitle: 'Without Everyone Life Goes On — Without You, It Cannot',
    era: '13th Century · Divan-e Shams (دیوان شمس)',
    difficultyMult: 1.25,
    intro: 'A musical, ecstatic ghazal from Rumi’s Divan-e Shams with an unmistakable rhythmic heartbeat. Wonderful for practicing poetic cadence and stress.',
    couplets: [
      {
        line1: 'بی همگان به سر شود، بی‌تو به سر نمی‌شود',
        line2: 'داغ تو دارد این دلم، جای دگر نمی‌شود',
        phonetics: 'Bi hamegân be sar shavad, bi to be sar nemi-shavad / Dâgh-e to dârad in delam, jâ-ye degar nemi-shavad',
        translation: 'Without everyone else life can go on; without you, it cannot. This heart of mine bears your brand; it has room for no other.',
        note: '«به سر شدن» = to pass / to manage life; «دگر» = poetic contraction of «دیگر».'
      },
      {
        line1: 'دیده عقل مست تو، چرخه چرخ پست تو',
        line2: 'گوش طرب به دست تو، بی‌تو به سر نمی‌شود',
        phonetics: 'Dide-ye aql mast-e to, charkhe-ye charkh past-e to / Gush-e tarab be dast-e to, bi to be sar nemi-shavad',
        translation: 'The eye of reason is intoxicated by you, the wheel of the heavens bows beneath you; the ear of joy is in your hand — without you, life cannot go on.',
        note: '«دیده» = eye (poetic for چشم); «طرب» = joy, musical delight.'
      },
      {
        line1: 'جان ز تو جوش می‌کند، دل ز تو نوش می‌کند',
        line2: 'عقل خروش می‌کند، بی‌تو به سر نمی‌شود',
        phonetics: 'Jân ze to jush mi-konad, del ze to nush mi-konad / Aql khorush mi-konad, bi to be sar nemi-shavad',
        translation: 'The soul overflows because of you, the heart drinks sweet nectar from you; reason cries out — without you, life cannot go on.',
        note: 'Notice the internal rhymes: «جوش / نوش / خروش» (jush / nush / khorush)!'
      },
      {
        line1: 'گر تو سری قدم شوم، ور تو کفی علم شوم',
        line2: 'ور بروی عدم شوم، بی‌تو به سر نمی‌شود',
        phonetics: 'Gar to sari qadam shavam, var to kafi alam shavam / Var beravi adam shavam, bi to be sar nemi-shavad',
        translation: 'If you are the head, I become the footstep; if you are the hand, I become the banner; and if you depart, I become nothingness — without you, life cannot go on.',
        note: '«ور» = «و اگر» (and if); «عدم» = non-existence / nothingness.'
      }
    ],
    glosses: {
      'همگان': { pron: 'ha-me-GÂN', meaning: 'everyone, all people', bridge: 'Formal/poetic form of «همه»', example: 'این خبر بر همگان آشکار شد.' },
      'دیده': { pron: 'di-DE', meaning: 'eye, vision', bridge: 'Poetic synonym for «چشم»', example: 'دیده به راه تو دوخته‌ام.' },
      'طرب': { pron: 'ta-RAB', meaning: 'joy, delight, musical ecstasy', bridge: 'Classic Divan-e Shams word', example: 'ساز و نوای طرب بلند شد.' },
      'خروش': { pron: 'kho-RUSH', meaning: 'roar, outcry, surge', bridge: 'خروش کردن = to roar / cry out', example: 'دریا در خروش بود.' },
      'عدم': { pron: 'a-DAM', meaning: 'nothingness, non-existence', bridge: 'Opposite of «وجود» (existence)', example: 'از عدم به وجود آمد.' }
    }
  },
  {
    id: 'poem-ferdowsi-kherad',
    poet: 'Ferdowsi',
    poetFarsi: 'حکیم ابوالقاسم فردوسی',
    title: 'به نام خداوند جان و خرد',
    englishTitle: 'In the Name of the Lord of Soul and Wisdom (Opening of the Shahnameh)',
    era: '10th–11th Century · Shahnameh (شاهنامه)',
    difficultyMult: 1.35,
    intro: 'The majestic opening of Ferdowsi’s epic Shahnameh — celebrated for its pure Persian vocabulary and heroic, resonant rhythm (بحر متقارب).',
    couplets: [
      {
        line1: 'به نام خداوند جان و خرد',
        line2: 'کزین برتر اندیشه برنگذرد',
        phonetics: 'Be nâm-e khodâvand-e jân o kherad / K-az in bartar andishe bar-nagzarad',
        translation: 'In the name of the Lord of soul and wisdom, beyond whom no thought can ever pass.',
        note: '«خرد» (kherad) = wisdom/intellect — the foundational virtue of the entire Shahnameh.'
      },
      {
        line1: 'خداوند نام و خداوند جای',
        line2: 'خداوند روزی‌ده رهنمای',
        phonetics: 'Khodâvand-e nâm o khodâvand-e jây / Khodâvand-e ruzi-deh-e rah-namây',
        translation: 'Lord of honor and Lord of place; the Lord who grants sustenance and guides the way.',
        note: 'Pure Persian compounds: «روزی‌ده» (sustenance-giver) and «رهنمای» (path-guide).'
      },
      {
        line1: 'خداوند کیوان و گردان سپهر',
        line2: 'فروزنده ماه و ناهید و مهر',
        phonetics: 'Khodâvand-e Keyvân o gardân sepehr / Foruzande-ye mâh o Nâhid o Mehr',
        translation: 'Lord of Saturn and the revolving firmament, kindler of the Moon, Venus, and the Sun.',
        note: 'Classical Persian astronomy: «کیوان» = Saturn, «سپهر» = sky/cosmos, «ناهید» = Venus, «مهر» = Sun.'
      },
      {
        line1: 'ز نام و نشان و گمان برتر است',
        line2: 'نگارنده برشده پیکر است',
        phonetics: 'Ze nâm o neshân o gomân bartar ast / Negârande-ye bar-shode peykar ast',
        translation: 'He is above name, sign, and conjecture; He is the painter of the lofty celestial vault.',
        note: '«نگارنده» = painter/creator; «برشده پیکر» = the elevated starry sky.'
      }
    ],
    glosses: {
      'خرد': { pron: 'khe-RAD', meaning: 'wisdom, intellect, reason', bridge: 'Pure Persian cornerstone word (also خردمند = wise)', example: 'خرد بهترین راهنمای انسان است.' },
      'اندیشه': { pron: 'an-di-SHE', meaning: 'thought, reflection, mind', bridge: 'Used in both classical & modern Persian', example: 'اندیشه‌ی نیک گفتار نیک می‌آورد.' },
      'رهنمای': { pron: 'rah-na-MÂY', meaning: 'guide, leader', bridge: 'Modern spelling: راهنما', example: 'کتاب رهنمای راه ماست.' },
      'سپهر': { pron: 'se-PEHR', meaning: 'sky, cosmos, firmament', bridge: 'Pure Persian poetic word for آسمان', example: 'ستارگان در سپهر می‌درخشند.' },
      'فروزنده': { pron: 'fo-ru-zan-DE', meaning: 'kindler, illuminator', bridge: 'From افروختن (to kindle/light)', example: 'خورشید فروزنده‌ی روز است.' },
      'نگارنده': { pron: 'ne-gâ-ran-DE', meaning: 'painter, writer, creator', bridge: 'Modern Farsi: author/writer of an article!', example: 'نگارنده‌ی این مقاله پژوهشگر است.' }
    }
  },
  {
    id: 'poem-ferdowsi-tavana',
    poet: 'Ferdowsi',
    poetFarsi: 'حکیم ابوالقاسم فردوسی',
    title: 'توانا بود هر که دانا بود',
    englishTitle: 'Mighty Is Whoever Is Wise (In Praise of Knowledge)',
    era: '10th–11th Century · Shahnameh (شاهنامه)',
    difficultyMult: 1.25,
    intro: 'Ferdowsi’s famous celebration of knowledge and lifelong learning — crisp, memorable couplets that every Persian speaker recognizes immediately.',
    couplets: [
      {
        line1: 'توانا بود هر که دانا بود',
        line2: 'ز دانش دل پیر برنا بود',
        phonetics: 'Tavânâ bovad har ke dânâ bovad / Ze dânesh del-e pir bornâ bovad',
        translation: 'Mighty is whoever is wise; through knowledge, even the elder’s heart stays young.',
        note: 'Notice the classical pronunciation «بُوَد» (bovad = باشد / is) and «برنا» (bornâ = جوان / youthful).'
      },
      {
        line1: 'خرد بهتر از هر چه ایزد بداد',
        line2: 'ستایش خرد را به از راه داد',
        phonetics: 'Kherad behtar az har che izad be-dâd / Setâyesh kherad râ beh az râh-e dâd',
        translation: 'Wisdom is better than all else that God has bestowed; to praise wisdom is the noblest path of justice.',
        note: '«ایزد» (izad) = pure Persian word for God; «داد» (dâd) = justice.'
      },
      {
        line1: 'خرد رهنمای و خرد دلگشای',
        line2: 'خرد دست گیرد به هر دو سرای',
        phonetics: 'Kherad rah-namây o kherad del-goshây / Kherad dast girad be har do sarây',
        translation: 'Wisdom is the guide and wisdom gladdens the heart; wisdom holds your hand in both worlds.',
        note: '«دلگشای» = heart-opening / joyful; «هر دو سرای» = both this world and the next.'
      },
      {
        line1: 'از او شادمانی وز او مردمیست',
        line2: 'از اویت فزونی وز اویت کمیست',
        phonetics: 'Az u shâdmâni v-az u mardomist / Az uyat fozuni v-az uyat kamist',
        translation: 'From wisdom comes joy and from it comes humanity; from it comes abundance, and without it comes loss.',
        note: '«مردمی» (mardomi) = humanity, nobility of character.'
      }
    ],
    glosses: {
      'توانا': { pron: 'ta-vâ-NÂ', meaning: 'capable, mighty, strong', bridge: 'From توانستن (to be able)', example: 'انسان دانا و توانا.' },
      'دانا': { pron: 'dâ-NÂ', meaning: 'wise, knowledgeable', bridge: 'From دانستن (to know)', example: 'سخن دانا ارزشمند است.' },
      'برنا': { pron: 'bor-NÂ', meaning: 'youthful, young, vigorous', bridge: 'Pure Persian literary synonym for «جوان»', example: 'با یادگیری، ذهن همیشه برنا می‌ماند.' },
      'ایزد': { pron: 'i-ZAD', meaning: 'God, the Divine', bridge: 'Pure classical Persian', example: 'به نام ایزد یکتا.' },
      'ستایش': { pron: 'se-tâ-YESH', meaning: 'praise, admiration', bridge: 'From ستودن (to praise)', example: 'تلاش او شایسته‌ی ستایش است.' },
      'دلگشای': { pron: 'del-go-SHÂY', meaning: 'heart-opening, cheering, delightful', bridge: 'دل (heart) + گشای (opening)', example: 'باغی سبز و دلگشا.' },
      'شادمانی': { pron: 'shâd-mâ-NI', meaning: 'joy, gladness', bridge: 'From شاد (happy)', example: 'نوروز فصل شادمانی است.' }
    }
  }
];
