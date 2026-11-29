/* =====================================================================
   NXT — PROJECT DATA
   ---------------------------------------------------------------------
   One object = one project. To add a real project, copy any object,
   change the fields and drop the photos into assets/images/.
   No other code needs to change.

   Fields:
     id          unique number or string
     side        "left" | "right"  — which drum shows the project
     title       string OR { en, ru, ar }
     location    string OR { en, ru, ar }  (Dubai district)
     workType    fitout | renovation | marble | tile | parquet | metal | glass | wood | outdoor
                 (labels are translated in i18n.js -> "work.<key>")
     year        number
     area        number, square metres
     description string OR { en, ru, ar }
     images      array of paths; the first one is the main photo / card cover
     before      optional: photos of the space BEFORE the works (shown with a "Before" badge)
     process     optional: photos taken DURING the works ("Process" badge)
                 Any of images / process / before may be a video (.mp4): put a preview
                 picture with the same name and .jpg next to it.

   ===================================================================== */
window.NXT_PROJECTS = [
  /* ---------- REAL PROJECTS ---------- */
  {
    id: "bathroom-01",
    side: "left",
    title: { en: "Bathroom with a Glass Shower", ru: "Ванная со стеклянной душевой", ar: "حمام مع كابينة دش زجاجية" },
    location: { en: "Dubai", ru: "Дубай", ar: "دبي" },
    workType: "fitout",
    year: null,
    area: null,
    description: {
      en: "Turnkey bathroom: a walk-in shower behind a black-framed glass enclosure, large-format stone-look porcelain on the walls, built-in niches with warm LED lighting and a floating vanity.",
      ru: "Ванная под ключ: душевая зона за стеклянным ограждением в чёрном профиле, крупноформатный керамогранит под камень, встроенные ниши с тёплой подсветкой и подвесная тумба.",
      ar: "حمام متكامل: منطقة دش خلف حاجز زجاجي بإطار أسود، وبورسلان كبير الحجم بمظهر الحجر، ورفوف مدمجة بإضاءة دافئة، ووحدة مغسلة معلّقة."
    },
    scope: [
      { en: "Frameless-look glass shower enclosure with black profiles and hinged door", ru: "Стеклянное ограждение душа в чёрном профиле с распашной дверью", ar: "حاجز دش زجاجي بإطار أسود وباب مفصلي" },
      { en: "Large-format stone-look porcelain on walls and floor", ru: "Крупноформатный керамогранит под камень на стенах и полу", ar: "بورسلان كبير الحجم بمظهر الحجر للجدران والأرضية" },
      { en: "Built-in shelving niches and a shower bench", ru: "Встроенные ниши-полки и скамья в душевой", ar: "رفوف مدمجة ومقعد في منطقة الدش" },
      { en: "Linear floor drain and concealed black mixers", ru: "Линейный трап и скрытые смесители в чёрном цвете", ar: "مصرف أرضي خطي وخلاطات سوداء مخفية" },
      { en: "Warm LED lighting in niches and around the mirror", ru: "Тёплая LED-подсветка ниш и зеркала", ar: "إضاءة LED دافئة للرفوف وحول المرآة" },
      { en: "Wall-hung WC and floating vanity", ru: "Подвесной унитаз и подвесная тумба", ar: "مرحاض معلّق ووحدة مغسلة معلّقة" }
    ],
    images: ["assets/images/bathroom-glass-01.jpg"],
    before: ["assets/images/bathroom-glass-01-before.webp"]
  },
  {
    id: "wood-stools-01",
    side: "right",
    title: { en: "Solid Wood Stump Stools", ru: "Табуреты из цельного дерева", ar: "مقاعد من جذوع الخشب الطبيعي" },
    location: { en: "Dubai", ru: "Дубай", ar: "دبي" },
    workType: "wood",
    year: null,
    area: null,
    description: {
      en: "Restoration of five solid-wood stump stools for a landscaped garden: sanding, crack treatment and oil impregnation that brings back the warm natural tone and protects the wood outdoors.",
      ru: "Реставрация пяти табуретов из цельных пней для ландшафтного сада: шлифовка, обработка трещин и пропитка маслом, которая вернула дереву тёплый природный цвет и защищает его на улице.",
      ar: "ترميم خمسة مقاعد من جذوع الخشب الطبيعي لحديقة منسّقة: صنفرة ومعالجة الشقوق وتشريب بالزيت يعيد للخشب لونه الطبيعي الدافئ ويحميه في الهواء الطلق."
    },
    scope: [
      { en: "Cleaning and inspection of every piece", ru: "Очистка и осмотр каждого изделия", ar: "تنظيف وفحص كل قطعة" },
      { en: "Sanding of the tops and sides", ru: "Шлифовка верхних плоскостей и боковин", ar: "صنفرة الأسطح العلوية والجوانب" },
      { en: "Treatment of natural cracks", ru: "Обработка естественных трещин", ar: "معالجة الشقوق الطبيعية" },
      { en: "Oil impregnation in several coats", ru: "Пропитка маслом в несколько слоёв", ar: "تشريب بالزيت على عدة طبقات" },
      { en: "UV and moisture protection for outdoor use", ru: "Защита от солнца и влаги для улицы", ar: "حماية من الشمس والرطوبة للاستخدام الخارجي" }
    ],
    images: ["assets/images/wood-stools-01.jpg"],
    before: ["assets/images/wood-stools-01-before.jpg"]
  },
  {
    id: "steel-panels-01",
    side: "left",
    title: { en: "Stainless Steel Wall Panels", ru: "Панели из нержавеющей стали", ar: "ألواح جدارية من الفولاذ المقاوم للصدأ" },
    location: { en: "Dubai", ru: "Дубай", ar: "دبي" },
    workType: "metal",
    year: null,
    area: null,
    description: {
      en: "Restoration of stainless steel wall panels: deep scratches, scuffs and dull patches removed, the original mirror-like finish restored without replacing a single panel.",
      ru: "Реставрация стеновых панелей из нержавеющей стали: убрали глубокие царапины, потёртости и матовые пятна и вернули исходный зеркальный блеск, не заменив ни одной панели.",
      ar: "ترميم ألواح جدارية من الفولاذ المقاوم للصدأ: إزالة الخدوش العميقة والاحتكاكات والبقع الباهتة واستعادة اللمعان الأصلي دون استبدال أي لوح."
    },
    scope: [
      { en: "Inspection and degreasing", ru: "Осмотр и обезжиривание", ar: "الفحص وإزالة الدهون" },
      { en: "Removal of deep scratches and scuffs", ru: "Удаление глубоких царапин и потёртостей", ar: "إزالة الخدوش العميقة والاحتكاكات" },
      { en: "Step-by-step polishing to a mirror finish", ru: "Поэтапная полировка до зеркального блеска", ar: "تلميع تدريجي حتى لمعة المرآة" },
      { en: "Matching the finish across the panel joints", ru: "Выравнивание блеска на стыках панелей", ar: "توحيد اللمعة عند فواصل الألواح" },
      { en: "Protective anti-fingerprint coating", ru: "Защитное покрытие от отпечатков", ar: "طبقة حماية مضادة لبصمات الأصابع" }
    ],
    images: ["assets/images/steel-panel-01.webp"],
    before: ["assets/images/steel-panel-01-before.jpg"]
  },
  {
    id: "walls-ceilings-01",
    side: "right",
    title: { en: "Walls and Ceilings Preparation", ru: "Подготовка стен и потолков", ar: "تجهيز الجدران والأسقف" },
    location: { en: "Dubai", ru: "Дубай", ar: "دبي" },
    workType: "renovation",
    year: null,
    area: null,
    description: {
      en: "From a bare shell to clean, even surfaces: walls and ceilings plastered and levelled, new openings framed, and the whole space painted and ready for the final fit-out.",
      ru: "От голой коробки до ровных чистых поверхностей: стены и потолки оштукатурены и выровнены, проёмы оформлены, всё помещение покрашено и готово к чистовой отделке.",
      ar: "من هيكل خام إلى أسطح نظيفة ومستوية: تلييس الجدران والأسقف وتسويتها، وتشكيل الفتحات الجديدة، وطلاء المكان بالكامل ليصبح جاهزًا للتشطيب النهائي."
    },
    scope: [
      { en: "Surface preparation and repair", ru: "Подготовка и ремонт поверхностей", ar: "تحضير الأسطح وإصلاحها" },
      { en: "Plastering and levelling of walls and ceilings", ru: "Штукатурка и выравнивание стен и потолков", ar: "تلييس وتسوية الجدران والأسقف" },
      { en: "Framing of openings and partitions", ru: "Оформление проёмов и перегородок", ar: "تشكيل الفتحات والقواطع" },
      { en: "Skim coat and sanding", ru: "Финишная шпаклёвка и шлифовка", ar: "معجون نهائي وصنفرة" },
      { en: "Priming and painting", ru: "Грунтовка и покраска", ar: "التأسيس والطلاء" }
    ],
    images: ["assets/images/walls-ceilings-01.jpg"],
    before: ["assets/images/walls-ceilings-01-before.jpg"]
  },
  {
    id: "marble-repair-01",
    side: "left",
    title: { en: "Marble Floor Chip Repair", ru: "Ремонт скола на мраморном полу", ar: "إصلاح كسر في أرضية رخامية" },
    location: { en: "Dubai", ru: "Дубай", ar: "دبي" },
    workType: "marble",
    year: 2026,
    area: null,
    description: {
      en: "A deep chip at the joint of two marble slabs repaired on site: the cavity filled with colour-matched resin, the veining continued by hand and the area polished to the same gloss as the floor — no slab replacement.",
      ru: "Глубокий скол на стыке двух мраморных плит восстановлен на месте: полость заполнена смолой в цвет камня, рисунок жилок продолжен вручную, участок отполирован до блеска остального пола. Без замены плит.",
      ar: "إصلاح كسر عميق عند فاصل لوحين من الرخام في الموقع: ملء التجويف براتنج بلون الحجر، ومواصلة العروق يدويًا، وتلميع المنطقة لتطابق لمعان الأرضية دون استبدال الألواح."
    },
    scope: [
      { en: "Masking and cleaning of the damaged area", ru: "Защита скотчем и очистка повреждённого участка", ar: "عزل وتنظيف المنطقة المتضررة" },
      { en: "Filling the chip with colour-matched resin", ru: "Заполнение скола смолой в цвет камня", ar: "ملء الكسر براتنج بلون الحجر" },
      { en: "Hand-painting the marble veining", ru: "Ручная прорисовка жилок мрамора", ar: "رسم عروق الرخام يدويًا" },
      { en: "Levelling with the surrounding slabs", ru: "Выравнивание вровень с соседними плитами", ar: "التسوية مع الألواح المجاورة" },
      { en: "Polishing to match the floor gloss", ru: "Полировка до блеска остального пола", ar: "التلميع ليطابق لمعان الأرضية" }
    ],
    images: ["assets/images/marble-repair-01.jpg"],
    before: ["assets/images/marble-repair-01-before.jpg"]
  },
  {
    id: "metal-post-01",
    side: "right",
    title: { en: "Brushed Metal Post Restoration", ru: "Реставрация металлической стойки", ar: "ترميم عمود معدني مصقول" },
    location: { en: "Dubai", ru: "Дубай", ar: "دبي" },
    workType: "metal",
    year: null,
    area: null,
    description: {
      en: "A brushed metal post covered in stains, drips and oxidation spots brought back to an even satin finish: cleaned, re-brushed along the original grain and protected.",
      ru: "Металлическая стойка в пятнах, потёках и точках окисления снова с ровной сатиновой шлифовкой: очищена, заново прошлифована по исходному направлению и защищена.",
      ar: "عمود معدني مصقول مغطى بالبقع والتسربات ونقاط الأكسدة استعاد لمعته الساتانية المتساوية: تنظيف وإعادة صقل باتجاه الخطوط الأصلية وحماية."
    },
    scope: [
      { en: "Cleaning and degreasing", ru: "Очистка и обезжиривание", ar: "التنظيف وإزالة الدهون" },
      { en: "Removal of stains, drips and oxidation", ru: "Удаление пятен, потёков и окислов", ar: "إزالة البقع والتسربات والأكسدة" },
      { en: "Re-brushing along the original grain", ru: "Повторная шлифовка по исходному направлению", ar: "إعادة الصقل باتجاه الخطوط الأصلية" },
      { en: "Even satin finish along the whole length", ru: "Ровная сатиновая фактура по всей длине", ar: "لمعة ساتانية متساوية على كامل الطول" },
      { en: "Protective coating", ru: "Защитное покрытие", ar: "طبقة حماية" }
    ],
    images: ["assets/images/metal-post-01.jpg"],
    before: ["assets/images/metal-post-01-before.jpg"]
  },
  {
    id: "bronze-frame-01",
    side: "left",
    title: { en: "Bronze Door Frame Touch-Up", ru: "Восстановление бронзовой дверной рамы", ar: "ترميم إطار باب برونزي" },
    location: { en: "Dubai", ru: "Дубай", ar: "دبي" },
    workType: "metal",
    year: null,
    area: null,
    description: {
      en: "A bronze-finish door frame scuffed down to bare metal at floor level: scratches smoothed, the bronze tone and brushed texture recreated so the repair blends into the original finish.",
      ru: "Дверная рама с бронзовым покрытием, стёртым до голого металла у пола: царапины сглажены, бронзовый оттенок и шлифованная фактура воссозданы, так что ремонт сливается с родной отделкой.",
      ar: "إطار باب بطلاء برونزي تآكل حتى المعدن الخام عند مستوى الأرض: تنعيم الخدوش وإعادة اللون البرونزي والملمس المصقول ليندمج الإصلاح مع التشطيب الأصلي."
    },
    scope: [
      { en: "Cleaning and masking of the marble around", ru: "Очистка и защита мрамора вокруг", ar: "تنظيف وعزل الرخام المحيط" },
      { en: "Smoothing scratches and worn edges", ru: "Сглаживание царапин и стёртых кромок", ar: "تنعيم الخدوش والحواف المتآكلة" },
      { en: "Colour matching to the original bronze", ru: "Подбор цвета под родную бронзу", ar: "مطابقة اللون مع البرونز الأصلي" },
      { en: "Recreating the brushed texture", ru: "Воссоздание шлифованной фактуры", ar: "إعادة الملمس المصقول" },
      { en: "Protective clear coat", ru: "Защитный прозрачный слой", ar: "طبقة حماية شفافة" }
    ],
    images: ["assets/images/bronze-frame-01.jpg"],
    before: ["assets/images/bronze-frame-01-before.jpg"]
  },
  {
    id: "glazing-frame-01",
    side: "right",
    title: { en: "Bronze Glazing Frame Repair", ru: "Ремонт бронзовой рамы остекления", ar: "إصلاح إطار زجاج برونزي" },
    location: { en: "Dubai", ru: "Дубай", ar: "دبي" },
    workType: "metal",
    year: null,
    area: null,
    description: {
      en: "The bronze powder-coat on a glazing frame next to a marble reveal was chipped along its edge. The marble was protected, the damage filled and the finish recoloured to match, leaving a clean, even profile.",
      ru: "Бронзовое порошковое покрытие рамы остекления у мраморного откоса было сколото по кромке. Мрамор защитили, повреждения заполнили и подкрасили в тон, профиль снова ровный и чистый.",
      ar: "كان الطلاء البودري البرونزي لإطار الزجاج بجوار حافة رخامية متقشرًا على طول الحافة. تمت حماية الرخام وملء الأضرار وإعادة التلوين ليعود الإطار نظيفًا ومتساويًا."
    },
    scope: [
      { en: "Masking the marble reveal", ru: "Защита мраморного откоса скотчем", ar: "عزل الحافة الرخامية" },
      { en: "Cleaning and keying the damaged edge", ru: "Очистка и подготовка повреждённой кромки", ar: "تنظيف وتحضير الحافة المتضررة" },
      { en: "Filling chips in the coating", ru: "Заполнение сколов покрытия", ar: "ملء التقشرات في الطلاء" },
      { en: "Colour-matched bronze touch-up", ru: "Подкраска в тон бронзы", ar: "طلاء تصحيحي بلون البرونز" },
      { en: "Removing masking and final clean", ru: "Снятие защиты и финальная чистка", ar: "إزالة العزل والتنظيف النهائي" }
    ],
    images: ["assets/images/glazing-frame-01.jpg"],
    before: ["assets/images/glazing-frame-01-before.jpg"]
  },
  {
    id: "tile-opening-01",
    side: "left",
    title: { en: "Tile Repair Around a Flush Plate", ru: "Ремонт плитки вокруг кнопки инсталляции", ar: "إصلاح البلاط حول فتحة زر الشطف" },
    location: { en: "Dubai", ru: "Дубай", ar: "دبي" },
    workType: "tile",
    year: null,
    area: null,
    description: {
      en: "The opening for a concealed cistern flush plate had been cut with patched-in tile pieces, cracks and grout smears. The damaged area was re-tiled and the opening recut cleanly, so the stone-look pattern now runs through without visible seams.",
      ru: "Проём под кнопку инсталляции был вырезан с вставками-кусочками плитки, трещинами и пятнами затирки. Повреждённый участок переложили и проём вырезали заново, теперь рисунок под камень идёт без видимых швов.",
      ar: "كانت فتحة زر الشطف للخزان المخفي مقصوصة بقطع بلاط مرقعة وشقوق وبقع ترويب. تمت إعادة تبليط المنطقة المتضررة وقص الفتحة من جديد بدقة ليستمر نمط الحجر دون فواصل ظاهرة."
    },
    scope: [
      { en: "Removal of patched tile pieces", ru: "Демонтаж вставок-кусочков плитки", ar: "إزالة قطع البلاط المرقعة" },
      { en: "Fitting a full matching tile", ru: "Укладка цельной плитки в тон", ar: "تركيب بلاطة كاملة مطابقة" },
      { en: "Precise recut of the service opening", ru: "Точная вырезка проёма под кнопку", ar: "قص دقيق لفتحة الخدمة" },
      { en: "Grouting and edge finishing", ru: "Затирка швов и обработка кромок", ar: "الترويب وتشطيب الحواف" },
      { en: "Cleaning of grout residue", ru: "Очистка от остатков затирки", ar: "تنظيف بقايا الترويب" }
    ],
    images: ["assets/images/tile-opening-01.jpg"],
    before: ["assets/images/tile-opening-01-before-1.jpg", "assets/images/tile-opening-01-before-2.jpg"]
  },
  {
    id: "marble-corner-01",
    side: "right",
    title: { en: "Marble Tile Corner Repair", ru: "Ремонт угла мраморной плитки", ar: "إصلاح زاوية بلاط رخامي" },
    location: { en: "Dubai", ru: "Дубай", ar: "دبي" },
    workType: "marble",
    year: null,
    area: null,
    description: {
      en: "Chipped marble tiles and a broken corner at the junction with a black door frame. The missing stone was rebuilt with colour-matched resin, the joint closed neatly against the frame and the surface polished to blend with the wall.",
      ru: "Сколотая мраморная плитка и отбитый угол на стыке с чёрной дверной рамой. Утраченный камень восстановили смолой в цвет мрамора, стык с рамой аккуратно закрыли, поверхность отполировали в тон стены.",
      ar: "بلاط رخامي متكسر وزاوية مكسورة عند الالتقاء بإطار باب أسود. أُعيد بناء الحجر المفقود براتنج بلون الرخام، وأُغلق الفاصل مع الإطار بعناية، ولُمّع السطح ليتناسق مع الجدار."
    },
    scope: [
      { en: "Protecting the door frame with masking", ru: "Защита дверной рамы скотчем", ar: "حماية إطار الباب بالشريط" },
      { en: "Cleaning out the damaged corner", ru: "Расчистка повреждённого угла", ar: "تنظيف الزاوية المتضررة" },
      { en: "Rebuilding the stone with colour-matched resin", ru: "Восстановление камня смолой в цвет мрамора", ar: "إعادة بناء الحجر براتنج بلون الرخام" },
      { en: "Neat joint against the frame", ru: "Аккуратный стык с рамой", ar: "فاصل دقيق مع الإطار" },
      { en: "Polishing to match the wall", ru: "Полировка в тон стены", ar: "تلميع ليتناسق مع الجدار" }
    ],
    images: ["assets/images/marble-corner-01.jpg", "assets/images/marble-corner-01-2.jpg"],
    before: ["assets/images/marble-corner-01-before-1.jpg", "assets/images/marble-corner-01-before-2.jpg"]
  },
  {
    id: "access-hatch-01",
    side: "left",
    title: { en: "Invisible Access Hatch", ru: "Скрытый ревизионный люк", ar: "فتحة صيانة مخفية" },
    location: { en: "Dubai", ru: "Дубай", ar: "دبي" },
    workType: "renovation",
    year: null,
    area: null,
    description: {
      en: "A flush access hatch built into the surface so it almost disappears: the opening trimmed, the frame set in, the joints plastered and the panel finished in the same colour as the surface around it.",
      ru: "Ревизионный люк, утопленный заподлицо с поверхностью, так что его почти не видно: проём подрезан, рамка установлена, швы зашпаклёваны, люк окрашен в цвет окружающей поверхности.",
      ar: "فتحة صيانة مدمجة في السطح بحيث تكاد لا تُرى: قص الفتحة وتركيب الإطار وتلييس الفواصل وطلاء الغطاء بلون السطح المحيط."
    },
    scope: [
      { en: "Trimming the opening to size", ru: "Подрезка проёма по размеру", ar: "قص الفتحة بالمقاس" },
      { en: "Installing the flush hatch frame", ru: "Установка рамки люка заподлицо", ar: "تركيب إطار الفتحة مستويًا مع السطح" },
      { en: "Plastering and sanding the joints", ru: "Шпаклёвка и шлифовка швов", ar: "تلييس وصنفرة الفواصل" },
      { en: "Masking and priming", ru: "Защита скотчем и грунтовка", ar: "العزل بالشريط والتأسيس" },
      { en: "Painting in the surrounding colour", ru: "Покраска в цвет поверхности", ar: "الطلاء بلون السطح المحيط" }
    ],
    images: ["assets/video/access-hatch-01-after.mp4"],
    process: ["assets/video/access-hatch-01-process.mp4"],
    before: ["assets/video/access-hatch-01-before.mp4"]
  },
  {
    id: "villa-yard-01",
    side: "right",
    title: { en: "Villa Garden and Pool Terrace", ru: "Двор виллы с бассейном и террасой", ar: "حديقة فيلا مع مسبح وتراس" },
    location: { en: "Dubai", ru: "Дубай", ar: "دبي" },
    workType: "outdoor",
    year: null,
    area: null,
    description: {
      en: "A villa yard turned from a building site of sand, block piles and an empty pool shell into a finished outdoor space: large-format paved terrace, lawn with stepping-stone paths, gravel borders, a completed pool and a shaded pergola.",
      ru: "Двор виллы из стройплощадки с песком, грудами блоков и пустой чашей бассейна превратился в готовое пространство для отдыха: терраса из крупноформатной плитки, газон с дорожками из плит, гравийные бордюры, готовый бассейн и пергола.",
      ar: "تحول فناء الفيلا من موقع بناء مليء بالرمل وأكوام الطوب وحوض مسبح فارغ إلى مساحة خارجية متكاملة: تراس مرصوف ببلاط كبير، وعشب مع ممرات من البلاطات، وحدود من الحصى، ومسبح مكتمل، وبرجولا مظللة."
    },
    scope: [
      { en: "Site clearing and levelling", ru: "Расчистка и выравнивание участка", ar: "تنظيف وتسوية الموقع" },
      { en: "Large-format porcelain paving of the terrace", ru: "Мощение террасы крупноформатным керамогранитом", ar: "رصف التراس ببورسلان كبير الحجم" },
      { en: "Pool finishing and surround", ru: "Отделка бассейна и обрамление", ar: "تشطيب المسبح ومحيطه" },
      { en: "Lawn, stepping-stone paths and gravel borders", ru: "Газон, дорожки из плит и гравийные бордюры", ar: "عشب وممرات من البلاطات وحدود من الحصى" },
      { en: "Pergola and planting", ru: "Пергола и озеленение", ar: "برجولا وزراعة" }
    ],
    images: [
      "assets/images/villa-yard-01-after-1.jpg",
      "assets/images/villa-yard-01-after-2.jpg",
      "assets/images/villa-yard-01-after-3.jpg",
      "assets/images/villa-yard-01-after-4.jpg"
    ],
    process: ["assets/video/villa-yard-01.mp4"],   // the full before -> after reel
    before: [
      "assets/images/villa-yard-01-before-1.jpg",
      "assets/images/villa-yard-01-before-2.jpg",
      "assets/images/villa-yard-01-before-3.jpg"
    ]
  }
];
