const darkMode = document.querySelector(".dark-mode-icon");
const defaultMode = document.querySelector(".default-mode-icon");
const colorTheme = document.querySelector(".color-theme")
const body = document.querySelector("body");
const toggles = document.querySelectorAll(".toggle-container");

darkMode.addEventListener("click", e => {
    darkMode.classList.add("hidden")
    defaultMode.classList.remove("hidden")

    document.body.classList.toggle("dark-mode")
})

defaultMode.addEventListener("click", e => {
    defaultMode.classList.add("hidden")
    darkMode.classList.remove("hidden")

    document.body.classList.remove("dark-mode")
})

const firstToggle = toggles[0].querySelector(".circle")
const secondToggle = toggles[1].querySelector(".circle")
const thirdToggle = toggles[2].querySelector(".circle")
const fourthToggle = toggles[3].querySelector(".circle")
const fifthToggle = toggles[4].querySelector(".circle")
const sixthToggle = toggles[5].querySelector(".circle")
const seventhToggle = toggles[6].querySelector(".circle")
const eightToggle = toggles[7].querySelector(".circle")
const ninthToggle = toggles[8].querySelector(".circle")
const tenthToggle = toggles[9].querySelector(".circle")
const eleventhToggle = toggles[10].querySelector(".circle")
const twelvethToggle = toggles[11].querySelector(".circle")

firstToggle.addEventListener("click", e => {
  toggles[0].classList.toggle("off")
})

secondToggle.addEventListener("click", e => {
    toggles[1].classList.toggle("off")
})

thirdToggle.addEventListener("click", e => {
    toggles[2].classList.toggle("off-default")
})

fourthToggle.addEventListener("click", e => {
  toggles[3].classList.toggle("off")
})

fifthToggle.addEventListener("click", e => {
    toggles[4].classList.toggle("off")
})

sixthToggle.addEventListener("click", e => {
    toggles[5].classList.toggle("off-default")
})

seventhToggle.addEventListener("click", e => {
    toggles[6].classList.toggle("off")
})

eightToggle.addEventListener("click", e => {
    toggles[7].classList.toggle("off-default")
})

ninthToggle.addEventListener("click", e => {
    toggles[8].classList.toggle("off")
})

tenthToggle.addEventListener("click", e => {
    toggles[9].classList.toggle("off")
})

eleventhToggle.addEventListener("click", e => {
    toggles[10].classList.toggle("off-default")
})

twelvethToggle.addEventListener("click", e => {
    toggles[11].classList.toggle("off")
})

const normalState = document.querySelector(".btn-filter.all")
const activeState = document.querySelector(".btn-filter.active");
const inactiveState = document.querySelector(".btn-filter.inactive")

normalState.addEventListener("click", e => {
    normalState.classList.add("all")
    inactiveState.classList.remove("bg-state")
    activeState.classList.remove("bg-state")
})

activeState.addEventListener("click", e=> {
    normalState.classList.remove("all")
    activeState.classList.toggle("bg-state")
    inactiveState.classList.remove("bg-state")

    
})

inactiveState.addEventListener("click", e => {
    normalState.classList.remove("all")
    activeState.classList.remove("bg-state")
    inactiveState.classList.toggle("bg-state")
})


const buttons = document.querySelectorAll(".btn-filter")
const card = document.querySelectorAll(".extension-card")

let currentFilter = "all"

function filterCards(){
    card.forEach(card => {
        const status = card.dataset.status;
        if(currentFilter === "all") {
            card.style.display = "block"
        } else if (currentFilter === status) {
            card.style.display = "block"
        } else {
            card.style.display = "none"
        }
    })
}

buttons.forEach(button => {
    button.addEventListener("click", () => {
        currentFilter = button.dataset.filter;
        filterCards()
    })
})

toggles.forEach(toggle => {
    toggle.addEventListener("click", () => {
        const card = toggle.closest(".extension-card");
        if(card.dataset.status === "active") {
            card.dataset.status = "inactive";
            toggle.classList.add("off-default")
        } else {
            card.dataset.status = "active"
            toggle.classList.remove("off-default")
        }
        filterCards()
    })
})

const popUp = document.querySelector(".pop-up")
const cancelBtn = document.querySelector(".cancel-btn")
const deleteBtn = document.querySelector(".delete-btn")
const modal = document.querySelector(".modal-overlay")

let cardToDelete = null

const removeButtons = document.querySelectorAll(".btn-remove")
removeButtons.forEach(button => {
    button.addEventListener("click", () => {
        cardToDelete = button.closest(".extension-card")
        modal.classList.remove("hidden")
    })
})

cancelBtn.addEventListener("click", () => {
    modal.classList.add("hidden")
})

deleteBtn.addEventListener("click", () => {
    if(cardToDelete) {
        cardToDelete.remove();
        modal.classList.add("hidden")
    }
})

