let canvas = document.querySelector("canvas")
let context = canvas.getContext("2d")

canvas.height = window.innerHeight
canvas.width = window.innerWidth;

canvas.style.backgroundColor = "yellow";

class Circle {
    constructor(xpos, ypos, radius, color) {
        this.xpos = xpos
        this.ypos = ypos
        this.radius = radius
        this.color = color
    }

    draw(context) {
        context.beginPath()
        context.strokeStyle = this.color
        context.lineWidth = 5
        context.arc(this.xpos, this.ypos, this.radius, 0, Math.PI * 2, false)
        context.stroke()
    }
}

let all_circle = []

function createCircle(circle) {
    circle.draw(context)
}

for (let num = 0; num < 10; num++) {
    let myCircle = new Circle(Math.floor(Math.random() * window.innerHeight), Math.floor(Math.random() * window.innerWidth), 50, `rgb(${Math.floor(Math.random() * 256), Math.floor(Math.random() * 256), Math.floor(Math.random() * 256)})`);
    all_circle.push(myCircle)
    createCircle(all_circle[num]);
}
