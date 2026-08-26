/* =====================================================
   DAMASCUS BOOK FAIR - BILINGUAL LANGUAGE SYSTEM
   نظام الترجمة الشامل لمعرض الكتاب الدمشقي (العربية 🇸🇦 & English 🇬🇧)
===================================================== */

const translations = {
    /* =================================================
       1. العربية 🇸🇦 (ARABIC)
    ================================================= */
    ar: {
        // --- الناف بار والخيارات العامة ---
        nav_home: "الرئيسية",
        nav_about: "عن المعرض",
        nav_books: "الكتب",
        nav_events: "الفعاليات",
        nav_quiz: "اسأل المثقف",
        nav_publishers: "الناشرون",
        nav_contact: "تواصل معنا",
        nav_services: "خدمات الزوار",
        nav_authors: "المؤلفون",
        nav_map: "دليل المعرض",
        nav_booking: "حجز تذكرة",
        nav_notifications: "الإشعارات",
        nav_cart: "سلة المشتريات",
        dark: "داكن",
        light: "فاتح",
        currency: "ل.س",
        back_home: "العودة للرئيسية",
        search_btn: "بحث",
        close: "إغلاق",
        confirm: "تأكيد",
        cancel: "إلغاء",
        save: "حفظ",
        loading: "جاري التحميل...",
        read_more: "اقرأ المزيد",
        view_all: "عرض الكل",
        explore: "استكشف المعرض",
        booking: "احجز تذكرتك",

        // --- الصفحة الرئيسية (index.html) ---
        hero_small: "معرض الكتاب الدمشقي",
        heroTitle1: "حيث تبدأ الحكاية",
        heroTitle2: "وتستمر المعرفة",
        heroText: "ملتقى الثقافة والفكر والإبداع في قلب دمشق، يجمع دور النشر العربية والعالمية والقراء في تجربة ثقافية فريدة.",
        place: "المكان",
        placeName: "مدينة المعارض - دمشق",
        date: "التاريخ",
        dateValue: "15 - 25 آب 2026",
        workingHours: "ساعات العمل",
        workingHoursValue: "10:00 ص - 10:00 م",
        
        latestBooks: "أحدث الإصدارات",
        allBooks: "عرض كل الكتب ←",
        lectures: "الندوات والمحاضرات",
        allEvents: "عرض جميع الفعاليات ←",
        
        visitorServices: "خدمات الزوار",
        everything: "كل ما تحتاجه في مكان واحد",
        authors: "معلومات المؤلفين",
        authorsText: "تعرف على نخبة الكتّاب والمفكرين المشاركين في معرض دمشق الدولي للكتاب.",
        discoverAuthors: "اكتشف المؤلفين ←",
        map: "دليل المعرض",
        mapText: "اكتشف الأجنحة والقاعات ومواقع الفعاليات وخطط لجولتك الثقافية بسهولة.",
        discoverMap: "استكشف الخريطة ←",
        services: "خدمات الزوار",
        servicesText: "معلومات متكاملة عن المواصلات، المطاعم، مواقف السيارات، والدخول.",
        discoverServices: "اكتشف الخدمات ←",

        visitors: "ألف زائر متوقع",
        booksCount: "عنوان كتاب",
        publishersCount: "دار نشر محلية وعالمية",
        eventsCount: "فعالية ثقافية",
        authorsCount: "مؤلف ومبدع",

        // --- صفحة الكتب والمشتريات (books.html) ---
        books_page_title: "معرض الكتب والمطبوعات",
        books_page_desc: "تصفح آلاف العناوين المختارة في مختلف مجالات الفكر والأدب والعلوم",
        search_books_ph: "ابحث عن عنوان كتاب، اسم كاتب، أو دار نشر...",
        cat_all: "جميع الكتب",
        cat_literature: "أدب وروايات",
        cat_history: "تاريخ وحضارة",
        cat_thought: "فكر وفلسفة",
        cat_tech: "علوم وتقنية",
        cat_self: "تطوير الذات",
        cat_arts: "فنون وتراث",
        
        add_to_cart: "أضف للسلة",
        added_to_cart: "تمت الإضافة ✓",
        book_preview: "معاينة الكتاب",
        cart_title: "مشترياتك الحالية",
        cart_empty_msg: "سلة المشتريات فارغة حالياً. تصفح الكتب وأضف ما يعجبك!",
        th_book: "الكتاب",
        th_price: "السعر",
        th_qty: "الكمية",
        th_total: "الإجمالي",
        th_action: "الإجراء",
        
        summary_title: "ملخص الطلب",
        sum_count: "عدد الكتب:",
        sum_subtotal: "إجمالي السعر:",
        sum_discount: "الخصم الخاص:",
        sum_final: "المجموع الكلي:",
        checkout_btn: "إتمام الطلب والدفع",
        feat_shipping: "توصيل سريع داخل المعرض",
        feat_secure: "دفع إلكتروني ونقدي آمن",
        feat_original: "كتب أصلية 100% موثقة",
        feat_discounts: "خصومات حصرية طيلة أيام المعرض",

        // --- صفحة الفعاليات (events.html) ---
        events_page_title: "البرنامج الثقافي والفعاليات",
        events_page_desc: "أمسيات شعرية، ندوات نقدية، وحلقات نقاش بحضور نخبة المفكرين والأدباء",
        filter_all_events: "جميع الفعاليات",
        filter_seminars: "ندوات فكرية",
        filter_poetry: "أمسيات شعرية",
        filter_signings: "حفلات توقيع",
        filter_workshops: "ورشات عمل",
        speaker_label: "المتحدث:",
        hall_label: "القاعة:",
        time_label: "التوقيت:",
        book_seat: "حجز مقعد مجاني",
        seat_booked: "تم حجز مقعدك بنجاح ✓",

        // --- صفحة دليل المعرض والخريطة (dalil.html) ---
        map_page_title: "دليل المعرض والخريطة التفاعلية",
        map_page_desc: "تنقل بسهولة بين الأجنحة وقاعات الندوات ودور النشر المشاركة",
        search_hall_ph: "ابحث عن جناح، دار نشر، أو قاعة ندوات...",
        hall_a: "الجناح الرئيسي A (دور النشر العربية)",
        hall_b: "الجناح الدولي B (دور النشر العالمية)",
        hall_c: "جناح المخطوطات والنوادر C",
        hall_d: "قاعات الندوات والأنشطة D",

        // --- صفحة المؤلفين (authors.html) ---
        authors_page_title: "أعلام الفكر والأدب المشاركون",
        authors_page_desc: "تعرف على السير الذاتية لأبرز الكتّاب والروائيين وجداول تواقيع كتبهم",
        search_author_ph: "ابحث باسم الكاتب أو التخصص الأدبي...",
        author_books_count: "الإصدارات:",
        author_specialty: "التخصص:",
        view_author_profile: "عرض الملف الشخصي",

        // --- صفحة القطع الثقافية والمخطوطات (cultural.html / manuscripts.html) ---
        cultural_title: "كنوز المخطوطات والقطع النادرة",
        cultural_desc: "شاهد أندر المخطوطات والوثائق التاريخية المحفوظة في دور الوثائق الشامية",
        manuscript_era: "العصر التاريخي:",
        manuscript_type: "نوع الخط:",
        view_details: "استعراض التفاصيل",

        // --- صفحة المعارض واللوحات (exhibition.html / paintings.html) ---
        gallery_title: "المعرض التشكيلي المصاحب",
        gallery_desc: "لوحات فنية تعكس عبق التراث الدمشقي والمدارس الفنية المعاصرة",
        artist_name: "الفنان:",
        painting_tech: "التقنية المستخدمة:",

        // --- صفحة الندوات والمحاضرات (lactures.html) ---
        lactures_title: "جدول الندوات والمحاضرات",
        lactures_desc: "حوارات فكرية وجلسات نقدية مفتوحة مع الجمهور طيلة أيام المعرض",

        // --- صفحة مواقف السيارات (parking.html) ---
        parking_title: "دليل مواقف السيارات الذكي",
        parking_desc: "تتبع السعة اللحظية وأماكن المواقف المتوفرة عبر بوابات المعرض",
        search_gate_ph: "ابحث عن البوابة أو الموقف...",
        lot_capacity: "السعة الإجمالية:",
        lot_available: "الأماكن الشاغرة:",
        gate_status_open: "مفتوح ومتاح",
        gate_status_full: "مكتمل السعة",

        // --- صفحة ورشات العمل (workshops.html) ---
        workshops_title: "ورشات العمل والتدريب التفاعلي",
        workshops_desc: "ورش عمل متخصصة في الخط العربي، الترميم، الكتابة الإبداعية وصناعة النشر",

        // --- صفحة اسأل المثقف (culture-quiz.html) ---
        quiz_title: "اسأل المثقف - تحدي الثقافة والمعرفة",
        quiz_desc: "اختبر معلوماتك العامة في الأدب والتاريخ والتراث الشامي الأصيل",
        quiz_cat_choose: "اختر مجال التحدي:",
        quiz_start: "ابدأ التحدي",
        quiz_score: "النتيجة الحالية:",
        quiz_question: "السؤال",
        quiz_of: "من",
        quiz_next: "السؤال التالي ←",
        quiz_restart: "إعادة الاختبار ↺",
        quiz_congrats: "أحسنت! إجابة صحيحة ومميزة",
        quiz_wrong: "إجابة غير صحيحة، حاول مجدداً",

        // --- صفحة حجز التذاكر (booking.html) ---
        booking_page_title: "حجز تذاكر الدخول والفعاليات",
        booking_page_desc: "احجز تذكرتك إلكترونياً لتسهيل الدخول السريع وتجنب الانتظار",
        lbl_fullname: "الاسم الثلاثي:",
        lbl_email: "البريد الإلكتروني:",
        lbl_phone: "رقم الهاتف / الواتساب:",
        lbl_ticket_type: "نوع التذكرة:",
        lbl_visit_date: "تاريخ الزيارة:",
        lbl_ticket_count: "عدد التذاكر:",
        opt_general: "تذكرة دخول عامة (مجانية)",
        opt_vip: "تذكرة VIP الشاملة للندوات والمعارض",
        opt_student: "تذكرة الطلاب والباحثين",
        confirm_booking_btn: "تأكيد الحجز واستلام التذكرة",
        booking_success_msg: "تم تأكيد حجز تذكرتك بنجاح! تم إرسال نسخة رقمية إلى بريدك الإلكتروني.",

        // --- صفحة الفعاليات بالتفصيل (events.html) ---
        events_header_sub: "فعاليات المعرض",
        events_header_title: "اكتشف فعاليات معرض الكتاب",
        events_header_desc: "ندوات ثقافية، توقيع كتب، ورش عمل وفعاليات مميزة تجمع القراء والكتاب.",
        event1_type: "ندوة ثقافية",
        event1_title: "مستقبل الكتاب العربي",
        event1_desc: "ندوة ثقافية تناقش مستقبل الكتاب العربي ودور القراءة في بناء المجتمع.",
        event1_date: "15 أغسطس 2026",
        event1_time: "05:00 مساءً",
        event1_loc: "القاعة الرئيسية",
        event_speaker_label: "المتحدث:",
        event1_speaker: "د. أحمد محمد",
        event_details_btn: "عرض التفاصيل",
        event2_type: "توقيع كتاب",
        event2_title: "لقاء مع المؤلف",
        event2_desc: "لقاء مباشر مع الكاتب للتعرف على أحدث إصداراته وتجربته في عالم الكتابة.",
        event2_date: "17 أغسطس 2026",
        event2_time: "06:30 مساءً",
        event2_loc: "منصة المؤلفين",
        event_author_label: "المؤلف:",
        event2_speaker: "محمد خالد",
        event3_type: "ورشة عمل",
        event3_title: "أساسيات الكتابة الإبداعية",
        event3_desc: "ورشة تدريبية تساعد المشاركين على تطوير مهارات الكتابة والتعبير.",
        event3_date: "20 أغسطس 2026",
        event3_time: "04:00 مساءً",
        event3_loc: "قاعة الورش",
        event_trainer_label: "المدرب:",
        event3_speaker: "سارة أحمد",
        modal_event_details: "تفاصيل الفعالية",

        // --- صفحة اسأل المثقف (culture-quiz.html) ---
        back_to_fair: "العودة إلى المعرض",
        quiz_subtitle: "اختبر معلوماتك الثقافية واكتشف مستواك المعرفي",
        quiz_choose_domain: "اختر مجال معرفتك",
        quiz_prompt: "في أي مجال تريد أن تختبر نفسك؟",
        quiz_cat_literature: "الأدب",
        quiz_cat_literature_sub: "الروايات والشعر والكتاب",
        quiz_cat_history: "التاريخ",
        quiz_cat_history_sub: "الحضارات والأحداث التاريخية",
        quiz_cat_syria: "الثقافة السورية",
        quiz_cat_syria_sub: "دمشق والتراث السوري",
        quiz_cat_books: "الكتب والمؤلفون",
        quiz_cat_books_sub: "معلومات عن الكتب والكتّاب",
        quiz_q_label: "السؤال",
        quiz_of_label: "من",
        quiz_seconds: "ثانية",
        quiz_label: "سؤال ثقافي",
        quiz_finished: "انتهى الاختبار",
        quiz_score_title: "نتيجتك الثقافية",

        // --- صفحة حجز التذاكر (booking.html) ---
        booking_title: "معلومات الحجز",
        booking_subtitle: "أدخل معلوماتك لإتمام حجز التذكرة",
        booking_fullname: "الاسم الكامل",
        booking_fullname_ph: "أدخل اسمك الكامل",
        booking_phone: "رقم الهاتف",
        booking_phone_ph: "أدخل رقم الهاتف",
        booking_email: "البريد الإلكتروني",
        booking_email_ph: "example@email.com",
        booking_date: "تاريخ الزيارة",
        booking_count: "عدد التذاكر",
        booking_count_select: "اختر عدد التذاكر",
        ticket_1: "تذكرة واحدة",
        ticket_2: "تذكرتان",
        ticket_3: "3 تذاكر",
        ticket_4: "4 تذاكر",
        ticket_5: "5 تذاكر",
        booking_type: "نوع التذكرة",
        booking_type_select: "اختر نوع التذكرة",
        ticket_regular: "تذكرة عادية",
        ticket_student: "تذكرة طالب",
        ticket_family: "تذكرة عائلية",
        booking_submit: "✓ تأكيد حجز التذكرة",

        // --- صفحة الإشعارات (notifications.html) ---
        notif_clear_all: "مسح الكل",
        notif_stat_total: "الإجمالي",
        notif_stat_unread: "غير مقروءة",
        notif_stat_read: "مقروءة",

        // --- صفحة استكشف المعرض (exhibition.html) ---
        exhibit_header_sub: "معرض ياسمين الدمشقي للثقافة",
        exhibit_header_title: "استكشف المعرض",
        exhibit_intro_label: "رحلة بين الفن والتراث والثقافة",
        exhibit_intro_title: "اكتشف عالماً من الحكايات",
        exhibit_intro_desc: "تجول بين أروقة المعرض واكتشف اللوحات والمخطوطات والقطع الثقافية والفعاليات التي تجمع الفن والتاريخ والثقافة في مكان واحد.",
        exhibit_card_paintings: "لوحات فنية",
        exhibit_card_paintings_sub: "اكتشف الأعمال الفنية",
        exhibit_card_manuscripts: "مخطوطات",
        exhibit_card_manuscripts_sub: "رحلة في تاريخ المعرفة",
        exhibit_card_cultural: "قطع ثقافية نادرة",
        exhibit_card_cultural_sub: "اكتشف كنوز التراث",
        exhibit_card_workshops: "ورشات العمل",
        exhibit_card_workshops_sub: "تعلم وشارك وأبدع",
        exhibit_card_lectures: "الندوات والمحاضرات",
        exhibit_card_lectures_sub: "أفكار وحوارات ثقافية",
        exhibit_card_painting_events: "حفلات الرسم",
        exhibit_card_painting_events_sub: "الفن في لحظته",
        exhibit_center_sub: "معرض ياسمين الدمشقي",
        exhibit_center_title: "اكتشف المعرض",
        exhibit_center_desc: "الفن، التراث، التاريخ والحكايات الدمشقية",

        // --- صفحة اللوحات الفنية (paintings.html) ---
        paintings_eyebrow: "من ذاكرة الفن",
        paintings_title_main: "لوحات",
        paintings_title_sub: "خالدة",
        paintings_desc: "مجموعة مختارة من الأعمال الفنية التي تحمل حكايات من التاريخ والجمال والهوية.",
        paint_view_btn: "اكتشف اللوحة",
        paint_1_title: "حكاية من دمشق",
        paint_1_cat: "لوحة تراثية",
        paint_2_title: "عبق الياسمين",
        paint_2_cat: "فن شرقي",
        paint_3_title: "ذاكرة المكان",
        paint_3_cat: "لوحة شرقية",
        paint_4_title: "أصالة الشام",
        paint_4_cat: "فن تراثي",
        paint_5_title: "ظلال الماضي",
        paint_5_cat: "فن كلاسيكي",
        paintings_quote: "الفن يحفظ ما لا تستطيع الكلمات وصفه",

        // --- صفحة حفلات الرسم (painting-events.html) ---
        pe_eyebrow: "فعاليات فنية حيّة",
        pe_title_1: "حين يصبح",
        pe_title_2: "الرسم",
        pe_title_3: "حكاية",
        pe_hero_desc: "عيشوا لحظة ولادة اللوحة أمام أعينكم، حيث تمتزج الألوان بالموسيقى والخيال، ويحوّل الفن لحظات عابرة إلى ذكريات لا تُنسى.",
        pe_hero_btn: "اكتشف حفلات الرسم",
        pe_sec_title: "حفلات الرسم",
        pe_sec_desc: "أمسيات فنية تجمع الفنانين ومحبي الفن في تجربة مختلفة بين الألوان والحكايات.",
        pe_card_btn: "استكشف الفعالية",
        pe_card1_tag: "أمسية فنية",
        pe_card1_title: "ليلة الألوان",
        pe_card1_desc: "أمسية مفتوحة يعيش فيها الزوار تجربة الرسم المباشر ومشاهدة اللوحة وهي تولد أمامهم.",
        pe_card1_date: "السبت 29 آب",
        pe_card1_time: "06:00 مساءً",
        pe_card1_loc: "القاعة الفنية الرئيسية",
        pe_card2_tag: "فن وتراث",
        pe_card2_title: "ألوان من دمشق",
        pe_card2_desc: "رحلة بصرية بين الياسمين الدمشقي والأبواب القديمة والأسواق والحارات التي تحمل ذاكرة المدينة.",
        pe_card2_date: "الأحد 30 آب",
        pe_card2_time: "05:30 مساءً",
        pe_card2_loc: "جناح التراث والفنون",
        pe_card3_tag: "موسيقى وفن",
        pe_card3_title: "الرسم والموسيقى",
        pe_card3_desc: "لوحة تولد على إيقاع الموسيقى، حيث يتحول الصوت إلى لون والحركة إلى خطوط نابضة بالحياة.",
        pe_card3_date: "الخميس 3 أيلول",
        pe_card3_time: "07:00 مساءً",
        pe_card3_loc: "المسرح الثقافي",
        pe_card4_tag: "تجربة تفاعلية",
        pe_card4_title: "المرسم المفتوح",
        pe_card4_desc: "مساحة مفتوحة للأطفال والشباب لاكتشاف عالم الرسم وتجربة الألوان بحرية وإبداع.",
        pe_card4_date: "الجمعة 4 أيلول",
        pe_card4_time: "04:00 مساءً",
        pe_card4_loc: "المرسم الإبداعي",
        pe_card5_tag: "تراث سوري",
        pe_card5_title: "روح التراث",
        pe_card5_desc: "لوحات مستوحاة من التراث السوري، من الأزياء والأبواب والنقوش إلى تفاصيل الحياة اليومية.",
        pe_card5_date: "السبت 5 أيلول",
        pe_card5_time: "06:30 مساءً",
        pe_card5_loc: "قاعة التراث",
        pe_card6_tag: "شارك معنا",
        pe_card6_title: "لوحتك أنت",
        pe_card6_desc: "ليس عليك أن تكون فناناً محترفاً، فقط اترك خيالك يرسم وشاركنا لوحتك في نهاية الأمسية.",
        pe_card6_date: "الأحد 6 أيلول",
        pe_card6_time: "05:00 مساءً",
        pe_card6_loc: "الساحة الفنية",

        // --- صفحة الندوات والمحاضرات (lactures.html) ---
        lactures_hero_title: "الندوات والمحاضرات",
        lactures_hero_desc: "حوارات ملهمة، وأفكار تصنع المستقبل",
        lactures_logo_1: "معرض",
        lactures_logo_2: " الدمشقي",
        lactures_logo_3: "للثقافة",
        lactures_tab_all: "الكل",
        lactures_tab_seminars: "ندوات",
        lactures_tab_lectures: "محاضرات",
        lactures_tab_discussions: "جلسات حوارية",
        lactures_tab_culture: "أمسيات ثقافية",
        lactures_show_all_events: "عرض جميع الفعاليات",
        lactures_fav_authors_title: "مؤلفي المفضلين",
        lactures_show_all_authors: "عرض جميع المؤلفين",
        l_author_1_name: "إبراهيم نصر الله",
        l_author_1_desc: "كاتب أردني فلسطيني",
        l_author_2_name: "طاهر بن جلون",
        l_author_2_desc: "أديب ومفكر مغربي",
        l_author_3_name: "إليف شافاق",
        l_author_3_desc: "روائية عالمية",
        l_author_4_name: "محمود درويش",
        l_author_4_desc: "شاعر فلسطيني",
        l_author_5_name: "غسان كنفاني",
        l_author_5_desc: "كاتب فلسطيني",
        l_author_6_name: "نجيب محفوظ",
        l_author_6_desc: "أديب مصري - نوبل",

        // --- صفحة مواقف السيارات (parking.html) ---
        parking_hero_title: "نظام المواقف الذكي",
        parking_hero_desc: "أدخل رقم لوحة سيارتك للعثور على مكانها داخل الكراج",
        parking_search_title: "ابحث عن سيارتك",
        parking_search_desc: "أدخل رقم لوحة السيارة لمعرفة مكانها",
        parking_plate_label: "رقم لوحة السيارة",
        parking_plate_ph: "دمشق 123456",
        parking_find_btn: "العثور على سيارتي",
        parking_found_title: "تم العثور على سيارتك",
        parking_car_lbl: "السيارة",
        parking_garage_lbl: "الكراج",
        parking_floor_lbl: "الطابق",
        parking_zone_lbl: "المنطقة",
        parking_spot_lbl: "رقم الموقف",
        parking_direction_btn: "الطريق إلى سيارتي",

        // --- صفحة ورشات العمل (workshops.html) ---
        ws_hero_small: "ورشات العمل التراثية",
        ws_hero_title: "ورشة الفخار",
        ws_hero_desc: "من حفنة من الطين تبدأ الحكاية، ومن بين أصابع الحرفي تولد قطعة تحمل ذاكرة المكان وروح التراث.",
        ws_scroll_hint: "اكتشف الحكاية",
        ws_intro_label: "حكاية من التراث",
        ws_intro_title: "حين يتحول الطين إلى ذاكرة",
        ws_intro_desc: "الفخار ليس مجرد مادة تُشكّل وتُحرق، بل حرفة رافقت الإنسان منذ آلاف السنين. كانت الأواني الفخارية تحفظ الطعام والماء، ثم تحولت مع الزمن إلى مساحة للإبداع والزخرفة والتعبير عن ثقافة كل مدينة.",
        ws_post1_label: "البداية",
        ws_post1_title: "كل شيء يبدأ من الطين",
        ws_post1_desc: "تبدأ صناعة الفخار باختيار الطين المناسب وتجهيزه ليصبح قابلًا للتشكيل. وبين يدي الحرفي يتحول الطين من مادة بسيطة إلى قطعة تحمل شكلًا ووظيفة وروحًا خاصة.",
        ws_post1_quote: "من الأرض تأتي المادة، ومن يد الإنسان تولد الحكاية.",
        ws_post2_label: "التشكيل",
        ws_post2_title: "بين اليد والدولاب",
        ws_post2_desc: "يدور الدولاب بينما تتحرك أصابع الحرفي بهدوء ودقة، فيرتفع الطين تدريجيًا ويتحول إلى إناء أو كوب أو قطعة فنية.",
        ws_post2_quote: "هنا لا تصنع الآلة القطعة وحدها، بل تصنعها اليد والخبرة والإحساس.",
        ws_post3_label: "الزخرفة",
        ws_post3_title: "تفاصيل صغيرة تصنع الفرق",
        ws_post3_desc: "بعد تشكيل القطعة تبدأ مرحلة الزخرفة. خطوط ونقوش وأشكال هندسية ونباتية، وكل تفصيل صغير يمكن أن يحمل شيئًا من هوية المكان وتراثه.",
        ws_post4_label: "النار",
        ws_post4_title: "حين تدخل القطعة إلى النار",
        ws_post4_desc: "بعد التجفيف تأتي مرحلة الحرق. الحرارة تمنح الطين صلابته وتحوله إلى قطعة فخارية يمكن الاحتفاظ بها واستخدامها لسنوات طويلة.",
        ws_post4_quote: "النار لا تنهي الحكاية... إنها تمنحها حياة جديدة.",
        ws_steps_tag: "رحلة القطعة",
        ws_steps_title: "من الطين إلى الفخار",
        ws_step1_title: "تجهيز الطين",
        ws_step1_desc: "إعداد الطين وتنقيته وجعله مناسبًا للتشكيل.",
        ws_step2_title: "التشكيل",
        ws_step2_desc: "إعطاء الطين شكله النهائي باستخدام اليد أو دولاب الفخار.",
        ws_step3_title: "الحرق",
        ws_step3_desc: "إدخال القطعة إلى الفرن حتى تصبح صلبة ومتماسكة.",
        ws_damascus_tag: "دمشق — حكاية المكان",
        ws_damascus_title: "الفخار في المدينة القديمة",
        ws_damascus_desc: "ارتبطت صناعة الفخار بالحياة اليومية في المدن السورية، وكانت الورش والأفران جزءًا من المشهد الحرفي في دمشق ومناطقها القديمة.",
        ws_damascus_loc: "دمشق، سوريا",
        ws_exp_tag: "التجربة الحقيقية",
        ws_exp_title: "داخل ورشة الفخار",
        ws_exp_desc: "اجلس أمام الدولاب، المس الطين، وشاهد كيف تتحول قطعة صغيرة من الأرض إلى عمل فني يحمل بصمتك.",
        ws_exp_btn: "احجز مكانك في الورشة",

        // --- الفوتر والروابط ---
        footer_brand_title: "معرض الكتاب الدمشقي",
        footer_brand_sub: "للثقافة والمعرفة",
        footer_brand_desc: "مساحة تجمع القراء والكتّاب والمثقفين في تجربة ثقافية ومعرفية مميزة.",
        footer_contact_title: "تواصل معنا",
        footer_contact_desc: "يسعدنا تواصلكم معنا والاستفسار عن كل ما يخص معرض الكتاب الدمشقي.",
        footer_rights_text: "© 2026 معرض الكتاب الدمشقي",
        footer_all_rights: "جميع الحقوق محفوظة",
        footer_rights: "جميع الحقوق محفوظة © معرض دمشق الدولي للكتاب 2026",
        footer_desc: "تظاهرة ثقافية دولية تعزز حضور الكتاب وتجمع صناع المعرفة في دمشق التاريخ والحضارة."
    },


    /* =================================================
       2. English 🇬🇧 (ENGLISH)
    ================================================= */
    en: {
        // --- Navbar & Global Options ---
        nav_home: "Home",
        nav_about: "About Fair",
        nav_books: "Books",
        nav_events: "Events",
        nav_quiz: "Ask Culture",
        nav_publishers: "Publishers",
        nav_contact: "Contact Us",
        nav_services: "Visitor Services",
        nav_authors: "Authors",
        nav_map: "Fair Guide",
        nav_booking: "Book Ticket",
        nav_notifications: "Notifications",
        nav_cart: "Shopping Cart",
        dark: "Dark",
        light: "Light",
        currency: "SYP",
        back_home: "Back to Home",
        search_btn: "Search",
        close: "Close",
        confirm: "Confirm",
        cancel: "Cancel",
        save: "Save",
        loading: "Loading...",
        read_more: "Read More",
        view_all: "View All",
        explore: "Explore the Fair",
        booking: "Book Your Ticket",

        // --- Home Page (index.html) ---
        hero_small: "Damascus Book Fair",
        heroTitle1: "Where the Story Begins",
        heroTitle2: "And Knowledge Endures",
        heroText: "A grand confluence of culture, intellect, and creativity in the heart of Damascus, uniting international publishing houses and readers in a singular cultural journey.",
        place: "Location",
        placeName: "Exhibition City - Damascus",
        date: "Date",
        dateValue: "August 15 - 25, 2026",
        workingHours: "Working Hours",
        workingHoursValue: "10:00 AM - 10:00 PM",
        
        latestBooks: "Latest Releases",
        allBooks: "View All Books →",
        lectures: "Seminars & Lectures",
        allEvents: "View All Events →",
        
        visitorServices: "Visitor Services",
        everything: "Everything You Need in One Place",
        authors: "Authors Directory",
        authorsText: "Discover distinguished authors, scholars, and thinkers participating in the Damascus International Book Fair.",
        discoverAuthors: "Discover Authors →",
        map: "Fair Map & Guide",
        mapText: "Explore pavilions, halls, and lecture venues to plan your cultural visit effortlessly.",
        discoverMap: "Explore the Map →",
        services: "Visitor Services",
        servicesText: "Comprehensive guides on transportation, dining, parking facilities, and ticketing.",
        discoverServices: "Explore Services →",

        visitors: "Thousand Expected Visitors",
        booksCount: "Book Titles",
        publishersCount: "Local & Global Publishers",
        eventsCount: "Cultural Events",
        authorsCount: "Authors & Creators",

        // --- Books & Shopping Cart (books.html) ---
        books_page_title: "Books & Publications Fair",
        books_page_desc: "Browse thousands of curated titles across literature, history, philosophy, arts, and sciences.",
        search_books_ph: "Search by book title, author, or publisher...",
        cat_all: "All Books",
        cat_literature: "Literature & Novels",
        cat_history: "History & Civilization",
        cat_thought: "Philosophy & Thought",
        cat_tech: "Science & Technology",
        cat_self: "Self Development",
        cat_arts: "Arts & Heritage",
        
        add_to_cart: "Add to Cart",
        added_to_cart: "Added ✓",
        book_preview: "Preview Book",
        cart_title: "Your Shopping Cart",
        cart_empty_msg: "Your shopping cart is currently empty. Explore our collection and add your favorite titles!",
        th_book: "Book",
        th_price: "Price",
        th_qty: "Qty",
        th_total: "Total",
        th_action: "Action",
        
        summary_title: "Order Summary",
        sum_count: "Total Books:",
        sum_subtotal: "Subtotal:",
        sum_discount: "Special Discount:",
        sum_final: "Grand Total:",
        checkout_btn: "Proceed to Checkout",
        feat_shipping: "Fast On-site Delivery",
        feat_secure: "Secure Digital & Cash Payment",
        feat_original: "100% Authentic Books",
        feat_discounts: "Exclusive Fair Discounts",

        // --- Events Page (events.html) ---
        events_page_title: "Cultural Program & Events",
        events_page_desc: "Poetry evenings, critical seminars, and panel discussions featuring prominent intellectuals.",
        filter_all_events: "All Events",
        filter_seminars: "Seminars",
        filter_poetry: "Poetry Nights",
        filter_signings: "Book Signings",
        filter_workshops: "Workshops",
        speaker_label: "Speaker:",
        hall_label: "Hall:",
        time_label: "Time:",
        book_seat: "Reserve Free Seat",
        seat_booked: "Seat Reserved Successfully ✓",

        // --- Events Details (events.html) ---
        events_header_sub: "Fair Events",
        events_header_title: "Discover Book Fair Events",
        events_header_desc: "Cultural seminars, book signings, workshops, and exclusive events connecting readers and writers.",
        event1_type: "Cultural Seminar",
        event1_title: "The Future of the Arabic Book",
        event1_desc: "A cultural symposium discussing the future of Arabic books and reading in community development.",
        event1_date: "August 15, 2026",
        event1_time: "05:00 PM",
        event1_loc: "Main Hall",
        event_speaker_label: "Speaker:",
        event1_speaker: "Dr. Ahmed Mohamed",
        event_details_btn: "View Details",
        event2_type: "Book Signing",
        event2_title: "Meet the Author",
        event2_desc: "Direct meeting with the author to explore recent publications and writing journey.",
        event2_date: "August 17, 2026",
        event2_time: "06:30 PM",
        event2_loc: "Authors Stage",
        event_author_label: "Author:",
        event2_speaker: "Mohamed Khaled",
        event3_type: "Workshop",
        event3_title: "Creative Writing Fundamentals",
        event3_desc: "A training workshop helping participants develop creative writing and expression skills.",
        event3_date: "August 20, 2026",
        event3_time: "04:00 PM",
        event3_loc: "Workshops Hall",
        event_trainer_label: "Trainer:",
        event3_speaker: "Sara Ahmed",
        modal_event_details: "Event Details",

        // --- Fair Guide & Map (dalil.html) ---
        map_page_title: "Fair Guide & Interactive Map",
        map_page_desc: "Navigate seamlessly between pavilions, conference halls, and publishing stands.",
        search_hall_ph: "Search pavilion, publisher, or lecture hall...",
        hall_a: "Main Pavilion A (Arab Publishers)",
        hall_b: "International Pavilion B (Global Publishers)",
        hall_c: "Rare Manuscripts & Artifacts C",
        hall_d: "Conference & Activities Halls D",

        // --- Authors Page (authors.html) ---
        authors_page_title: "Distinguished Authors & Intellectuals",
        authors_page_desc: "Discover author biographies, literary specialties, and book signing schedules.",
        search_author_ph: "Search by author name or genre...",
        author_books_count: "Publications:",
        author_specialty: "Specialty:",
        view_author_profile: "View Profile",

        // --- Cultural Treasures & Manuscripts (cultural.html / manuscripts.html) ---
        cultural_title: "Rare Manuscripts & Cultural Treasures",
        cultural_desc: "Witness historical manuscripts and centuries-old artifacts preserved in Damascene archives.",
        manuscript_era: "Historical Era:",
        manuscript_type: "Script Style:",
        view_details: "View Details",

        // --- Art Gallery (exhibition.html / paintings.html) ---
        gallery_title: "Accompanying Fine Arts Exhibition",
        gallery_desc: "Curated art pieces celebrating Damascene heritage and contemporary visual arts.",
        artist_name: "Artist:",
        painting_tech: "Technique:",

        // --- Lectures & Seminars (lactures.html) ---
        lactures_title: "Seminars & Lectures Schedule",
        lactures_desc: "Intellectual dialogues and open critical forums with audiences throughout the fair.",

        // --- Smart Parking Guide (parking.html) ---
        parking_title: "Smart Parking & Navigation Guide",
        parking_desc: "Track real-time capacity and available parking spaces across all fair entry gates.",
        search_gate_ph: "Search gate or parking lot...",
        lot_capacity: "Total Capacity:",
        lot_available: "Available Spots:",
        gate_status_open: "Open & Available",
        gate_status_full: "Lot Full",

        // --- Interactive Workshops (workshops.html) ---
        workshops_title: "Interactive Workshops & Training",
        workshops_desc: "Hands-on masterclasses in Arabic calligraphy, book restoration, creative writing, and publishing.",

        // --- Culture Quiz (culture-quiz.html) ---
        back_to_fair: "Back to Fair",
        quiz_title: "Ask Culture",
        quiz_subtitle: "Test your cultural knowledge and discover your intellectual ranking",
        quiz_choose_domain: "Select Your Domain",
        quiz_prompt: "Which field would you like to test yourself in?",
        quiz_cat_literature: "Literature",
        quiz_cat_literature_sub: "Novels, poetry, and famous authors",
        quiz_cat_history: "History",
        quiz_cat_history_sub: "Civilizations and historical events",
        quiz_cat_syria: "Syrian Culture",
        quiz_cat_syria_sub: "Damascus and Syrian heritage",
        quiz_cat_books: "Books & Authors",
        quiz_cat_books_sub: "Insights on famous books and writers",
        quiz_q_label: "Question",
        quiz_of_label: "of",
        quiz_seconds: "sec",
        quiz_label: "Cultural Question",
        quiz_next: "Next Question",
        quiz_finished: "Quiz Finished",
        quiz_score_title: "Your Cultural Score",
        quiz_restart: "Restart Quiz",

        // --- Ticket Booking (booking.html) ---
        booking_title: "Booking Information",
        booking_subtitle: "Enter your details to complete your ticket booking",
        booking_fullname: "Full Name",
        booking_fullname_ph: "Enter your full name",
        booking_phone: "Phone Number",
        booking_phone_ph: "Enter your phone number",
        booking_email: "Email Address",
        booking_email_ph: "example@email.com",
        booking_date: "Visit Date",
        booking_count: "Number of Tickets",
        booking_count_select: "Select number of tickets",
        ticket_1: "1 Ticket",
        ticket_2: "2 Tickets",
        ticket_3: "3 Tickets",
        ticket_4: "4 Tickets",
        ticket_5: "5 Tickets",
        booking_type: "Ticket Type",
        booking_type_select: "Select ticket type",
        ticket_regular: "Regular Ticket",
        ticket_student: "Student Ticket",
        ticket_family: "Family Ticket",
        booking_submit: "✓ Confirm Ticket Booking",

        // --- Notification Center (notifications.html) ---
        notif_title: "Notifications",
        notif_mark_all_read: "Mark All as Read",
        notif_clear_all: "Clear All",
        notif_stat_total: "Total",
        notif_stat_unread: "Unread",
        notif_stat_read: "Read",

        // --- Explore Exhibition Hub (exhibition.html) ---
        exhibit_header_sub: "Damascene Jasmine Cultural Exhibition",
        exhibit_header_title: "Explore the Exhibition",
        exhibit_intro_label: "A Journey Through Art, Heritage & Culture",
        exhibit_intro_title: "Discover a World of Stories",
        exhibit_intro_desc: "Stroll through the exhibition galleries and explore fine paintings, manuscripts, cultural artifacts, and events uniting art, history, and culture in one venue.",
        exhibit_card_paintings: "Fine Art Paintings",
        exhibit_card_paintings_sub: "Explore Visual Masterpieces",
        exhibit_card_manuscripts: "Ancient Manuscripts",
        exhibit_card_manuscripts_sub: "A Journey in Intellectual History",
        exhibit_card_cultural: "Rare Cultural Artifacts",
        exhibit_card_cultural_sub: "Uncover Heritage Treasures",
        exhibit_card_workshops: "Craft Workshops",
        exhibit_card_workshops_sub: "Learn, Engage & Create",
        exhibit_card_lectures: "Seminars & Lectures",
        exhibit_card_lectures_sub: "Intellectual Dialogues & Ideas",
        exhibit_card_painting_events: "Live Painting Sessions",
        exhibit_card_painting_events_sub: "Art in the Moment",
        exhibit_center_sub: "Damascene Jasmine Exhibition",
        exhibit_center_title: "Discover the Exhibition",
        exhibit_center_desc: "Art, Heritage, History & Damascene Tales",

        // --- Paintings Gallery (paintings.html) ---
        paintings_eyebrow: "From Art's Memory",
        paintings_title_main: "Timeless",
        paintings_title_sub: "Paintings",
        paintings_desc: "A curated collection of fine art masterpieces carrying stories of history, beauty, and identity.",
        paint_view_btn: "Discover Painting",
        paint_1_title: "Damascus Chronicle",
        paint_1_cat: "Heritage Oil Canvas",
        paint_2_title: "Scent of Jasmine",
        paint_2_cat: "Oriental Aesthetics",
        paint_3_title: "Memory of Place",
        paint_3_cat: "Eastern Painting",
        paint_4_title: "Authentic Levant",
        paint_4_cat: "Heritage Art",
        paint_5_title: "Shadows of the Past",
        paint_5_cat: "Classical Fine Art",
        paintings_quote: "Art preserves what words cannot fathom.",

        // --- Live Painting Events (painting-events.html) ---
        pe_eyebrow: "Live Artistic Gatherings",
        pe_title_1: "When",
        pe_title_2: "Painting",
        pe_title_3: "Becomes a Story",
        pe_hero_desc: "Witness canvases coming alive in real-time where colors merge with acoustic melodies and imagination, turning transient moments into enduring memories.",
        pe_hero_btn: "Explore Painting Nights",
        pe_sec_title: "Painting Nights & Events",
        pe_sec_desc: "Artistic evenings uniting masters and art enthusiasts in an unforgettable sensory journey of colors and narratives.",
        pe_card_btn: "Explore Event",
        pe_card1_tag: "Art Evening",
        pe_card1_title: "Night of Colors",
        pe_card1_desc: "An open session where visitors experience live painting and watch masterpieces emerge stroke by stroke.",
        pe_card1_date: "Saturday, August 29",
        pe_card1_time: "06:00 PM",
        pe_card1_loc: "Main Art Hall",
        pe_card2_tag: "Art & Heritage",
        pe_card2_title: "Colors of Damascus",
        pe_card2_desc: "A visual voyage depicting Damascene jasmine, arched wooden gates, souqs, and old alleys bearing the city's spirit.",
        pe_card2_date: "Sunday, August 30",
        pe_card2_time: "05:30 PM",
        pe_card2_loc: "Heritage & Arts Pavilion",
        pe_card3_tag: "Music & Canvas",
        pe_card3_title: "Painting & Music Fusion",
        pe_card3_desc: "A live canvas created to the rhythm of classical instrumentation, turning melodies into expressive brush strokes.",
        pe_card3_date: "Thursday, September 3",
        pe_card3_time: "07:00 PM",
        pe_card3_loc: "Cultural Auditorium",
        pe_card4_tag: "Interactive Experience",
        pe_card4_title: "The Open Studio",
        pe_card4_desc: "An open creative studio for young adults and aspiring painters to experiment freely with colors and techniques.",
        pe_card4_date: "Friday, September 4",
        pe_card4_time: "04:00 PM",
        pe_card4_loc: "Creative Studio",
        pe_card5_tag: "Syrian Heritage",
        pe_card5_title: "Spirit of Heritage",
        pe_card5_desc: "Artworks honoring Levantine folk attire, ornate architecture, and timeless courtyard living.",
        pe_card5_date: "Saturday, September 5",
        pe_card5_time: "06:30 PM",
        pe_card5_loc: "Heritage Grand Hall",
        pe_card6_tag: "Join & Create",
        pe_card6_title: "Paint Your Story",
        pe_card6_desc: "No professional training required: grab a brush, let your imagination roam, and share your finished canvas.",
        pe_card6_date: "Sunday, September 6",
        pe_card6_time: "05:00 PM",
        pe_card6_loc: "Central Arts Plaza",

        // --- Seminars & Lectures (lactures.html) ---
        lactures_hero_title: "Seminars & Lectures",
        lactures_hero_desc: "Inspiring dialogues and visionary ideas shaping tomorrow",
        lactures_logo_1: "Damascus",
        lactures_logo_2: " Book Fair",
        lactures_logo_3: "For Culture",
        lactures_tab_all: "All",
        lactures_tab_seminars: "Seminars",
        lactures_tab_lectures: "Lectures",
        lactures_tab_discussions: "Panel Discussions",
        lactures_tab_culture: "Cultural Nights",
        lactures_show_all_events: "View All Events",
        lactures_fav_authors_title: "Featured Authors",
        lactures_show_all_authors: "View All Authors",
        l_author_1_name: "Ibrahim Nasrallah",
        l_author_1_desc: "Jordanian-Palestinian Author",
        l_author_2_name: "Tahar Ben Jelloun",
        l_author_2_desc: "Moroccan Author & Thinker",
        l_author_3_name: "Elif Shafak",
        l_author_3_desc: "International Novelist",
        l_author_4_name: "Mahmoud Darwish",
        l_author_4_desc: "Palestinian Poet",
        l_author_5_name: "Ghassan Kanafani",
        l_author_5_desc: "Palestinian Novelist",
        l_author_6_name: "Naguib Mahfouz",
        l_author_6_desc: "Egyptian Novelist - Nobel Prize",

        // --- Smart Parking Guide (parking.html) ---
        parking_hero_title: "Smart Parking Guidance System",
        parking_hero_desc: "Enter your vehicle license plate to locate its exact spot inside the fair garages.",
        parking_search_title: "Locate Your Vehicle",
        parking_search_desc: "Enter your license plate number to see instant directions and floor map.",
        parking_plate_label: "Vehicle License Plate",
        parking_plate_ph: "DAM 123456",
        parking_find_btn: "Find My Vehicle",
        parking_found_title: "Vehicle Located Successfully",
        parking_car_lbl: "Vehicle Model",
        parking_garage_lbl: "Garage Building",
        parking_floor_lbl: "Floor Level",
        parking_zone_lbl: "Zone Sector",
        parking_spot_lbl: "Parking Spot #",
        parking_direction_btn: "Get Route to My Car",

        // --- Craft Workshops (workshops.html) ---
        ws_hero_small: "Traditional Craft Workshops",
        ws_hero_title: "Pottery & Ceramic Workshop",
        ws_hero_desc: "From a handful of clay the narrative begins; through the artisan's fingers emerges a piece embodying heritage and memory.",
        ws_scroll_hint: "Discover the Story",
        ws_intro_label: "A Tale of Heritage",
        ws_intro_title: "When Clay Transforms into Memory",
        ws_intro_desc: "Pottery is not merely shaped and fired earth; it is an ancestral craft accompanying civilizations for millennia, preserving water and evolving into sublime ornamentation.",
        ws_post1_label: "The Beginning",
        ws_post1_title: "Everything Begins with Clay",
        ws_post1_desc: "Crafting begins with meticulous clay selection and refining. Under skilled hands, malleable earth gains form, utility, and timeless beauty.",
        ws_post1_quote: "From earth comes matter; from human hands a story is born.",
        ws_post2_label: "Shaping",
        ws_post2_title: "Between Hand & Wheel",
        ws_post2_desc: "As the pottery wheel spins, gentle precise touch guides the rising walls into vessels, cups, and sculpted forms.",
        ws_post2_quote: "Here the machine alone produces nothing; touch, intuition, and heritage create everything.",
        ws_post3_label: "Ornamentation",
        ws_post3_title: "Subtle Details Create Distinction",
        ws_post3_desc: "After initial drying begins engraving: geometric lattices, floral arabesques, and historic motifs celebrating Damascene identity.",
        ws_post4_label: "The Kiln",
        ws_post4_title: "When Clay Meets Fire",
        ws_post4_desc: "Intense kiln firing bestows permanent strength upon the clay, transforming fragile earth into ceramic treasures destined to endure decades.",
        ws_post4_quote: "Fire does not end the story... it grants it everlasting life.",
        ws_steps_tag: "The Craft Journey",
        ws_steps_title: "From Clay to Ceramic",
        ws_step1_title: "Clay Preparation",
        ws_step1_desc: "Purifying, kneading, and conditioning natural clay for ideal plasticity.",
        ws_step2_title: "Throwing & Shaping",
        ws_step2_desc: "Forming final symmetry using the pottery wheel and hand shaping tools.",
        ws_step3_title: "Kiln Firing",
        ws_step3_desc: "Firing in high-temperature kilns until fully vitrified and durable.",
        ws_damascus_tag: "Damascus — Spirit of Place",
        ws_damascus_title: "Pottery in the Ancient Quarters",
        ws_damascus_desc: "Ceramic arts have formed the fabric of daily life in Syrian cities, with historic kilns and workshops integral to Old Damascus.",
        ws_damascus_loc: "Damascus, Syria",
        ws_exp_tag: "The Authentic Experience",
        ws_exp_title: "Inside the Pottery Studio",
        ws_exp_desc: "Take your seat at the wheel, feel the clay, and witness a piece of earth turn into personal artwork under master guidance.",
        ws_exp_btn: "Reserve Your Seat in Workshop",

        // --- Footer & Mobile Drawer ---
        footer_brand_title: "Damascus Book Fair",
        footer_brand_sub: "For Culture & Knowledge",
        footer_brand_desc: "A cultural hub uniting readers, writers, and thinkers in an inspiring experience.",
        footer_contact_title: "Contact Us",
        footer_contact_desc: "We are glad to assist you with any inquiries regarding Damascus Book Fair.",
        footer_rights_text: "© 2026 Damascus Book Fair",
        footer_all_rights: "All Rights Reserved",
        footer_rights: "All Rights Reserved © Damascus International Book Fair 2026",
        footer_desc: "An international cultural landmark empowering the book industry and uniting scholars in timeless Damascus."
    }
};

