const glass = document.querySelector(".magnifying-glass")
const objects = document.querySelectorAll(".object")
const stage = document.querySelector(".stage");

let glass_x = 0
let glass_y = 0

document.onkeydown = function (event) {
    if(!event.key.includes("Arrow")) return

    if(event.key === "ArrowUp") glass_y -= 10
    if(event.key === "ArrowDown") glass_y += 10
    if(event.key === "ArrowLeft") glass_x -= 10
    if(event.key === "ArrowRight") glass_x += 10

    if(glass_y < 0) glass_y = 0
    if(glass_y > 300) glass_y = 300
    if(glass_x < 0) glass_x = 0
    if(glass_x > 600) glass_x = 600

    glass.style.top = glass_y - 10 + "px"
    glass.style.left = glass_x - 10 + "px"

    for (const object of objects){
        if (glass_x === object.offsetLeft && glass_y === object.offsetTop){
            object.classList.add("big")
            stage.classList.add("open-" + object.id)
        }else{
            object.classList.remove("big")
            stage.classList.remove("open-" + object.id)
        }
    }
};