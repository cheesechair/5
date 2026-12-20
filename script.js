// 1. grab the glass from the page
let glass = document.getElementById('magnifying-glass');
const objects = document.querySelectorAll(".object");
const stage = document.querySelector(".stage");
// 2. remember where the glass is (x and y)
let x = 0;
let y = 0;

// 3. when a key is pressed...
document.onkeydown = function (event) {
    // a. ignore keys that aren't arrows
    if (event.key == "ArrowUp") {
        y -= 10;
    } else if (event.key == "ArrowDown") {
        y += 10;
    } else if (event.key == "ArrowLeft") {
        x -= 10;
    } else if (event.key == "ArrowRight") {
        x += 10;
    }
    // b. update: change x and y


    // c. limit: don't let them leave the desk
    if (x < 0) {
        x = 0;
    }
    if (y < 0) {
        y = 0;
    }

    if (x > 600) {
        x = 600;
    }
    if (y > 300) {
        y = 300;
    }

    // d. move: put the glass at the new position
    glass.style.left = x - 10 + "px";
    glass.style.top = y - 10 + "px";
    console.log(x, y);

    for (const object of objects) {
        if (x === object.offsetLeft && y === object.offsetTop) {
            object.classList.add("big");
            stage.classList.add("open-" + object.id);
        } else {
            object.classList.remove("big");
            stage.classList.remove("open-" + object.id);
        }
    }
};
//let desk = document.getElementsByClassName('desk')

//document.onmouseover = function (event) {
//    glass.style.left = event.clientX + "px";
//    glass.style.top = event.clientY + "px";
//};