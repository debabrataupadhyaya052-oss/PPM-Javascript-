//If....else

// Create a Program checkGrade that return

// function checkGrade(marks) {
//     if (marks >= 90) {
//         return "A";
//     }
//     else if (marks >= 75) {
//         return "B";
//     }
//     else if (marks >= 50) {
//         return "C";
//     }
//     else {
//         return "Fail";
//     }
// }

// console.log(checkGrade(95));
// console.log(checkGrade(80));
// console.log(checkGrade(60));
// console.log(checkGrade(35));


// Create a Program checkNumberType that return "Positive", "NEgative", "Zero" using if...else   if...else

// function checkNumberType(num){
//     if(num>0){
//         return "Positive";
//     }
//     else if(num<0){
//         return "Negative";
//     }
//     else{
//         return "Zero";
//     }
// }

// console.log(checkNumberType(10));
// console.log(checkNumberType(-5));
// console.log(checkNumberType(0));

// Create a Program checkEligibility that return "Eligible" only if age 18 or mor and hasId is true

function checkEligibility(age, hasID) {
    if (age >= 18 && hasID === true) {
        return "Eligible";
    }
    else {
        return "Not eligible";
    }
}

console.log(checkEligibility(20, true));
console.log(checkEligibility(16, true));
console.log(checkEligibility(25, false));


