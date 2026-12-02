let body = document.body
let leadimg = document.getElementById("leadimg")
let bars2 = document.getElementsByClassName("create2")
let bars = document.getElementsByClassName("create")
let liner = document.getElementsByClassName("liner")
let moonsun = document.getElementsByClassName("moon")[0]
let main = document.getElementById("maincard")
let counter1 = 0

moonsun.addEventListener("click", function() {
    if (counter1 % 2 == 0) {
        body.style.backgroundColor = "#171823"
        leadimg.src = "./assets/bg-mobile-dark.jpg"
        moonsun.src = "./assets/icon-sun.svg"

        for (let i = 0; i < bars.length; i++) {
            bars[i].style.backgroundColor = "#25273D"
        }

        for (let i = 0; i < bars2.length; i++) {
            bars2[i].style.backgroundColor = "#25273D"
        }

        for (let i = 0; i < liner.length; i++) {
            liner[i].style.backgroundColor = "#393A4B"
        }

        main.style.backgroundColor = "#25273D"

    } else {
        body.style.backgroundColor = "#FAFAFA"
        leadimg.src = "./assets/bg-mobile-light.jpg"
        moonsun.src = "./assets/icon-moon.svg"

        for (let i = 0; i < bars.length; i++) {
            bars[i].style.backgroundColor = "white"
        }

        for (let i = 0; i < bars2.length; i++) {
            bars2[i].style.backgroundColor = "white"
        }

        for (let i = 0; i < liner.length; i++) {
            liner[i].style.backgroundColor = "#E3E4F1"
        }

        main.style.backgroundColor = "white"
    }

    counter1 += 1
})

let amount = document.getElementById("items")
let checks = document.getElementsByClassName("checkstyle")

let calcs = function() {
    let count = 0

    for (let i = 1; i < checks.length; i++) {
        if (checks[i].checked == false) {
            count += 1
        }
    }

    amount.innerHTML = count
}

for (let i = 1; i < checks.length; i++) {
    checks[i].addEventListener("change", calcs)
}

calcs()