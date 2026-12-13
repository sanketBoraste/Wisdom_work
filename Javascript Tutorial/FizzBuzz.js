
function FizzBuzz(n){
    for (let i = 1; i <= n; i++){
        if (i % 3 == 0 && i % 5 == 0){
            console.log("FizzzBuzzz");
        }else if(i % 3 == 0 ){
            console.log("Fizzz");
        }else if(i % 5 == 0){
            console.log("Buzzz");
        }else{
            console.log(i);
        }
    }
}

FizzBuzz(50)


let num1 = 17;
let isPrime = true;

if (num1 <= 1) {
    isPrime = false;
} else {
    for (let i = 2; i < num1; i++) {
        if (num1 % i === 0) {
            isPrime = false;
            break;
        }
    }
}

if (isPrime) {
    console.log("Prime Number");
} else {
    console.log("Not a Prime Number");
}



let num = 12345;
let result = 0;

do {
    let no = num % 10;
    result += no;
    num = Math.floor(num / 10);
} while (num > 0);

console.log(result);


for (let i = 1; i <= 5; i++) {
    let row = "";
    for (let j = 1; j <= i; j++) {
        row += "*";
    }
    console.log(row);
}


let i = 10 , j = 1 , k =14

if (i > j && i > k) console.log("I is greater");
else if (j > k) console.log("J is greater");
else console.log("K is greater")

