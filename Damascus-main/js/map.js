/* ========================================
   خريطة سوريا التفاعلية
   معرض الكتاب الدمشقي
======================================== */


/* ========================================
   1. إنشاء الخريطة
======================================== */

const map = L.map("syria-map", {

    zoomControl: true,

    scrollWheelZoom: true,

    doubleClickZoom: true,

    dragging: true,

    touchZoom: true

});


/* ========================================
   2. خريطة الشوارع الحقيقية
   OpenStreetMap
======================================== */

L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
        maxZoom: 18,

        attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }
).addTo(map);


/* ========================================
   3. موقع سوريا الابتدائي
======================================== */

map.setView(
    [35.0, 38.5],
    6
);


/* ========================================
   4. ألوان المحافظات
======================================== */

const governorateColors = {

    "دمشق": "#d4a72c",

    "ريف دمشق": "#c98f3d",

    "حلب": "#8fae7b",

    "حمص": "#6fa6a6",

    "حماة": "#d89b68",

    "اللاذقية": "#7d9fc2",

    "طرطوس": "#9b83b5",

    "إدلب": "#91ad6f",

    "الرقة": "#c7a65c",

    "دير الزور": "#b88957",

    "الحسكة": "#9b9d61",

    "درعا": "#b57c7c",

    "السويداء": "#a87d96",

    "القنيطرة": "#7f9d9d"
};


/* ========================================
   5. المحافظة المختارة
======================================== */

let selectedLayer = null;


/* ========================================
   6. الشكل الأساسي للمحافظة
======================================== */

function getGovernorateStyle(feature) {

    const name =
        feature.properties.adm1_ar ||
        feature.properties.ADM1_AR ||
        "محافظة";

    return {

        color: "#ffffff",

        weight: 2,

        opacity: 1,

        fillColor:
            governorateColors[name] || "#c9b98a",

        fillOpacity: 0.72

    };
}


/* ========================================
   7. الشكل عند التحديد
======================================== */

function selectedStyle(layer) {

    layer.setStyle({

        weight: 4,

        color: "#6e4d0c",

        fillOpacity: 0.95

    });

}


/* ========================================
   8. إعادة الشكل الطبيعي
======================================== */

function resetSelectedLayer() {

    if (selectedLayer) {

        geojsonLayer.resetStyle(selectedLayer);

        selectedLayer = null;
    }
}


const governorateEnglishNames = {
    "دمشق": "Damascus",
    "ريف دمشق": "Rural Damascus",
    "حلب": "Aleppo",
    "حمص": "Homs",
    "حماة": "Hama",
    "اللاذقية": "Latakia",
    "طرطوس": "Tartus",
    "إدلب": "Idlib",
    "الرقة": "Ar-Raqqa",
    "دير الزور": "Deir ez-Zor",
    "الحسكة": "Al-Hasakah",
    "درعا": "Daraa",
    "السويداء": "As-Suwayda",
    "القنيطرة": "Quneitra"
};

function isMapEnglish() {
    return (localStorage.getItem("selectedLanguage") || "ar") === "en";
}

function getGovName(arabicName) {
    return isMapEnglish() ? (governorateEnglishNames[arabicName] || arabicName) : arabicName;
}

let currentSelectedGovName = null;

/* ========================================
   9. التعامل مع كل محافظة
======================================== */

function onEachGovernorate(feature, layer) {

    const arabicName =
        feature.properties.adm1_ar ||
        feature.properties.ADM1_AR ||
        feature.properties.adm1 ||
        "محافظة سورية";


    /* ==============================
       عند مرور الماوس
    ============================== */

    layer.on({

        mouseover: function (event) {

            if (selectedLayer !== layer) {

                event.target.setStyle({

                    weight: 3,

                    color: "#6e4d0c",

                    fillOpacity: 0.9

                });
            }

            event.target.bringToFront();
        },


        mouseout: function (event) {

            if (selectedLayer !== layer) {

                geojsonLayer.resetStyle(event.target);
            }
        },


        /* ==============================
           عند الضغط
        ============================== */

        click: function (event) {

            resetSelectedLayer();

            selectedLayer = event.target;

            selectedStyle(event.target);


            /* تكبير الخريطة للمحافظة */

            map.fitBounds(
                event.target.getBounds(),
                {
                    padding: [30, 30],

                    maxZoom: 8
                }
            );


            /* تحديث المعلومات */

            currentSelectedGovName = arabicName;
            showGovernorateInfo(arabicName);


            /* Popup */
            const isEn = isMapEnglish();
            const displayName = getGovName(arabicName);
            const popupText = isEn 
                ? "Discover publishing houses, cultural events, and authors from this governorate participating in the fair."
                : "يمكنك استكشاف معلومات هذه المحافظة والفعاليات المرتبطة بها داخل المعرض.";
            const btnText = isEn ? "Explore Governorate" : "استكشف المحافظة";

            event.target
                .bindPopup(
                    `
                    <div dir="${isEn ? 'ltr' : 'rtl'}">

                        <h3 class="popup-title">
                            ${displayName}
                        </h3>

                        <p class="popup-text">
                            ${popupText}
                        </p>

                        <button
                            class="popup-button"
                            onclick="openGovernorate('${arabicName}')"
                        >
                            ${btnText}
                        </button>

                    </div>
                    `
                )
                .openPopup();
        }

    });


    /* Tooltip */

    layer.bindTooltip(
        () => `<strong>${getGovName(arabicName)}</strong>`,
        {
            direction: "top",
            sticky: true,
            opacity: 0.95
        }
    );

}


