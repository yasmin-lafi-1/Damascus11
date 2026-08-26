/* =====================================================
   POTTERY WORKSHOP
   الحركات والتفاعل
===================================================== */


/* =====================================================
   ظهور المنشورات عند التمرير
===================================================== */

const posts = document.querySelectorAll(".pottery-post");

const postObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

                const content =
                    entry.target.querySelector(".post-content");

                if (content) {

                    setTimeout(() => {

                        content.classList.add("visible");

                    }, 250);

                }

                postObserver.unobserve(entry.target);
            }

        });

    },
    {
        threshold: 0.18
    }
);


posts.forEach((post) => {

    postObserver.observe(post);

});


/* =====================================================
   ظهور بطاقات المراحل
===================================================== */

const stepCards =
    document.querySelectorAll(".step-card");


const stepObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                const card = entry.target;

                card.classList.add("visible");

                stepObserver.unobserve(card);

            }

        });

    },
    {
        threshold: 0.2
    }
);


stepCards.forEach((card, index) => {

    card.style.transitionDelay =
        `${index * 0.15}s`;

    stepObserver.observe(card);

});


/* =====================================================
   حركة Parallax للصور
===================================================== */

const images =
    document.querySelectorAll(
        ".post-image img"
    );


function imageParallax() {

    images.forEach((image) => {

        const rect =
            image.getBoundingClientRect();

        const screenCenter =
            window.innerHeight / 2;

        const distance =
            rect.top - screenCenter;

        const movement =
            distance * -0.025;

        image.style.transform =
            `translateY(${movement}px) scale(1.04)`;

    });

}


window.addEventListener(
    "scroll",
    imageParallax,
    {
        passive: true
    }
);


/* =====================================================
   حركة خفيفة للورشة الكبيرة
===================================================== */

const workshopImage =
    document.querySelector(
        ".workshop-image img"
    );


window.addEventListener(
    "scroll",
    () => {

        if (!workshopImage) return;

        const rect =
            workshopImage.getBoundingClientRect();

        const distance =
            rect.top - window.innerHeight / 2;

        const movement =
            distance * -0.015;

        workshopImage.style.transform =
            `translateY(${movement}px) scale(1.05)`;

    },
    {
        passive: true
    }
);


/* =====================================================
   إيقاف الحركات للأشخاص الذين يفضلون
   تقليل الحركة
===================================================== */

const reduceMotion =
    window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


if (reduceMotion.matches) {

    document.documentElement.style.scrollBehavior =
        "auto";

}