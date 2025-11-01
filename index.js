const inputEl = document.getElementById("input-el")
const convertEl = document.getElementById("convert-btn")
const lengthEl = document.getElementById("length-txt")
const volumeEl = document.getElementById("volume-txt")
const massEl = document.getElementById("mass-txt")

render(Number(inputEl.value))
convertEl.addEventListener("click", function() {
    const value = Number(inputEl.value)
    render(value)
})

function render(value) {
    lengthEl.innerText = `${value.toFixed(3)} meters = ${(value*3.281).toFixed(3)} feet | ${value.toFixed(3)} feet = ${(value*0.35).toFixed(3)} meters`
    
    volumeEl.innerText = `${value.toFixed(3)} liters = ${(value*0.264).toFixed(3)} gallons | ${value.toFixed(3)} gallons = ${(value*3.788).toFixed(3)} liters`
    
    massEl.innerText = `${value.toFixed(3)} kilos = ${(value*2.204).toFixed(3)} pounds | ${value.toFixed(3)} pounds = ${(value*0.454).toFixed(3)} kilos`
}