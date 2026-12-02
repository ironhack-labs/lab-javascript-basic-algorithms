// Iteration 1: Names and Input
const hacker1 = "anna";
console.log(`The driver's name is ${hacker1}`);
const hacker2 = "anna";
console.log(`The navigator's name is ${hacker2}`);

// Iteration 2: Conditionals
if (hacker1.length !== hacker2.length) {

    if (hacker1.length > hacker2.length) {

        console.log(`The driver has the longest name, it has ${hacker1.length} characters.`);
    }else{

        console.log(`It seems that the navigator has the longest name, it has ${hacker2.length} characters.`);
    }

}else{
        console.log(`Wow, you both have equally long names, ${hacker1.length} characters.`);
}


// Iteration 3: Loops
let nameWithSpaces = "";
for(let i = 0; i< hacker1.length; i++){
    nameWithSpaces += hacker1[i].toUpperCase() + " ";
}
// .trim() removes empty spaces from beging and end of the string
console.log(nameWithSpaces.trim());

let reversedName = "";
for(let i = hacker2.length - 1; i >= 0; i--){
    reversedName += hacker2[i];
}
console.log(reversedName);


if (hacker1 === hacker2) {
    console.log("What?! You both have the same name?");
}else{

let isOrdered = false; 
let index = 0;

while(!isOrdered){
   
    if(hacker1.charCodeAt(index) < hacker2.charCodeAt(index)){
        console.log("The driver's name goes first.");
        isOrdered = true;
    }else if(hacker1.charCodeAt(index) > hacker2.charCodeAt(index)){
        console.log("Yo, the navigator goes first definitely.");
        isOrdered = true;
    } 
    index++;

}
}
