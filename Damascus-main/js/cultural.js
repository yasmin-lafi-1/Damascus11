function isCulturalEnglish() {
    return (localStorage.getItem("selectedLanguage") || "ar") === "en";
}

const artifacts = [

    {
        number: "01",
        title: "صندوق خشبي دمشقي",
        title_en: "Damascene Inlaid Wooden Chest",
        category: "تراث دمشقي",
        category_en: "Damascene Heritage",
        origin: "دمشق القديمة",
        origin_en: "Old Damascus",
        era: "القرن التاسع عشر",
        era_en: "19th Century",
        material: "خشب مطعّم بالصدف",
        material_en: "Mother-of-Pearl Inlaid Wood",
        image: "images/artifacts/artifact-1.jpg",
        description: "قطعة تراثية تعكس مهارة الحرفيين الدمشقيين في الزخرفة والتطعيم، وتجمع بين الوظيفة العملية والجمال الفني.",
        desc_en: "A historic artisan chest demonstrating exquisite Damascene mother-of-pearl craftsmanship and ornate Islamic geometric woodwork.",
        caption: "قطعة محفوظة ضمن أرشيف التراث الدمشقي.",
        caption_en: "Preserved within the Damascus Cultural Heritage Archives."
    },

    {
        number: "02",
        title: "فانوس دمشقي قديم",
        title_en: "Antique Damascene Lantern",
        category: "حرف تقليدية",
        category_en: "Traditional Crafts",
        origin: "دمشق",
        origin_en: "Damascus",
        era: "القرن التاسع عشر",
        era_en: "19th Century",
        material: "نحاس وزجاج ملون",
        material_en: "Brass & Stained Glass",
        image: "images/artifacts/artifact-2.jpg",
        description: "فانوس تقليدي يبرز براعة الصناع الدمشقيين في تشكيل النحاس والزجاج، وكان يستخدم لإضاءة البيوت والأسواق القديمة.",
        desc_en: "Handcrafted traditional brass lantern with stained glass panels used historically in old Damascene courtyards and souks.",
        caption: "من مقتنيات الحرف الدمشقية التقليدية.",
        caption_en: "Part of the traditional Damascene craftsmanship collection."
    },

    {
        number: "03",
        title: "قطعة نحاسية منقوشة",
        title_en: "Engraved Copper Plate",
        category: "فنون يدوية",
        category_en: "Handmade Arts",
        origin: "سوق الحميدية",
        origin_en: "Al-Hamidiyah Souk",
        era: "القرن التاسع عشر",
        era_en: "19th Century",
        material: "نحاس منقوش",
        material_en: "Hand-Engraved Copper",
        image: "images/artifacts/artifact-3.jpg",
        description: "قطعة نحاسية تحمل زخارف دقيقة مستوحاة من الفن العربي، وتكشف عن دقة الصناعة اليدوية في دمشق القديمة.",
        desc_en: "Intricately hand-engraved copper plate featuring delicate arabesque floral motifs from ancient Damascus workshops.",
        caption: "زخارف يدوية من التراث الدمشقي.",
        caption_en: "Authentic handmade decorative patterns from Damascus."
    },

    {
        number: "04",
        title: "نسيج دمشقي تقليدي (بروكار)",
        title_en: "Damascene Brocade Textile",
        category: "منسوجات",
        category_en: "Textiles & Silk",
        origin: "دمشق",
        origin_en: "Damascus",
        era: "القرن التاسع عشر",
        era_en: "19th Century",
        material: "حرير طبيعي وخيوط ذهبية",
        material_en: "Natural Silk & Gold Threads",
        image: "images/artifacts/artifact-4.jpg",
        description: "نسيج تقليدي غني بالزخارف والألوان، يمثل جانبًا من تاريخ صناعة النسيج والحرف اليدوية في دمشق.",
        desc_en: "World-renowned Damask silk brocade handwoven with gold and silver threads, celebrated worldwide for luxury.",
        caption: "نسيج تقليدي من التراث السوري.",
        caption_en: "Traditional Syrian heritage textile."
    },

    {
        number: "05",
        title: "قطعة فخارية أثرية",
        title_en: "Antique Ceramic Pottery",
        category: "فنون تراثية",
        category_en: "Heritage Ceramics",
        origin: "بلاد الشام",
        origin_en: "Levant Region",
        era: "حقبة تاريخية قديمة",
        era_en: "Historic Era",
        material: "فخار مطلي",
        material_en: "Glazed Earthenware",
        image: "images/artifacts/artifact-5.jpg",
        description: "قطعة فخارية تحمل ملامح من الفنون التقليدية في بلاد الشام، وتروي جانبًا من الحياة اليومية للأجيال السابقة.",
        desc_en: "Historic glazed ceramic vessel showing ancient Levantine decorative techniques and daily life artifacts.",
        caption: "قطعة من الذاكرة المادية للمنطقة.",
        caption_en: "A treasured piece of regional material memory."
    }

];