/* =====================================================
   LANGUAGE CONTROLLER ENGINE
==================================================== */
(function () {
    const languageNames = {
        ar: "العربية",
        en: "English"
    };

    function applyLanguage(lang) {
        if (!translations[lang]) {
            lang = "ar";
        }

        const t = translations[lang];

        // 1. ترجمة جميع عناصر النصوص
        document.querySelectorAll("[data-i18n]").forEach(function (element) {
            const key = element.getAttribute("data-i18n");
            if (t[key] !== undefined) {
                element.textContent = t[key];
            }
        });

        // 2. ترجمة حقول الإدخال والمربعات النصية (Placeholders)
        document.querySelectorAll("[data-i18n-placeholder]").forEach(function (element) {
            const key = element.getAttribute("data-i18n-placeholder");
            if (t[key] !== undefined) {
                element.setAttribute("placeholder", t[key]);
            }
        });

        // 3. ترجمة عناوين الأزرار والتلميحات (Titles & Aria Labels)
        document.querySelectorAll("[data-i18n-title]").forEach(function (element) {
            const key = element.getAttribute("data-i18n-title");
            if (t[key] !== undefined) {
                element.setAttribute("title", t[key]);
            }
        });

        document.querySelectorAll("[data-i18n-aria]").forEach(function (element) {
            const key = element.getAttribute("data-i18n-aria");
            if (t[key] !== undefined) {
                element.setAttribute("aria-label", t[key]);
            }
        });

        // 4. ترجمة الفوتر تلقائياً في جميع الصفحات
        const footerBrandH2 = document.querySelector(".footer-brand h2");
        if (footerBrandH2) footerBrandH2.textContent = t.footer_brand_title || "";

        const footerSubtitle = document.querySelector(".footer-subtitle");
        if (footerSubtitle) footerSubtitle.textContent = t.footer_brand_sub || "";

        const footerBrandP = document.querySelector(".footer-brand p");
        if (footerBrandP) footerBrandP.textContent = t.footer_brand_desc || "";

        const footerContactH3 = document.querySelector(".footer-contact h3");
        if (footerContactH3) footerContactH3.textContent = t.footer_contact_title || "";

        const footerContactDesc = document.querySelector(".footer-contact .contact-description");
        if (footerContactDesc) footerContactDesc.textContent = t.footer_contact_desc || "";

        const copyrightSpans = document.querySelectorAll(".copyright span");
        if (copyrightSpans.length >= 3) {
            copyrightSpans[0].textContent = t.footer_rights_text || "";
            copyrightSpans[2].textContent = t.footer_all_rights || "";
        }

        // 5. تحديث الصفحة الرئيسية (Hero)
        const heroLines = document.querySelectorAll(".hero h1 .line");
        if (heroLines.length >= 2) {
            heroLines[0].textContent = t.heroTitle1 || "";
            heroLines[1].innerHTML = `<strong class="gold-text">${t.heroTitle2 || ""}</strong>`;
        }

        const heroParagraph = document.querySelector(".hero-content p");
        if (heroParagraph && t.heroText) {
            heroParagraph.textContent = t.heroText;
        }

        const heroButtons = document.querySelectorAll(".hero-content .buttons a, .hero .buttons a");
        if (heroButtons.length >= 2) {
            if (t.explore) heroButtons[0].textContent = t.explore;
            if (t.booking) heroButtons[1].textContent = t.booking;
        }

        // 6. تحديث اسم اللغة في زر الناف بار
        const currentLanguage = document.getElementById("currentLanguage");
        if (currentLanguage) {
            currentLanguage.textContent = languageNames[lang] || "العربية";
        }

        // 7. تحديث اتجاه ولغة الصفحة
        if (lang === "ar") {
            document.documentElement.lang = "ar";
            document.documentElement.dir = "rtl";
            document.body.dir = "rtl";
        } else {
            document.documentElement.lang = "en";
            document.documentElement.dir = "ltr";
            document.body.dir = "ltr";
        }

        // 8. تحديث الخيارات في القائمة المنسدلة
        document.querySelectorAll(".language-option").forEach(function (option) {
            const optLang = option.getAttribute("data-lang");
            if (optLang === lang) {
                option.classList.add("active");
                if (!option.querySelector(".fa-check")) {
                    const checkIcon = document.createElement("i");
                    checkIcon.className = "fa-solid fa-check";
                    option.appendChild(checkIcon);
                }
            } else {
                option.classList.remove("active");
                const checkIcon = option.querySelector(".fa-check");
                if (checkIcon) checkIcon.remove();
            }
        });

        // 9. حفظ اللغة في التخزين المحلي
        localStorage.setItem("selectedLanguage", lang);

        // 10. إرسال حدث مخصص للملفات الديناميكية لإعادة الرسم
        window.dispatchEvent(new CustomEvent("siteLanguageChanged", { detail: { lang: lang, translations: t } }));
    }

    function initLanguageSelector() {
        const langSelector = document.getElementById("languageSelector");
        const langBtn = document.getElementById("languageBtn");
        const langMenu = document.getElementById("languageMenu");
        const langOptions = document.querySelectorAll(".language-option");

        if (!langBtn || !langMenu) return;

        if (langBtn.dataset.langBound === "true") {
            const savedLang = localStorage.getItem("selectedLanguage") || "ar";
            applyLanguage(savedLang);
            return;
        }
        langBtn.dataset.langBound = "true";

        // فتح وإغلاق القائمة
        langBtn.addEventListener("click", function (e) {
            e.preventDefault();
            e.stopPropagation();
            const isOpen = langMenu.classList.toggle("show");
            if (langSelector) {
                langSelector.classList.toggle("open", isOpen);
            }
        });

        // اختيار لغة
        langOptions.forEach(function (option) {
            option.addEventListener("click", function (e) {
                e.preventDefault();
                e.stopPropagation();
                const chosenLang = this.getAttribute("data-lang") || "ar";
                applyLanguage(chosenLang);
                langMenu.classList.remove("show");
                if (langSelector) langSelector.classList.remove("open");
            });
        });

        // إغلاق عند النقر خارج القائمة
        document.addEventListener("click", function (e) {
            if (langMenu && !langMenu.contains(e.target) && !langBtn.contains(e.target)) {
                langMenu.classList.remove("show");
                if (langSelector) langSelector.classList.remove("open");
            }
        });

        // تطبيق اللغة المحفوظة
        const savedLanguage = localStorage.getItem("selectedLanguage") || "ar";
        applyLanguage(savedLanguage);
    }

    window.translations = translations;
    window.applySiteLanguage = applyLanguage;
    window.initSiteLanguageSelector = initLanguageSelector;

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initLanguageSelector);
    } else {
        initLanguageSelector();
    }
})();