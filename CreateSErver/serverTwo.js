// var fs = require('fs');
// var os = require('os');

// var user = os.userInfo();
// console.log(user);
// console.log(user.username);

// fs.appendFile('greeting.txt', 'Hi ' + user.username + '!\n', () =>{
//     console.log('file is created');
// })

// console.log(os)



//Import files
const server = require('./server.js')
console.log("Server file is available");
var age = server.age;
var result = server.addNum(age + 5);
console.log(age);
console.log('result', age + 16)