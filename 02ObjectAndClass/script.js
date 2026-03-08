let canvas = document.querySelector("canvas")
let context = canvas.getContext("2d")

canvas.height = window.innerHeight
canvas.width = window.innerWidth;

canvas.style.backgroundColor = "yellow";

class Circle {
    constructor(xpos, ypos, radius, color, text, speed) {
        this.xpos = xpos
        this.ypos = ypos
        this.radius = radius
        this.color = color
        this.text = text
        this.speed = speed
        this.dy = 1 * this.speed
        this.dx = 1 * this.speed
    }

    draw(context) {
        context.beginPath()

        context.textAlign = "center"
        context.textBaseLine = "middle"
        context.font = "20px Arial"
        context.fillText(this.text, this.xpos, this.ypos)
        // context.strokeText(this.text, this.xpos, this.ypos)

        context.strokeStyle = this.color
        context.lineWidth = 5
        context.arc(this.xpos, this.ypos, this.radius, 0, Math.PI * 2, false)
        context.stroke()
        context.closePath();
    }

    update() {

        this.draw(context)
        if ((this.xpos + this.radius) > window.innerWidth) {
            this.dx = - this.dx
        }
        if ((this.xpos - this.radius) < 0) {
            this.dx = -(this.dx)
        }

        if ((this.ypos + this.radius) > window.innerHeight) {
            this.dy = - this.dy
        }
        if ((this.ypos - this.radius) < 0) {
            this.dy = -(this.dy)
        }

        this.xpos += this.dx
        this.ypos += this.dy
    }
}

let myCircle1 = new Circle(600, 200, 150, "black", 1, 0);
let myCircle2 = new Circle(300, 100, 50, "black", 2, 2)
myCircle1.draw(context)
myCircle2.draw(context)


let updateCirclePos = function () {
    requestAnimationFrame(updateCirclePos)
    context.clearRect(0, 0, window.innerWidth, window.innerHeight)
    myCircle1.update()
    myCircle2.update()

    let collisonPoint = Math.sqrt(Math.pow((myCircle1.xpos - myCircle2.xpos), 2) + Math.pow((myCircle1.ypos - myCircle2.ypos), 2))

    if (collisonPoint < (myCircle1.radius + myCircle2.radius)) {
        myCircle1.color = "red"
    }
    else {
        myCircle1.color = "black"
    }



}

updateCirclePos()



// let all_circle = []

// function createCircle(circle) {
//     circle.draw(context)
// }

// for (let num = 0; num < 10; num++) {
//     let myCircle = new Circle(Math.floor(Math.random() * window.innerHeight), Math.floor(Math.random() * window.innerWidth), 50, `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)})`, num);
//     all_circle.push(myCircle)
//     createCircle(all_circle[num]);
// }
