// Iteration 1: Names and Input
let hacker1 = "John";
console.log(`The driver's name is ${hacker1}`);
let hacker2 = "jane";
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

hacker1 = hacker1.toLowerCase();
hacker2 = hacker2.toLowerCase();
if (hacker1 === hacker2) {
    console.log("What?! You both have the same name?");
}else if (hacker1 < hacker2) {
    console.log("The driver's name goes first.");
}else{
    console.log("Yo, the navigator goes first definitely.");
}