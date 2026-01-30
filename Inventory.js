let slot1 = ''
let slot2 = ''
let slot3 = ''


function putItemInSlot(item){

    if (item === "potion"){
        putItem(`<img src="potion.png" class="item" alt="potion">`)
        document.getElementById("inventory").innerHTML = /*HTML*/`
    <img src="sverd.jpg" onclick="putItemInSlot('sword')" class="item">
    `;
    }
    else if (item === "sword"){
        putItem(`<img src="sverd.jpg" class="item" alt="sword">`)
    }
    else{
        console.log("feil item type")
    }
    document.getElementById("inventory").innerHTML = /*HTML*/`
    <div id="slot1" onclick="removeItem(1)" class="slot">${slot1}</div>
    <div id="slot2" onclick="removeItem(2)" class="slot">${slot2}</div>
    <div id="slot3" onclick="removeItem(3)" class="slot">${slot3}</div>
    `;
}


function putItem(image){
    if(slot1 ==''){
        slot1 = image
    }
    else if(slot2 ==''){
        slot2 = image
    }
    else if(slot3 ==''){
        slot3 = image
    }

}

function removeItem(slotNumber){
    if(slotNumber === 1){
        slot1 = ''
    }
    else if(slotNumber === 2){
        slot2 = ''
    }
    else if(slotNumber === 3){
        slot3 = ''
    }
    updateInventory()

}

function updateInventory(){
    document.getElementById("inventory").innerHTML = /*HTML*/`
    <div id="slot1" onclick="removeItem(1)" class="slot">${slot1}</div>
    <div id="slot2" onclick="removeItem(2)" class="slot">${slot2}</div>
    <div id="slot3" onclick="removeItem(3)" class="slot">${slot3}</div>
    `;
}

function openInventory(){
    document.getElementById("inventory").classList.toggle("hidden")
}