const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());


// إنشاء رقم حجز
function generateBookingNumber() {

    const randomNumber =
        Math.floor(1000 + Math.random() * 9000);

    return `DMF-2026-${randomNumber}`;
}


// استقبال الحجز
app.post("/api/book-ticket", async (req, res) => {

    try {

        const {
            fullName,
            phone,
            email,
            visitDate,
            ticketCount,
            ticketType
        } = req.body;


        // التأكد من البيانات
        if (
            !fullName ||
            !phone ||
            !email ||
            !visitDate ||
            !ticketCount ||
            !ticketType
        ) {

            return res.status(400).json({
                success: false,
                message: "جميع البيانات مطلوبة."
            });

        }


        // إنشاء رقم الحجز
        const bookingNumber =
            generateBookingNumber();


        console.log("===== حجز جديد =====");

        console.log("رقم الحجز:", bookingNumber);
        console.log("الاسم:", fullName);
        console.log("الهاتف:", phone);
        console.log("البريد:", email);
        console.log("التاريخ:", visitDate);
        console.log("عدد التذاكر:", ticketCount);
        console.log("نوع التذكرة:", ticketType);


        /*
         * هنا سنضع كود WhatsApp API
         * لإرسال رسالة التأكيد
         */


        res.json({
            success: true,
            bookingNumber: bookingNumber
        });


    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: "حدث خطأ في الخادم."
        });

    }

});


app.listen(3000, () => {

    console.log(
        "Server running on http://localhost:3000"
    );

});