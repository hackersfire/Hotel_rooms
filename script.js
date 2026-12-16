const rooms = [
  { id: 1, roomNo: 101, type: "Single", pricePerNight: 4500, beds: 1, occupied: false },
  { id: 2, roomNo: 102, type: "Double", pricePerNight: 7000, beds: 2, occupied: true },
  { id: 3, roomNo: 201, type: "Suite", pricePerNight: 15000, beds: 2, occupied: false },
  { id: 4, roomNo: 202, type: "Double", pricePerNight: 7000, beds: 2, occupied: false },
  { id: 5, roomNo: 301, type: "Single", pricePerNight: 4500, beds: 1, occupied: true },
  { id: 6, roomNo: 302, type: "Family", pricePerNight: 11000, beds: 3, occupied: false },
];

function renderRooms(){
    const grid = document.getElementById("rooms");
    grid.innerHTML="";

    rooms.forEach((room)=> {
        const block =document.createElement("div");
        block.innerHTML= `<h3>Room ${room.roomNo}</h3>
                         <p>Room type ${room.type}</p>
                          <p>Bed(s) ${room.beds}</p>
                           <p> Price : KES${room.pricePerNight}/night</p>
                            ` ;

        block.addEventListener("mouseenter",()=> {
            block.style.backgroundColor= room.occupied ? "#c0392b" : "#2e9e5b"
            block.style.color="white";

        });
        block.addEventListener("mouseleave", ()=> {
            block.style.backgroundColor="";
            block.style.color="";

        });
        



        
        grid.appendChild(block);

    });
    

}renderRooms();