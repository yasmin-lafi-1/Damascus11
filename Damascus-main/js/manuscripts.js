function isManuscriptsEnglish() {
    return (localStorage.getItem("selectedLanguage") || "ar") === "en";
}

const manuscripts = [

    {
        number: "01",
        title: "مقامات الحريري",
        title_en: "Maqamat al-Hariri",
        author: "الحريري",
        author_en: "Al-Hariri of Basra",
        category: "أدبية",
        category_en: "Literary",
        era: "القرن السادس الهجري",
        era_en: "6th Century AH (12th CE)",
        type: "أدب عربي وبلاغة",
        type_en: "Arabic Classical Literature",
        image: "images/manuscripts/manuscript-1.jpg",
        description: "واحدة من أشهر الأعمال الأدبية العربية، وتمتاز بجمال اللغة والأسلوب البلاغي، وتحكي مجموعة من المقامات بأسلوب أدبي فريد.",
        desc_en: "One of the most celebrated masterworks of classical Arabic literature, famous for its linguistic eloquence, rhetorical elegance, and witty storytelling."
    },

    {
        number: "02",
        title: "القانون في الطب",
        title_en: "The Canon of Medicine",
        author: "ابن سينا",
        author_en: "Ibn Sina (Avicenna)",
        category: "علمية",
        category_en: "Medical Science",
        era: "القرن الخامس الهجري",
        era_en: "5th Century AH (11th CE)",
        type: "علوم وطب",
        type_en: "Medicine & Anatomy",
        image: "images/manuscripts/manuscript-2.jpg",
        description: "موسوعة طبية ضخمة تعد من أبرز المؤلفات العلمية في الحضارة الإسلامية، وكان لها تأثير كبير في تاريخ الطب.",
        desc_en: "A monumental 14-volume medical encyclopedia that served as the standard medical textbook across Europe and the Islamic world for centuries."
    },

    {
        number: "03",
        title: "تاريخ دمشق",
        title_en: "History of Damascus (Tarikh Dimashq)",
        author: "ابن عساكر",
        author_en: "Ibn Asakir",
        category: "تاريخية",
        category_en: "Historical",
        era: "القرن السادس الهجري",
        era_en: "6th Century AH (12th CE)",
        type: "تاريخ وتراجم",
        type_en: "Biographical History",
        image: "images/manuscripts/manuscript-3.jpg",
        description: "مصدر تاريخي مهم يوثق تاريخ دمشق وأعلامها وأحداثها، ويعد من أبرز المؤلفات التي حفظت ذاكرة المدينة.",
        desc_en: "An exhaustive multi-volume historical chronicle preserving the biographies of scholars, rulers, and historic events of Damascus."
    },

    {
        number: "04",
        title: "الجامع لأحكام القرآن",
        title_en: "Al-Jami' li-Ahkam al-Quran",
        author: "القرطبي",
        author_en: "Al-Qurtubi",
        category: "دينية",
        category_en: "Islamic Sciences",
        era: "القرن السابع الهجري",
        era_en: "7th Century AH (13th CE)",
        type: "تفسير وفقه",
        type_en: "Exegesis & Jurisprudence",
        image: "images/manuscripts/manuscript-4.jpg",
        description: "من أشهر كتب التفسير والفقه، ويجمع بين تفسير الآيات وبيان الأحكام والمسائل الفقهية.",
        desc_en: "A comprehensive 20-volume Quranic exegesis focusing on jurisprudence, legal verdicts, and theological commentaries."
    },

    {
        number: "05",
        title: "كتاب المناظر",
        title_en: "Book of Optics (Kitab al-Manazir)",
        author: "ابن الهيثم",
        author_en: "Ibn al-Haytham (Alhazen)",
        category: "علمية",
        category_en: "Physics & Optics",
        era: "القرن الرابع الهجري",
        era_en: "4th Century AH (11th CE)",
        type: "بصريات وفيزياء",
        type_en: "Optics & Light Physics",
        image: "images/manuscripts/manuscript-5.jpg",
        description: "عمل علمي رائد في دراسة الضوء والرؤية والبصريات، ويعد من الأعمال المهمة في تاريخ العلوم.",
        desc_en: "A groundbreaking foundational treatise on modern optics, camera obscura, and the scientific experimental method."
    },

    {
        number: "06",
        title: "ديوان المتنبي",
        title_en: "Diwan of Al-Mutanabbi",
        author: "أبو الطيب المتنبي",
        author_en: "Abu al-Tayyib al-Mutanabbi",
        category: "أدبية",
        category_en: "Poetry",
        era: "القرن الرابع الهجري",
        era_en: "4th Century AH (10th CE)",
        type: "شعر عربي وفخر",
        type_en: "Classical Arabic Poetry",
        image: "images/manuscripts/manuscript-6.jpg",
        description: "مجموعة من أشهر قصائد الشعر العربي، وتضم نصوصًا بقيت حاضرة في الذاكرة الأدبية العربية.",
        desc_en: "Collected poetic masterpieces of the greatest and most influential classical Arab poet in history."
    }

];

