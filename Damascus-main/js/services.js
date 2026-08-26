/* =========================================================
   خدمات الزوار - معرض الكتاب الدمشقي
   JavaScript كامل
========================================================= */


/* =========================================================
   1. DATA
   جميع بيانات الخدمات موجودة هنا
========================================================= */

function isServicesEnglish() {
    return (localStorage.getItem("selectedLanguage") || "ar") === "en";
}

const places = [

    /* =========================
       المطاعم
    ========================= */

    {
        id: 1,
        name: "مطعم الياسمين",
        name_en: "Al-Yasmeen Restaurant",
        category: "restaurant",
        description: "مطعم يقدم المأكولات السورية والعربية",
        desc_en: "Traditional Syrian and Arabic specialty cuisine",
        address: "بالقرب من المدخل الرئيسي للمعرض",
        address_en: "Near the Fair's Main Entrance",
        distance: "120 م",
        distance_en: "120 m",
        image: "images/services/restaurant-1.jpg",
        lat: 33.5204,
        lng: 36.2928,
        icon: "fa-utensils",
        color: "#ed801d"
    },

    {
        id: 2,
        name: "مطعم الشام",
        name_en: "Al-Sham Restaurant",
        category: "restaurant",
        description: "وجبات سورية وشرقية ومشروبات",
        desc_en: "Authentic Levantine meals, grills, and drinks",
        address: "الجهة الغربية من المعرض",
        address_en: "West Wing of the Fairgrounds",
        distance: "150 م",
        distance_en: "150 m",
        image: "images/services/restaurant-2.jpg",
        lat: 33.5197,
        lng: 36.2948,
        icon: "fa-utensils",
        color: "#ed801d"
    },


    /* =========================
       المقاهي
    ========================= */

    {
        id: 3,
        name: "مقهى الكتاب",
        name_en: "The Book Café",
        category: "cafe",
        description: "مشروبات ساخنة وباردة وحلويات",
        desc_en: "Artisanal hot and cold coffee, tea, and pastries",
        address: "بالقرب من القاعة الوسطى",
        address_en: "Adjacent to Central Hall",
        distance: "85 م",
        distance_en: "85 m",
        image: "images/services/cafe-1.jpg",
        lat: 33.5211,
        lng: 36.2940,
        icon: "fa-mug-hot",
        color: "#805b32"
    },

    {
        id: 4,
        name: "مقهى الياسمين",
        name_en: "Jasmine Café",
        category: "cafe",
        description: "جلسات هادئة ومشروبات متنوعة",
        desc_en: "Peaceful seating and signature refreshments",
        address: "الجهة الشمالية من المعرض",
        address_en: "North Promenade",
        distance: "180 م",
        distance_en: "180 m",
        image: "images/services/cafe-2.jpg",
        lat: 33.5220,
        lng: 36.2955,
        icon: "fa-mug-hot",
        color: "#805b32"
    },


    /* =========================
       الفنادق
    ========================= */

    {
        id: 5,
        name: "فندق الشام",
        name_en: "Cham Palace Hotel",
        category: "hotel",
        description: "فندق قريب من موقع المعرض",
        desc_en: "5-star luxury hotel near exhibition grounds",
        address: "شارع بغداد - دمشق",
        address_en: "Baghdad Street, Damascus",
        distance: "1.2 كم",
        distance_en: "1.2 km",
        image: "images/services/hotel-1.jpg",
        lat: 33.5250,
        lng: 36.2905,
        icon: "fa-bed",
        color: "#1766ad"
    },

    {
        id: 6,
        name: "فندق داما روز",
        name_en: "Dama Rose Hotel",
        category: "hotel",
        description: "إقامة مريحة وخدمات متكاملة",
        desc_en: "Deluxe accommodation with comprehensive amenities",
        address: "شارع الميسات - دمشق",
        address_en: "Maysat Boulevard, Damascus",
        distance: "2.1 كم",
        distance_en: "2.1 km",
        image: "images/services/hotel-2.jpg",
        lat: 33.5170,
        lng: 36.2860,
        icon: "fa-bed",
        color: "#1766ad"
    },

    {
        id: 7,
        name: "فندق بيت الملوك",
        name_en: "Beit Al-Muluk Hotel",
        category: "hotel",
        description: "غرف مريحة وخدمات مناسبة للزوار",
        desc_en: "Boutique heritage lodging tailored for visitors",
        address: "بالقرب من موقع المعرض",
        address_en: "Fairground Quarter, Damascus",
        distance: "2.8 كم",
        distance_en: "2.8 km",
        image: "images/hotel-3.jpg",
        lat: 33.5240,
        lng: 36.3000,
        icon: "fa-bed",
        color: "#1766ad"
    },


    /* =========================
       أماكن الاستراحة
    ========================= */

    {
        id: 8,
        name: "منطقة الاستراحة الرئيسية",
        name_en: "Main Visitor Lounge",
        category: "rest",
        description: "منطقة مخصصة لراحة الزوار",
        desc_en: "Dedicated quiet zone for visitor relaxation",
        address: "وسط منطقة المعرض",
        address_en: "Central Fair Plaza",
        distance: "200 م",
        distance_en: "200 m",
        image: "images/rest-1.jpg",
        lat: 33.5202,
        lng: 36.2960,
        icon: "fa-couch",
        color: "#319342"
    },

    {
        id: 9,
        name: "استراحة العائلات",
        name_en: "Family Rest Lounge",
        category: "rest",
        description: "جلسات مريحة مناسبة للعائلات",
        desc_en: "Comfortable shaded family seating area",
        address: "بالقرب من منطقة الخدمات",
        address_en: "Near Service Hub Area",
        distance: "250 م",
        distance_en: "250 m",
        image: "images/rest-2.jpg",
        lat: 33.5215,
        lng: 36.2970,
        icon: "fa-people-group",
        color: "#319342"
    },


    /* =========================
       مواقف السيارات
    ========================= */

    {
        id: 10,
        name: "موقف السيارات A",
        name_en: "Parking Area A",
        category: "parking",
        description: "موقف سيارات للزوار",
        desc_en: "Secure visitor vehicle parking",
        address: "المدخل الشرقي للمعرض",
        address_en: "East Fairground Gate",
        distance: "300 م",
        distance_en: "300 m",
        image: "images/parking-1.jpg",
        lat: 33.5230,
        lng: 36.2985,
        icon: "fa-square-parking",
        color: "#6338a8"
    },

    {
        id: 11,
        name: "موقف السيارات B",
        name_en: "Parking Area B",
        category: "parking",
        description: "موقف سيارات واسع للزوار",
        desc_en: "Spacious multi-lane visitor parking",
        address: "المدخل الغربي للمعرض",
        address_en: "West Fairground Gate",
        distance: "450 م",
        distance_en: "450 m",
        image: "images/parking-2.jpg",
        lat: 33.5180,
        lng: 36.2890,
        icon: "fa-square-parking",
        color: "#6338a8"
    },


    /* =========================
       المعلومات
    ========================= */

    {
        id: 12,
        name: "مكتب الاستعلامات",
        name_en: "Information Desk",
        category: "info",
        description: "معلومات ومساعدة للزوار",
        desc_en: "Visitor assistance, maps, and inquiries",
        address: "المدخل الرئيسي للمعرض",
        address_en: "Main Entrance Foyer",
        distance: "50 م",
        distance_en: "50 m",
        image: "images/info.jpg",
        lat: 33.5208,
        lng: 36.2932,
        icon: "fa-circle-info",
        color: "#e5332a"
    }

];


