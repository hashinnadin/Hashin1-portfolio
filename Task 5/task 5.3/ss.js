let fruit=prompt("enter a friut name (apple,banana,orange,strawberry,blueberry)").toLowerCase()
switch(fruit){
    case"apple":
    console.log("apple price =150(1kg)")
    break;
    case"banana":
    console.log("banana price =100(1kg)")
    break;
    case"orange":
    console.log("orange price =120(1kg)")
    break;
    case"strawberry":
    console.log("strawberry price =120(1bx)")
    break;
    case"blueberry":
    console.log("blueberry price =120(1bx)")
    break;
    default:
        console.log("fruit is not available")
}
