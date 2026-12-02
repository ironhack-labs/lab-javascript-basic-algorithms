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


//BONUS 

const longText = `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer sollicitudin, elit ac aliquet luctus, orci mauris tempor turpis, id dapibus enim tellus at sapien. Cras consequat, enim non sollicitudin tempor, dui erat fermentum leo, sit amet blandit nunc odio sollicitudin diam. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Phasellus ac turpis elementum, semper dolor sit amet, fringilla ante. Sed libero orci, condimentum eu elementum sed, convallis quis orci. Praesent leo sem, posuere ac semper vestibulum, semper at metus. Nam porttitor mauris ornare, elementum mi et, commodo nulla. Aenean sagittis, turpis eu posuere feugiat, sapien felis vulputate dolor, non sodales mauris tellus eget turpis. Cras viverra turpis lorem, vel vulputate purus semper eget. Proin sit amet dignissim odio.

Nam vel consectetur orci. Integer pulvinar dui enim, aliquam posuere mi malesuada id. Pellentesque nec pharetra dui, eget cursus massa. Etiam a nisi sit amet erat faucibus varius a vitae libero. Morbi a sapien id ipsum sollicitudin fringilla vel id lacus. Nullam imperdiet eros lacus. Donec maximus sit amet elit vitae vestibulum. Etiam aliquet felis felis, id laoreet felis laoreet id. Duis neque velit, laoreet lobortis nibh vel, varius feugiat ipsum. In condimentum magna urna, a dictum arcu pulvinar in. Sed libero enim, molestie nec porttitor ut, laoreet at metus.

Etiam et placerat augue. Mauris malesuada diam non ligula rutrum, a fermentum lectus ultricies. Nam consequat risus at metus semper tempus. Vestibulum placerat pellentesque velit luctus mattis. Praesent faucibus sapien ut turpis bibendum, vel vehicula quam commodo. Donec facilisis maximus erat, sed auctor eros tristique vel. Sed congue ipsum nibh, et congue magna scelerisque eget. Aliquam convallis elit risus, ut semper lorem varius at. Aenean pulvinar tincidunt mi, et aliquet purus euismod et. Phasellus pellentesque felis et orci consectetur, non gravida libero sollicitudin. Nullam eu bibendum tellus. Aliquam pretium risus vel enim euismod, ac porttitor leo interdum. `;
let wordCount = 0;
let etWordCount = 0;
for (let i = 0; i < longText.length; i++) {
    if (longText[i] === " " ){ 
        wordCount++;
    }
}

for (let i = 0; i < longText.length; i++) {
    if (longText[i] === " " && longText[i - 1] === "t" && longText[i - 2] === "e" && longText[i - 3] === " "){
        etWordCount++;
    }}

    console.log(`The number of words in the text is: ${wordCount + 1}`);
    console.log(`The number of times the Latin word "et" appears in the text is: ${etWordCount}`);