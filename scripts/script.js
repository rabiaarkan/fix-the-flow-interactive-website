// JS

// stap 1: elementen selecteren
// filterknop, filtermenu en sluitknop selecteren
let filterknop = document.querySelector('.filterknop')
let filtermenu = document.querySelector('.filtermenu')
let sluitknop = document.querySelector('.sluitknop')

// stap 2: addEventListener - luisteren naar click events
filterknop.addEventListener('click', openMenu)
sluitknop.addEventListener('click', sluitMenu)

// Stap 3: (callback functie met) classList (.toggle(), .add(), etc.)
//  voor het openen en sluiten van het filtermenu
function openMenu() {
    filtermenu.classList.add('open')
}
function sluitMenu() {
    filtermenu.classList.remove('open')
}