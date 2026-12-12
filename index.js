// Iteration 1: Names and Input
let hacker1 = "John";
console.log(`The driver's name is ${hacker1}`);   
        let hacker2 = "Jane";
        console.log(`The navigator's name is ${hacker2}`);   
// Iteration 2: Conditions
if (hacker1.length > hacker2.length) {
  console.log(`The driver has the longest name, it has ${hacker1.length} characters.`);
} else if (hacker2.length > hacker1.length) {
  console.log(`The navigator has the longest name, it has ${hacker2.length} characters.`);
} else {
  console.log("Both names have the same length.");
}

// Iteration 3: Loops


let hacker1UpperCase = "";
 for (let i = 0; i < hacker1.length; i++) {
    hacker1UpperCase += hacker1[i].toUpperCase() + " ";
    }
    console.log(hacker1UpperCase.trim());

let hacker2UpperCase = "";
 for (let i = 0; i < hacker2.length; i++) {
    hacker2UpperCase += hacker2[i].toUpperCase() + " ";
    }
    console.log(hacker2UpperCase.trim());    

for (let i = hacker1.length - 1; i >= 0; i--) {
   //console.log(hacker1[i]);
   let hack1 = ""; 
   for (let i = hacker1.length - 1; i >= 0; i--) {
    hack1 += hacker1[i];
  
  //hack = hack +  console.log(hacker1[i]);
  console.log(hack1);
   }
 //console.log(hacker1.trim());
}

for (let i = hacker2.length - 1; i >= 0; i--) {
   console.log(hacker2[i]);
 // console.log(hacker2e.trim());
  let hack2 = ""; 
   for (let i = hacker2.length - 1; i >= 0; i--) {
    hack2 += hacker2[i];
  
  //hack = hack +  console.log(hacker2[i]);
  console.log(hack2);
   }
}

