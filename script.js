/*
1. Create function that creates an arbitrary ammount
of squared (1x1, 4x4, 16x16) divs and then appends it 
to the parent.

1.1 Find a way to make it squared

2. Those divs are by default at opacity 0%

3. make an Event listener for when you hover those divs
and then make them opacity 100%

*/

function createSquaredDivs(num, parent) {

    for (let i = 0; i < num; i++ ) {

        let row = document.createElement("div")
        row.classList.add("row");

        for (let j = 0; j < num; j++) {
            let pixel = document.createElement("div");
            pixel.classList.add("pixel-hidden");
            row.appendChild(pixel);
        }
        parent.appendChild(row)
    }
}

function drawPixel(parent) {
    parent.addEventListener("mouseover", e => {
        let target = e.target;
        //console.log(e)
    
        if (target.classList.value === "pixel-hidden") {            
            if (e.buttons === 1) {
                target.classList.remove("pixel-hidden");
                target.classList.add("pixel");}
        } else {            
            if (e.buttons === 2) {
                target.classList.remove("pixel");
                target.classList.add("pixel-hidden");}
        }
    })

    parent.addEventListener("dragstart", e => {
        e.preventDefault();
    })

    parent.addEventListener("contextmenu", e => {
        e.preventDefault();
    })
}

function resetCanvas() {
    let pixels = document.querySelectorAll(".pixel");
    pixels.forEach( e => {
        e.classList.remove("pixel");
        e.classList.add("pixel-hidden");
    })

}

function clearCanvas() {
    let rows = document.querySelectorAll(".row");
    rows.forEach(e => {
        e.remove()
    })
}

function resizeCanvas(element) {

    let target = element.target;
    console.log(target);
        
    if (target.classList.value === "16x16") {
        clearCanvas();
        createSquaredDivs(16, canvas);
    } else if (target.classList.value === "32x32") {
        clearCanvas();
        createSquaredDivs(32, canvas);
    } else if (target.classList.value === "64x64") {
        clearCanvas();
        createSquaredDivs(64, canvas);
    } else if (target.classList.value === "128x128") {
        clearCanvas();
        createSquaredDivs(128, canvas)
    }

}

let canvas = document.querySelector(".canvas");
let reset = document.querySelector(".reset");
let buttonContainer = document.querySelector(".button-container");

buttonContainer.addEventListener("click", resizeCanvas)
reset.addEventListener("click", resetCanvas);
drawPixel(canvas);

