let canvas = document.querySelector("canvas")
let context = canvas.getContext("2d")

canvas.height = window.innerHeight
canvas.width = window.innerWidth
const backGroundColor = "white"

var mouse = {
    x: undefined,
    y: undefined
}
var maxRadius = 30;
var colorArray = ['#003049', '#D62828', '#F77F00', '#FCBF49', '#D53E0F']


window.addEventListener("mousemove", function (event) {
    mouse.x = event.x;
    mouse.y = event.y;
})

window.addEventListener("resize", function () {
    canvas.height = window.innerHeight
    canvas.width = window.innerWidth
    init();
})


function Circle(x, y, dx, dy, radius) {
    this.x = x;
    this.y = y;
    this.dx = dx;
    this.dy = dy;
    this.radius = radius;
    this.minradius = radius;
    this.fillColor = colorArray[Math.floor(Math.random() * colorArray.length)]

    this.draw = function () {
        context.beginPath();
        context.arc(this.x, this.y, this.radius, 0, Math.PI * 2, true)
        context.strokeStyle = this.fillColor
        context.fillStyle = this.fillColor
        context.stroke();
        context.fill()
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

        //intractivity
        //this is range area (-50 < (mouse.x - this.x) < 50) mouse circle ke 50px left ya right ke andar hai same for y axis
        if ((mouse.x - this.x) < 50 && mouse.x - this.x > -50 && mouse.y - this.y < 50 && mouse.y - this.y > -50) {
            if (this.radius < maxRadius) {
                this.radius += 1;
            }
        }
        else if (this.radius > this.minradius) {
            this.radius -= 1
        }

        this.draw()
    }
}

var circleArray = []


function init() {
    circleArray = []
    for (let i = 0; i < 2000; i++) {
        var radius = Math.floor(Math.random() * 3) + 1
        var x = Math.random() * (innerWidth - radius * 2) + radius;
        var y = Math.random() * (innerHeight - radius * 2) + radius;
        var dx = (Math.random() - 0.5)
        var dy = (Math.random() - 0.5)

        circleArray.push(new Circle(x, y, dx, dy, radius))
    }
}

function animate() {
    context.clearRect(0, 0, canvas.width, canvas.height)
    for (let i = 0; i < circleArray.length; i++) {
        circleArray[i].update()
    }
    requestAnimationFrame(animate)
}
init()
animate()