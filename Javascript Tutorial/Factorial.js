function fact (n) {
  let result = 1;
    for (let i = n; i > 1; i--) {
      result *= i;
      // console.log(result);
    }
    return result;
}
let finalresult = fact(4);
console.log(finalresult)

if (finalresult < 10){
  console.log("Number is small");
}else if(finalresult >= 10 && finalresult <= 100){
  console.log("Number is OKK");
}else{
  console.log("Number is Too bigg!!!");
}



function TableCreater(n){
    for(let i = 1; i <= 10; i++){
        let result = n * i;
        console.log(n, " X " , i , "=" , result);
    }
}

let n = 13;
TableCreater(n);

// let n = 20;

for (let i = 0; i <= n; i++){
    console.log(i);
    i++;
}

