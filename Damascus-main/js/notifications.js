/* ============================================
   نظام الإشعارات - نسخة محسّنة
   ============================================ */

(function() {
    'use strict';
    
    const STORAGE_KEY = "notifications";
    
    console.log("🔔 نظام الإشعارات بدأ التحميل...");

    // ===== جلب الإشعارات =====
    function getNotifications() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        } catch (e) {
            console.error("❌ خطأ في قراءة الإشعارات:", e);
            return [];
        }
    }

    // ===== حفظ الإشعارات =====
    function saveNotifications(notifications) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(notifications));
            console.log("✅ تم حفظ الإشعارات. العدد:", notifications.length);
        } catch (e) {
            console.error("❌ خطأ في حفظ الإشعارات:", e);
        }
    }

    // ===== تحديث العداد =====
    window.updateNotificationBadge = function() {
        const badge = document.getElementById("notificationCount");
        if (!badge) {
            console.warn("⚠️ لم يتم العثور على عنصر notificationCount");
            return;
        }

        const notifications = getNotifications();
        const unreadCount = notifications.filter(n => !n.read).length;

        badge.textContent = unreadCount;
        
        if (unreadCount > 0) {
            badge.classList.remove("hidden");
            badge.style.display = "flex";
        } else {
            badge.classList.add("hidden");
            badge.style.display = "none";
        }
        
        console.log("📊 العداد:", unreadCount);
    };

    // ===== دالة إضافة إشعار =====
    window.addNotification = function(title, message) {
        console.log("📩 محاولة إضافة إشعار:", title);
        
        if (!title || !message) {
            console.error("❌ العنوان والرسالة مطلوبان!");
            return false;
        }

        const notifications = getNotifications();
        
        const newNotification = {
            id: Date.now(),
            title: String(title),
            message: String(message),
            date: new Date().toLocaleString("ar-SY"),
            read: false
        };

        notifications.unshift(newNotification);
        saveNotifications(notifications);
        
        // تحديث العداد إذا كانت الدالة متاحة
        if (typeof window.updateNotificationBadge === "function") {
            window.updateNotificationBadge();
        }
        
        console.log("✅ تمت إضافة الإشعار بنجاح!");
        console.log("📦 إجمالي الإشعارات:", notifications.length);
        
        return true;
    };

    // ===== اختبار عند التحميل =====
    console.log("✅ نظام الإشعارات جاهز!");
    console.log(" الدوال المتاحة:");
    console.log("   - addNotification(title, message)");
    console.log("   - updateNotificationBadge()");

    // ===== تشغيل عند تحميل الصفحة =====
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", function() {
            console.log(" تم تحميل الصفحة");
            window.updateNotificationBadge();
        });
    } else {
        window.updateNotificationBadge();
    }

    // ===== تحديث عند العودة للصفحة =====
    window.addEventListener("focus", function() {
        console.log("🔄 الصفحة نشطة - تحديث العداد");
        window.updateNotificationBadge();
    });
})();