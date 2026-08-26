document.addEventListener("DOMContentLoaded", () => {

    /* =========================================
       CATEGORY FILTER
    ========================================= */

    const categoryButtons =
        document.querySelectorAll(".category");

    const eventCards =
        document.querySelectorAll(".event-card");


    categoryButtons.forEach(button => {

        button.addEventListener("click", () => {

            categoryButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            const selectedCategory =
                button.dataset.category;


            eventCards.forEach(card => {

                const cardCategory =
                    card.dataset.category;


                if (
                    selectedCategory === "all" ||
                    cardCategory === selectedCategory
                ) {

                    card.style.display = "grid";

                    setTimeout(() => {
                        card.style.opacity = "1";
                    }, 50);

                } else {

                    card.style.opacity = "0";

                    setTimeout(() => {
                        card.style.display = "none";
                    }, 200);

                }

            });

        });

    });


    /* =========================================
       FAVORITES
    ========================================= */

    const favoriteButtons =
        document.querySelectorAll(".favorite-button");


    favoriteButtons.forEach(button => {

        button.addEventListener("click", () => {

            button.classList.toggle("active");

            const icon =
                button.firstChild;

            if (button.classList.contains("active")) {

                button.innerHTML =
                    "♥ <span>في المفضلة</span>";

            } else {

                button.innerHTML =
                    "♡ <span>أضف للمفضلة</span>";

            }

        });

    });


    /* =========================================
       AUTHOR FAVORITES
    ========================================= */

    const authorFavorites =
        document.querySelectorAll(".author-favorite");


    authorFavorites.forEach(button => {

        button.addEventListener("click", () => {

            button.classList.toggle("active");

            if (
                button.classList.contains("active")
            ) {

                button.textContent = "♥";

            } else {

                button.textContent = "♥";

            }

        });

    });


    /* =========================================
       BOOKING BUTTON
    ========================================= */

    const bookingButtons =
        document.querySelectorAll(".booking-button");


    bookingButtons.forEach(button => {

        button.addEventListener("click", () => {

            const eventCard =
                button.closest(".event-card");

            const title =
                eventCard.querySelector(
                    ".event-title-row h2"
                ).textContent.trim();


            alert(
                `سيتم حجز مقعدك في:\n\n${title}`
            );

        });

    });


    /* =========================================
       DETAILS BUTTON
    ========================================= */

    const detailsButtons =
        document.querySelectorAll(".details-button");


    detailsButtons.forEach(button => {

        button.addEventListener("click", () => {

            const eventCard =
                button.closest(".event-card");

            const title =
                eventCard.querySelector(
                    ".event-title-row h2"
                ).textContent.trim();


            alert(
                `تفاصيل الفعالية:\n\n${title}`
            );

        });

    });


    /* =========================================
       SHARE
    ========================================= */

    const shareButtons =
        document.querySelectorAll(".share-button");


    shareButtons.forEach(button => {

        button.addEventListener("click", async () => {

            const eventCard =
                button.closest(".event-card");

            const title =
                eventCard.querySelector(
                    ".event-title-row h2"
                ).textContent.trim();


            const shareData = {
                title: "معرض ياسمين الدمشقي للثقافة",
                text: title,
                url: window.location.href
            };


            if (
                navigator.share
            ) {

                try {

                    await navigator.share(
                        shareData
                    );

                } catch (error) {

                    console.log(
                        "تم إلغاء المشاركة"
                    );

                }

            } else {

                try {

                    await navigator.clipboard.writeText(
                        `${title}\n${window.location.href}`
                    );

                    alert(
                        "تم نسخ رابط الفعالية"
                    );

                } catch (error) {

                    alert(
                        "تعذر نسخ رابط الفعالية"
                    );

                }

            }

        });

    });


    /* =========================================
       SHOW ALL EVENTS
    ========================================= */

    const showAllButton =
        document.getElementById(
            "showAllEvents"
        );


    if (showAllButton) {

        showAllButton.addEventListener(
            "click",
            () => {

                categoryButtons.forEach(btn => {
                    btn.classList.remove("active");
                });


                const allButton =
                    document.querySelector(
                        '[data-category="all"]'
                    );


                if (allButton) {
                    allButton.classList.add("active");
                }


                eventCards.forEach(card => {

                    card.style.display = "grid";

                    setTimeout(() => {
                        card.style.opacity = "1";
                    }, 50);

                });

            }
        );

    }

});

/* =====================================================
   CATEGORY BUTTONS
===================================================== */

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        selectedCategory =
            button.dataset.category;

        filterLectures();

    });

});


/* =====================================================
   DATE BUTTONS
===================================================== */

dateButtons.forEach(button => {

    button.addEventListener("click", () => {

        dateButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        selectedDay =
            button.dataset.day;

        filterLectures();

    });

});


/* =====================================================
   SEARCH
===================================================== */

searchInput.addEventListener(
    "input",
    filterLectures
);


/* =====================================================
   MODAL
===================================================== */

const modal =
    document.getElementById("lectureModal");

const closeModal =
    document.getElementById("closeModal");

const modalTitle =
    document.getElementById("modalTitle");

const modalDescription =
    document.getElementById("modalDescription");

const modalDate =
    document.getElementById("modalDate");

const modalTime =
    document.getElementById("modalTime");

const modalLocation =
    document.getElementById("modalLocation");

const modalSpeaker =
    document.getElementById("modalSpeaker");


const detailsButtons =
    document.querySelectorAll(".details-btn");


detailsButtons.forEach((button, index) => {

    button.addEventListener("click", () => {

        const lecture =
            lectures[index];

        modalTitle.textContent =
            lecture.title;

        modalDescription.textContent =
            lecture.description;

        modalDate.textContent =
            lecture.date;

        modalTime.textContent =
            lecture.time;

        modalLocation.textContent =
            lecture.location;

        modalSpeaker.textContent =
            lecture.speaker;

        modal.classList.add("show");

    });

});


/* =====================================================
   CLOSE MODAL
===================================================== */

closeModal.addEventListener("click", () => {

    modal.classList.remove("show");

});


modal.addEventListener("click", (event) => {

    if (event.target === modal) {

        modal.classList.remove("show");

    }

});


/* =====================================================
   ESC KEY
===================================================== */

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        modal.classList.remove("show");

    }

});
function addLecture() {
    const lectureTitle = document.getElementById("lectureTitle").value;
    
    // ... كود الحفظ ...
    
    // ✅ استخدام نفس الدالة
    addNotification(" محاضرة جديدة", `تمت إضافة محاضرة "${lectureTitle}"`);
}