let artifactIndex = 0;

/* =====================================================
   العناصر
===================================================== */

const artifactImage =
    document.getElementById("artifactImage");

const artifactNumber =
    document.getElementById("artifactNumber");

const artifactCategory =
    document.getElementById("artifactCategory");

const artifactTitle =
    document.getElementById("artifactTitle");

const artifactOrigin =
    document.getElementById("artifactOrigin");

const artifactEra =
    document.getElementById("artifactEra");

const artifactMaterial =
    document.getElementById("artifactMaterial");

const artifactDescription =
    document.getElementById("artifactDescription");

const artifactCaption =
    document.getElementById("artifactCaption");

const progressBar =
    document.getElementById("artifactProgressBar");

const thumbnails =
    document.querySelectorAll(
        ".artifact-thumbnail"
    );

const nextButton =
    document.getElementById("artifactNext");

const previousButton =
    document.getElementById("artifactPrev");


/* =====================================================
   عرض القطعة
===================================================== */

function showArtifact(index) {

    const artifact =
        artifacts[index];

    artifactIndex = index;
    const isEn = isCulturalEnglish();

    const title = isEn ? artifact.title_en : artifact.title;
    const category = isEn ? artifact.category_en : artifact.category;
    const origin = isEn ? artifact.origin_en : artifact.origin;
    const era = isEn ? artifact.era_en : artifact.era;
    const material = isEn ? artifact.material_en : artifact.material;
    const description = isEn ? artifact.desc_en : artifact.description;
    const caption = isEn ? artifact.caption_en : artifact.caption;

    /* حركة الصورة */

    if (artifactImage) {
        artifactImage.style.opacity = "0";

        setTimeout(() => {
            artifactImage.src = artifact.image;
            artifactImage.alt = title;
            artifactImage.style.opacity = "1";
        }, 180);
    }

    /* المعلومات */

    if (artifactNumber) artifactNumber.textContent = artifact.number;
    if (artifactCategory) artifactCategory.textContent = category;
    if (artifactTitle) artifactTitle.textContent = title;
    if (artifactOrigin) artifactOrigin.textContent = origin;
    if (artifactEra) artifactEra.textContent = era;
    if (artifactMaterial) artifactMaterial.textContent = material;
    if (artifactDescription) artifactDescription.textContent = description;
    if (artifactCaption) artifactCaption.textContent = caption;

    /* الصور المصغرة */

    thumbnails.forEach(
        (thumbnail, i) => {
            thumbnail.classList.toggle(
                "active",
                i === index
            );
        }
    );

    /* شريط التقدم */

    if (progressBar) {
        const progress = ((index + 1) / artifacts.length) * 100;
        progressBar.style.width = `${progress}%`;
    }

}

window.addEventListener("siteLanguageChanged", () => {
    showArtifact(artifactIndex);
});


/* =====================================================
   التالي
===================================================== */

nextButton.addEventListener(
    "click",
    () => {

        let next =
            artifactIndex + 1;

        if (
            next >= artifacts.length
        ) {

            next = 0;

        }

        showArtifact(next);

    }
);


/* =====================================================
   السابق
===================================================== */

previousButton.addEventListener(
    "click",
    () => {

        let previous =
            artifactIndex - 1;

        if (previous < 0) {

            previous =
                artifacts.length - 1;

        }

        showArtifact(previous);

    }
);


/* =====================================================
   الصور المصغرة
===================================================== */

thumbnails.forEach(
    thumbnail => {

        thumbnail.addEventListener(
            "click",
            () => {

                const index =
                    Number(
                        thumbnail.dataset.index
                    );

                showArtifact(index);

            }
        );

    }
);


/* =====================================================
   الأسهم من لوحة المفاتيح
===================================================== */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "ArrowLeft"
        ) {

            nextButton.click();

        }


        if (
            event.key === "ArrowRight"
        ) {

            previousButton.click();

        }

    }
);


/* =====================================================
   حركة الصورة
===================================================== */

artifactImage.style.transition =
    "opacity .25s ease";


/* البداية */

showArtifact(0);