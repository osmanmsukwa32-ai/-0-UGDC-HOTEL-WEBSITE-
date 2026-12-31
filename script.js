
/* =================================
   UGDC PROJECT 06
   HOTEL WEBSITE JAVASCRIPT
================================= */


// 1. MOBILE MENU

function toggleMenu() {

    const navbar = document.getElementById("navbar");

    navbar.classList.toggle("active");

}


// 2. CLOSE MENU AFTER CLICKING LINK

const navLinks = document.querySelectorAll("#navbar a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        document.getElementById("navbar")
        .classList.remove("active");

    });

});


// 3. SELECT ROOM FOR BOOKING

function bookRoom(roomName) {

    document.getElementById("roomType").value = roomName;

    document.getElementById("booking")
    .scrollIntoView({
        behavior: "smooth"
    });

}


// 4. HOTEL BOOKING SYSTEM

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {

    bookingForm.addEventListener("submit", function(event) {

        event.preventDefault();


        // GET CUSTOMER DETAILS

        const guestName =
            document.getElementById("guestName").value.trim();

        const guestPhone =
            document.getElementById("guestPhone").value.trim();

        const roomType =
            document.getElementById("roomType").value;

        const checkin =
            document.getElementById("checkin").value;

        const checkout =
            document.getElementById("checkout").value;

        const guests =
            document.getElementById("guests").value;

        const notes =
            document.getElementById("bookingNotes").value.trim();


        // 5. VALIDATE BOOKING DETAILS

        if (
            !guestName ||
            !guestPhone ||
            !roomType ||
            !checkin ||
            !checkout ||
            !guests
        ) {

            alert("Please complete all required fields!");

            return;

        }


        // 6. CHECK BOOKING DATES

        const checkinDate = new Date(checkin + "T00:00:00");

        const checkoutDate = new Date(checkout + "T00:00:00");

        if (checkoutDate <= checkinDate) {

            alert("Check-out date must be after Check-in date!");

            return;

        }


        // 7. CREATE BOOKING MESSAGE

        const message =

            "UGDC HOTEL - NEW BOOKING\n\n" +

            "GUEST DETAILS\n" +

            "Name: " + guestName + "\n" +

            "Phone: " + guestPhone + "\n\n" +

            "BOOKING DETAILS\n" +

            "Room: " + roomType + "\n" +

            "Check-in: " + checkin + "\n" +

            "Check-out: " + checkout + "\n" +

            "Number of Guests: " + guests + "\n\n" +

            "Additional Information: " + notes;


        // 8. HOTEL WHATSAPP NUMBER

        const hotelPhone = "265894030557";


        // 9. CREATE WHATSAPP URL

        const whatsappURL =

            "https://wa.me/" + hotelPhone +

            "?text=" + encodeURIComponent(message);


        // 10. OPEN WHATSAPP

        window.location.href = whatsappURL;

    });

}


// 11. WEBSITE LOADED MESSAGE

console.log("UGDC Hotel Website Loaded Successfully!");
