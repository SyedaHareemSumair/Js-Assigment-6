// // question 1

// a = Number(prompt("enter first number"))
// b = Number(prompt("enter Second number"))



// function tables(a,b){
//    var multi =  a * b 
//     alert(multi)
// }

// tables(a,b)

// // question 2

// let year = prompt("Enter any year:");

// if (year % 4 === 0) {
//     alert(year + " is a leap year.");
// } else {
//     alert(year + " is not a leap year.");
// }


// // question 3

// let a1 = Number(prompt("Enter side a:"));
// let b1 = Number(prompt("Enter side b:"));
// let c = Number(prompt("Enter side c:"));

// // Semi-perimeter
// let S = (a1 + b1 + c) / 2;

// // Area using Heron's formula
// let area = Math.sqrt(S * (S - a1) * (S - b1) * (S - c));

// alert("Area of the triangle is:" + area);


// question 4

function result() {
    var eng = Number(prompt("Enter your English marks:"));
    var urdu = Number(prompt("Enter your Urdu marks:"));
    var maths = Number(prompt("Enter your Maths marks:"));

    var totalMarks = 300;
    var percentage = ((eng + urdu + maths) / totalMarks) * 100;

    alert("Percentage: " + percentage + "%");
}

result();


function removeVowels(sentence) {
    return sentence.replace(/[aeiouAEIOU]/g, "");
}

let text = prompt("Enter a sentence:");
let finalresult = removeVowels(text);
alert("Without vowels: " + finalresult);
