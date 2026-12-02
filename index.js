// Iteration 1: Names and Input
let hacker1 = "Salasa"
let hacker2 = "Severus"
console.log(`The driver's name is ${hacker1}.The navigator's name is ${hacker2}`)

// Iteration 2: Conditionals
if (hacker1.length > hacker2.length)
{console.log(`The driver has the longest name, it has ${hacker1.length} characters.`)}
else if(hacker1.length < hacker2.length)
    {console.log(`It seems that the navigator has the longest name, it has ${hacker2.length} characters.`)}
else(`Wow, you both have equally long names, ${hacker1.length} characters!`)

// Iteration 3: Loops
// 3.1 Print the characters of the driver's name, separated by space, and in capital letters, i.e., "J O H N".
let SALASA = hacker1.toUpperCase()
console.log(SALASA)
console.log(SALASA[0] + " " + SALASA[1] + " " + SALASA[2] + " " + SALASA[3] + " " + SALASA[4] + " " + SALASA[5] + " ")   //funktion form the internet doesn't work well: console.log(SALASA.split(""))

// 3.2 Print all the characters of the navigator's name in reverse order, i.e., "nhoJ".
let hacker2Reverse = hacker2.split("").reverse()   //now it came in handy though
console.log(hacker2Reverse)

// 3.3 Depending on the lexicographic order of the strings, print:
console.log(`i really don't understand what I am supposed to do here, so this sentence is what i hand in`)