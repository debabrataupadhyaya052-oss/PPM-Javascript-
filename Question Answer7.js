//do---while loops
// Create a Program that print 1to10 using
// let i=1;
// do{
//     console.log(i);
//     i++;
// } while(i<=10);

// Create a Program that print even number 2to20 using
// let i=2;
// do{
//     console.log(i);
//     i+=2;
// } while(i<=20);

// Create a Program sumDigitDoWhile that returns the sum of all digits using 
// function sumDigitDoWhile(num) {
//     let sum = 0;
//     num = Math.abs(num);
//     do {
//         let digit = num % 10;
//         sum += digit;
//         num = Math.floor(num / 10);
//     } while (num > 0);
//     return sum;
// }
// console.log(sumDigitDoWhile(1234));

// Create a Program reverseNumberDo-while that returns the sum of all digits using 
// function reverseNumberDoWhile(num) {
// let reverse = 0;

//     do {
//         let digit = num % 10;
//         reverse = reverse * 10 + digit;
//         num = Math.floor(num / 10);
//     } while (num > 0);

//     return reverse;
// }

// console.log(reverseNumberDoWhile(1234));

// Create a Program that keeps asking for a number until the users enters0; use the do while and break when o is entered
// let num=0;
// do{
//     num=Number(prompt("Ent6er a number:"));
//     if(num===0){
//         console.log("You entered 0 loop stopped!");
//         break;
//     }
//     console.log("You entred:", num);
// } while(true);

// Create a function countVowelsDoWhile that counts vowels(a,e,i,o,u) in a string using 
// function countVOwelsDoWhile(str){
//     let count=0;
//     let i=0;
//     str=str.toLowerCase();
//     do{
//         if("aeiou".includes(str[i])){
//             count++;
//         }
//         i++;
//     }while(i<str.length);
//     return count;
// } 

// console.log(countVOwelsDoWhile("Javascript"));

// Create a function guesNumber that repeatedly check a guessed numberstored in a varibale and stops equals secret.
// function guessNumber(secret){
//     let guess;
//     do{
//         guess=Number(prompt("Guess the secret number:"));
//         if(guess===secret){
//             console.log("Congratulations! You guessed correctly.");
//         }else{
//             console.log("Wrong guess !Try again.");
//         }
//     }while(guess!==secret);
// } 
// guessNumber(7);

// Create a Program printPattern(n) that prints

// function printPattern(n) {
//     for (let i = 1; i <= n; i++) {
//         let pattern = "";

//         for (let j = 1; j <= i; j++) {
//             pattern += j + " ";
//         }

//         console.log(pattern);
//     }
// }

// printPattern(4);


// Create a Program PrineNumber that return prints
// function primeNumbers(n) {
//     for (let num = 2; num <= n; num++) {
//         let isPrime = true;

//         for (let i = 2; i < num; i++) {
//             if (num % i === 0) {
//                 isPrime = false;
//                 break;
//             }
//         }

//         if (isPrime) {
//             console.log(num);
//         }
//     }
// }

// primeNumbers(20);


// Create a Program factorial that return the factorial using a for..loop
// function factorial(n) {
//     let result = 1;

//     for (let i = 1; i <= n; i++) {
//         result *= i;
//     }

//     return result;
// }

// console.log(factorial(5));

// Create a Program fibonacci that prints the first(n) of fibonacci number
// function fibonacci(n) {
//     let a = 0;
//     let b = 1;

//     for (let i = 1; i <= n; i++) {
//         console.log(a);

//         let next = a + b;
//         a = b;
//         b = next;
//     }
// }

// fibonacci(10);
// Create a Program findDuplicate that return the first duplicate no found in array using after break
// function findDuplicate(numbers) {
//     let duplicate;

//     for (let i = 0; i < numbers.length; i++) {
//         for (let j = i + 1; j < numbers.length; j++) {

//             if (numbers[i] === numbers[j]) {
//                 duplicate = numbers[i];
//                 break;
//             }
//         }

//         if (duplicate !== undefined) {
//             break;
//         }
//     }

//     return duplicate;
// }

// console.log(findDuplicate([1, 2, 3, 4, 2, 5, 3]));

// Create a Program searchItem(arr, target) that return the index of target; if not found, return-1 stop the loop
// function searchIteam(arr, target) {
//     let index = -1;
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] === target){
//             index=i;
//             break;
//         }
//     }
//     return index;
// }
// console.log(searchIteam([10,20,30,40,50],30));
// console.log(searchIteam([10,20,30,40,50],60));


// Create a Program printMultiplicationTables() that prints multipliucation using for loop
// function printMultiplicationTables(){
//     for(let i=1; i<=5; i++){
//         console.log("Table of "+i);
//         for(let j=1; j<=10; j++){
//             console.log(i+"x" +j+"=" +(i*j));
//         }
//         console.log("-------------------");
//     }
// }
// printMultiplicationTables();

// Create a Program countEvenOdd that return an object 
function countEvenOdd(arr){
    let even=0;
    let odd=0;
    for(let i=0; i<arr.length; i++){
        if(arr[i]%2===0){
            even ++;
        } else {
            odd++;
        }
    }
    return{
        even:even,
        odd:odd
    };
}
console.log(countEvenOdd([1,2,3,4,5,6,7,8]));
