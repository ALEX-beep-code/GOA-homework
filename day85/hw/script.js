// 1. 
//  გამოიყენე while.
//  დაბეჭდე რიცხვები 1-დან 10-ის ჩათვლით.

let i = 1
while(i<11){
    console.log(i)
    i++
}

// 2. 
//  დაბეჭდე ყველა ლუწი რიცხვი 2-დან 20-მდე.
//  გამოიყენე while.

let i2 = 2
while(i2 < 21){
    console.log(i2)
    i2+=2
}

// 3. 
//  შექმენი ცვლადი num = 10.
//  დაბეჭდე რიცხვები 10-დან 1-მდე.

let num = 10
while(num>0){
    console.log(num)
    num-= 1
}

// 4. 
//  შექმენი ცვლადი sum = 0.
//  იპოვე რიცხვების ჯამი 1-დან 50-მდე.

let sum = 0
let i3 = 0
while(i3 < 51){
    sum += i3
    i3++
}
console.log(sum)

// 5. 
//  დაბეჭდე 1-დან 100-მდე ყველა რიცხვი, რომელიც 5-ზე უნაშთოდ იყოფა.

let i4 = 1
while(i4 < 101){
    if(i4 % 5 == 0){
        console.log(i4)
    }
    i4++
}

// 6.
//  გამოიყენე do while.
//  დაბეჭდე ყველა რიცხვი 1-დან 15-მდე.

let i5 = 1

do{
    console.log(i5);
    i5++;
}
while(i5 < 16)

// 7. 
//  იპოვე 1-დან 20-მდე არსებული ყველა ლუწი რიცხვის ჯამი.

let result = 0
let i6 = 0

while(i6 < 21){
    result+=i6
    i6+= 2
}
console.log(result)

// 8. 
//  დაბეჭდე რიცხვები 20-დან 1-მდე.

let num2 = 20
while(num2>0){
    console.log(num2)
    num2-= 1
}

// 9. 
//  შექმენი ცვლადი num = 3.
// ყოველ გამეორებაზე დაამატე 3.
//  დაბეჭდე რიცხვები 3-დან 30-მდე.

let num3 = 3
while(num3<=30){
    console.log(num3)
    num3 += 3
}

// 10. 
// შექმენი ცვლადი num = 1.
// გამოიყენე do while.
// ციკლში შეამოწმე, იყოფა თუ არა რიცხვი 7-ზე.
// დაბეჭდე შესაბამისი შეტყობინება.

let num4 = 1
do {
    if(num4 % 7 == 0){
        console.log("iyofa")
    }
    else{
        console.log("ar iyofa")
    }
    num4++
}
while(num4 < 20)


// 11. 

//  შექმენი მასივი:
// let numbers = [10, 20, 30, 40, 50];

let numbers = [10, 20, 30, 40, 50]
i = 0
while(numbers[i]){
    console.log(numbers[i])
    i++
}

// while ციკლით გადაუარე მასივს.
// დაბეჭდე ყველა ელემენტი.

// 12.

//  შექმენი მასივი:
// let numbers = [3, 8, 12, 5, 17, 20, 9];

let numbers2 = [3, 8, 12, 5, 17, 20, 9]
i = 0

while(numbers2[i]){
    if(numbers2[i] % 2 == 0){
        console.log(numbers2[i])
    }
    i++
}

// გადაუარე მასივს while-ით.
// დაბეჭდე მხოლოდ ლუწი რიცხვები.

// 13. 
// შექმენი მასივი:
// let numbers = [4, 15, 7, 22, 9, 30, 2];
// დაბეჭდე მხოლოდ ის რიცხვები, რომლებიც 10-ზე მეტია.

let numbers3 = [4, 15, 7, 22, 9, 30, 2]
i = 0
while(numbers3[i]){
    if(numbers3[i] > 10){
        console.log(numbers3[i])
    }
    i++
}

// 14. 
// შექმენი მასივი:
// let numbers = [-5, 10, -2, 7, 0, 15, -8];

let numbers4 = [-5, 10, -2, 7, 0, 15, -8]
let counter = 0
i = 0

while(numbers4[i] !== undefined){
    if (numbers4[i] > 0){
        counter += 1
    }
    i++
}
console.log(counter)

//  დაითვალე რამდენი დადებითი რიცხვია მასივში.
//  ბოლოს დაბეჭდე რაოდენობა.

// 15. 
//  შექმენი მასივი:
// let numbers = [2, 8, 12, 5, 19, 30];
// შეამოწმე, არის თუ არა მასივში რიცხვი 5.
// თუ იპოვი, დაბეჭდე "ვიპოვე!".

let numbers5 = [2, 8, 12, 5, 19, 30]
i = 0
while(numbers5[i]){
    if(numbers5[i] == 5){
        console.log("ვიპოვე")
    }
    i++
}

// 16. 

// შექმენი მასივი:
// let fruits = ["ვაშლი", "ბანანი", "მსხალი", "ატამი"];

let fruits = ["ვაშლი", "ბანანი", "მსხალი", "ატამი"]
i = 0

do{
    console.log(fruits[i])
    i++
}
while(fruits[i])

// do while ციკლით დაბეჭდე ყველა ხილი.

// 17. 

// შექმენი მასივი:
// let names = ["ნიკა", "გიორგი", "ანა", "მარიამი"];
// შეამოწმე, არის თუ არა მასივში სახელი "ანა".
// თუ იპოვი, დაბეჭდე "სახელი არსებობს".

let names = ["ნიკა", "გიორგი", "ანა", "მარიამი"]
i = 0
while(names[i]){
    if(names[i] == "ანა"){
        console.log("სახელი არსებობს!")
    }
    i++
}

// 18. 
// შექმენი მასივი:
// let numbers = [45, 120, 80, 250, 60, 300];
// დაბეჭდე მხოლოდ 100-ზე დიდი რიცხვები.

let numbers6 = [45, 120, 80, 250, 60, 300]
i = 0
while(numbers6[i]){
    if(numbers6[i] > 100){
        console.log(numbers6[i])
    }
    i++
}


// 19. 
// შექმენი მასივი:
// let numbers = [-3, 5, -8, 10, -2, 7];
// დაითვალე რამდენი უარყოფითი რიცხვია მასივში.

let numbers7 = [-3, 5, -8, 10, -2, 7];
let counter1 = 0
i = 0
while(numbers7[i]){
    if(numbers7[i] < 0){
        counter1+= 1
    }
    i++
}
console.log(counter1)


// 20. 
// შექმენი მასივი:
// let colors = ["red", "blue", "green", "yellow"];
// შეამოწმე, არის თუ არა "green" მასივში.
// თუ არსებობს, დაბეჭდე "Green არსებობს მასივში".
// სხვა შემთხვევაში დაბეჭდე "Green ვერ მოიძებნა".

let truer = 0
let colors = ["red", "blue", "green", "yellow"]
i = 0
while(colors[i]){
    if(colors[i] == "green"){
        truer = true
    }
    i++
}
if(truer == false){
    console.log("green არსებობს")
}