let currentIndex = 0;

/* =====================================================
   العناصر
===================================================== */

const mainImage =
    document.getElementById("mainManuscriptImage");

const currentNumber =
    document.getElementById("currentNumber");

const currentCategory =
    document.getElementById("currentCategory");

const currentTitle =
    document.getElementById("currentTitle");

const currentAuthor =
    document.getElementById("currentAuthor");

const currentEra =
    document.getElementById("currentEra");

const currentType =
    document.getElementById("currentType");

const currentDescription =
    document.getElementById("currentDescription");

const timelineProgress =
    document.getElementById("timelineProgress");

const thumbnails =
    document.querySelectorAll(".thumbnail");

const nextButton =
    document.getElementById("nextManuscript");

const prevButton =
    document.getElementById("prevManuscript");


/* =====================================================
   تغيير المخطوطة
===================================================== */

function showManuscript(index) {

    const manuscript =
        manuscripts[index];

    currentIndex = index;
    const isEn = isManuscriptsEnglish();

    const title = isEn ? manuscript.title_en : manuscript.title;
    const author = isEn ? manuscript.author_en : manuscript.author;
    const category = isEn ? manuscript.category_en : manuscript.category;
    const era = isEn ? manuscript.era_en : manuscript.era;
    const type = isEn ? manuscript.type_en : manuscript.type;
    const description = isEn ? manuscript.desc_en : manuscript.description;

    /* تغيير الصورة */

    if (mainImage) {
        mainImage.style.opacity = "0";

        setTimeout(() => {
            mainImage.src = manuscript.image;
            mainImage.alt = title;
            mainImage.style.opacity = "1";
        }, 180);
    }

    /* المعلومات */

    if (currentNumber) currentNumber.textContent = manuscript.number;
    if (currentCategory) currentCategory.textContent = category;
    if (currentTitle) currentTitle.textContent = title;
    if (currentAuthor) currentAuthor.textContent = author;
    if (currentEra) currentEra.textContent = era;
    if (currentType) currentType.textContent = type;
    if (currentDescription) currentDescription.textContent = description;

    /* الصور الصغيرة */

    thumbnails.forEach((thumbnail, i) => {
        thumbnail.classList.toggle(
            "active",
            i === index
        );
    });

    /* الخط الزمني */

    if (timelineProgress) {
        const progress = ((index + 1) / manuscripts.length) * 100;
        timelineProgress.style.width = `${progress}%`;
    }

}

window.addEventListener("siteLanguageChanged", () => {
    showManuscript(currentIndex);
});


/* =====================================================
   المخطوطة التالية
===================================================== */

nextButton.addEventListener("click", () => {

    let next =
        currentIndex + 1;

    if (next >= manuscripts.length) {

        next = 0;

    }

    showManuscript(next);

});


/* =====================================================
   المخطوطة السابقة
===================================================== */

prevButton.addEventListener("click", () => {

    let previous =
        currentIndex - 1;

    if (previous < 0) {

        previous = manuscripts.length - 1;

    }

    showManuscript(previous);

});


/* =====================================================
   الصور الصغيرة
===================================================== */

thumbnails.forEach(thumbnail => {

    thumbnail.addEventListener("click", () => {

        const index =
            Number(thumbnail.dataset.index);

        showManuscript(index);

    });

});


/* =====================================================
   الأسهم من لوحة المفاتيح
===================================================== */

document.addEventListener("keydown", event => {

    if (event.key === "ArrowLeft") {

        nextButton.click();

    }


    if (event.key === "ArrowRight") {

        prevButton.click();

    }

});


/* =====================================================
   حركة الصورة
===================================================== */

mainImage.style.transition =
    "opacity .25s ease";


/* البداية */

showManuscript(0);