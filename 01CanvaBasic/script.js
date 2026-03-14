let canvas = document.getElementById("canvas")
let context = canvas.getContext("2d")

let canva_height = window.innerHeight;
let canva_width = window.innerWidth;
canvas.height = canva_height;
canvas.width = canva_width
// canvas.style.backgroundColor = "yellow"

// context.fillStyle = "red";
// context.fillRect(10, 0, 200, 200);

// context.fillStyle = "blue";
// context.fillRect(10, 300, 200, 200);

//Line
// context.beginPath()
// context.moveTo(100, 100)
// context.lineTo(500, 500)
// context.lineTo(500, 200)
// context.strokeStyle = "blue"
// context.stroke()
// context.closePath();


//circle
// context.beginPath()
// context.strokeStyle = "red"
// context.lineWidth = "10"
// context.arc(500, 100, 50, 0, Math.PI * 2, true);
// context.stroke()
// context.closePath();

// for (let i = 0; i < 2000; i++) {
//     let x = Math.random() * window.innerWidth;
//     let y = Math.random() * window.innerHeight
//     let r = Math.random() * 256
//     let g = Math.random() * 256
//     let b = Math.random() * 256

//     context.beginPath();
//     context.arc(x, y, 30, 0, Math.PI * 2, true)
//     context.strokeStyle = `rgb(${r}, ${g}, ${b})`
//     context.stroke();
// }



