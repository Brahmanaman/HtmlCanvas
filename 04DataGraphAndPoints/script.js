let canvas = document.querySelector("canvas")
let context = canvas.getContext("2d")

canvas.height = window.innerHeight
canvas.width = window.innerWidth

canvas.style.backgroundColor = "yellow"

const data = [
    200, 150, 170, 100, 80, 50, 250, 200, 200, 250
]

const yDistance = data[0]
const xDistance = canvas.width / data.length;
const start_point = 0;

context.beginPath();
context.moveTo(start_point, yDistance)

data.forEach((data, index) => {
    const new_xDistance = start_point + (xDistance * (index + 1))
    context.lineTo(new_xDistance, data)
})

context.lineTo(canvas.width, canvas.height)
context.lineTo(start_point, canvas.height)
context.lineTo(start_point, yDistance)

context.strokeStyle = "red"
context.lineCap = "round"
context.lineJoin = "round"
context.lineWidth = 5
context.fillStyle = "grey"
context.fill()
context.stroke()




context.closePath()