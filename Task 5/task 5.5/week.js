let weekday=parseInt(prompt("enter a number from 1 to 7"))
switch(weekday){
    case 1:
    case 7:
        console.log("weekend")
        break;
    case 2:
    case 3:
    case 4:
    case 5:
    case 6:
        console.log("weekday")
        break;
    default:
        console.log("invalid day")
}