function isAuthorsEnglish() {
    return (localStorage.getItem("selectedLanguage") || "ar") === "en";
}

const authors = [
    {
        name: "أدهم الشرقاوي",
        name_en: "Adham Sharkawi",
        category: "أدب",
        category_en: "Literature",
        specialty: "كاتب وروائي",
        specialty_en: "Author & Novelist",
        image: "images/book/author7.jpg",
        bio: "كاتب وروائي يهتم بالأدب العربي والرواية المعاصرة. شارك في عدد من الفعاليات الثقافية والأدبية وله مجموعة من الأعمال الروائية.",
        bio_en: "Celebrated author and novelist focusing on modern Arabic literature and inspirational narratives with numerous acclaimed works.",
        books: [
            "رسائل من القرآن",
            "على منهاج النبوة",
            "إلى المنكسرة قلوبهم"
        ],
        books_en: [
            "Letters from the Quran",
            "In the Footsteps of Prophethood",
            "To the Broken-Hearted"
        ],
        event: "يشارك في جلسة حوارية حول الرواية العربية المعاصرة، بالإضافة إلى توقيع عدد من إصداراته.",
        event_en: "Participating in a panel discussion on modern Arabic novels, alongside an exclusive book signing session."
    },
    {
        name: "نزار قباني",
        name_en: "Nizar Qabbani",
        category: "شعر",
        category_en: "Poetry",
        specialty: "شاعر وأديب",
        specialty_en: "Legendary Poet",
        image: "images/book/author10.jpg",
        bio: "شاعر وأديب دمشقي رائد في الشعر العربي المعاصر ونصوص الحب والحرية، تركت أعماله بصمة خالدة في الثقافة العربية.",
        bio_en: "Iconic Damascene lyrical poet whose verses on love, Damascus, and cultural pride redefined modern Arabic poetic heritage.",
        books: [
            "قصائد متوحشة",
            "عاشق دمشقي",
            "شاعر الحب والثورة"
        ],
        books_en: [
            "Savage Poems",
            "A Damascene Lover",
            "Poet of Love and Revolution"
        ],
        event: "ندوة استذكارية وقراءات شعرية مميزة لأعماله الخالدة بصوت نخبة من الشعراء.",
        event_en: "A tribute evening and live poetic recitals of his timeless Damascene masterpieces."
    },
    {
        name: "علي الطنطاوي",
        name_en: "Ali Al-Tantawi",
        category: "تاريخ",
        category_en: "History",
        specialty: "باحث ومؤرخ",
        specialty_en: "Scholar & Historian",
        image: "images/book/author8.jpg",
        bio: "باحث في التاريخ والتراث العربي والشامي، اهتم بتوثيق الأحداث والشخصيات والمواقع التاريخية بأسلوب أدبي رفيع.",
        bio_en: "Distinguished Damascene scholar and historian renowned for vivid literary chronicles of Arab and Syrian cultural heritage.",
        books: [
            "مع الناس",
            "صور وخواطر",
            "قصص من التاريخ"
        ],
        books_en: [
            "With the People",
            "Portraits and Reflections",
            "Stories from History"
        ],
        event: "معرض وثائقي وجلسة فكرية حول إسهاماته في توثيق تاريخ دمشق وبلاد الشام.",
        event_en: "Documentary exhibition and panel exploring his vast contributions to Damascene history."
    },
    {
        name: "يوسف الحسني",
        name_en: "Youssef Al-Hasani",
        category: "علم النفس",
        category_en: "Psychology",
        specialty: "كاتب وطبيب نفسي",
        specialty_en: "Psychiatrist & Author",
        image: "images/book/author9.jpg",
        bio: "طبيب وكاتب متخصص في العلاج النفسي والتحليل السلوكي، يقدم كتباً تساعد على فهم الذات والتعافي النفسي.",
        bio_en: "Medical psychiatrist and author focusing on cognitive self-awareness, emotional recovery, and mental resilience.",
        books: [
            "اعرف وجهك الآخر",
            "عقدك النفسية سجينك الأبدي",
            "قوانين التحرر من الصراع النفسي"
        ],
        books_en: [
            "Know Your Other Side",
            "Your Psychological Complexes",
            "Laws of Inner Liberation"
        ],
        event: "ورشة عمل تفاعلية حول التوازن النفسي وبناء الصلابة الشعورية.",
        event_en: "An interactive psychological workshop on emotional resilience and inner balance."
    },
    {
        name: "براين ترايسي",
        name_en: "Brian Tracy",
        category: "إدارة",
        category_en: "Management",
        specialty: "خبير القيادة والتطوير",
        specialty_en: "Leadership & Business Expert",
        image: "images/book/author11.jpg",
        bio: "متخصص دولي في الإدارة وتطوير الأعمال والقيادة التنفيذية وتطوير المهارات المهنية والإنتاجية.",
        bio_en: "Internationally acclaimed management consultant, leadership authority, and author on executive productivity.",
        books: [
            "فن القيادة",
            "إدارة بلا تعقيد",
            "طريق النجاح المهني"
        ],
        books_en: [
            "The Art of Leadership",
            "Management Made Simple",
            "The Path to Professional Success"
        ],
        event: "محاضرة مسجلة وجلسة نقاشية حول القيادة الاستراتيجية وبناء الفرق الناجحة.",
        event_en: "Special symposium on strategic leadership and building high-performance organizations."
    },
    {
        name: "رنا الدحاني",
        name_en: "Rana Al-Dahani",
        category: "أكاديمي",
        category_en: "Academic",
        specialty: "كاتبة وباحثة أكاديمية",
        specialty_en: "Academic Researcher",
        image: "images/book/author12.jpg",
        bio: "باحثة في المجالات الأكاديمية والتعليمية، تهتم بتطوير أساليب التعلم ونشر المعرفة وتطبيقات الذكاء الاصطناعي في التعليم.",
        bio_en: "Academic researcher specializing in modern pedagogy, digital transformation, and educational technologies.",
        books: [
            "التعلم في العصر الرقمي",
            "رحلة المعرفة",
            "أساليب التعليم الحديثة"
        ],
        books_en: [
            "Learning in the Digital Era",
            "The Journey of Knowledge",
            "Modern Pedagogical Methods"
        ],
        event: "تشارك في جلسة أكاديمية حول مستقبل التعليم والتكنولوجيا في العالم العربي.",
        event_en: "Participating in an academic session exploring the future of education and tech in the Arab world."
    }
];

