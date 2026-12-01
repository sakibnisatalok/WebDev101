
// lexical scope ::

function init() {
  let username = "whatdadawgdoin"
  function inner() {
    console.log(`inner : ${username}`);
  }
  inner();
}

init();




// closure ::

function outer() {
  let name = "johnjoe"
  function iner() {
    console.log(`name is : ${name}`);
  }
  return iner;
}

const receiver = outer();
receiver();

// when iner() is returned, the returned reference not only holds the iner() method but also its whole lexical scope. ***** 


