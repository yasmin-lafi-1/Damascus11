/* =====================================================
   DARK MODE
===================================================== */

const darkModeButton =
    document.getElementById("darkModeToggle");


/* استرجاع الوضع المحفوظ */
const savedTheme =
    localStorage.getItem("theme");


if (savedTheme === "dark") {

    document.documentElement.classList.add("dark-mode");
    document.body.classList.add("dark-mode");

}


/* زر الوضع الداكن */

if (darkModeButton) {

    darkModeButton.addEventListener("click", function () {

        const isDark =
            document.documentElement.classList.toggle("dark-mode");

        document.body.classList.toggle(
            "dark-mode",
            isDark
        );


        localStorage.setItem(
            "theme",
            isDark ? "dark" : "light"
        );

    });

}