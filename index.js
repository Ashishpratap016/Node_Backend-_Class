console.log("Ashish Pratap Singh")
const data=require("fs")
data.writeFileSync("hello.txt","hello node.js")

const readdata=data.readFileSync("hello.txt","utf-8")
console.log(readdata)


// const data = require("chalk")
// console.log(data.green("this is my project"))
// console.log(data.bgRed("project"))
