document
    .getElementById("bookingForm")
    .addEventListener("submit", function (event) {

        event.preventDefault();

        const isEn = (localStorage.getItem("selectedLanguage") || "ar") === "en";

        const fullName = document.getElementById("fullName").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const email = document.getElementById("email").value.trim();
        const visitDate = document.getElementById("visitDate").value;
        const ticketCount = document.getElementById("ticketCount").value;
        const ticketType = document.getElementById("ticketType").value;

        const message = document.getElementById("message");
        const confirmBtn = document.getElementById("confirmBtn");

        const whatsappNumber = "05388698414";

        message.className = "message";
        message.textContent = "";

        if (
            !fullName ||
            !phone ||
            !email ||
            !visitDate ||
            !ticketCount ||
            !ticketType
        ) {
            message.className = "message error";
            message.textContent = isEn ? "Please fill in all booking details." : "يرجى تعبئة جميع معلومات الحجز.";
            return;
        }

        confirmBtn.disabled = true;
        confirmBtn.textContent = isEn ? "Preparing booking..." : "جاري تجهيز الحجز...";

        const bookingNumber = "DM-" + Date.now().toString().slice(-6);

        const whatsappMessage = isEn ? `
📚 *New Booking - Damascus Book Fair*

🎫 *Booking No:* ${bookingNumber}
👤 *Full Name:* ${fullName}
📱 *Phone:* ${phone}
📧 *Email:* ${email}
📅 *Visit Date:* ${visitDate}
🎟️ *Tickets:* ${ticketCount}
🏷️ *Ticket Type:* ${ticketType}

Thank you! 🌷
        `.trim() : `
📚 *حجز جديد - معرض الكتاب الدمشقي*

🎫 *رقم الحجز:* ${bookingNumber}
👤 *الاسم:* ${fullName}
📱 *رقم الهاتف:* ${phone}
📧 *البريد الإلكتروني:* ${email}
📅 *تاريخ الزيارة:* ${visitDate}
🎟️ *عدد التذاكر:* ${ticketCount}
🏷️ *نوع التذكرة:* ${ticketType}

شكراً لكم 🌷
        `.trim();

        const encodedMessage = encodeURIComponent(whatsappMessage);
        const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

        window.open(whatsappURL, "_blank");

        message.className = "message success";
        message.innerHTML = isEn ? `
            ✓ Your booking has been prepared successfully<br>
            Booking Reference: <strong>${bookingNumber}</strong><br>
            <small>WhatsApp opened to transmit your booking details.</small>
        ` : `
            ✓ تم تجهيز حجزك بنجاح<br>
            رقم الحجز: <strong>${bookingNumber}</strong><br>
            <small>تم فتح واتساب لإرسال تفاصيل الحجز.</small>
        `;

        document.getElementById("bookingForm").reset();

        confirmBtn.disabled = false;
        confirmBtn.textContent = isEn ? "✓ Confirm Ticket Booking" : "✓ تأكيد حجز التذكرة";
    });