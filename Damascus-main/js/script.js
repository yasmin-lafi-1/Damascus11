

// =====================================================
// تحديث نص زر الوضع عند تغيير اللغة
// =====================================================

window.addEventListener("languageChanged", function () {
    updateThemeText();
});

// =====================================================
// معرض الكتاب الدمشقي
// Animation + Counters + Scroll
// =====================================================

document.addEventListener("DOMContentLoaded", function () {


    // =================================================
    // 1. تحريك العناصر عند ظهورها
    // =================================================

    const animatedElements =
        document.querySelectorAll(
            ".hero-content, " +
            ".hero-image, " +
            ".info-item, " +
            ".stat-item, " +
            ".section-title, " +
            ".book-card, " +
            ".event-card, " +
            ".section-heading, " +
            ".service-card, " +
            ".events-btn"
        );


    if (animatedElements.length > 0) {

        const animationObserver =
            new IntersectionObserver(
                function (entries) {

                    entries.forEach(function (entry) {

                        if (entry.isIntersecting) {

                            entry.target.classList.add(
                                "animation-show"
                            );

                        } else {

                            entry.target.classList.remove(
                                "animation-show"
                            );

                        }

                    });

                },
                {
                    threshold: 0.15
                }
            );


        animatedElements.forEach(function (element) {

            animationObserver.observe(element);

        });

    }



    // =================================================
    // 2. عدادات الأرقام
    // =================================================

    const counters =
        document.querySelectorAll(".count");


    if (counters.length > 0) {

        const counterObserver =
            new IntersectionObserver(
                function (entries) {

                    entries.forEach(function (entry) {

                        if (!entry.isIntersecting) {
                            return;
                        }


                        const counter =
                            entry.target;


                        const target =
                            Number(
                                counter.dataset.target
                            );


                        let start = null;


                        function updateCounter(timestamp) {

                            if (!start) {
                                start = timestamp;
                            }


                            const progress =
                                Math.min(
                                    (timestamp - start) / 1600,
                                    1
                                );


                            const eased =
                                1 -
                                Math.pow(
                                    1 - progress,
                                    3
                                );


                            counter.textContent =
                                Math.floor(
                                    target * eased
                                ).toLocaleString("en-US");


                            if (progress < 1) {

                                requestAnimationFrame(
                                    updateCounter
                                );

                            } else {

                                counter.textContent =
                                    target.toLocaleString("en-US");

                            }

                        }


                        requestAnimationFrame(
                            updateCounter
                        );


                        counterObserver.unobserve(
                            counter
                        );

                    });

                },
                {
                    threshold: 0.5
                }
            );


        counters.forEach(function (counter) {

            counterObserver.observe(counter);

        });

    }



    // =================================================
    // 3. شريط تقدم القراءة
    // =================================================

    const progressBar =
        document.getElementById("progress-bar");


    window.addEventListener(
        "scroll",
        function () {

            if (!progressBar) {
                return;
            }


            const scrollTop =
                window.scrollY;


            const pageHeight =
                document.documentElement.scrollHeight -
                document.documentElement.clientHeight;


            if (pageHeight <= 0) {
                return;
            }


            const percentage =
                (scrollTop / pageHeight) * 100;


            progressBar.style.width =
                percentage + "%";

        },
        {
            passive: true
        }
    );



    // =================================================
    // 4. الهيدر عند التمرير
    // =================================================

    const header =
        document.querySelector(".header");


    window.addEventListener(
        "scroll",
        function () {

            if (!header) {
                return;
            }


            if (window.scrollY > 40) {

                header.classList.add(
                    "scrolled"
                );

            } else {

                header.classList.remove(
                    "scrolled"
                );

            }

        },
        {
            passive: true
        }
    );



    // =================================================
    // 5. حركة بطاقات الكتب بالماوس
    // =================================================

    const bookCards =
        document.querySelectorAll(
            ".book-card"
        );


    bookCards.forEach(function (card) {


        card.addEventListener(
            "mousemove",
            function (event) {

                const rect =
                    card.getBoundingClientRect();


                const x =
                    (event.clientX - rect.left) /
                    rect.width -
                    0.5;


                const y =
                    (event.clientY - rect.top) /
                    rect.height -
                    0.5;


                card.classList.add(
                    "book-card-hover"
                );


                card.style.setProperty(
                    "--rotate-x",
                    `${-y * 7}deg`
                );


                card.style.setProperty(
                    "--rotate-y",
                    `${x * 7}deg`
                );

            }
        );


        card.addEventListener(
            "mouseleave",
            function () {

                card.classList.remove(
                    "book-card-hover"
                );


                card.style.removeProperty(
                    "--rotate-x"
                );


                card.style.removeProperty(
                    "--rotate-y"
                );

            }
        );

    });

});



// =====================================================
// شريط التنقل السفلي
// =====================================================


// =================================================
// زر البحث
// =================================================

const bottomSearchBtn =
    document.getElementById(
        "bottomSearchBtn"
    );


if (bottomSearchBtn) {

    bottomSearchBtn.addEventListener(
        "click",
        function () {

            const searchSection =
                document.querySelector("#search") ||
                document.querySelector(".search-section");


            if (searchSection) {

                searchSection.scrollIntoView({
                    behavior: "smooth"
                });

            } else {

                const currentLang =
                    localStorage.getItem(
                        "selectedLanguage"
                    ) || "ar";


                const messages = {

                    ar:
                        "يمكنك استخدام البحث من هنا",

                    en:
                        "You can use the search from here",

                    tr:
                        "Aramayı buradan kullanabilirsiniz"

                };


                alert(
                    messages[currentLang]
                );

            }

        }
    );

}



// =================================================
// زر +
// =================================================

const bottomAddBtn =
    document.getElementById(
        "bottomAddBtn"
    );


if (bottomAddBtn) {

    bottomAddBtn.addEventListener(
        "click",
        function () {

            const currentLang =
                localStorage.getItem(
                    "selectedLanguage"
                ) || "ar";


            const messages = {

                ar:
                    "اختر الخدمة التي تريدها",

                en:
                    "Choose the service you want",

                tr:
                    "İstediğiniz hizmeti seçin"

            };


            alert(
                messages[currentLang]
            );

        }
    );

}