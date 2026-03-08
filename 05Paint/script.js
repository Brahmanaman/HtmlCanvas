let canvas = document.querySelector("canvas")
let context = canvas.getContext("2d")

let canvas_height = window.innerHeight - 100
let canvas_width = window.innerWidth - 20

canvas.height = canvas_height
canvas.width = canvas_width
const backGroundColor = "white"
context.fillStyle = backGroundColor
context.fillRect(0, 0, canvas_width, canvas_height);

let draw_color = "black"
let draw_width = 2
let is_drawing = false
let restore_All_steps = [];
let index = -1

canvas.addEventListener("touchstart", start)
canvas.addEventListener("mousedown", start)

canvas.addEventListener("touchmove", draw, { passive: false })
canvas.addEventListener("mousemove", draw)

canvas.addEventListener("touchend", stop)
canvas.addEventListener("mouseup", stop)
canvas.addEventListener("mouseout", stop)

function start(event) {
    event.preventDefault();
    is_drawing = true;
    context.beginPath();
    let x = event.clientX || event.touches[0].clientX;
    let y = event.clientY || event.touches[0].clientY;
    context.moveTo(x - canvas.offsetLeft, y - canvas.offsetTop)
}

function draw(event) {
    event.preventDefault();
    if (is_drawing) {
        let x = event.clientX || event.touches[0].clientX;
        let y = event.clientY || event.touches[0].clientY;
        context.lineTo(x - canvas.offsetLeft, y - canvas.offsetTop)
        context.strokeStyle = draw_color
        context.lineWidth = draw_width
        context.lineCap = "round"
        context.lineJoin = "round"
        context.stroke()

    }
}

function stop(event) {
    event.preventDefault();
    is_drawing = false;
    context.closePath();

    if (event.type != 'mouseout') {
        restore_All_steps.push(context.getImageData(0, 0, canvas.width, canvas.height))
        index++;
    }
}

function change_color(element) {
    draw_color = getComputedStyle(element).backgroundColor
}



function undoSteps() {
    if (index <= 0) {
        clearAll();
    }
    else {
        index -= 1
        restore_All_steps.pop();
        context.putImageData(restore_All_steps[index], 0, 0)
    }
}

function clearAll() {
    context.clearRect(0, 0, canvas_width, canvas_height);
    context.fillStyle = backGroundColor
    context.fillRect(0, 0, canvas_width, canvas_height)

    restore_All_steps = []
    index = -1
}

document.querySelector(".color-picker").addEventListener("input", function (e) {
    draw_color = e.target.value;
});

document.querySelector(".pen-range").addEventListener("input", function (e) {
    draw_width = e.target.value;
});

