// For..in loop

// Create a Program printObjectProperties that return every key and value using For...in
// function printObjectProperties(obj) {
//     for (let key in obj) {
//         console.log(key + " : " + obj[key]);
//     }
// }

// let student = {
//     name: "Rahul",
//     age: 20,
//     course: "JavaScript",
//     marks: 85
// };

// printObjectProperties(student);


// Create a Program countObjectProperties that return the total number of properties
// function countObjectProperties(obj) {
//     let count = 0;

//     for (let key in obj) {
//         if (Object.hasOwn(obj, key)) {
//             count++;
//         }
//     }

//     return count;
// }

// let student1 = {
//     name: "Deba",
//     age: 20,
//     course: "JavaScript",
//     marks: 85
// };

// console.log(countObjectProperties(student));


// Create a Program sumObjectNumbers that adds only numeric values in an object
// function sumObjectNumbers(obj) {
//     let sum = 0;

//     for (let key in obj) {
//         if (Object.hasOwn(obj, key) && typeof obj[key] === "number") {
//             sum += obj[key];
//         }
//     }

//     return sum;
// }

// let data = {
//     a: 10,
//     b: 20,
//     c: "Hello",
//     d: 30,
//     e: true
// };

// console.log(sumObjectNumbers(data));

// Create a Program findHighestMark where studentsis an object with names as keys and marks as value return the name of the students with the highest mark
// function findHighestMark(students) {
//     let highestMark = -Infinity;
//     let topStudent = "";

//     for (let name in students) {
//         if (students[name] > highestMark) {
//             highestMark = students[name];
//             topStudent = name;
//         }
//     }

//     return topStudent;
// }

// let students = {
//    Deba: 85,
//     Sneha: 95,
//     Amit: 75,
//     Neha: 90
// };

// console.log(findHighestMark(students));


// Create a Program countType that returns an object counting how many values are strings, numbers, and booleans
function countTypes(obj) {
    let result = {
        strings: 0,
        numbers: 0,
        booleans: 0
    };

    for (let key in obj) {
        if (!Object.hasOwn(obj, key)) {
            continue;
        }

        if (typeof obj[key] === "string") {
            result.strings++;
        } 
        else if (typeof obj[key] === "number") {
            result.numbers++;
        } 
        else if (typeof obj[key] === "boolean") {
            result.booleans++;
        }
    }

    return result;
}

let data = {
    name: "Deba",
    age: 20,
    city: "Delhi",
    marks: 85,
    passed: true,
    active: false
};

console.log(countTypes(data));