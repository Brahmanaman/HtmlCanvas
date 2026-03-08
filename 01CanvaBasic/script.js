let canvas = document.getElementById("canvas")
let context = canvas.getContext("2d")

let canva_height = window.innerHeight;
let canva_width = window.innerWidth;
canvas.height = canva_height;
canvas.width = canva_width
canvas.style.backgroundColor = "yellow"

context.fillStyle = "red";
context.fillRect(10, 0, 200, 200);

context.fillStyle = "blue";
context.fillRect(10, 300, 200, 200);

context.beginPath()
context.strokeStyle = "red"
context.lineWidth = "10"
context.arc(500, 100, 50, 0, Math.PI * 2, true);
context.stroke()
context.closePath();