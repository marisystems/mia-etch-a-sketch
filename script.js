/*
1. Create function that creates an arbitrary ammount
of squared (1x1, 4x4, 16x16) divs and then appends it 
to the parent.

1.1 Find a way to make it squared

2. Those divs are by default at opacity 0%

3. make an Event listener for when you hover those divs
and then make them opacity 100%

*/

let GRID_SIZE;

const sleep = (delay) => new Promise((resolve) => setTimeout(resolve, delay))

function createGrid(n, parent) {    
    for (let row = 0; row < n; row++) {
		for(let column = 0; column < n; column++) {
            let div1 = document.createElement("div");
			div1.classList.add("grid");
			div1.style.background = "white";
			div1.style.width = `${400/n}px`;
			div1.style.height = `${400/n}px`;
			parent.appendChild(div1)
        }
	}
    GRID_SIZE = n
}

function drawPixel(parent) {
    parent.addEventListener("mouseover", e => {
        let target = e.target;
    
        if (target.classList.value === "grid") {            
            if (e.buttons === 1) {
                target.style.background = "pink";
            } else if (e.buttons === 2) {
                target.style.background = "white";
            }
        }
    })

    parent.addEventListener("dragstart", e => {
        e.preventDefault();
    })

    parent.addEventListener("contextmenu", e => {
        e.preventDefault();
    })
}

function clearCanvas(parent) {
    parent.innerHTML = "";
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

buttonContainer.addEventListener("click", e => {
    let target = e.target;

    switch (target.classList.value) {
        case "16x16":
            clearCanvas(canvas)
            createGrid(16, canvas)
        break;

        case "32x32":
            clearCanvas(canvas)
            createGrid(32, canvas)
        break;

        case "64x64":
            clearCanvas(canvas)
            createGrid(64, canvas)
        break;

        case "128x128":
            clearCanvas(canvas)
            createGrid(128, canvas)
        break;
    }

})
reset.addEventListener("click", e => {
    canvas.innerHTML = "";
    createGrid(GRID_SIZE, canvas);
});
drawPixel(canvas);

createGrid(32, canvas);
console.log(GRID_SIZE)


