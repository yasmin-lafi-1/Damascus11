/* ========================================
   صفحة الفعاليات - Events JavaScript
======================================== */

const EVENTS_DATA = {
    1: {
        title_ar: "مستقبل الكتاب العربي",
        title_en: "The Future of the Arabic Book",
        desc_ar: "ندوة ثقافية تناقش مستقبل الكتاب العربي ودور القراءة في بناء المجتمع وحفظ التراث في العصر الرقمي.",
        desc_en: "A cultural symposium discussing the future of Arabic books, reading, and heritage in the digital age.",
        date_ar: "15 أغسطس 2026",
        date_en: "August 15, 2026",
        time_ar: "05:00 مساءً",
        time_en: "05:00 PM",
        loc_ar: "القاعة الرئيسية",
        loc_en: "Main Hall",
        speaker_ar: "المتحدث: د. أحمد محمد",
        speaker_en: "Speaker: Dr. Ahmed Mohamed"
    },
    2: {
        title_ar: "لقاء مع المؤلف",
        title_en: "Meet the Author",
        desc_ar: "لقاء مباشر مع الكاتب للتعرف على أحدث إصداراته وتجربته في عالم الكتابة والإبداع الأدبي.",
        desc_en: "An exclusive author meet & greet and book signing session exploring recent publications.",
        date_ar: "17 أغسطس 2026",
        date_en: "August 17, 2026",
        time_ar: "06:30 مساءً",
        time_en: "06:30 PM",
        loc_ar: "منصة المؤلفين",
        loc_en: "Authors Stage",
        speaker_ar: "المؤلف: محمد خالد",
        speaker_en: "Author: Mohamed Khaled"
    },
    3: {
        title_ar: "أساسيات الكتابة الإبداعية",
        title_en: "Creative Writing Fundamentals",
        desc_ar: "ورشة تدريبية عملية تساعد المشاركين على تطوير مهارات السرد والقص وبناء الشخصيات.",
        desc_en: "A hands-on workshop helping participants develop creative storytelling and narrative skills.",
        date_ar: "20 أغسطس 2026",
        date_en: "August 20, 2026",
        time_ar: "04:00 مساءً",
        time_en: "04:00 PM",
        loc_ar: "قاعة الورش",
        loc_en: "Workshops Hall",
        speaker_ar: "المدرب: سارة أحمد",
        speaker_en: "Trainer: Sara Ahmed"
    }
};

let activeEventModalId = null;

function showEventDetailsById(id) {
    activeEventModalId = id;
    const isEn = (localStorage.getItem("selectedLanguage") || "ar") === "en";
    const ev = EVENTS_DATA[id];
    if (!ev) return;

    document.getElementById("modalTitle").textContent = isEn ? ev.title_en : ev.title_ar;
    document.getElementById("modalDescription").textContent = isEn ? ev.desc_en : ev.desc_ar;
    document.getElementById("modalDate").textContent = isEn ? ev.date_en : ev.date_ar;
    document.getElementById("modalTime").textContent = isEn ? ev.time_en : ev.time_ar;
    document.getElementById("modalLocation").textContent = isEn ? ev.loc_en : ev.loc_ar;
    document.getElementById("modalPublisher").textContent = isEn ? ev.speaker_en : ev.speaker_ar;

    const modal = document.getElementById("eventModal");
    if (modal) modal.classList.add("active");
}

function showEventDetails(title, description, date, time, location, publisher) {
    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalDescription").textContent = description;
    document.getElementById("modalDate").textContent = date;
    document.getElementById("modalTime").textContent = time;
    document.getElementById("modalLocation").textContent = location;
    document.getElementById("modalPublisher").textContent = publisher;

    const modal = document.getElementById("eventModal");
    if (modal) modal.classList.add("active");
}

function closeEventDetails() {
    activeEventModalId = null;
    const modal = document.getElementById("eventModal");
    if (modal) modal.classList.remove("active");
}

const eventModal = document.getElementById("eventModal");
if (eventModal) {
    eventModal.addEventListener("click", function (event) {
        if (event.target === eventModal) {
            closeEventDetails();
        }
    });
}

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeEventDetails();
    }
});

window.addEventListener("siteLanguageChanged", function () {
    if (activeEventModalId && document.getElementById("eventModal")?.classList.contains("active")) {
        showEventDetailsById(activeEventModalId);
    }
});