/* =========================================================
   2. إعداد الخريطة
========================================================= */

const map = L.map("map", {

    zoomControl: true,

    scrollWheelZoom: true

}).setView(

    [33.5208, 36.2932],

    16

);


/* =========================================================
   3. OpenStreetMap
========================================================= */

L.tileLayer(

    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",

    {

        maxZoom: 19,

        attribution:
            '&copy; OpenStreetMap contributors'

    }

).addTo(map);


/* =========================================================
   4. تخزين العلامات
========================================================= */

const markers = {};


/* =========================================================
   5. إنشاء Marker مخصص
========================================================= */

function createCustomIcon(place) {

    return L.divIcon({

        className: "custom-map-icon",

        html: `
            <div
                class="marker-pin"
                style="
                    background: ${place.color};
                    box-shadow: 0 0 12px ${place.color}88;
                "
            >
                <i class="fa-solid ${place.icon}"></i>
            </div>
        `,

        iconSize: [36, 36],
        iconAnchor: [18, 36],
        popupAnchor: [0, -36]

    });

}

function createMarker(place) {

    const marker = L.marker(

        [place.lat, place.lng],

        {
            icon: createCustomIcon(place)
        }

    );

    const isEn = isServicesEnglish();
    const pName = isEn ? (place.name_en || place.name) : place.name;
    const pDesc = isEn ? (place.desc_en || place.description) : place.description;
    const pAddr = isEn ? (place.address_en || place.address) : place.address;
    const pDist = isEn ? (place.distance_en || place.distance) : place.distance;


    marker.bindPopup(`

        <div class="map-popup">

            <div class="popup-title">
                ${pName}
            </div>

            <div class="popup-info">

                <strong>
                    ${pDesc}
                </strong>

                <br>

                <span>
                    <i class="fa-solid fa-location-dot"></i>
                    ${pAddr}
                </span>

                <br>

                <span>
                    <i class="fa-solid fa-route"></i>
                    ${pDist}
                </span>

            </div>

        </div>

    `);


    marker.addTo(map);


    markers[place.id] = marker;

}


