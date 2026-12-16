console.log("Welcome to hotel rooms")
const rooms = [
  { id: 1, roomNo: 101, type: "Single", pricePerNight: 4500, beds: 1, occupied: false },
  { id: 2, roomNo: 102, type: "Double", pricePerNight: 7000, beds: 2, occupied: true },
  { id: 3, roomNo: 201, type: "Suite", pricePerNight: 15000, beds: 2, occupied: false },
  { id: 4, roomNo: 202, type: "Double", pricePerNight: 7000, beds: 2, occupied: false },
  { id: 5, roomNo: 301, type: "Single", pricePerNight: 4500, beds: 1, occupied: true },
  { id: 6, roomNo: 302, type: "Family", pricePerNight: 11000, beds: 3, occupied: false },
];

const roomContainer = document.querySelector('#room-container'); 
console.log(roomContainer)

let selectionRoom = null; // null because no one has yet to select a room
let selectedCard = null;

const checkInForm = document.querySelector('#check-in-form');



function renderRooms(){
    roomContainer.innerHTML='';
    rooms.forEach(function(room){  
        
        const gridCard = document.createElement('div');


        gridCard.classList.add('room');

        gridCard.textContent=`
            RoomNo: ${room.roomNo}
            ${room.type} Room
            Ksh.${room.pricePerNight} / Night
            ${room.beds }  bed(s)
            ${room.occupied? "occupied" : "available"}

            ` 
            if(room.occupied===true){
                gridCard.classList.add("occupied")
            } 
            else{
                gridCard.classList.add("available")
            }         

            roomContainer.append(gridCard);


            gridCard.addEventListener('click',function(){

                if(room.occupied===false){
                    if(selectedCard!==null){
                        selectedCard.classList.remove('selected')
                    }

                    selectedRoom=room;
                    selectedCard = gridCard;

                    gridCard.classList.add('selected')
                    
                    console.log(selectedRoom);



                } 
                else{
                    console.log('This room is already occupied')
                }

                checkInForm.classList.add('show');
            
})
            
    
    })
    
}
renderRooms();










