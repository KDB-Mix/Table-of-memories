const glass = document.querySelector(".magnifying-glass")
const website = document.querySelector("#website")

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

    if (glass_x === website.offsetLeft && glass_y === website.offsetTop){
        website.classList.add("big")
    }else{
        website.classList.remove("big")
    }
};