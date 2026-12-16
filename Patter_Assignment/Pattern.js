

function square() {
    const n = 5
    for (let i = 0; i < n; i++) {
        let result = '';
        for (let j = 0; j < n; j++) {
            result += '*';
        }
        console.log(result);
    }
}square()

console.log("===========================================================")

function triangle() {
    const n = 5
    for (let i = 0; i < n; i++) {
        let result = '';
        for (let j = 0; j < i+1; j++) {
            result += '*';
        }
        console.log(result);
    }
}triangle()

console.log("===========================================================")

function rev_triangle() {
    const n = 5
    for (let i = 0; i < n; i++) {
        let result = '';
        for (let j = 0; j < n-i; j++) {
            result += '*';
        }
        console.log(result);
    }
}rev_triangle()

console.log("===========================================================")

function pyramid(){
    const n = 5;
    for(let i = 0; i < n; i++){
        let result = '';
        for (let j = 0; j < n-i-1; j++){
            result += ' ';
        }
        for (let j = 0; j < i+1; j++){
            result += " *";
        }
        console.log(result)
    }
}pyramid()

console.log("===========================================================")

function kite(){
    const n = 5;
    for(let i = 0; i < n; i++){
        let result = '';
        for (let j = 0; j < n-i-1; j++){
            result += ' ';
        }
        for (let j = 0; j < i+1; j++){
            result += " *";
        }
        console.log(result)
    }

    for(let i = 0; i < n-1; i++){
        let result = '';
        for (let j = 0; j < i+1; j++){
            result += " ";
        }
        for (let j = 0; j < n-i-1; j++){
            result += " *";
        }
        console.log(result)
    }
}kite()

console.log("===========================================================")

function pyramidno(){
    const n = 5;
    for(let i = 0; i < n; i++){
        let result = '';
        for (let j = 0; j < n-i-1; j++){
            result += ' ';
        }
        for (let j = 0; j < i+1; j++){
            result += " "+(i+1);
        }
        console.log(result)
    }
}pyramidno()

console.log("===========================================================")

function pascalTriangle() {
    const n = 5;
    for (let i = 0; i < n; i++) {
        let result = '';
        for (let j = 0; j < n - i - 1; j++) {
            result += ' ';
        }
        let number = 1;
        for (let j = 0; j <= i; j++) {
            result += ' ' + number;
            number = number * (i - j) / (j + 1);
        }
        console.log(result);
    }
}pascalTriangle()

console.log("===========================================================")

function square_u() {
    const n = 5
    for (let i = 0; i < n; i++) {
        let result = '';
        for (let j = 0; j < n; j++) {
            if (i == '0' || j == '0' || i == n-1 || j == n-1)result += '*';
            else result += " "
        }
        console.log(result);
    }
}square_u()

console.log("===========================================================")

function kite_rec(){
    const n = 5;
        for(let i = 0; i < n-1; i++){
        let result = '';
        for (let j = 0; j < i; j++){
            result += " ";
        }
        for (let j = 0; j < n-i; j++){
            result += " *";
        }
        console.log(result)
    }
    
    for(let i = 0; i < n; i++){
        let result = '';
        for (let j = 0; j < n-i-1; j++){
            result += ' ';
        }
        for (let j = 0; j < i+1; j++){
            result += " *";
        }
        console.log(result)
    }
}kite_rec()

console.log("===========================================================")

function zigzag() {
    const n = 5;
    const columns = n * 3;
    const period = 2 * (n - 1);

    for (let i = 0; i < n; i++) {
        let result = '';
        for (let j = 0; j < columns; j++) {
            const zigzagRow = n === 1 ? 0 : Math.abs((j % period) - (n - 1));
            if (i === zigzagRow) {
                result += '*';
            } else {
                result += ' ';
            }
        }
        console.log(result);
    }
}zigzag()