let activeAuthorIndex = null;

const modal = document.getElementById("authorModal");
const modalImage = document.getElementById("modalImage");
const modalName = document.getElementById("modalName");
const modalCategory = document.getElementById("modalCategory");
const modalSpecialty = document.getElementById("modalSpecialty");
const modalBio = document.getElementById("modalBio");
const modalBooks = document.getElementById("modalBooks");
const modalEvent = document.getElementById("modalEvent");

function renderAuthorsGrid() {
    const grid = document.querySelector(".authors-grid");
    if (!grid) return;
    const isEn = isAuthorsEnglish();

    grid.innerHTML = authors.map((author, index) => {
        const name = isEn ? author.name_en : author.name;
        const category = isEn ? author.category_en : author.category;
        const specialty = isEn ? author.specialty_en : author.specialty;
        const bio = isEn ? author.bio_en : author.bio;
        const btnText = isEn ? "View Profile" : "عرض الملف";

        return `
            <article class="author-card show">
                <div class="author-image">
                    <img src="${author.image}" alt="${name}">
                    <span class="author-category">${category}</span>
                </div>
                <div class="author-info">
                    <h2>${name}</h2>
                    <p class="author-specialty">
                        <i class="fa-solid fa-book-open"></i>
                        ${specialty}
                    </p>
                    <p class="author-description">
                        ${bio}
                    </p>
                    <button class="author-btn" onclick="openAuthor(${index})">
                        ${btnText}
                        <i class="fa-solid ${isEn ? 'fa-arrow-right' : 'fa-arrow-left'}"></i>
                    </button>
                </div>
            </article>
        `;
    }).join("");
}

function openAuthor(index) {
    activeAuthorIndex = index;
    const author = authors[index];
    if (!author || !modal) return;
    const isEn = isAuthorsEnglish();

    const name = isEn ? author.name_en : author.name;
    const category = isEn ? author.category_en : author.category;
    const specialty = isEn ? author.specialty_en : author.specialty;
    const bio = isEn ? author.bio_en : author.bio;
    const books = isEn ? author.books_en : author.books;
    const event = isEn ? author.event_en : author.event;

    if (modalImage) {
        modalImage.src = author.image;
        modalImage.alt = name;
    }
    if (modalName) modalName.textContent = name;
    if (modalCategory) modalCategory.textContent = category;
    if (modalSpecialty) modalSpecialty.textContent = specialty;
    if (modalBio) modalBio.textContent = bio;
    if (modalEvent) modalEvent.textContent = event;

    if (modalBooks) {
        modalBooks.innerHTML = "";
        books.forEach(book => {
            const li = document.createElement("li");
            li.textContent = book;
            modalBooks.appendChild(li);
        });
    }

    modal.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeAuthor() {
    activeAuthorIndex = null;
    if (modal) modal.classList.remove("active");
    document.body.style.overflow = "";
}

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeAuthor();
    }
});

window.addEventListener("siteLanguageChanged", () => {
    renderAuthorsGrid();
    if (activeAuthorIndex !== null && modal && modal.classList.contains("active")) {
        openAuthor(activeAuthorIndex);
    }
});

document.addEventListener("DOMContentLoaded", () => {
    renderAuthorsGrid();
});