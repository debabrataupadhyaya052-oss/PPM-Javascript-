//For...of loops

// Create a Program totalOfArray that return the sum of all numbers using for....of
// function totalOfArray(numbers) {
//     let sum = 0;

//     for (let num of numbers) {
//         sum += num;
//     }

//     return sum;
// }

// console.log(totalOfArray([10, 20, 30, 40, 50]));

// Create a Program longestWordforOf that returns the longest word using For....of
// function longestWordForOf(sentence) {
//     let words = sentence.split(" ");
//     let longest = "";

//     for (let word of words) {
//         if (word.length > longest.length) {
//             longest = word;
//         }
//     }

//     return longest;
// }

// console.log(longestWordForOf("JavaScript is very interesting"));


// Create a Program countUpper that return the number of Uppercase letters using for...of
// function countUpperCase(str){
//     let count=0;
//     for(let char of str){
//         if(char>="A" && char<="Z");{
//             count++;
//         }
//     }
//     return count;
// }
// console.log(countUpperCase("JavaScript is Amazing"));

// Create a Program findfirstNegative that returns the first negative no use break and when found
// function findFirstNegative(numbers) {
//     let result = null;

//     for (let num of numbers) {
//         if (num < 0) {
//             result = num;
//             break;
//         }
//     }

//     return result;
// }

// console.log(findFirstNegative([10, 20, -5, -8, 30]));

// Create a Program sperateEvenOdd that return js
// function separateEvenOdd(numbers) {
//     let even = [];
//     let odd = [];

//     for (let num of numbers) {
//         if (num % 2 === 0) {
//             even.push(num);
//         } else {
//             odd.push(num);
//         }
//     }

//     return {
//         even: even,
//         odd: odd
//     };
// }

// console.log(separateEvenOdd([1, 2, 3, 4]));

// Create a Program countWordFrequency that return an object showing how many time each word
// function countWordFrequency(sentence) {
//     let words = sentence.split(" ");
//     let frequency = {};

//     for (let word of words) {
//         if (frequency[word]) {
//             frequency[word]++;
//         } else {
//             frequency[word] = 1;
//         }
//     }

//     return frequency;
// }

// console.log(countWordFrequency("a b a"));

// Create a Program checkAllPositive that return true only if every mo is positive use break when a negative
function checkAllPositive(numbers) {
    let result = true;

    for (let num of numbers) {
        if (num <= 0) {
            result = false;
            break;
        }
    }

    return result;
}

console.log(checkAllPositive([1, 2, 3, 4]));
console.log(checkAllPositive([1, -2, 3, 4]));
