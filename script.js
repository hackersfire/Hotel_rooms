
console.log("Welcome to Hotel Rooms");

// room array
const rooms = [
    { id: 1, roomNo: 101, type: "Single", pricePerNight: 4500, beds: 1, occupied: false },
    { id: 2, roomNo: 102, type: "Double", pricePerNight: 7000, beds: 2, occupied: true, guestName: "John" },
    { id: 3, roomNo: 201, type: "Suite", pricePerNight: 15000, beds: 2, occupied: false },
    { id: 4, roomNo: 202, type: "Double", pricePerNight: 7000, beds: 2, occupied: false },
    { id: 5, roomNo: 301, type: "Single", pricePerNight: 4500, beds: 1, occupied: true, guestName: "Mary" },
    { id: 6, roomNo: 302, type: "Family", pricePerNight: 11000, beds: 3, occupied: false }
];

// connecting html elements to script : accessing the elements thru dom
const roomContainer = document.querySelector("#room-container");
const checkInForm = document.querySelector("#check-in-form");
const checkInSection = document.querySelector("#check-in-section");
const selectedRoomMessage = document.querySelector("#selected-room-message");
const guestNameInput = document.querySelector("#guest-name");
const nightsInput = document.querySelector("#nights");

const guestDetails = document.querySelector("#guest-details");
const guestInfo = document.querySelector("#guest-info");

const billSection = document.querySelector("#bill-section");
const billDetails = document.querySelector("#bill-details");

const roomSummary = document.querySelector("#room-summary");


let selectedRoom = null;
let selectedCard = null;


function renderRooms() {
    roomContainer.innerHTML = ""; //clears whatever is the container

    rooms.forEach(function(room) {

        const gridCard = document.createElement("div"); //created a div (room card)

        gridCard.classList.add("room"); //gave the div a class

        gridCard.textContent = `
            Room No: ${room.roomNo}
            ${room.type} Room
            Ksh. ${room.pricePerNight} / Night
            ${room.beds} Bed(s)
            ${room.occupied ? "Occupied" : "Available"}
        `;

        if (room.occupied) {
            gridCard.classList.add("occupied"); //add css class
        } else {
            gridCard.classList.add("available");
        }

        
        if (selectedRoom === room) {
            gridCard.classList.add("selected");
            selectedCard = gridCard;
        }

        
        gridCard.addEventListener("click", function() {

            if (room.occupied === false) {

                
                if (selectedCard !== null) {
                    selectedCard.classList.remove("selected"); //for highlighing purposes
                }

                selectedRoom = room; //stores the current room object
                selectedCard = gridCard; //stores current room html card

                gridCard.classList.add("selected"); //added a class

               
                checkInSection.classList.add("show");

                selectedRoomMessage.textContent =
                    `You selected Room ${room.roomNo}`;

                
                guestDetails.classList.remove("show");
                billSection.classList.remove("show");

            } else {

                
                selectedRoom = room;
                selectedCard = null;

                checkInSection.classList.remove("show");
                billSection.classList.remove("show");

                guestDetails.classList.add("show");

                guestInfo.innerHTML = "";

                const guestName = document.createElement("p");
                guestName.textContent =
                    `Guest: ${room.guestName || "Guest information unavailable"}`;

                const roomNumber = document.createElement("p");
                roomNumber.textContent = `Room: ${room.roomNo}`;

                const checkoutButton = document.createElement("button");
                checkoutButton.textContent = "Check Out";
                checkoutButton.classList.add("checkout-button");

                guestInfo.append(guestName, roomNumber, checkoutButton);

                
                checkoutButton.addEventListener("click", function() {

                    room.occupied = false;
                    delete room.guestName;
                    delete room.nights;

                    selectedRoom = null;
                    selectedCard = null;

                    guestDetails.classList.remove("show");
                    billSection.classList.remove("show");

                    renderRooms();
                });
            }
        });

        roomContainer.append(gridCard);
    });

    updateSummary();
}


function updateSummary() {

    const occupiedRooms = rooms.filter(function(room) {
        return room.occupied === true;
    }).length;

    roomSummary.textContent =
        `Occupied: ${occupiedRooms} / ${rooms.length} rooms`;
}


checkInForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (selectedRoom === null) {
        alert("Please select an available room first.");
        return;
    }

    const guestName = guestNameInput.value.trim();
    const nights = Number(nightsInput.value);

    if (guestName === "" || !Number.isInteger(nights) || nights < 1) {
        alert("Please enter a valid guest name and number of nights.");
        return;
    }

    
    selectedRoom.occupied = true;
    selectedRoom.guestName = guestName;
    selectedRoom.nights = nights;

    
    const totalBill = selectedRoom.pricePerNight * nights;

   
    billDetails.textContent =
        `Guest: ${guestName} | Room: ${selectedRoom.roomNo} | ` +
        `${nights} night(s) | Total: Ksh. ${totalBill.toLocaleString()}`;

    billSection.classList.add("show");

    
    checkInForm.reset();

    
    selectedRoom = null;
    selectedCard = null;

    checkInSection.classList.remove("show");

    
    renderRooms();
});


renderRooms();
