function isParkingEnglish() {
    return (localStorage.getItem("selectedLanguage") || "ar") === "en";
}

/* =====================================================
   بيانات السيارات الموجودة في الكراج
===================================================== */

const parkingCars = [

    {
        plate: "دمشق 123456",
        plate_alt: ["123456", "DAM 123456", "34 ABC 123", "ABC 123"],
        car: "Toyota Corolla",
        garage: "الكراج الرئيسي",
        garage_en: "Main Fair Garage",
        floor: "الطابق 2",
        floor_en: "Floor 2",
        zone: "B",
        spot: "B-18"
    },

    {
        plate: "ريف دمشق 456789",
        plate_alt: ["456789", "RIF 456789", "06 XYZ 456", "XYZ 456"],
        car: "Hyundai Elantra",
        garage: "الكراج الرئيسي",
        garage_en: "Main Fair Garage",
        floor: "الطابق 1",
        floor_en: "Floor 1",
        zone: "A",
        spot: "A-03"
    },

    {
        plate: "حلب 789123",
        plate_alt: ["789123", "ALP 789123", "35 DEF 789", "DEF 789"],
        car: "Kia Sportage",
        garage: "الكراج الرئيسي",
        garage_en: "Main Fair Garage",
        floor: "الطابق 3",
        floor_en: "Floor 3",
        zone: "C",
        spot: "C-05"
    },

    {
        plate: "حمص 222333",
        plate_alt: ["222333", "HMS 222333", "01 QWE 222", "QWE 222"],
        car: "Mercedes C-Class",
        garage: "الكراج الرئيسي",
        garage_en: "Main Fair Garage",
        floor: "الطابق 2",
        floor_en: "Floor 2",
        zone: "A",
        spot: "A-04"
    }

];


/* =====================================================
   العناصر
===================================================== */

const plateInput = document.getElementById("plateInput");
const findCarBtn = document.getElementById("findCarBtn");
const carResult = document.getElementById("carResult");
const searchMessage = document.getElementById("searchMessage");
const carMarker = document.getElementById("carMarker");
const garageFloorTitle = document.getElementById("garageFloorTitle");
const directionBtn = document.getElementById("directionBtn");

/* =====================================================
   البحث عن السيارة
===================================================== */

if (findCarBtn) {
    findCarBtn.addEventListener("click", findCar);
}

if (plateInput) {
    plateInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            findCar();
        }
    });
}

function findCar() {
    if (!plateInput) return;

    const plate = plateInput.value.trim().toUpperCase();
    const isEn = isParkingEnglish();

    if (!plate) {
        if (searchMessage) {
            searchMessage.textContent = isEn 
                ? "Please enter your vehicle license plate." 
                : "يرجى إدخال رقم لوحة السيارة.";
            searchMessage.style.color = "#c0392b";
        }
        if (carResult) carResult.classList.add("hidden");
        if (carMarker) carMarker.classList.add("hidden");
        return;
    }

    const car = parkingCars.find(function (item) {
        if (item.plate.toUpperCase() === plate) return true;
        if (item.plate_alt && item.plate_alt.some(p => p.toUpperCase() === plate || plate.includes(p.toUpperCase()))) return true;
        return false;
    });

    if (car) {
        if (searchMessage) searchMessage.textContent = "";
        if (carResult) carResult.classList.remove("hidden");

        const carNameEl = document.getElementById("resultCarName");
        const garageEl = document.getElementById("resultGarage");
        const floorEl = document.getElementById("resultFloor");
        const zoneEl = document.getElementById("resultZone");
        const spotEl = document.getElementById("resultSpot");

        if (carNameEl) carNameEl.textContent = car.car;
        if (garageEl) garageEl.textContent = isEn ? car.garage_en : car.garage;
        if (floorEl) floorEl.textContent = isEn ? car.floor_en : car.floor;
        if (zoneEl) zoneEl.textContent = car.zone;
        if (spotEl) spotEl.textContent = car.spot;

        if (garageFloorTitle) {
            garageFloorTitle.textContent = isEn ? `Interactive Map - ${car.floor_en}` : `الخريطة التفاعلية - ${car.floor}`;
        }

        showCarOnMap(car);
    } else {
        if (searchMessage) {
            searchMessage.textContent = isEn
                ? "No vehicle found with this license plate. Try: 123456 or 456789."
                : "لم يتم العثور على سيارة بهذا الرقم. جرب: 123456 أو 456789.";
            searchMessage.style.color = "#c0392b";
        }
        if (carResult) carResult.classList.add("hidden");
        if (carMarker) carMarker.classList.add("hidden");
    }
}

function showCarOnMap(car) {
    if (!carMarker) return;
    carMarker.classList.remove("hidden");

    const spot = document.getElementById("spot-" + car.spot);
    if (spot) {
        document.querySelectorAll(".parking-spot").forEach(function (element) {
            element.classList.remove("selected");
        });
        spot.classList.add("selected");

        const map = document.getElementById("garageMap");
        if (map) {
            const spotRect = spot.getBoundingClientRect();
            const mapRect = map.getBoundingClientRect();
            carMarker.style.left = (spotRect.left - mapRect.left + spotRect.width / 2 - 30) + "px";
            carMarker.style.top = (spotRect.top - mapRect.top - 25) + "px";
        }
    }
}

if (directionBtn) {
    directionBtn.addEventListener("click", function () {
        const isEn = isParkingEnglish();
        alert(isEn 
            ? "Follow the illuminated signs inside the garage to reach your parking spot." 
            : "اتبع الأسهم واللوحات الإرشادية داخل الكراج للوصول إلى موقف سيارتك.");
    });
}

window.addEventListener("siteLanguageChanged", () => {
    const badge = document.getElementById("plateCountryBadge");
    if (badge) {
        badge.textContent = isParkingEnglish() ? "SYR" : "SYR";
    }
});