var prompt = require('prompt-sync')();
const age = prompt("Please enter your age: ");
if(age < 18){
    console.log("You are not eligible");
}
else{
    console.log("You are eligible");
}