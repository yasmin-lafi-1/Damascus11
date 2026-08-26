/* ==========================================================================
   DAMASCUS BOOK FAIR - UNIFIED MASTER DARK MODE CONTROLLER
   معرض الكتاب الدمشقي - معالج التبديل بين الوضع الفاتح والداكن
   ========================================================================== */

(function () {
    'use strict';

    // 1. تطبيق الوضع فوراً لمنع الوميض قبل اكتمال الـ DOM
    function getStoredTheme() {
        return localStorage.getItem("theme") || "light";
    }

    function applyThemeDirect(isDark) {
        if (isDark) {
            document.documentElement.classList.add("dark-mode");
            if (document.body) document.body.classList.add("dark-mode");
        } else {
            document.documentElement.classList.remove("dark-mode");
            if (document.body) document.body.classList.remove("dark-mode");
        }
    }

    // تطبيق فوري
    applyThemeDirect(getStoredTheme() === "dark");

    // 2. عند اكتمال تحميل الصفحة
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initDarkMode);
    } else {
        initDarkMode();
    }

    function initDarkMode() {
        const isDark = getStoredTheme() === "dark";
        applyTheme(isDark);

        // ربط الزر لمرة واحدة فقط
        const themeToggle = document.getElementById("theme-toggle");
        if (themeToggle && !themeToggle.dataset.themeBound) {
            themeToggle.dataset.themeBound = "true";
            themeToggle.addEventListener("click", function (e) {
                e.preventDefault();
                e.stopPropagation();
                
                const isCurrentlyDark = document.documentElement.classList.contains("dark-mode") || 
                                       document.body.classList.contains("dark-mode");
                const newDarkState = !isCurrentlyDark;
                
                applyTheme(newDarkState);
                localStorage.setItem("theme", newDarkState ? "dark" : "light");
            });
        }
    }

    function applyTheme(isDark) {
        applyThemeDirect(isDark);
        updateToggleButton(isDark);
    }

    function updateToggleButton(isDark) {
        const themeToggle = document.getElementById("theme-toggle");
        if (!themeToggle) return;

        const icon = themeToggle.querySelector("i");
        const span = themeToggle.querySelector("span");
        const currentLang = localStorage.getItem("selectedLanguage") || "ar";

        if (isDark) {
            if (icon) icon.className = "fa-solid fa-sun";
            if (span) {
                if (currentLang === "en") span.textContent = "Light";
                else if (currentLang === "tr") span.textContent = "Açık";
                else span.textContent = "فاتح";
            }
        } else {
            if (icon) icon.className = "fa-solid fa-moon";
            if (span) {
                if (currentLang === "en") span.textContent = "Dark";
                else if (currentLang === "tr") span.textContent = "Koyu";
                else span.textContent = "داكن";
            }
        }
    }

    // إتاحة الدوال في النطاق العام للتكامل
    window.toggleSiteTheme = function() {
        const isCurrentlyDark = document.documentElement.classList.contains("dark-mode");
        const newDark = !isCurrentlyDark;
        applyTheme(newDark);
        localStorage.setItem("theme", newDark ? "dark" : "light");
    };
    window.applySiteTheme = applyTheme;
    window.updateSiteThemeButton = updateToggleButton;
})();