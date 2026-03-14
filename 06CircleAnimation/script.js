let canvas = document.querySelector("canvas")
let context = canvas.getContext("2d")

let canvas_height = window.innerHeight
let canvas_width = window.innerWidth

canvas.height = canvas_height
canvas.width = canvas_width
const backGroundColor = "white"

function Circle(x, y, dx, dy, radius) {
    this.x = x;
    this.y = y;
    this.dx = dx;
    this.dy = dy;
    this.radius = radius

    this.draw = function () {
        context.beginPath();
        context.arc(this.x, this.y, this.radius, 0, Math.PI * 2, true)
        context.strokeStyle = "green"
        context.stroke();
    }

    this.update = function () {
        if (this.x + this.radius > canvas.width || this.x - this.radius < 0) {
            this.dx = -this.dx;
        }
        if (this.y + this.radius > canvas.height || this.y - this.radius < 0) {
            this.dy = -this.dy;
        }

        this.x += this.dx
        this.y += this.dy

        this.draw()
    }
}

var circleArray = []
for (let i = 0; i < 100; i++) {
    var radius = 30
    var x = Math.random() * (innerWidth - radius * 2) + radius;
    var y = Math.random() * (innerHeight - radius * 2) + radius;
    var dx = (Math.random() - 0.5)
    var dy = (Math.random() - 0.5)

    circleArray.push(new Circle(x, y, dx, dy, radius))
}

function animate() {
    context.clearRect(0, 0, canvas.width, canvas.height)
    for (let i = 0; i < circleArray.length; i++) {
        circleArray[i].update()
    }
    requestAnimationFrame(animate)
}
animate()