/* =========================================================
   6. إنشاء جميع العلامات
========================================================= */

places.forEach(place => {

    createMarker(place);

});


/* =========================================================
   7. إنشاء عنصر المكان في القائمة
========================================================= */

function createPlaceItem(place) {

    const isEn = isServicesEnglish();
    const pName = isEn ? (place.name_en || place.name) : place.name;
    const pDesc = isEn ? (place.desc_en || place.description) : place.description;
    const pAddr = isEn ? (place.address_en || place.address) : place.address;
    const pDist = isEn ? (place.distance_en || place.distance) : place.distance;

    return `

        <div
            class="place-item"
            data-id="${place.id}"
            onclick="focusPlace(${place.id})"
        >

            <div class="place-image">

                <img
                    src="${place.image}"
                    alt="${pName}"
                    onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
                >

                <span class="image-fallback">

                    <i class="fa-solid ${place.icon}"></i>

                </span>

            </div>


            <div class="place-details">

                <h3>
                    ${pName}
                </h3>

                <p>
                    ${pDesc}
                </p>

                <p>

                    <i class="fa-solid fa-location-dot"></i>

                    ${pAddr}

                </p>

            </div>


            <div class="place-distance">

                ${pDist}

                <br>

                <i class="fa-solid fa-location-arrow"></i>

            </div>

        </div>

    `;

}


/* =========================================================
   8. عرض المطاعم والمقاهي
========================================================= */

function renderRestaurants() {

    const restaurantList =
        document.getElementById("restaurantList");


    if (!restaurantList) return;


    restaurantList.innerHTML = "";


    const restaurants = places.filter(place =>

        place.category === "restaurant" ||

        place.category === "cafe"

    );


    restaurants.forEach(place => {

        restaurantList.innerHTML +=
            createPlaceItem(place);

    });

}


renderRestaurants();


/* =========================================================
   9. عرض الفنادق
========================================================= */

function renderHotels() {

    const hotelList =
        document.getElementById("hotelList");


    if (!hotelList) return;


    hotelList.innerHTML = "";


    const hotels = places.filter(place =>

        place.category === "hotel"

    );


    hotels.forEach(place => {

        hotelList.innerHTML +=
            createPlaceItem(place);

    });

}


renderHotels();


/* =========================================================
   10. عرض أماكن الاستراحة
========================================================= */

