let body = document.body

// 1)სახელის ჩვენება
// - შექმენი input და p ელემენტი.
// - მომხმარებელმა შეიყვანოს სახელი.
// - change ივენთის გამოყენებით, პარაგრაფში გამოიტანე შეყვანილი სახელი.

let para = document.getElementById("hex")
let inp1 = document.getElementById("hexa")

inp1.addEventListener("change" , (event) => {
    para.innerHTML = event.target.value
} )


// 2)ასაკის ჩვენება
// - შექმენი რიცხვის შესაყვანი input.
// - როდესაც მომხმარებელი შეცვლის ასაკს, პარაგრაფში გამოიტანე:
//   - შენი ასაკია: 15 (მაგალითად).

let age = document.getElementById("age")
let result = document.getElementById("result")

age.addEventListener("change", (event) => {
    result.innerHTML = "შენი ასაკია: " + event.target.value
})

// 3)ტექსტის ზომის შეცვლა
// - შექმენი input type="range".
// - მინიმალური მნიშვნელობა იყოს 10, მაქსიმალური 50.
// - change ივენთის გამოყენებით შეცვალე პარაგრაფის fontSize არჩეული ზომის მიხედვით.

let size = document.getElementById("size")
let text = document.getElementById("text")

size.addEventListener("change", (event) => {
    text.style.fontSize = event.target.value + "px"
})

// 4) Checkbox – ჰობის არჩევა
// - შექმენი სამი Checkbox:
//   - ფეხბურთი
//   - პროგრამირება
//   - კითხვა
// - მომხმარებლის მონიშვნის ან მონიშვნის მოხსნის შემდეგ პარაგრაფში გამოიტანე შესაბამისი ჰობი.


// 5) პაროლის ჩვენება
// - შექმენი input type="password" და Checkbox.
// - Checkbox-ის მონიშვნისას პაროლის ველი გახდეს text.
// - მონიშვნის მოხსნისას ისევ გახდეს password.

let password = document.getElementById("password")
let show = document.getElementById("show")

show.addEventListener("change", () => {
    if (show.checked) {
        password.type = "text"
    } else {
        password.type = "password"
    }
})

// 6)შექმენი select, რომელშიც იქნება 4 ფერი.
// შექმენი პარაგრაფი.
// არჩეული ფერის მიხედვით შეცვალე პარაგრაფის ტექსტის ფერი.

let color = document.getElementById("color")
let text3 = document.getElementById("text12")

color.addEventListener("change", (event) => {
    text3.style.color = event.target.value
})

// 7)შექმენი Checkbox და პარაგრაფი.
// Checkbox-ის მონიშვნისას პარაგრაფი დაიმალოს.
// მონიშვნის მოხსნისას ისევ გამოჩნდეს.

let hide = document.getElementById("hide")
let text2 = document.getElementById("text")

hide.addEventListener("change", () => {
    if (hide.checked) {
        text2.style.display = "none"
    } else {
        text2.style.display = "block"
    }
})

// 8)ქულების არჩევა
// - შექმენი select, სადაც იქნება ქულები 1-დან 10-მდე.
// - არჩევის შეცვლისას პარაგრაფში გამოიტანე:
//   - შენი შეფასებაა: 8.

let grade = document.getElementById("grade")
let result5 = document.getElementById("result")

grade.addEventListener("change", (event) => {
    result5.innerHTML = "შენი შეფასებაა: " + event.target.value
})

// 9)კალკულატორი
// - შექმენი ორი input type="number".
// - ორივე input-ზე გამოიყენე change ივენთი.
// - როდესაც რომელიმე რიცხვი შეიცვლება, პარაგრაფში გამოიტანე მათი ჯამი.

let num1 = document.getElementById("num1")
let num2 = document.getElementById("num2")
let result21 = document.getElementById("result")

function calculate() {
    result21.innerHTML = Number(num1.value) + Number(num2.value)
}

num1.addEventListener("change", calculate)
num2.addEventListener("change", calculate)