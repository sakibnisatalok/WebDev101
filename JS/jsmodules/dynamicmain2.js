

// using files : greeting.js

// import { greetAtEnd, greetAtStart } from './greetings.js'; 'static method'.


console.log("using dynamic import");

let flag = true; // turning flag to false doesnt print the if-block.

if (flag) {

  const { greetAtEnd, greetAtStart } = await import('./greetings.js');

  console.log(greetAtStart())
  console.log(greetAtEnd())
}

console.log("end of file");










