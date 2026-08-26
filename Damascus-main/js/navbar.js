/* ==========================================================================
   DAMASCUS BOOK FAIR - UNIFIED NAVBAR JAVASCRIPT
   معرض الكتاب الدمشقي - معالج شريط التنقل الموحد
   ========================================================================== */

(function () {
    'use strict';

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initNavbar);
    } else {
        initNavbar();
    }

    function initNavbar() {
        initActiveLinks();
        initThemeToggle();
        initLanguageSelector();
        initMobileMenu();
        initNotificationsBadge();
    }

    /* =====================================================
       1. تمييز الرابط النشط تلقائياً
       ===================================================== */
    function initActiveLinks() {
        const pathSegments = window.location.pathname.split("/").filter(Boolean);
        const rawPage = pathSegments.pop() || "index.html";
        const currentPage = rawPage.includes(".html") ? rawPage : "index.html";

        // الروابط في الشريط
        const navPills = document.querySelectorAll(".top-header .nav-btn-pill");
        navPills.forEach(pill => {
            pill.classList.remove("active");
            const href = pill.getAttribute("href");
            if (href) {
                const targetPage = href.split("/").pop() || "index.html";
                if (targetPage === currentPage) {
                    pill.classList.add("active");
                }
            }
        });

        // الروابط في قائمة الجوال
        const mobileItems = document.querySelectorAll(".mobile-nav-drawer .mobile-nav-item");
        mobileItems.forEach(item => {
            item.classList.remove("active");
            const href = item.getAttribute("href");
            if (href) {
                const targetPage = href.split("/").pop() || "index.html";
                if (targetPage === currentPage) {
                    item.classList.add("active");
                }
            }
        });
    }

    /* =====================================================
       2. معالج الوضع الداكن الموحد
       ===================================================== */
    function initThemeToggle() {
        if (typeof window.updateSiteThemeButton === "function") {
            const isDark = (localStorage.getItem("theme") || "light") === "dark";
            window.updateSiteThemeButton(isDark);
        }
    }

    /* =====================================================
       3. قائمة اللغات المنسدلة
       ===================================================== */
    function initLanguageSelector() {
        if (typeof window.initSiteLanguageSelector === "function") {
            window.initSiteLanguageSelector();
        }
    }

    /* =====================================================
       4. القائمة الجانبية للجوال
       ===================================================== */
    function initMobileMenu() {
        const mobileBtn = document.getElementById("mobileMenuBtn");
        const mobileDrawer = document.getElementById("mobileNavDrawer");

        if (!mobileBtn || !mobileDrawer) return;

        // إزالة مستمعين قدامى لتجنب التكرار
        mobileBtn.onclick = function (e) {
            e.preventDefault();
            e.stopPropagation();
            const isOpen = mobileDrawer.classList.toggle("show");
            const icon = mobileBtn.querySelector("i");
            if (icon) {
                icon.className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
            }
        };

        // إغلاق القائمة عند النقر على أي رابط بداخلها
        const drawerLinks = mobileDrawer.querySelectorAll("a");
        drawerLinks.forEach(link => {
            link.addEventListener("click", function () {
                mobileDrawer.classList.remove("show");
                const icon = mobileBtn.querySelector("i");
                if (icon) icon.className = "fa-solid fa-bars";
            });
        });

        // إغلاق عند النقر في الخارج
        document.addEventListener("click", function (e) {
            if (mobileDrawer.classList.contains("show") && !mobileDrawer.contains(e.target) && !mobileBtn.contains(e.target)) {
                mobileDrawer.classList.remove("show");
                const icon = mobileBtn.querySelector("i");
                if (icon) icon.className = "fa-solid fa-bars";
            }
        });
    }

    /* =====================================================
       5. تحديث عداد الإشعارات
       ===================================================== */
    function initNotificationsBadge() {
        const badge = document.getElementById("notificationCount");
        if (!badge) return;

        try {
            const notifs = JSON.parse(localStorage.getItem("notifications") || "[]");
            const unread = Array.isArray(notifs) ? notifs.filter(n => !n.read).length : 0;
            badge.textContent = unread;
            if (unread > 0) {
                badge.style.display = "inline-flex";
            } else {
                badge.style.display = "none";
            }
        } catch (err) {
            badge.style.display = "none";
        }
    }

})();