function renderRestPlaces() {

    const restPlaces =
        places.filter(place =>

            place.category === "rest"

        );


    const container =
        document.querySelector(".green-card");


    if (!container) return;


    let list =
        container.querySelector(".places-list");


    if (!list) {

        list =
            document.createElement("div");

        list.className =
            "places-list";

        container.appendChild(list);

    }


    list.innerHTML = "";


    restPlaces.forEach(place => {

        list.innerHTML +=
            createPlaceItem(place);

    });

}


renderRestPlaces();


/* =========================================================
   11. عرض مواقف السيارات
========================================================= */

function renderParking() {

    const parkingPlaces =
        places.filter(place =>

            place.category === "parking"

        );


    const container =
        document.querySelector(".purple-card");


    if (!container) return;


    let list =
        container.querySelector(".places-list");


    if (!list) {

        list =
            document.createElement("div");

        list.className =
            "places-list";

        container.appendChild(list);

    }


    list.innerHTML = "";


    parkingPlaces.forEach(place => {

        list.innerHTML +=
            createPlaceItem(place);

    });

}


renderParking();


/* =========================================================
   12. عرض مكتب المعلومات
========================================================= */

function renderInformation() {

    const infoPlaces =
        places.filter(place =>

            place.category === "info"

        );


    infoPlaces.forEach(place => {

        createMarker(place);

    });

}


 /*
    ملاحظة:
    لا نستدعي renderInformation هنا
    لأن marker الخاص بالمعلومات
    تم إنشاؤه مسبقاً في places.forEach.
 */


/* =========================================================
   13. الانتقال إلى مكان معين
========================================================= */

function focusPlace(id) {

    const place =
        places.find(item =>

            item.id === id

        );


    if (!place) return;


    map.flyTo(

        [place.lat, place.lng],

        17,

        {

            duration: 1.2

        }

    );


    if (markers[id]) {

        setTimeout(() => {

            markers[id].openPopup();

        }, 700);

    }


    highlightPlace(id);

}


/* =========================================================
   14. تمييز المكان المحدد
========================================================= */

function highlightPlace(id) {

    document
        .querySelectorAll(".place-item")
        .forEach(item => {

            item.classList.remove(
                "active-place"
            );

        });


    document
        .querySelectorAll(
            `.place-item[data-id="${id}"]`
        )
        .forEach(item => {

            item.classList.add(
                "active-place"
            );

        });

}


/* =========================================================
   15. فلترة حسب الفئة
========================================================= */

function filterCategory(category) {

    const categoryPlaces =
        places.filter(place =>

            place.category === category

        );


    if (!categoryPlaces.length) {

        return;

    }


    /* إظهار العلامات المطلوبة فقط */

    places.forEach(place => {

        if (markers[place.id]) {

            map.removeLayer(
                markers[place.id]
            );

        }

    });


    categoryPlaces.forEach(place => {

        if (markers[place.id]) {

            markers[place.id].addTo(map);

        }

    });


    /* تكبير الخريطة على الأماكن */

    const bounds =
        L.latLngBounds(

            categoryPlaces.map(place => [

                place.lat,

                place.lng

            ])

        );


    map.fitBounds(

        bounds,

        {

            padding: [60, 60],

            maxZoom: 16

        }

    );


    /* تمييز أول عنصر */

    if (categoryPlaces.length === 1) {

        focusPlace(
            categoryPlaces[0].id
        );

    }

}


/* =========================================================
   16. إظهار جميع الأماكن
========================================================= */

function showAllPlaces() {

    places.forEach(place => {

        if (markers[place.id]) {

            markers[place.id].addTo(map);

        }

    });


    map.setView(

        [33.5205, 36.2940],

        15

    );

}


/* =========================================================
   17. البحث
========================================================= */

const searchInput =
    document.getElementById(
        "searchInput"
    );


