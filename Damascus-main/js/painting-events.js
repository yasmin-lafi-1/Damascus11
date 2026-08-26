/* =====================================================
   PAINTING EVENTS
   حفلات الرسم
===================================================== */


/* =====================================================
   MODAL ELEMENTS
===================================================== */

const modal = document.getElementById("eventModal");

const modalImage = document.getElementById("modalImage");

const modalTitle = document.getElementById("modalTitle");

const modalDescription =
    document.getElementById("modalDescription");

const modalClose =
    document.getElementById("modalClose");


function isPaintingEventsEnglish() {
    return (localStorage.getItem("selectedLanguage") || "ar") === "en";
}

/* =====================================================
   EVENT BUTTONS
===================================================== */

const eventButtons =
    document.querySelectorAll(".event-button");


eventButtons.forEach(button => {

    button.addEventListener("click", () => {
        const isEn = isPaintingEventsEnglish();

        const title = isEn 
            ? (button.dataset.titleEn || button.dataset.title) 
            : button.dataset.title;

        const image =
            button.dataset.image;

        const description = isEn 
            ? (button.dataset.descEn || button.dataset.description) 
            : button.dataset.description;


        modalTitle.textContent = title;

        modalImage.src = image;

        modalImage.alt = title;

        modalDescription.textContent =
            description;


        modal.classList.add("active");

        document.body.style.overflow = "hidden";

    });

});


/* =====================================================
   CLOSE MODAL
===================================================== */

function closeModal() {

    modal.classList.remove("active");

    document.body.style.overflow = "";

}


modalClose.addEventListener(
    "click",
    closeModal
);


/* =====================================================
   CLOSE WHEN CLICKING OUTSIDE
===================================================== */

modal.addEventListener("click", event => {

    if (event.target === modal) {

        closeModal();

    }

});


/* =====================================================
   CLOSE WITH ESCAPE
===================================================== */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeModal();

    }

});


/* =====================================================
   CARD REVEAL ANIMATION
===================================================== */

const cards =
    document.querySelectorAll(".event-card");


const observer =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";

                    entry.target.style.transform =
                        "translateY(0)";

                    observer.unobserve(
                        entry.target
                    );

                }

            });

        },

        {
            threshold: 0.12
        }

    );


cards.forEach(card => {

    card.style.opacity = "0";

    card.style.transform =
        "translateY(35px)";

    card.style.transition =
        "opacity .7s ease, transform .7s ease, box-shadow .45s ease";

    observer.observe(card);

});