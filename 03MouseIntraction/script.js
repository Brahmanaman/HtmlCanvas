let canvas = document.querySelector("canvas")
let context = canvas.getContext("2d")

let canvas_height = window.innerHeight
let canvas_width = window.innerWidth;

canvas.height = canvas_height
canvas.width = canvas_width
canvas.style.backgroundColor = "yellow"

class Circle {
    constructor(xpos, ypos, radius, color) {
        this.xpos = xpos
        this.ypos = ypos
        this.radius = radius
        this.color = color
    }

    draw(context) {
        context.beginPath()
        context.arc(this.xpos, this.ypos, this.radius, 0, Math.PI * 2, false)
        context.strokeStyle = this.color
        context.fillStyle = this.color
        context.fill()
        context.stroke()
        context.closePath()
    }

    changeColor(color) {
        this.color = color
        this.draw(context)
    }

    clickCircle(xClick, yClick) {
        let pointDiff = Math.sqrt((Math.pow(xClick - this.xpos, 2) + Math.pow(yClick - this.ypos, 2)));

        if (pointDiff < this.radius) {
            this.changeColor("green")
        }
        else {
            this.changeColor("red")
        }
    }


}

let circle = new Circle(300, 200, 100, "red")
circle.draw(context)

canvas.addEventListener("click", function (event) {
    let rect = canvas.getBoundingClientRect();
    let top = rect.top
    let left = rect.left

    let xClickedPoint = event.clientX - left
    let yClickedPoint = event.clientY - top

    circle.clickCircle(xClickedPoint, yClickedPoint);

})