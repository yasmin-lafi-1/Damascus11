/* =====================================================
   LANGUAGE SYSTEM
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================================
       ELEMENTS
    ===================================================== */

    const languageBtn =
        document.getElementById("languageBtn");

    const languageMenu =
        document.getElementById("languageMenu");

    const currentLanguage =
        document.getElementById("currentLanguage");

    const languageOptions =
        document.querySelectorAll(".language-option");
/* =====================================================
   OPEN LANGUAGE MENU
===================================================== */

if (languageBtn && languageMenu) {

    languageBtn.addEventListener("click", function (event) {

        event.preventDefault();
        event.stopPropagation();

        languageMenu.classList.toggle("show");

    });

}


/* =====================================================
   KEEP MENU OPEN WHEN CLICKING INSIDE
===================================================== */

if (languageMenu) {

    languageMenu.addEventListener("click", function (event) {

        event.stopPropagation();

    });

}


/* =====================================================
   CLOSE MENU WHEN CLICKING OUTSIDE
===================================================== */

document.addEventListener("click", function (event) {

    if (
        languageMenu &&
        languageBtn &&
        !languageMenu.contains(event.target) &&
        !languageBtn.contains(event.target)
    ) {

        languageMenu.classList.remove("show");

    }

});

    /* =====================================================
       TRANSLATIONS
===================================================== */

const translations = {

    /* =================================================
       العربية
    ================================================= */

    ar: {

        nav_home: "الرئيسية",
        nav_about: "عن المعرض",
        nav_books: "الكتب",
        nav_events: "الفعاليات",
        nav_publishers: "الناشرون",
        nav_contact: "تواصل معنا",

        nav_quiz: "اسأل المثقف",

        visitorServices: "خدمات الزوار",

        /* الطوارئ */
        emergency: "الطوارئ",

        translate: "أترجم",

        dark: "داكن",

        hero_small: "معرض الكتاب الدمشقي",

        logoAlt: "شعار معرض الكتاب الدمشقي"

    },


    /* =================================================
       ENGLISH
    ================================================= */

    en: {

        nav_home: "Home",
        nav_about: "About the Fair",
        nav_books: "Books",
        nav_events: "Events",
        nav_publishers: "Publishers",
        nav_contact: "Contact Us",

        nav_quiz: "Ask the Scholar",

        visitorServices: "Visitor Services",

        /* Emergency */
        emergency: "Emergency",

        translate: "Translate",

        dark: "Dark",

        hero_small: "Damascus Book Fair",

        logoAlt: "Damascus Book Fair Logo"

    },


    /* =================================================
       TÜRKÇE
    ================================================= */

    tr: {

        nav_home: "Ana Sayfa",
        nav_about: "Fuar Hakkında",
        nav_books: "Kitaplar",
        nav_events: "Etkinlikler",
        nav_publishers: "Yayıncılar",
        nav_contact: "İletişim",

        nav_quiz: "Kültürünü Test Et",

        visitorServices: "Ziyaretçi Hizmetleri",

        /* Acil Durum */
        emergency: "Acil Durum",

        translate: "Çevir",

        dark: "Koyu",

        hero_small: "Şam Kitap Fuarı",

        logoAlt: "Şam Kitap Fuarı Logosu"

    }

};


/* =====================================================
       LANGUAGE NAMES
===================================================== */

