/* Praxia — bilingual content. Source: company profile 2026. */
window.CONTENT = {
ar: {
  meta: { dir: "rtl", lang: "ar", brand: "براكسيا" },
  nav: { need: "تحديد الاحتياج", tracks: "المسارات", products: "المنتجات", about: "من نحن", contact: "تواصل معنا", cta: "ابدأ مشروعك", menu: "القائمة", close: "إغلاق", home: "الرئيسية" },
  ui: {
    lang: "اللغة", theme: "المظهر", dark: "داكن", light: "فاتح", toDark: "التبديل إلى المظهر الداكن", toLight: "التبديل إلى المظهر الفاتح",
    explore: "اكتشف المسار", startProject: "ابدأ مشروعك", seeServices: "استعرض الخدمات", allTracks: "كل المسارات", all: "الكل",
    track: "المسار", whatYouGet: "ما تحصل عليه", output: "المخرج", method: "منهجية العمل", services: "الخدمات", step: "المرحلة",
    scroll: "مرّر للأسفل", askQuote: "اطلب عرضًا", customizable: "قابل للتخصيص", forWhom: "الفئة المستهدفة", related: "منتجات مرتبطة بهذا المسار", viewProducts: "كل المنتجات"
  },
  tracks: [
    {
      id: "solutions", no: "01", icon: "server", name: "الحلول التقنية", short: "نبني المنتج الرقمي",
      lead: "نبني منتجًا رقميًا يعمل فعليًا ويُدار بسهولة، من تحليل الاحتياج حتى الإطلاق والدعم.",
      desc: "يبني هذا المسار للعميل منتجًا رقميًا يعمل فعليًا ويُدار بسهولة، من تحليل الاحتياج حتى الإطلاق والدعم.",
      out: "منتج رقمي يعمل ويُدار بكفاءة",
      title: "الحلول التقنية | براكسيا",
      services: [
        { icon: "globe", name: "المواقع والمنصات الإلكترونية", desc: "مواقع مؤسسية ومنصات خدمات ولوحات تحكم ببنية قابلة للتوسع.", gets: ["تحليل المتطلبات وتحديد النطاق", "تصميم وتطوير الواجهات والبنية الخلفية", "لوحة إدارة لتحديث المحتوى والبيانات", "إطلاق ونشر مع دعم بعد التسليم"], tags: ["تحليل المتطلبات", "تصميم وتطوير", "لوحة إدارة"] },
        { icon: "phone", name: "تطبيقات الجوال", desc: "تطبيقات لنظامي iOS وAndroid مع لوحة إدارة وقاعدة بيانات.", gets: ["تطبيق يعمل على نظامي iOS وAndroid", "لوحة إدارة للتحكم في المحتوى والمستخدمين", "قاعدة بيانات وواجهات برمجية للربط مع أنظمتك", "اختبار شامل قبل النشر"], tags: ["iOS وAndroid", "قاعدة بيانات", "واجهات برمجية"] },
        { icon: "layers", name: "الأنظمة المخصصة وإدارة العلاقات", desc: "أنظمة CRM وإدارة مهام وتقارير تشغيلية بصلاحيات مستخدمين محددة.", gets: ["تحليل العمليات الحالية وتحويلها إلى نظام", "أدوار وصلاحيات لكل مستخدم", "تقارير تشغيلية جاهزة", "تدريب الفريق على الاستخدام"], tags: ["تحليل العمليات", "أدوار وصلاحيات", "تقارير تشغيلية"] },
        { icon: "flow", name: "أتمتة العمليات والتكامل", desc: "ربط الأنظمة عبر واجهات برمجية (API) وبناء مسارات عمل آلية.", gets: ["ربط أنظمتك ببعضها عبر واجهات برمجية", "مسارات عمل آلية تقلل التدخل اليدوي", "مراقبة التشغيل ومتابعة الأعطال"], tags: ["تكامل الأنظمة", "مسارات آلية", "مراقبة التشغيل"] },
        { icon: "chart", name: "تحليل البيانات وتحقيق القيمة منها", desc: "نمذجة البيانات وبناء لوحات مؤشرات تحوّلها إلى قرارات وفرص قابلة للقياس.", gets: ["نمذجة البيانات وتنظيمها", "لوحات مؤشرات واضحة", "توصيات تنفيذية مبنية على القراءة"], tags: ["نمذجة البيانات", "لوحات مؤشرات", "توصيات تنفيذية"] }
      ],
      steps: [
        { t: "الاكتشاف", d: "فهم الهدف والمستخدمين وتحديد النطاق." },
        { t: "تصميم الحل", d: "مخططات ونماذج أولية معتمدة." },
        { t: "البناء", d: "تسليم على دفعات قصيرة." },
        { t: "الإطلاق", d: "اختبار شامل ثم نشر وتدريب." },
        { t: "الدعم", d: "متابعة الأداء وتحسينات مجدولة." }
      ]
    },
    {
      id: "design", no: "02", icon: "cube", name: "التصميم والإنتاج البصري", short: "نصنع الهوية والتجربة",
      lead: "نمنح العلامة هوية واضحة وحضورًا بصريًا متسقًا في كل نقطة تواصل مع جمهورها.",
      desc: "يمنح هذا المسار العلامة هوية واضحة وحضورًا بصريًا متسقًا في كل نقطة تواصل مع جمهورها.",
      out: "علامة وتجربة ومحتوى بمعيار موحد",
      title: "التصميم والإنتاج البصري | براكسيا",
      services: [
        { icon: "cube", name: "الهوية البصرية", desc: "شعار وألوان وخطوط ودليل استخدام يضبط تطبيق العلامة.", gets: ["شعار بنسخه المعتمدة", "نظام لوني وخطوط", "دليل هوية يضبط الاستخدام الصحيح"], tags: ["الشعار", "النظام اللوني", "دليل الهوية"] },
        { icon: "doc", name: "التصميم والمطبوعات", desc: "بطاقات وملفات تعريفية وعروض تقديمية بمعيار بصري موحد.", gets: ["بطاقات أعمال وأوراق رسمية", "ملف تعريفي للجهة", "قوالب عروض تقديمية جاهزة للاستخدام"], tags: ["ملفات تعريفية", "عروض تقديمية", "مطبوعات"] },
        { icon: "layout", name: "الواجهات وتجربة المستخدم", desc: "تصميم واجهات المواقع والتطبيقات ورحلة المستخدم.", gets: ["خريطة رحلة المستخدم", "نماذج أولية تفاعلية قابلة للتجربة", "نظام تصميم يضمن اتساق الواجهات"], tags: ["رحلة المستخدم", "نماذج أولية", "نظام تصميم"] },
        { icon: "play", name: "المحتوى المرئي", desc: "فيديوهات وموشن جرافيك بسيناريو وإخراج مدروسين.", gets: ["سيناريو وإخراج", "موشن جرافيك وفيديو تعريفي", "مونتاج بصيغ مناسبة لكل منصة"], tags: ["موشن جرافيك", "فيديو تعريفي", "مونتاج"] },
        { icon: "mega", name: "إدارة المحتوى والحملات", desc: "خطة محتوى وتصميم منشورات وحملات رقمية بمؤشرات متابعة.", gets: ["خطة محتوى مرتبطة بأهداف العلامة", "تصميم المنشورات والقصص", "حملات رقمية مع تقارير أداء"], tags: ["خطة محتوى", "حملات رقمية", "تقارير أداء"] },
        { icon: "camera", name: "التصوير والتوثيق", desc: "تصوير المنتجات والفعاليات والمقابلات وتوثيق المشاريع بصريًا.", gets: ["تصوير منتجات", "تغطية فعاليات ومقابلات", "توثيق مرئي للمشاريع"], tags: ["تصوير منتجات", "تغطية فعاليات", "توثيق مشاريع"] }
      ],
      steps: [
        { t: "الفهم", d: "العلامة وجمهورها ومنافسوها." },
        { t: "الاتجاهات", d: "اقتراح اتجاهات بصرية واختيار أنسبها." },
        { t: "التطوير", d: "تطوير الاتجاه المختار وتطبيقه." },
        { t: "التسليم", d: "ملفات نهائية مع دليل استخدام." }
      ]
    },
    {
      id: "training", no: "03", icon: "cap", name: "التدريب ونقل المعرفة", short: "نمكّن الفريق",
      lead: "نحوّل خبرة الجهة إلى قدرات يمتلكها فريقها، ونوثّق المعرفة حتى لا تضيع بانتقال الأفراد.",
      desc: "يحوّل هذا المسار خبرة الجهات إلى قدرات تمتلكها فرقها، ويوثّق المعرفة حتى لا تضيع بانتقال الأفراد.",
      out: "فريق قادر على التنفيذ والاستمرار",
      title: "التدريب ونقل المعرفة | براكسيا",
      services: [
        { icon: "cap", name: "البرامج التدريبية", desc: "برامج في المجال الرقمي والتصميم والأدوات الحديثة، حضورية وعن بُعد.", gets: ["برنامج تدريبي بحقيبة متكاملة", "تنفيذ حضوري أو عن بُعد", "تقييم لمخرجات المتدربين"], tags: ["حضوري", "عن بُعد", "حقائب تدريبية"] },
        { icon: "spark", name: "الورش التطبيقية", desc: "ورش قصيرة بمخرج عملي ينفّذه المتدرب بنفسه.", gets: ["تطبيق مباشر على أدوات العمل", "مخرج عملي ينفّذه كل متدرب", "تقييم فوري وملاحظات"], tags: ["تطبيق مباشر", "مخرج عملي", "تقييم فوري"] },
        { icon: "stairs", name: "مسارات التأهيل", desc: "خطة تدريب متدرجة لدور وظيفي محدد داخل المنشأة.", gets: ["تحليل متطلبات الدور", "خطة تدريب متدرجة", "قياس جاهزية الموظف للدور"], tags: ["تحليل الدور", "خطة متدرجة", "قياس الجاهزية"] },
        { icon: "book", name: "توثيق الخبرات", desc: "تحويل خبرة الأفراد إلى أدلة وإجراءات ومواد تعليمية.", gets: ["أدلة إجراءات واضحة", "مواد تعليمية جاهزة للاستخدام", "قاعدة معرفة تبقى في المنشأة"], tags: ["أدلة إجراءات", "مواد تعليمية", "قاعدة معرفة"] },
        { icon: "screen", name: "منصة التعلّم", desc: "منصة رقمية لعرض المحتوى التدريبي ومتابعة تقدم المتدربين.", gets: ["عرض المحتوى التدريبي في مكان واحد", "متابعة تقدم كل متدرب", "تقارير لمسؤولي التدريب"], tags: ["إدارة المحتوى", "متابعة التقدم", "تقارير"] },
        { icon: "gauge", name: "قياس الأثر", desc: "اختبارات قبلية وبعدية وتقارير تقدم وتقييم بعد التدريب.", gets: ["اختبارات قبلية وبعدية", "تقارير تقدم دورية", "تقييم أثر التدريب على العمل"], tags: ["قياس قبلي وبعدي", "تقارير تقدم", "تقييم الأثر"] }
      ],
      steps: [
        { t: "التشخيص", d: "فجوات المهارات والاحتياج الفعلي." },
        { t: "التصميم", d: "محتوى وتمارين تناسب الدور والمستوى." },
        { t: "التنفيذ", d: "تدريب بتطبيق عملي على العمل." },
        { t: "القياس", d: "قياس الأثر ومتابعة الفريق." }
      ]
    }
  ],
  products: [
    { id: "learn", icon: "screen", track: 2, name: "منصة التدريب ونقل المعرفة", desc: "بنية رقمية ثنائية اللغة لإدارة رحلة التعلّم وقياس الأداء وتوطين المعرفة داخل المنشأة.", gets: ["إدارة رحلة التعلّم", "قياس الأداء", "توطين المعرفة داخل المنشأة"], who: "الجهات التي تدرّب فرقها بشكل مستمر" },
    { id: "wa", icon: "bot", track: 0, name: "موظف واتساب آلي", desc: "وكيل ذكي يدير محادثات العملاء ويربطها بنظام إدارة العلاقات لرفع سرعة الاستجابة وكفاءة التشغيل.", gets: ["إدارة محادثات العملاء", "ربط مع نظام إدارة العلاقات", "رفع سرعة الاستجابة"], who: "الجهات التي تستقبل أعدادًا كبيرة من استفسارات العملاء" },
    { id: "brand", icon: "cube", track: 1, name: "حزم الهوية والتصميم", desc: "منظومة هوية ومطبوعات ومحتوى تُخصَّص لعلامتك وتُسلَّم جاهزة للتطبيق الفوري.", gets: ["هوية بصرية متكاملة", "مطبوعات ومحتوى", "جاهزة للتطبيق الفوري"], who: "المشاريع الناشئة والجهات التي تبني حضورها" },
    { id: "kits", icon: "book", track: 2, name: "أدلة وحقائب تدريبية", desc: "مواد تدريب مهيكلة تُبنى على سياق عملك لتأهيل الفرق ذاتيًا وجماعيًا.", gets: ["مواد مهيكلة", "مبنية على سياق عملك", "للتأهيل الذاتي والجماعي"], who: "الجهات التي تؤهل موظفين جددًا أو تنقل خبرة داخلية" }
  ],
  home: {
    eyebrow: "شركة سعودية في المجال الرقمي",
    rollerPre: "نحن",
    roller: ["نبني", "نصمّم", "ندرّب"],
    h1: "قيمة تُضاف في كل مرحلة، وأثر مستدام",
    sub: "نحوّل الأفكار والمعرفة إلى عمل منفَّذ عبر ثلاثة مسارات: الحلول التقنية، والتصميم والإنتاج البصري، والتدريب ونقل المعرفة.",
    stage2: "ثلاثة مسارات، أثر واحد",
    stage2sub: "لكل مسار قيمته وحده، وتكتمل القيمة حين تجتمع المسارات.",
    tracksTitle: "اختر المسار الذي يبدأ منه عملك",
    tracksSub: "يمكنك البدء من مسار واحد، أو طلب باقة متكاملة تجمع المسارات في خطة تطويرية شاملة.",
    flowKicker: "كيف نعمل في {براكسيا}",
    flowTitle: "منتج يعمل، وعلامة تُعرف به، وفريق يُشغّله",
    flowSub: "حين يتكامل ما نبنيه مع ما نصمّمه وما ندرّب عليه، يستمر الأثر بعد التسليم.",
    flow: [
      { t: "نبني", d: "الحل التقني الذي يشغّل عملك.", n: "الحلول التقنية" },
      { t: "نصمّم", d: "الهوية والتجربة التي تقدّمه لجمهورك.", n: "التصميم والإنتاج البصري" },
      { t: "ندرّب", d: "الفريق الذي يديره ويطوّره بنفسه.", n: "التدريب ونقل المعرفة" }
    ],
    stats: [{ v: 3, l: "مسارات عمل متكاملة" }, { v: 17, l: "خدمة ومجال تنفيذ" }, { v: 4, l: "منتجات جاهزة للتخصيص" }],
    prodTitle: "منتجات جاهزة، تُخصَّص لعملك",
    prodSub: "بنينا من خبرتنا في المسارات الثلاثة منتجات جاهزة للتنفيذ والاستخدام الفوري.",
    ctaTitle: "لديك فكرة أو مشروع؟",
    ctaSub: "نبدأ بدراسة احتياجك، ثم نحدد النطاق والمخرجات قبل أي تنفيذ.",
    marquee1: ["مواقع ومنصات", "تطبيقات الجوال", "أنظمة مخصصة", "أتمتة وتكامل", "تحليل بيانات"],
    marquee2: ["هوية بصرية", "واجهات وتجربة مستخدم", "موشن جرافيك", "تصوير وتوثيق", "حملات رقمية"],
    marquee3: ["برامج تدريبية", "ورش تطبيقية", "توثيق خبرات", "منصة تعلّم", "قياس أثر"]
  },
  trackPage: {
    servicesTitle: "ما نقدّمه في هذا المسار",
    servicesSub: "اختر خدمة لتعرف ما تتضمنه وما تحصل عليه.",
    methodTitle: "كيف نعمل",
    outTitle: "المخرج النهائي",
    ctaTitle: "ابدأ من هذا المسار",
    ctaSub: "أخبرنا عن احتياجك، وسنعود إليك بنطاق عمل واضح."
  },
  productsPage: {
    eyebrow: "المنتجات", title: "منتجات جاهزة للتنفيذ", sub: "منتجات رقمية مطوّرة باحترافية تجمع خبرتنا في التقنية والتصميم والتدريب، وتُهيّأ لتلائم نموذج عملك وأهدافك التشغيلية.",
    note: "كل منتج يُخصَّص لعملك قبل التسليم.", ctaTitle: "لم تجد ما يناسبك؟", ctaSub: "نبني الحل بحسب احتياجك ضمن المسارات الثلاثة."
  },
  needPg: {
    eyebrow: "أداة تحديد الاحتياج", title: "تحديد الاحتياج",
    lead: "مدخل منظّم لتحديد الاحتياج: تحدّد نوع الجهة والاحتياجات، ثم يُعدّ لك ملخص تنفيذي يمكن إرساله إلى فريق براكسيا للمراجعة.",
    steps: ["نوع الجهة", "الاحتياجات", "الملخص التنفيذي"],
    s1T: "نوع الجهة", s1S: "اختر الفئة الأقرب إلى جهتك. تُبنى عليها الاحتياجات المعروضة في الخطوة التالية.",
    s2T: "الاحتياجات", s2S: "حدّد ما ينطبق على جهتك. يمكن اختيار أكثر من احتياج.",
    s3T: "الملخص التنفيذي", s3S: "مراجعة أخيرة قبل الإرسال. يمكن الرجوع وتعديل الاختيارات في أي وقت.",
    back: "السابق", next: "التالي", h1: "اختر نوع الجهة للمتابعة", h2: "اختر احتياجًا واحدًا على الأقل للمتابعة",
    docT: "وثيقة تحديد الاحتياج", docSub: "ملخص تنفيذي", fType: "نوع الجهة", fDate: "تاريخ الإعداد", fStatus: "الحالة", statusV: "طلب مبدئي، قيد المراجعة",
    lead3: "تتركّز احتياجات الجهة ({type}) في {tracks}، وتتطلّب الخدمات الآتية: {list}. يُقترح البدء بـ«{first}»، على أن تُعتمد مخرجات كل مرحلة قبل الانتقال إلى المرحلة التالية.",
    d1: "ملخص الاحتياج", d2: "مصفوفة الاحتياج والخدمة", cNeed: "الاحتياج", cSvc: "الخدمة", cTrk: "المسار",
    d3: "المخرجات الأساسية", d4: "منهجية العمل المقترحة", d4n: "منهجية مقترحة، تُؤكَّد أو تُعدَّل بعد جلسة فهم الاحتياج.",
    d5: "الافتراضات والملاحظات",
    assume: ["الملخص مبني على الاختيارات المحددة فقط، ولا يمثل عرضًا فنيًا أو ماليًا.", "يُحدَّد النطاق التفصيلي والجدول الزمني والتكلفة بعد جلسة فهم الاحتياج، ويُعتمد كتابيًا قبل بدء التنفيذ.", "قد تتغير الخدمات والمخرجات بحسب ما يظهر في جلسة فهم الاحتياج."],
    d6: "الخطوة التالية", nextT: "إرسال الملخص إلى فريق براكسيا لتحديد موعد جلسة فهم الاحتياج.", send: "إرسال الملخص",
    deliv: {"0.0": [["وثيقة المتطلبات والنطاق", "تحدد الوظائف والمستخدمين وحدود العمل المتفق عليها."], ["الواجهات والبنية الخلفية", "الموقع أو المنصة مطوَّرة بواجهاتها وبنيتها الخلفية وفق النطاق المعتمد."], ["لوحة الإدارة", "أداة تتيح للجهة تحديث المحتوى والبيانات."], ["الإطلاق والنشر", "نشر الحل في بيئة التشغيل، مع دعم بعد التسليم."]], "0.1": [["تطبيق الجوال", "تطبيق يعمل على نظامي iOS وAndroid وفق النطاق المعتمد."], ["لوحة الإدارة", "أداة للتحكم في المحتوى والمستخدمين."], ["قاعدة البيانات والواجهات البرمجية", "تهيئة قاعدة البيانات وواجهات الربط مع أنظمة الجهة."], ["تقرير الاختبار", "توثيق نتائج الاختبار قبل نشر التطبيق."]], "0.2": [["تحليل العمليات الحالية", "وثيقة تصف العمليات القائمة وما يُحوَّل منها إلى النظام."], ["النظام المخصص", "نظام بأدوار وصلاحيات محددة لكل مستخدم."], ["التقارير التشغيلية", "مجموعة تقارير لمتابعة التشغيل."], ["تدريب الفريق", "تدريب المستخدمين على استخدام النظام."]], "0.3": [["واجهات الربط البرمجية", "ربط أنظمة الجهة ببعضها عبر واجهات برمجية (API)."], ["مسارات العمل الآلية", "مسارات تقلل التدخل اليدوي في العمليات المحددة."], ["مراقبة التشغيل", "متابعة التشغيل ورصد الأعطال."]], "0.4": [["نموذج البيانات", "نمذجة البيانات وتنظيمها."], ["لوحات المؤشرات", "عرض المؤشرات المتفق عليها بصورة واضحة."], ["التوصيات التنفيذية", "توصيات مبنية على قراءة البيانات."]], "1.0": [["الشعار", "الشعار بنسخه المعتمدة."], ["النظام اللوني والخطوط", "الألوان والخطوط المعتمدة للعلامة."], ["دليل الهوية", "دليل يضبط الاستخدام الصحيح للعلامة."]], "1.1": [["الأوراق الرسمية", "بطاقات الأعمال والأوراق الرسمية."], ["الملف التعريفي", "ملف تعريفي للجهة."], ["قوالب العروض التقديمية", "قوالب جاهزة للاستخدام بمعيار بصري موحد."]], "1.2": [["خريطة رحلة المستخدم", "توثيق مسار المستخدم عبر الواجهات."], ["النماذج الأولية التفاعلية", "نماذج قابلة للتجربة قبل التطوير."], ["نظام التصميم", "نظام يضمن اتساق الواجهات."]], "1.3": [["السيناريو والإخراج", "سيناريو وإخراج مدروسان للمحتوى المرئي."], ["الموشن جرافيك والفيديو التعريفي", "إنتاج المحتوى المتحرك والفيديو التعريفي."], ["المونتاج", "مونتاج بصيغ مناسبة لكل منصة."]], "1.4": [["خطة المحتوى", "خطة مرتبطة بأهداف العلامة."], ["تصاميم المنشورات والقصص", "تصميم المحتوى المخصص للمنصات."], ["الحملات الرقمية وتقارير الأداء", "تنفيذ الحملات مع تقارير أداء."]], "1.5": [["تصوير المنتجات", "تصوير المنتجات وفق احتياج الجهة."], ["تغطية الفعاليات والمقابلات", "تصوير الفعاليات والمقابلات."], ["التوثيق المرئي للمشاريع", "توثيق مرئي لمراحل المشاريع ومخرجاتها."]], "2.0": [["الحقيبة التدريبية", "برنامج تدريبي بحقيبة متكاملة."], ["تنفيذ البرنامج", "تنفيذ حضوري أو عن بُعد."], ["تقييم المتدربين", "تقييم لمخرجات المتدربين."]], "2.1": [["التطبيق على أدوات العمل", "تطبيق مباشر على الأدوات المستخدمة في العمل."], ["المخرج العملي", "مخرج عملي ينفّذه كل متدرب."], ["التقييم والملاحظات", "تقييم وملاحظات فورية."]], "2.2": [["تحليل متطلبات الدور", "تحديد متطلبات الدور الوظيفي."], ["خطة التدريب المتدرجة", "خطة تدريب مرتبطة بالدور المحدد."], ["قياس الجاهزية", "قياس جاهزية الموظف للدور."]], "2.3": [["أدلة الإجراءات", "أدلة توثّق الإجراءات المتبعة."], ["المواد التعليمية", "مواد جاهزة للاستخدام في التعلّم."], ["قاعدة المعرفة", "قاعدة معرفة تبقى لدى الجهة."]], "2.4": [["منصة المحتوى التدريبي", "عرض المحتوى التدريبي في مكان واحد."], ["متابعة التقدم", "متابعة تقدم كل متدرب."], ["تقارير التدريب", "تقارير لمسؤولي التدريب."]], "2.5": [["الاختبارات القبلية والبعدية", "قياس مستوى المتدربين قبل البرنامج وبعده."], ["تقارير التقدم", "تقارير تقدم دورية."], ["تقييم الأثر", "تقييم أثر التدريب على العمل."]]},
    d3n: "مخرجات مرتبطة بالخدمات المحددة، وتُعتمد صيغتها النهائية في وثيقة النطاق.", cDel: "المخرج", cDesc: "الوصف", covers: "يغطي الاحتياج",
    aboutSub: "ضوابط نلتزم بها في تنفيذ المشاريع. ولتحديد احتياجك قبل التواصل، تتوفر صفحة مخصصة لذلك.",
    aboutBtn: "تحديد الاحتياج", ctaAlt: "أو حدّد احتياجك أولًا"
  },
  about: {
    eyebrow: "من نحن", title: "من الفكرة إلى التنفيذ",
    lead: "براكسيا شركة سعودية في المجال الرقمي، تحوّل الأفكار والمعرفة إلى عمل منفَّذ عبر ثلاثة مسارات: الحلول التقنية، والتصميم والإنتاج البصري، والتدريب ونقل المعرفة.",
    chain: [{ t: "فكرة", d: "نقطة الانطلاق" }, { t: "معرفة", d: "فهم وتحليل" }, { t: "ممارسة", d: "تطبيق وتنفيذ" }, { t: "أثر", d: "نتائج قابلة للقياس" }],
    nameEyebrow: "أصل الاسم", greek: "πράξις", nameTitle: "الممارسة والتطبيق",
    nameText: "الاسم مستمد من الكلمة الإغريقية praxis، وتعني الفعل والتطبيق. وهو يعبّر عن منهج الشركة: تُقاس قيمة الفكرة بما تنتجه عند تنفيذها.",
    visionT: "رؤيتنا", vision: "أن نكون شريكًا في التحول الرقمي والحلول التقنية وبناء القدرات المهنية، بمعايير تتسم بالجودة والإتقان، وبما يحقق أثرًا مستدامًا.",
    missionT: "رسالتنا", mission: "صناعة قيمة مضافة في جميع مراحل الأعمال، من التخطيط إلى التنفيذ والتطوير، عبر حلول رقمية وهوية مؤسسية تعزز الانتماء، وتمكين فرق العمل من توظيفها لتحقيق الاستدامة لعملائنا.",
    valuesTitle: "قيمنا",
    values: [
      { t: "الممارسة قبل النظرية", d: "نقيس الفكرة بما تنتجه." },
      { t: "الإتقان", d: "عمل مكتمل التفاصيل." },
      { t: "الشراكة", d: "قرارات نتخذها مع العميل." },
      { t: "نقل المعرفة", d: "تمكين دون اعتماد دائم." },
      { t: "الابتكار المسؤول", d: "نعتمد ما ثبتت فائدته." }
    ],
    howTitle: "كيف نعمل",
    how: [
      { t: "نطاق واضح", d: "نوثّق المخرجات ونسير على الجدول الزمني." },
      { t: "مخرجات موثقة", d: "ملفات وأدلة داعمة لكل مخرج." },
      { t: "تمكين الفريق", d: "ننقل المعرفة وندرّب لتشغيل مستدام." }
    ],
    whoTitle: "لمن نعمل",
    who: ["الجهات الحكومية وغير الربحية", "الشركات والمؤسسات", "المشاريع الناشئة وفرق العمل", "الأفراد والمجموعات"],
    mxTitle: "كيف نعمل، ولمن نعمل",
    mxSub: "اختر طبيعة جهتك، وحدّد ما تحتاجه، لنعرض عليك ما نقترحه وكيف نعمل معك.",
    mxNeeds: "ما الذي تحتاجه؟",
    mxNeedsHint: "اختر ما ينطبق عليك، ويمكن اختيار أكثر من خيار",
    mxRec: "ما نقترحه لك",
    mxEmpty: "اختر ما تحتاجه أعلاه لنقترح عليك الخدمات المناسبة.",
    mxPath: "كيف نعمل معك",
    mxFixed: "ثوابت في كل مشروع",
    mxCta: "ابدأ بتقييم احتياجك",
    mxCtaNote: "نحوّل اختياراتك إلى طلب جاهز في نموذج التواصل.",
    mxSend: "تواصل معنا",
    mxBT: "ملخص تنفيذي لطلب التواصل",
    mxBType: "نوع الجهة",
    mxBNeeds: "الاحتياجات",
    mxBSvc: "الخدمات المطلوبة",
    mxBOut: "المخرجات المتوقعة",
    mxBFirst: "المرحلة الأولى",
    mxSendNote: "ننقل هذا الملخص كاملًا إلى نموذج التواصل، لنراجعه معك ونبدأ بالخطوة الأولى.",
    mxPre: "نوع الجهة: {n}. نحتاج إلى: {list}.",
    mxSumT: "ملخص تنفيذي",
    mxSumSub: "بحسب اختياراتك، وبما يدعم قرارك",
    mxLead: "بناءً على ما اخترتَه، يتركّز احتياجك في {tracks}. نقترح أن نبدأ بـ«{first}»{rest}، وأن تُعتمد النتائج في كل مرحلة قبل الانتقال إلى التي تليها.",
    mxRest: "، ثم نكمّل بـ{list}",
    mxWhy: "لماذا نوصي بذلك",
    mxGet: "ما تحصل عليه",
    mxSvc: "الخدمات المقترحة",
    mxStartAt: "تبدأ الرحلة بـ",
    mxAnd: " و",
    aud: [
      {
        "n": "الجهات الحكومية وغير الربحية",
        "f": "التزام بالنطاق والجدول، ومخرجات تُراجع وتُعتمد.",
        "u": "جهة تعمل بنطاق محدد وجدول زمني ومساءلة على المخرجات. لذلك نبدأ بتحديد النطاق وتوثيقه قبل أي تنفيذ، ونسلّم ما يمكن مراجعته واعتماده.",
        "needs": [
          {
            "t": "منصة أو موقع مؤسسي لخدمة المستفيدين",
            "s": [
              "0.0"
            ]
          },
          {
            "t": "نظام داخلي لإدارة العمل والمتابعة",
            "s": [
              "0.2"
            ]
          },
          {
            "t": "لوحات مؤشرات لقياس الأداء والأثر",
            "s": [
              "0.4",
              "2.5"
            ]
          },
          {
            "t": "تأهيل الكوادر على الأنظمة والإجراءات",
            "s": [
              "2.0",
              "2.2"
            ]
          },
          {
            "t": "هوية مؤسسية ومحتوى لحملات التوعية",
            "s": [
              "1.0",
              "1.4"
            ]
          }
        ],
        "path": [
          {
            "t": "فهم الاحتياج",
            "d": "جلسة لتحديد الهدف والمستفيدين والنطاق."
          },
          {
            "t": "نطاق وجدول معتمدان",
            "d": "إعداد وثيقة النطاق والمخرجات والجدول الزمني للاعتماد."
          },
          {
            "t": "تنفيذ وتسليم موثق",
            "d": "تسليم المخرجات على مراحل مع التوثيق المصاحب."
          },
          {
            "t": "تمكين واستدامة",
            "d": "نقل المعرفة إلى الكوادر، وتحديد ترتيبات المتابعة بعد التسليم."
          }
        ]
      },
      {
        "n": "الشركات والمؤسسات",
        "f": "ربط العمل بأهداف التشغيل، وتسليم على مراحل قصيرة.",
        "u": "فرق متعددة وعمليات قائمة. لذلك نربط كل مشروع بهدف تشغيلي واضح، ونسلّم على دفعات قصيرة تُختبر داخل العمل الفعلي.",
        "needs": [
          {
            "t": "أتمتة العمليات وربط الأنظمة ببعضها",
            "s": [
              "0.3"
            ]
          },
          {
            "t": "نظام مخصص لإدارة العملاء والمهام",
            "s": [
              "0.2"
            ]
          },
          {
            "t": "تحويل البيانات إلى تقارير وقرارات",
            "s": [
              "0.4"
            ]
          },
          {
            "t": "تجربة استخدام أوضح لمنتجاتنا الرقمية",
            "s": [
              "1.2",
              "0.1"
            ]
          },
          {
            "t": "تدريب الفرق ورفع كفاءة التبنّي",
            "s": [
              "2.0",
              "2.4"
            ]
          }
        ],
        "path": [
          {
            "t": "تشخيص العمليات",
            "d": "مراجعة العمليات الحالية وتحديد أولويات التحسين."
          },
          {
            "t": "تصميم الحل",
            "d": "إعداد المخططات والنماذج الأولية واعتمادها قبل البناء."
          },
          {
            "t": "بناء وإطلاق",
            "d": "التنفيذ على دفعات واختبار المخرجات قبل التسليم."
          },
          {
            "t": "تبنٍّ ودعم",
            "d": "تدريب الفرق ومتابعة الأداء بعد التشغيل."
          }
        ]
      },
      {
        "n": "المشاريع الناشئة وفرق العمل",
        "f": "نبدأ بنطاق صغير قابل للإطلاق ونتوسع بحسب الحاجة.",
        "u": "الوقت والميزانية محدودان. لذلك نختار أصغر نطاق يوصلك إلى الإطلاق، ثم نبني عليه بحسب ما يتأكد من حاجة السوق.",
        "needs": [
          {
            "t": "موقع أو منصة للإطلاق",
            "s": [
              "0.0"
            ]
          },
          {
            "t": "تطبيق جوال لمنتجك",
            "s": [
              "0.1"
            ]
          },
          {
            "t": "هوية بصرية تعرّف بعلامتك",
            "s": [
              "1.0"
            ]
          },
          {
            "t": "محتوى وحملات رقمية للانطلاق",
            "s": [
              "1.3",
              "1.4"
            ]
          },
          {
            "t": "تمكين الفريق من إدارة المنتج",
            "s": [
              "2.1",
              "2.3"
            ]
          }
        ],
        "path": [
          {
            "t": "تحديد نطاق الإطلاق",
            "d": "أقل نطاق ممكن يحقق الهدف الأول."
          },
          {
            "t": "تصميم سريع",
            "d": "هوية وواجهات ونماذج أولية قابلة للاختبار."
          },
          {
            "t": "بناء وإطلاق",
            "d": "التنفيذ على دفعات حتى الإطلاق."
          },
          {
            "t": "نمو وتمكين",
            "d": "تحسينات مجدولة وتمكين الفريق من المتابعة."
          }
        ]
      },
      {
        "n": "الأفراد والمجموعات",
        "f": "برنامج محدد الأهداف والمدة، بأثر يبقى بعد انتهائه.",
        "u": "تحتاجون إلى مهارة تُستخدم بعد البرنامج لا إلى معلومات فقط. لذلك نحدد الهدف والمدة، ونبني تمارين تطبيقية على واقع عملكم.",
        "needs": [
          {
            "t": "برنامج تدريبي في مجال محدد",
            "s": [
              "2.0"
            ]
          },
          {
            "t": "ورشة تطبيقية قصيرة",
            "s": [
              "2.1"
            ]
          },
          {
            "t": "مسار تأهيل متدرّج",
            "s": [
              "2.2"
            ]
          },
          {
            "t": "منصة لمتابعة التعلّم",
            "s": [
              "2.4"
            ]
          },
          {
            "t": "قياس أثر التدريب",
            "s": [
              "2.5"
            ]
          }
        ],
        "path": [
          {
            "t": "تحديد الهدف",
            "d": "المهارة المطلوبة ومستواها ومدة البرنامج."
          },
          {
            "t": "بناء المحتوى",
            "d": "مواد وتمارين مبنية على سياق المتدربين."
          },
          {
            "t": "تنفيذ البرنامج",
            "d": "تدريب تطبيقي مع متابعة التقدم."
          },
          {
            "t": "قياس وترسيخ",
            "d": "قياس الأثر وتسليم المواد الداعمة."
          }
        ]
      }
    ]
  },
  contact: {
    eyebrow: "تواصل معنا", title: "لنبدأ بدراسة احتياجك", sub: "أخبرنا عن فكرتك أو مشروعك، وسنعود إليك بنطاق عمل واضح.",
    web: "الموقع الإلكتروني", phone: "الهاتف", mail: "البريد الإلكتروني", addr: "العنوان", addrV: "المملكة العربية السعودية، منطقة حائل",
    form: { title: "طلب مشروع", track: "المسار المطلوب", pack: "باقة متكاملة", name: "الاسم", org: "اسم الجهة / الشركة", isOrg: "هل تمثل جهة / شركة؟", isOrgHint: "فعّل الخيار لإضافة اسم الجهة", packSub: "الحلول والتصميم والتدريب معًا", badPhone: "أدخل رقم جوال صحيحًا", email: "البريد الإلكتروني", phone: "رقم الجوال", msg: "وصف مختصر", msgPh: "ما الذي تريد تنفيذه؟ وما الهدف منه؟", optional: "اختياري", submit: "جهّز الطلب", req: "هذا الحقل مطلوب", badEmail: "اكتب بريدًا إلكترونيًا صحيحًا" },
    done: { title: "طلبك جاهز للإرسال", text: "لم يُرسل الطلب بعد. افتح بريدك بالرسالة الجاهزة، أو انسخ النص وأرسله إلى", open: "افتح البريد", copy: "انسخ النص", copied: "تم النسخ", edit: "تعديل الطلب" },
    mailSubject: "طلب مشروع", mailLabels: { name: "الاسم", org: "الجهة", email: "البريد", phone: "الجوال", track: "المسار", msg: "الوصف" }
  },
  footer: { about: "براكسيا شركة سعودية في المجال الرقمي، تحوّل الأفكار والمعرفة إلى عمل منفَّذ.", tracks: "المسارات", company: "الشركة", contact: "التواصل", rights: "© 2026 براكسيا. جميع الحقوق محفوظة.", slogan: "قيمة تُضاف في كل مرحلة، وأثر مستدام" }
},

en: {
  meta: { dir: "ltr", lang: "en", brand: "Praxia" },
  nav: { need: "Define your need", tracks: "Tracks", products: "Products", about: "About", contact: "Contact", cta: "Start a project", menu: "Menu", close: "Close", home: "Home" },
  ui: {
    lang: "Language", theme: "Theme", dark: "Dark", light: "Light", toDark: "Switch to dark theme", toLight: "Switch to light theme",
    explore: "Explore track", startProject: "Start a project", seeServices: "View services", allTracks: "All tracks", all: "All",
    track: "Track", whatYouGet: "What you get", output: "Output", method: "Method", services: "Services", step: "Step",
    scroll: "Scroll", askQuote: "Request a quote", customizable: "Customizable", forWhom: "Best for", related: "Products related to this track", viewProducts: "All products"
  },
  tracks: [
    {
      id: "solutions", no: "01", icon: "server", name: "Technical Solutions", short: "We build the digital product",
      lead: "We build a digital product that works and is easy to run, from needs analysis to launch and support.",
      desc: "This track builds the client a digital product that actually works and is easy to run, from needs analysis to launch and support.",
      out: "A digital product that runs and is managed efficiently",
      title: "Technical Solutions | Praxia",
      services: [
        { icon: "globe", name: "Websites and platforms", desc: "Corporate websites, service platforms and dashboards on a scalable architecture.", gets: ["Requirements analysis and scoping", "Interface and back-end design and development", "An admin panel to update content and data", "Launch and deployment with post-handover support"], tags: ["Requirements analysis", "Design and development", "Admin panel"] },
        { icon: "phone", name: "Mobile apps", desc: "iOS and Android apps with an admin panel and a database.", gets: ["An app for both iOS and Android", "An admin panel to manage content and users", "A database and APIs to connect with your systems", "Thorough testing before release"], tags: ["iOS and Android", "Database", "APIs"] },
        { icon: "layers", name: "Custom systems and CRM", desc: "CRM, task management and operational reports with defined user permissions.", gets: ["Analysis of current processes, turned into a system", "Roles and permissions for every user", "Ready-made operational reports", "Team training on how to use it"], tags: ["Process analysis", "Roles and permissions", "Operational reports"] },
        { icon: "flow", name: "Process automation and integration", desc: "Connecting systems through APIs and building automated workflows.", gets: ["Your systems connected through APIs", "Automated workflows that reduce manual work", "Operations monitoring and failure follow-up"], tags: ["System integration", "Automated flows", "Operations monitoring"] },
        { icon: "chart", name: "Data analysis and value creation", desc: "Data modelling and indicator dashboards that turn data into decisions and measurable opportunities.", gets: ["Data modelling and organization", "Clear indicator dashboards", "Actionable recommendations based on the data"], tags: ["Data modelling", "KPI dashboards", "Actionable recommendations"] }
      ],
      steps: [
        { t: "Discovery", d: "Understand the goal and users, and define the scope." },
        { t: "Solution design", d: "Approved wireframes and prototypes." },
        { t: "Build", d: "Delivered in short increments." },
        { t: "Launch", d: "Full testing, then deployment and training." },
        { t: "Support", d: "Performance follow-up and scheduled improvements." }
      ]
    },
    {
      id: "design", no: "02", icon: "cube", name: "Design & Visual Production", short: "We craft identity and experience",
      lead: "We give the brand a clear identity and a consistent visual presence at every touchpoint with its audience.",
      desc: "This track gives the brand a clear identity and a consistent visual presence at every touchpoint with its audience.",
      out: "Brand, experience and content to one standard",
      title: "Design & Visual Production | Praxia",
      services: [
        { icon: "cube", name: "Brand identity", desc: "A logo, colors, typography and a usage guide that governs how the brand is applied.", gets: ["A logo in its approved versions", "A color system and typography", "A brand guide for correct usage"], tags: ["Logo", "Color system", "Brand guide"] },
        { icon: "doc", name: "Design and print", desc: "Cards, company profiles and presentations to a unified visual standard.", gets: ["Business cards and letterheads", "A company profile", "Ready-to-use presentation templates"], tags: ["Company profiles", "Presentations", "Print"] },
        { icon: "layout", name: "UI and user experience", desc: "Designing website and app interfaces and the user journey.", gets: ["A user journey map", "Interactive prototypes you can try", "A design system that keeps interfaces consistent"], tags: ["User journey", "Prototypes", "Design system"] },
        { icon: "play", name: "Visual content", desc: "Videos and motion graphics with considered scripting and direction.", gets: ["Scripting and direction", "Motion graphics and brand videos", "Editing in formats suited to each platform"], tags: ["Motion graphics", "Brand video", "Editing"] },
        { icon: "mega", name: "Content and campaigns", desc: "A content plan, post design and digital campaigns with tracking metrics.", gets: ["A content plan tied to brand goals", "Post and story design", "Digital campaigns with performance reports"], tags: ["Content plan", "Digital campaigns", "Performance reports"] },
        { icon: "camera", name: "Photography and documentation", desc: "Product, event and interview photography and visual project documentation.", gets: ["Product photography", "Event and interview coverage", "Visual documentation of projects"], tags: ["Product shoots", "Event coverage", "Project documentation"] }
      ],
      steps: [
        { t: "Understand", d: "The brand, its audience and its competitors." },
        { t: "Directions", d: "Propose visual directions and choose the most suitable." },
        { t: "Develop", d: "Develop and apply the chosen direction." },
        { t: "Deliver", d: "Final files with a usage guide." }
      ]
    },
    {
      id: "training", no: "03", icon: "cap", name: "Training & Knowledge Transfer", short: "We empower the team",
      lead: "We turn an organization's expertise into capabilities its team owns, and document knowledge so it is not lost when people move on.",
      desc: "This track turns an organization's expertise into capabilities its teams own, and documents knowledge so it is not lost when people move on.",
      out: "A team able to execute and sustain",
      title: "Training & Knowledge Transfer | Praxia",
      services: [
        { icon: "cap", name: "Training programs", desc: "Programs in digital, design and modern tools, delivered in person and remotely.", gets: ["A training program with a complete kit", "In-person or remote delivery", "Assessment of trainee outputs"], tags: ["In person", "Remote", "Training kits"] },
        { icon: "spark", name: "Hands-on workshops", desc: "Short workshops with a practical output each trainee delivers themselves.", gets: ["Direct practice on working tools", "A practical output from every trainee", "Instant assessment and feedback"], tags: ["Live practice", "Practical output", "Instant feedback"] },
        { icon: "stairs", name: "Upskilling paths", desc: "A staged training plan for a specific role inside the organization.", gets: ["Analysis of the role's requirements", "A staged training plan", "Measured readiness for the role"], tags: ["Role analysis", "Staged plan", "Readiness assessment"] },
        { icon: "book", name: "Expertise documentation", desc: "Turning individual expertise into guides, procedures and learning materials.", gets: ["Clear procedure guides", "Learning materials ready to use", "A knowledge base that stays in the organization"], tags: ["Procedure guides", "Learning materials", "Knowledge base"] },
        { icon: "screen", name: "Learning platform", desc: "A digital platform to present training content and track trainee progress.", gets: ["Training content in one place", "Progress tracking for every trainee", "Reports for training managers"], tags: ["Content management", "Progress tracking", "Reports"] },
        { icon: "gauge", name: "Impact measurement", desc: "Pre- and post-tests, progress reports and post-training evaluation.", gets: ["Pre- and post-training tests", "Periodic progress reports", "Evaluation of training impact on the work"], tags: ["Pre/post measurement", "Progress reports", "Impact evaluation"] }
      ],
      steps: [
        { t: "Diagnose", d: "Skill gaps and the real need." },
        { t: "Design", d: "Content and exercises that fit the role and level." },
        { t: "Deliver", d: "Training with hands-on application to the work." },
        { t: "Measure", d: "Measure the impact and follow the team." }
      ]
    }
  ],
  products: [
    { id: "learn", icon: "screen", track: 2, name: "Training & Knowledge Transfer Platform", desc: "A bilingual digital infrastructure to manage the learning journey, measure performance and localize knowledge inside the organization.", gets: ["Learning journey management", "Performance measurement", "Knowledge localized inside the organization"], who: "Organizations that train their teams continuously" },
    { id: "wa", icon: "bot", track: 0, name: "Automated WhatsApp Agent", desc: "A smart agent that manages customer conversations and links them to the CRM, improving response speed and operational efficiency.", gets: ["Customer conversation handling", "CRM connection", "Faster response times"], who: "Organizations that receive many customer inquiries" },
    { id: "brand", icon: "cube", track: 1, name: "Identity & Design Packs", desc: "An identity, print and content system customized to your brand and delivered ready to apply.", gets: ["A complete visual identity", "Print and content", "Ready for immediate use"], who: "Startups and organizations building their presence" },
    { id: "kits", icon: "book", track: 2, name: "Training Guides & Kits", desc: "Structured training materials built on your context to upskill teams individually and in groups.", gets: ["Structured materials", "Built on your context", "For self-paced and group upskilling"], who: "Organizations onboarding staff or passing on internal expertise" }
  ],
  home: {
    eyebrow: "A Saudi digital company",
    rollerPre: "We",
    roller: ["build", "design", "train"],
    h1: "Value added at every stage, and lasting impact",
    sub: "We turn ideas and knowledge into executed work across three tracks: technical solutions, design and visual production, and training and knowledge transfer.",
    stage2: "Three tracks, one impact",
    stage2sub: "Each track has its own value, and the value is complete when they come together.",
    tracksTitle: "Choose the track your work starts from",
    tracksSub: "Start from a single track, or request an integrated package that brings the tracks together in one comprehensive development plan.",
    flowKicker: "How we work at {Praxia}",
    flowTitle: "A product that works, a brand that carries it, a team that runs it",
    flowSub: "When what we build fits with what we design and what we train on, the impact lasts beyond handover.",
    flow: [
      { t: "We build", d: "The technical solution that runs your work.", n: "Technical Solutions" },
      { t: "We design", d: "The identity and experience that present it to your audience.", n: "Design & Visual Production" },
      { t: "We train", d: "The team that manages and develops it on its own.", n: "Training & Knowledge Transfer" }
    ],
    stats: [{ v: 3, l: "Integrated work tracks" }, { v: 17, l: "Services and delivery areas" }, { v: 4, l: "Ready-to-customize products" }],
    prodTitle: "Ready-made products, tailored to your work",
    prodSub: "From our experience across the three tracks, we built products ready for execution and immediate use.",
    ctaTitle: "Have an idea or a project?",
    ctaSub: "We start by studying your needs, then define the scope and deliverables before any execution.",
    marquee1: ["Websites and platforms", "Mobile apps", "Custom systems", "Automation and integration", "Data analysis"],
    marquee2: ["Brand identity", "UI and user experience", "Motion graphics", "Photography and documentation", "Digital campaigns"],
    marquee3: ["Training programs", "Hands-on workshops", "Expertise documentation", "Learning platform", "Impact measurement"]
  },
  trackPage: {
    servicesTitle: "What we deliver in this track",
    servicesSub: "Pick a service to see what it includes and what you get.",
    methodTitle: "How we work",
    outTitle: "The final output",
    ctaTitle: "Start from this track",
    ctaSub: "Tell us what you need, and we will come back with a clear scope of work."
  },
  productsPage: {
    eyebrow: "Products", title: "Products ready to execute", sub: "Professionally built digital products combining our expertise in technology, design and training, tailored to your business model and operational goals.",
    note: "Every product is customized to your work before delivery.", ctaTitle: "Didn't find what fits?", ctaSub: "We build the solution to your need across the three tracks."
  },
  needPg: {
    eyebrow: "Needs assessment tool", title: "Define your need",
    lead: "A structured entry point for defining your need: you select the organization type and needs, and an executive summary is prepared that can be sent to the Praxia team for review.",
    steps: ["Organization type", "Needs", "Executive summary"],
    s1T: "Organization type", s1S: "Select the category closest to your organization. The needs shown in the next step are based on it.",
    s2T: "Needs", s2S: "Select what applies to your organization. More than one need can be selected.",
    s3T: "Executive summary", s3S: "A final review before sending. You can go back and change your selections at any time.",
    back: "Back", next: "Next", h1: "Select an organization type to continue", h2: "Select at least one need to continue",
    docT: "Needs definition document", docSub: "Executive summary", fType: "Organization type", fDate: "Date prepared", fStatus: "Status", statusV: "Preliminary request, under review",
    lead3: "The organization's needs ({type}) center on {tracks}, and call for the following services: {list}. It is proposed to begin with “{first}”, with the deliverables of each stage approved before the next stage begins.",
    d1: "Needs summary", d2: "Need and service matrix", cNeed: "Need", cSvc: "Service", cTrk: "Track",
    d3: "Core deliverables", d4: "Proposed working method", d4n: "A proposed method, to be confirmed or adjusted after the needs session.",
    d5: "Assumptions and notes",
    assume: ["The summary is based only on the selections made and is not a technical or financial proposal.", "Detailed scope, schedule and cost are set after the needs session and approved in writing before execution begins.", "Services and deliverables may change according to what emerges in the needs session."],
    d6: "Next step", nextT: "Send the summary to the Praxia team to arrange the needs session.", send: "Send summary",
    deliv: {"0.0": [["Requirements and scope document", "Defines the functions, users and agreed boundaries of the work."], ["Interfaces and back end", "The site or platform developed with its interfaces and back end, per the approved scope."], ["Admin panel", "A tool for the organization to update content and data."], ["Launch and deployment", "Deployment to the production environment, with support after handover."]], "0.1": [["Mobile application", "An application running on iOS and Android, per the approved scope."], ["Admin panel", "A tool to manage content and users."], ["Database and APIs", "Database setup and interfaces for connecting to the organization's systems."], ["Test report", "Documented test results before the app is published."]], "0.2": [["Current-process analysis", "A document describing existing processes and what is moved into the system."], ["Custom system", "A system with defined roles and permissions for each user."], ["Operational reports", "A set of reports for following operations."], ["Team training", "Training users on how to use the system."]], "0.3": [["Integration interfaces", "Connecting the organization's systems through APIs."], ["Automated workflows", "Workflows that reduce manual intervention in the defined processes."], ["Operations monitoring", "Following operation and detecting failures."]], "0.4": [["Data model", "Modeling and organizing the data."], ["Indicator dashboards", "Displaying the agreed indicators clearly."], ["Executive recommendations", "Recommendations based on reading the data."]], "1.0": [["Logo", "The logo in its approved versions."], ["Color system and typefaces", "The approved colors and typefaces of the brand."], ["Identity guide", "A guide governing correct use of the brand."]], "1.1": [["Official stationery", "Business cards and official letterhead."], ["Company profile", "A profile document for the organization."], ["Presentation templates", "Ready-to-use templates with a unified visual standard."]], "1.2": [["User journey map", "Documenting the user's path across the interfaces."], ["Interactive prototypes", "Prototypes that can be tested before development."], ["Design system", "A system that keeps the interfaces consistent."]], "1.3": [["Script and direction", "A considered script and direction for the visual content."], ["Motion graphics and introductory video", "Producing the animated content and the introductory video."], ["Editing", "Editing in formats suited to each platform."]], "1.4": [["Content plan", "A plan tied to the brand's goals."], ["Post and story designs", "Designing content for the platforms."], ["Digital campaigns and performance reports", "Running campaigns with performance reports."]], "1.5": [["Product photography", "Photographing products according to the organization's need."], ["Event and interview coverage", "Photographing events and interviews."], ["Visual project documentation", "Visual documentation of project stages and outputs."]], "2.0": [["Training kit", "A training program with a complete kit."], ["Program delivery", "Delivered in person or remotely."], ["Trainee assessment", "An assessment of trainees' outputs."]], "2.1": [["Application on work tools", "Direct practice on the tools used at work."], ["Practical output", "A practical output produced by each trainee."], ["Assessment and feedback", "Immediate assessment and feedback."]], "2.2": [["Role requirements analysis", "Defining the requirements of the job role."], ["Graduated training plan", "A training plan tied to the defined role."], ["Readiness measurement", "Measuring the employee's readiness for the role."]], "2.3": [["Procedure guides", "Guides documenting the procedures followed."], ["Learning materials", "Materials ready for use in learning."], ["Knowledge base", "A knowledge base that stays with the organization."]], "2.4": [["Training content platform", "Presenting the training content in one place."], ["Progress tracking", "Following each trainee's progress."], ["Training reports", "Reports for training officers."]], "2.5": [["Pre- and post-tests", "Measuring trainees' level before and after the program."], ["Progress reports", "Periodic progress reports."], ["Impact assessment", "Assessing the impact of training on work."]]},
    d3n: "Deliverables tied to the selected services; their final form is approved in the scope document.", cDel: "Deliverable", cDesc: "Description", covers: "Covers the need",
    aboutSub: "Principles we follow in executing projects. To define your need before contacting us, a dedicated page is available.",
    aboutBtn: "Define your need", ctaAlt: "Or define your need first"
  },
  about: {
    eyebrow: "About", title: "From idea to execution",
    lead: "Praxia is a Saudi digital company that turns ideas and knowledge into executed work across three tracks: technical solutions, design and visual production, and training and knowledge transfer.",
    chain: [{ t: "Idea", d: "The starting point" }, { t: "Knowledge", d: "Understand and analyze" }, { t: "Practice", d: "Apply and execute" }, { t: "Impact", d: "Measurable results" }],
    nameEyebrow: "Origin of the name", greek: "πράξις", nameTitle: "Practice and application",
    nameText: "The name comes from the Greek word praxis, meaning action and application. It expresses the company's approach: the value of an idea is measured by what it produces when executed.",
    visionT: "Our vision", vision: "To be a partner in digital transformation, technical solutions and professional capacity building, with standards of quality and mastery, achieving lasting impact.",
    missionT: "Our mission", mission: "Creating added value across all stages of business, from planning to execution and development, through digital solutions and an institutional identity that strengthens belonging, and enabling teams to use them for our clients' sustainability.",
    valuesTitle: "Our values",
    values: [
      { t: "Practice before theory", d: "We measure an idea by what it produces." },
      { t: "Mastery", d: "Work complete in every detail." },
      { t: "Partnership", d: "Decisions we make with the client." },
      { t: "Knowledge transfer", d: "Enablement without permanent dependence." },
      { t: "Responsible innovation", d: "We adopt what has proven useful." }
    ],
    howTitle: "How we work",
    how: [
      { t: "A clear scope", d: "We document deliverables and keep to the schedule." },
      { t: "Documented outputs", d: "Supporting files and guides for every deliverable." },
      { t: "Team enablement", d: "We transfer knowledge and train for sustainable operation." }
    ],
    whoTitle: "Who we work for",
    who: ["Government and non-profit entities", "Companies and institutions", "Startups and work teams", "Individuals and groups"],
    mxTitle: "How we work, and for whom",
    mxSub: "Choose your kind of organization and what you need, and we show what we suggest and how we work with you.",
    mxNeeds: "What do you need?",
    mxNeedsHint: "Select what applies; you can choose more than one",
    mxRec: "What we suggest",
    mxEmpty: "Select what you need above and we will suggest the right services.",
    mxPath: "How we work with you",
    mxFixed: "Constants in every project",
    mxCta: "Start with a needs assessment",
    mxCtaNote: "We turn your choices into a ready request in the contact form.",
    mxSend: "Contact us",
    mxBT: "Executive summary of the request",
    mxBType: "Organization type",
    mxBNeeds: "Needs",
    mxBSvc: "Requested services",
    mxBOut: "Expected deliverables",
    mxBFirst: "First stage",
    mxSendNote: "We carry this full summary into the contact form, so we can review it with you and start with the first step.",
    mxPre: "Organization type: {n}. We need: {list}.",
    mxSumT: "Executive summary",
    mxSumSub: "Based on your choices, to support your decision",
    mxLead: "Based on your selection, your need centers on {tracks}. We suggest starting with “{first}”{rest}, with results approved at each stage before moving to the next.",
    mxRest: ", then continuing with {list}",
    mxWhy: "Why we recommend this",
    mxGet: "What you get",
    mxSvc: "Suggested services",
    mxStartAt: "The journey starts with",
    mxAnd: " and ",
    aud: [
      {
        "n": "Government and non-profit entities",
        "f": "Commitment to scope and schedule, with deliverables that are reviewed and approved.",
        "u": "An entity working to a defined scope and timeline, accountable for its deliverables. So we define and document the scope before any execution, and deliver what can be reviewed and approved.",
        "needs": [
          {
            "t": "A platform or institutional website serving beneficiaries",
            "s": [
              "0.0"
            ]
          },
          {
            "t": "An internal system for managing and following up work",
            "s": [
              "0.2"
            ]
          },
          {
            "t": "Indicator dashboards for performance and impact",
            "s": [
              "0.4",
              "2.5"
            ]
          },
          {
            "t": "Training staff on systems and procedures",
            "s": [
              "2.0",
              "2.2"
            ]
          },
          {
            "t": "Institutional identity and awareness-campaign content",
            "s": [
              "1.0",
              "1.4"
            ]
          }
        ],
        "path": [
          {
            "t": "Understand the need",
            "d": "A session to define the goal, beneficiaries and scope."
          },
          {
            "t": "Approved scope and timeline",
            "d": "Preparing the scope, deliverables and schedule document for approval."
          },
          {
            "t": "Documented delivery",
            "d": "Staged delivery of deliverables with accompanying documentation."
          },
          {
            "t": "Enablement and continuity",
            "d": "Transferring knowledge to staff and defining follow-up arrangements after handover."
          }
        ]
      },
      {
        "n": "Companies and institutions",
        "f": "Work tied to operating goals, delivered in short stages.",
        "u": "Several teams and established processes. So we tie every project to a clear operating goal and deliver in short increments that are tested in real work.",
        "needs": [
          {
            "t": "Automating processes and connecting systems",
            "s": [
              "0.3"
            ]
          },
          {
            "t": "A custom system for managing customers and tasks",
            "s": [
              "0.2"
            ]
          },
          {
            "t": "Turning data into reports and decisions",
            "s": [
              "0.4"
            ]
          },
          {
            "t": "A clearer experience for our digital products",
            "s": [
              "1.2",
              "0.1"
            ]
          },
          {
            "t": "Training teams and raising adoption",
            "s": [
              "2.0",
              "2.4"
            ]
          }
        ],
        "path": [
          {
            "t": "Process diagnosis",
            "d": "Review current processes and set improvement priorities."
          },
          {
            "t": "Solution design",
            "d": "Preparing and approving wireframes and prototypes before building."
          },
          {
            "t": "Build and launch",
            "d": "Phased implementation and testing of deliverables before handover."
          },
          {
            "t": "Adoption and support",
            "d": "Team training and performance follow-up after go-live."
          }
        ]
      },
      {
        "n": "Startups and work teams",
        "f": "We start with a small, launchable scope and expand as needed.",
        "u": "Time and budget are limited. So we pick the smallest scope that gets you to launch, then build on it as market demand becomes clear.",
        "needs": [
          {
            "t": "A website or platform for launch",
            "s": [
              "0.0"
            ]
          },
          {
            "t": "A mobile app for your product",
            "s": [
              "0.1"
            ]
          },
          {
            "t": "A brand identity that presents you",
            "s": [
              "1.0"
            ]
          },
          {
            "t": "Content and digital campaigns for the start",
            "s": [
              "1.3",
              "1.4"
            ]
          },
          {
            "t": "Enabling the team to run the product",
            "s": [
              "2.1",
              "2.3"
            ]
          }
        ],
        "path": [
          {
            "t": "Define the launch scope",
            "d": "The smallest scope that achieves the first goal."
          },
          {
            "t": "Rapid design",
            "d": "Identity, interfaces and testable prototypes."
          },
          {
            "t": "Build and launch",
            "d": "Phased implementation until launch."
          },
          {
            "t": "Growth and enablement",
            "d": "Scheduled improvements, with the team enabled to follow up."
          }
        ]
      },
      {
        "n": "Individuals and groups",
        "f": "A program with defined goals and duration, and impact that lasts beyond it.",
        "u": "You need a skill you can use after the program, not just information. So we set the goal and duration, and build practical exercises on the reality of your work.",
        "needs": [
          {
            "t": "A training program in a defined field",
            "s": [
              "2.0"
            ]
          },
          {
            "t": "A short hands-on workshop",
            "s": [
              "2.1"
            ]
          },
          {
            "t": "A graduated qualification path",
            "s": [
              "2.2"
            ]
          },
          {
            "t": "A platform to follow learning",
            "s": [
              "2.4"
            ]
          },
          {
            "t": "Measuring the impact of training",
            "s": [
              "2.5"
            ]
          }
        ],
        "path": [
          {
            "t": "Define the goal",
            "d": "The skill needed, its level and the program length."
          },
          {
            "t": "Build the content",
            "d": "Materials and exercises built on the trainees' context."
          },
          {
            "t": "Run the program",
            "d": "Hands-on training with progress follow-up."
          },
          {
            "t": "Measure and embed",
            "d": "Measure impact and hand over supporting materials."
          }
        ]
      }
    ]
  },
  contact: {
    eyebrow: "Contact", title: "Let's start by studying your needs", sub: "Tell us about your idea or project, and we will come back with a clear scope of work.",
    web: "Website", phone: "Phone", mail: "Email", addr: "Address", addrV: "Kingdom of Saudi Arabia, Hail Region",
    form: { title: "Project request", track: "Track", pack: "Integrated package", name: "Name", org: "Organization name", isOrg: "Are you representing an organization or company?", isOrgHint: "Turn on to add the organization name", packSub: "Solutions, design and training together", badPhone: "Enter a valid mobile number", email: "Email", phone: "Mobile number", msg: "Brief description", msgPh: "What do you want to build, and what is the goal?", optional: "Optional", submit: "Prepare request", req: "This field is required", badEmail: "Enter a valid email address" },
    done: { title: "Your request is ready to send", text: "The request has not been sent yet. Open your mail app with the prepared message, or copy the text and send it to", open: "Open mail app", copy: "Copy text", copied: "Copied", edit: "Edit request" },
    mailSubject: "Project request", mailLabels: { name: "Name", org: "Organization", email: "Email", phone: "Mobile", track: "Track", msg: "Description" }
  },
  footer: { about: "Praxia is a Saudi digital company that turns ideas and knowledge into executed work.", tracks: "Tracks", company: "Company", contact: "Contact", rights: "© 2026 Praxia. All rights reserved.", slogan: "Value added at every stage, and lasting impact" }
}
};
