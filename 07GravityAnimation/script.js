let canvas = document.querySelector("canvas")
let ctx = canvas.getContext("2d")

function resizeWindow() {
    canvas.height = window.innerHeight
    canvas.width = window.innerWidth
    init()
}
window.addEventListener("resize", resizeWindow)
window.addEventListener("click", function () {
    init();
})
var mouse = {
    x: window.innerWidth / 2,
    y: window.innerHeight / 2
}

let colors = ["#2185C5", "#7ECEFD", "#FFF6E5", "#FF7F66"]

function randomIntFromRange(min, max) {
    return Math.floor(Math.random() * (max - min) + min)
}

function randomColors(colors) {
    return colors[Math.floor(Math.random() * colors.length)]
}
let dy = 1
let gravity = 1
let energyLoss = 0.9

class Ball {
    constructor(x, y, dx, dy, radius, color) {
        this.x = x
        this.y = y
        this.dx = dx
        this.dy = dy
        this.radius = radius
        this.color = color
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false)
        ctx.fillStyle = this.color
        ctx.fill()
        ctx.stroke();
        ctx.closePath();
    }

    update() {
        if (this.y + this.radius + this.dy > canvas.height) {
            this.dy = -this.dy * energyLoss //20% energy loss har bar uppr kam height tak jaeygi
        }
        else {
            this.dy += gravity
        }
        if ((this.x + this.radius + this.dx) > canvas.width || (this.x - this.radius) <= 0) {
            this.dx = -this.dx
        }

        this.x += this.dx
        this.y += this.dy
        this.draw();
    }
}

var ballArray;
function init() {
    ballArray = [];
    let radius = 30
    for (let i = 0; i < 100; i++) {
        radius = randomIntFromRange(10, 30)
        let x = randomIntFromRange(radius, canvas.width - radius)
        let y = randomIntFromRange(0, canvas.height - radius)
        let dx = randomIntFromRange(-2, 2)
        let dy = randomIntFromRange(-2, 2)
        ballArray.push(new Ball(x, y, dx, dy, radius, randomColors(colors)))
    }
}


//Animation
function animate() {
    requestAnimationFrame(animate)
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < ballArray.length; i++) {
        ballArray[i].update()
    }
}

init()
animate()
resizeWindow();