const languageNames = {

    ar: "العربية",
    en: "English",
    tr: "Türkçe"

};
    /* =====================================================
       OPEN / CLOSE LANGUAGE MENU
    ===================================================== */

    if (languageBtn && languageMenu) {

        languageBtn.addEventListener("click", function (event) {

            event.preventDefault();

            event.stopPropagation();

            languageMenu.classList.toggle("show");

        });


        /* منع إغلاق القائمة عند الضغط داخلها */

        languageMenu.addEventListener("click", function (event) {

            event.stopPropagation();

        });

    }


    /* =====================================================
       CHANGE LANGUAGE
    ===================================================== */

    function changeLanguage(lang) {

        console.log("Changing language:", lang);


        /* التأكد من وجود اللغة */

        if (!translations[lang]) {

            console.error(
                "Translation not found:",
                lang
            );

            return;

        }


        /* =================================================
           PAGE DIRECTION
        ================================================= */

        if (lang === "ar") {

            document.documentElement.lang = "ar";

            document.documentElement.dir = "rtl";

        } else {

            document.documentElement.lang = lang;

            document.documentElement.dir = "ltr";

        }


        /* =================================================
           TRANSLATE ALL TEXT
        ================================================= */

        const elements =
            document.querySelectorAll("[data-i18n]");


        elements.forEach(function (element) {

            const key =
                element.getAttribute("data-i18n");


            if (
                translations[lang][key] !== undefined
            ) {

                element.textContent =
                    translations[lang][key];

            } else {

                console.warn(
                    "Missing translation:",
                    key,
                    "for:",
                    lang
                );

            }

        });


        /* =================================================
           TRANSLATE IMAGE ALT
        ================================================= */

        const altElements =
            document.querySelectorAll("[data-i18n-alt]");


        altElements.forEach(function (element) {

            const key =
                element.getAttribute("data-i18n-alt");


            if (
                translations[lang][key] !== undefined
            ) {

                element.setAttribute(
                    "alt",
                    translations[lang][key]
                );

            }

        });


        /* =================================================
           CURRENT LANGUAGE
        ================================================= */

        if (currentLanguage) {

            currentLanguage.textContent =
                languageNames[lang];

        }


        /* =================================================
           ACTIVE LANGUAGE
        ================================================= */

        languageOptions.forEach(function (option) {

            option.classList.remove("active");


            const check =
                option.querySelector(".fa-check");


            if (check) {

                check.remove();

            }

        });


        const selected =
            document.querySelector(
                `.language-option[data-lang="${lang}"]`
            );


        if (selected) {

            selected.classList.add("active");


            const icon =
                document.createElement("i");


            icon.className =
                "fa-solid fa-check";


            selected.appendChild(icon);

        }


        /* =================================================
           CLOSE LANGUAGE MENU
        ================================================= */

        if (languageMenu) {

            languageMenu.classList.remove("show");

        }


        /* =================================================
           SAVE LANGUAGE
        ================================================= */

        localStorage.setItem(
            "selectedLanguage",
            lang
        );

    }


    /* =====================================================
       LANGUAGE OPTIONS
    ===================================================== */

    languageOptions.forEach(function (option) {

        option.addEventListener("click", function (event) {

            event.preventDefault();

            event.stopPropagation();


            const lang =
                option.getAttribute("data-lang");


            if (lang) {

                changeLanguage(lang);

            }

        });

    });


    /* =====================================================
       CLOSE LANGUAGE MENU WHEN CLICKING OUTSIDE
    ===================================================== */

    document.addEventListener("click", function (event) {

        if (
            languageMenu &&
            languageBtn &&
            !languageMenu.contains(event.target) &&
            !languageBtn.contains(event.target)
        ) {

            languageMenu.classList.remove("show");

        }

    });


    /* =====================================================
       LOAD SAVED LANGUAGE
    ===================================================== */

    const savedLanguage =
        localStorage.getItem("selectedLanguage");


    if (
        savedLanguage &&
        translations[savedLanguage]
    ) {

        changeLanguage(savedLanguage);

    } else {

        changeLanguage("ar");

    }

});


/* =====================================================
   NOTIFICATIONS SYSTEM
===================================================== */

document.addEventListener("DOMContentLoaded", function () {


    /* =================================================
       ELEMENTS
    ================================================= */

    const notificationBtn =
        document.getElementById("notificationBtn");

    const notificationPanel =
        document.getElementById("notificationPanel");

    const notificationList =
        document.getElementById("notificationList");

    const notificationCount =
        document.getElementById("notificationCount");

    const clearBtn =
        document.getElementById("clearNotifications");


    /* =================================================
       GET NOTIFICATIONS
    ================================================= */

    function getNotifications() {

        return JSON.parse(
            localStorage.getItem("notifications")
        ) || [];

    }


    /* =================================================
       SAVE NOTIFICATIONS
    ================================================= */

    function saveNotifications(notifications) {

        localStorage.setItem(
            "notifications",
            JSON.stringify(notifications)
        );

    }


    /* =================================================
       OPEN / CLOSE NOTIFICATIONS
    ================================================= */

    if (
        notificationBtn &&
        notificationPanel
    ) {

        notificationBtn.addEventListener(
            "click",
            function (event) {

                event.preventDefault();

                event.stopPropagation();


                notificationPanel.classList.toggle(
                    "active"
                );

            }
        );

    }


    /* =================================================
       CLOSE NOTIFICATIONS OUTSIDE
    ================================================= */

    document.addEventListener(
        "click",
        function (event) {

            if (
                notificationPanel &&
                notificationBtn &&
                notificationPanel.classList.contains("active") &&
                !notificationPanel.contains(event.target) &&
                !notificationBtn.contains(event.target)
            ) {

                notificationPanel.classList.remove(
                    "active"
                );

            }

        }
    );


    /* =================================================
       CLEAR NOTIFICATIONS
    ================================================= */

    if (clearBtn) {

        clearBtn.addEventListener(
            "click",
            function () {

                localStorage.removeItem(
                    "notifications"
                );


                if (
                    typeof renderNotifications ===
                    "function"
                ) {

                    renderNotifications();

                }

            }
        );

    }


    /* =================================================
       ADD NOTIFICATION
    ================================================= */

    window.addNotification =
        function (title, message) {

            const notifications =
                getNotifications();


            notifications.unshift({

                id: Date.now(),

                title: title,

                message: message,

                date:
                    new Date().toLocaleString(
                        "ar-SY"
                    ),

                read: false

            });


            saveNotifications(
                notifications
            );


            if (
                typeof renderNotifications ===
                "function"
            ) {

                renderNotifications();

            }

        };

});