/* ========================================
   10. معلومات المحافظة
======================================== */

function showGovernorateInfo(name) {

    const title =
        document.getElementById("selected-governorate");

    const message =
        document.getElementById("selected-message");

    if (!title || !message) return;

    const isEn = isMapEnglish();
    const displayName = getGovName(name);

    title.textContent = displayName;

    message.textContent = isEn
        ? `${displayName} has been selected. You can explore publications, scheduled events, and authors representing this governorate.`
        : `تم اختيار ${name}. يمكنك لاحقًا إضافة دور النشر والفعاليات والمؤلفين والكتب الخاصة بهذه المحافظة.`;

}


/* ========================================
   11. زر استكشف المحافظة
======================================== */

function openGovernorate(name) {
    const isEn = isMapEnglish();
    const displayName = getGovName(name);
    alert(
        isEn ? `Opening information for ${displayName}` : `سيتم فتح معلومات محافظة ${name}`
    );

}

window.addEventListener("siteLanguageChanged", () => {
    if (currentSelectedGovName) {
        showGovernorateInfo(currentSelectedGovName);
    }
});


/* ========================================
   12. جلب الحدود الجغرافية الحقيقية
======================================== */

/*
   هذه ليست صورة.

   المصدر يحتوي على الحدود الجغرافية
   الحقيقية للمحافظات السورية بصيغة GeoJSON.

   البيانات تحتوي على 14 محافظة.
*/

const geoJsonUrl =
    "https://services8.arcgis.com/ULOknP0QwPHCdswE/ArcGIS/rest/services/syr_admin1/FeatureServer/2/query?where=1%3D1&outFields=*&returnGeometry=true&f=geojson";


/* ========================================
   13. تحميل الخريطة
======================================== */

let geojsonLayer;


/* ========================================
   14. جلب البيانات
======================================== */

fetch(geoJsonUrl)

    .then(function(response) {

        if (!response.ok) {

            throw new Error(
                "حدث خطأ أثناء تحميل حدود المحافظات"
            );

        }

        return response.json();

    })


    .then(function(data) {

        /* إنشاء طبقة GeoJSON */

        geojsonLayer = L.geoJSON(
            data,
            {

                style: getGovernorateStyle,

                onEachFeature:
                    onEachGovernorate

            }
        );


        /* إضافة المحافظات إلى الخريطة */

        geojsonLayer.addTo(map);


        /* ضبط الخريطة لتظهر سوريا كاملة */

        map.fitBounds(
            geojsonLayer.getBounds(),
            {
                padding: [20, 20]
            }
        );

    })


    .catch(function(error) {

        console.error(error);

        document.getElementById(
            "selected-message"
        ).textContent =
            "تعذر تحميل بيانات الخريطة. تأكدي من اتصال الإنترنت.";
    });


/* ========================================
   15. زر إعادة الخريطة
======================================== */

document
    .getElementById("reset-map")
    .addEventListener("click", function() {

        resetSelectedLayer();

        map.closePopup();

        document.getElementById(
            "selected-governorate"
        ).textContent =
            "اختر محافظة من الخريطة";


        document.getElementById(
            "selected-message"
        ).textContent =
            "اضغط على أي محافظة على الخريطة لعرض معلوماتها.";


        if (geojsonLayer) {

            map.fitBounds(
                geojsonLayer.getBounds(),
                {
                    padding: [20, 20]
                }
            );

        }

    });
   