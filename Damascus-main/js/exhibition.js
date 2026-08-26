/* =====================================================
   EXPLORE PAGE
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const cards = document.querySelectorAll(".explore-card");

    cards.forEach((card, index) => {

        card.style.opacity = "0";
        card.style.transform += " translateY(20px)";

        setTimeout(() => {

            card.style.transition =
                "opacity 0.7s ease, transform 0.7s ease";

            card.style.opacity = "1";

            card.style.transform =
                card.classList.contains("card-top") ||
                card.classList.contains("card-bottom")
                    ? "translateX(-50%) translateY(0)"
                    : "translateY(0)";

        }, 150 + (index * 100));

    });

});