if (searchInput) {

    searchInput.addEventListener(

        "input",

        function () {

            const value =
                this.value
                    .trim()
                    .toLowerCase();


            /* إذا كان البحث فارغاً */

            if (!value) {

                showAllPlaces();

                return;

            }


            const results =
                places.filter(place => {

                    return (

                        place.name
                            .toLowerCase()
                            .includes(value)

                        ||

                        place.description
                            .toLowerCase()
                            .includes(value)

                        ||

                        place.address
                            .toLowerCase()
                            .includes(value)

                        ||

                        place.category
                            .toLowerCase()
                            .includes(value)

                    );

                });


            /* إخفاء جميع العلامات */

            places.forEach(place => {

                if (markers[place.id]) {

                    map.removeLayer(
                        markers[place.id]
                    );

                }

            });


            /* إظهار النتائج */

            results.forEach(place => {

                markers[place.id]
                    .addTo(map);

            });


            /* إذا وجدنا نتائج */

            if (results.length > 0) {

                const bounds =
                    L.latLngBounds(

                        results.map(place => [

                            place.lat,

                            place.lng

                        ])

                    );


                map.fitBounds(

                    bounds,

                    {

                        padding: [50, 50],

                        maxZoom: 17

                    }

                );

            }

        }

    );

}


/* =========================================================
   18. فتح وإغلاق البطاقات
========================================================= */

document
    .querySelectorAll(".side-card")
    .forEach(card => {

        const header =
            card.querySelector(
                ".side-card-header"
            );


        if (!header) return;


        header.addEventListener(
            "click",
            function () {

                card.classList.toggle(
                    "collapsed"
                );


                const icon =
                    header.querySelector(
                        ".fa-chevron-down, .fa-chevron-up"
                    );


                if (!icon) return;


                if (
                    card.classList.contains(
                        "collapsed"
                    )
                ) {

                    icon.classList.remove(
                        "fa-chevron-up"
                    );

                    icon.classList.add(
                        "fa-chevron-down"
                    );

                } else {

                    icon.classList.remove(
                        "fa-chevron-down"
                    );

                    icon.classList.add(
                        "fa-chevron-up"
                    );

                }

            }
        );

    });


/* =========================================================
   19. تحديث حجم الخريطة
   مهم عند تغيير حجم الشاشة
========================================================= */

window.addEventListener(

    "resize",

    function () {

        setTimeout(() => {

            map.invalidateSize();

        }, 200);

    }

);


/* =========================================================
   20. التأكد من تحميل الخريطة
========================================================= */

window.addEventListener(

    "load",

    function () {

        setTimeout(() => {

            map.invalidateSize();

        }, 300);

    }

);


/* =========================================================
   21. زر عرض التفاصيل
========================================================= */

window.filterCategory =
    filterCategory;


/* =========================================================
   22. زر إظهار جميع الأماكن
========================================================= */

window.showAllPlaces =
    showAllPlaces;


/* =========================================================
   23. الانتقال إلى المكان
========================================================= */

window.focusPlace =
    focusPlace;


/* =========================================================
   24. الاستماع لتغيير اللغة
========================================================= */

window.addEventListener("siteLanguageChanged", () => {
    renderRestaurants();
    renderHotels();
    renderRestPlaces();
    if (typeof renderParkingPlaces === "function") {
        renderParkingPlaces();
    }
    places.forEach(place => {
        if (markers[place.id]) {
            const isEn = isServicesEnglish();
            const pName = isEn ? (place.name_en || place.name) : place.name;
            const pDesc = isEn ? (place.desc_en || place.description) : place.description;
            const pAddr = isEn ? (place.address_en || place.address) : place.address;
            const pDist = isEn ? (place.distance_en || place.distance) : place.distance;
            markers[place.id].setPopupContent(`
                <div class="map-popup">
                    <div class="popup-title">${pName}</div>
                    <div class="popup-info">
                        <strong>${pDesc}</strong><br>
                        <span><i class="fa-solid fa-location-dot"></i> ${pAddr}</span><br>
                        <span><i class="fa-solid fa-route"></i> ${pDist}</span>
                    </div>
                </div>
            `);
        }
    });
});

/* =========================================================
   END
========================================================= */