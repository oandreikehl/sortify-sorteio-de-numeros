
const inputMin = document.querySelector(".Input-Min");
const inputMax = document.querySelector(".Input-Max");
const buttonRaffle = document.querySelector("button");
const spaceResult = document.querySelector(".Result")

buttonRaffle.addEventListener("click", function () {

    const valueMin = Number(inputMin.value);
    const valueMax = Number(inputMax.value);

    if (valueMin >= valueMax) {
        alert("O valor mínimo precisa ser MENOR que o valor máximo")
    } else {
        const result = Math.floor(Math.random() * (valueMax - valueMin + 1)) + valueMin;

    spaceResult.textContent = result;
    spaceResult.style.display = "flex";
    }

});

