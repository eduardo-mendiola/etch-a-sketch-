const container = document.getElementById("container");
const resizeBtn = document.getElementById("resize-btn");


function clearGrid() {
    container.innerHTML = '';
}

function getRandomColor() {
    const r = Math.floor(Math.random() * 256); // 0-255
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return { r, g, b };
}

function createGrid(gridSize) {
    const totalSquares = gridSize * gridSize;

    for (let i = 0; i < totalSquares; i++) {
        const square = document.createElement('div');
        square.classList.add('square')

        // calculate size dynamically
        square.style.flex = `0 0 calc(100% / ${gridSize})`;
        square.style.height = `calc(100% / ${gridSize})`;

        square.dataset.opacity = 0; // initial opacity

        // hover effect
        square.addEventListener('mouseover', () => {
            const { r, g, b } = getRandomColor();
            let currentOpacity = parseFloat(square.dataset.opacity);
            if (currentOpacity < 1) {
                currentOpacity += 0.1; // increase by 10%
                square.dataset.opacity = currentOpacity;
                square.style.backgroundColor = `rgba(${r}, ${g}, ${b}, ${currentOpacity})`;
            }

        });

        container.appendChild(square)
    }
}

resizeBtn.addEventListener('click', () => {
    let newSize = parseInt(prompt("Enter number of squares per side (max 100): "));
    if (newSize > 100) newSize = 100;
    if (newSize < 1 || isNaN(newSize)) return; // ignore invalid input
    clearGrid();
    createGrid(newSize);
})

createGrid(16)