let selection = document.getElementById("selection")
let p1 =  document.getElementById("city")

selection.addEventListener("change" , (event) => {
    p1.innerHTML = event.target.value
})
