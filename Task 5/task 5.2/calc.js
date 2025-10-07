let num1=parseFloat(prompt("enter first number"))
let num2=parseFloat(prompt("enter second number"))
let oparater=prompt('enter operator(+,-,*,/)');
switch(oparater){
    case "+":
    console.log(`${num1}+${num2} = ${num1+num2}`)
    break;

    case "-":
    console.log(`${num1}-${num2} =${num1-num2}`)
    break;
    
    case "*":
    console.log(`${num1}*${num2} =${num1*num2}`)
    break;

    case "/":
    console.log(`${num1}/${num2} =${num1/num2}`)
    break;

    
}
    
