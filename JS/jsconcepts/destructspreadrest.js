

// usage of === operator is highly recommended to check referencial equality b/w non-primitive data types.*****


// destructuring ::

const user = {
  name: 'sakibnisatalok',
  age: 55,
  city : 'dumbland'
}

const { city, name } = user;
console.log(city, name);

const arr = ['apple', 'banana', 'pineapple']

const [firstFruit, thirdFruit] = arr;
console.log(firstFruit, thirdFruit);


// spread operator ::

const player = {
  power: 'thunder',
  hp: 100,
  passiveSkill: 'area splash'
};

const mainPlayer = { ...player, name: 'guest4455' }

console.log(mainPlayer);


const arrr = ['player1', 'player2', 'NPC', 'mainplayer'];

const allPlayers = [...arrr, 'guest', 'submainplayer'];
console.log(allPlayers);


const coordinates = [15, 32, 8];

// Math.max expects separate numbers (15, 32, 8), not an array.
// Spread "pours" the array items into the function arguments.
const highest = Math.max(...coordinates); // 32
console.log(highest);




const baseConfig = { theme: "light", retries: 3 };

// Pour the base config into a new object, but overwrite 'theme'
const customConfig = { ...baseConfig, theme: "dark", showUI: true };
// { theme: "dark", retries: 3, showUI: true } 
// 2nd theme overwrites first theme which is leftmost. ****






// rest operator ::



const sum = (...numbers) => {
  let total = 0;
  numbers.forEach((number) => (total += number));
  return total;
}

console.log(sum(1, 4))
console.log(sum(1, 4,4,4))
console.log(sum(1, 4, 1))




const raceResults = ["Alice", "Bob", "Charlie", "Dave"];

// Destructure the first two, sweep the remaining into a 'runnersUp' array
const [gold, silver, ...runnersUp] = raceResults;

console.log(gold);      // "Alice"
console.log(runnersUp); // ["Charlie", "Dave"]




const serverResponse = { id: 101, status: "OK", data: "Metrics", time: "12:00" };

// Extract 'id', sweep everything else into 'payload'
const { id, ...payload } = serverResponse;

console.log(payload); // { status: "OK", data: "Metrics", time: "12:00" }




// 'multiplier' takes the first argument, '...numbers' sweeps up the rest into an array
function multiplyAll(multiplier, ...numbers) {
  return numbers.map(num => num * multiplier);
}

multiplyAll(2, 5, 10, 15); // [10, 20, 30]


//It always appears on the left side of an assignment (or in function parameters). **









//   MEMORY INFO :: 


/*

In JavaScript, destructuring, spread, and rest all operate under one fundamental memory rule: they perform shallow copies. ****

Because you work with C and C++, the easiest way to visualize this is through the lens of pointers. JavaScript stores primitive values (numbers, strings, booleans) directly on the stack, but it stores objects and arrays on the heap and references them via pointers.

When you use these three operators, JavaScript copies the primitive values directly, but for objects and arrays, it strictly copies the pointers (memory addresses), not the underlying heap data.





1. Destructuring: Creating New Pointers :::

Destructuring does not duplicate the data in memory. It simply declares new stack variables and assigns them the exact same values or memory addresses found in the parent object.
• Primitives: Copied by value.
• Objects/Arrays: Copied by reference (a new pointer to the old memory address).

const server = {
  ip: "192.168.1.1",     // Primitive
  config: { port: 8080 } // Object (Heap reference)
};

// Memory allocation happens here: 
// 'ip' gets a brand new string value on the stack.
// 'config' gets a new pointer referencing the EXACT SAME memory address as server.config.
const { ip, config } = server;

// Mutating the destructured object affects the original, because they share a memory address.
config.port = 3000; 

console.log(server.config.port); // 3000 (Original is altered)
console.log(config === server.config); // true (They are the exact same pointer)



2. Spread (...): New Container, Old Pointers :::

The spread operator allocates memory for a brand new top-level container (a new array or object on the heap). However, as it unpacks the original items into this new container, it only shallow-copies them.
• The outer box has a new memory address.
• The inner boxes (nested objects/arrays) retain their original memory addresses.



const inventory = [
  "Hammer",                 // Primitive
  { id: 1, item: "Drill" }  // Object (Heap reference)
];

// Spread allocates a NEW array in memory.
const backupInventory = [...inventory];

// The outer arrays are distinct memory addresses:
console.log(inventory === backupInventory); // false

// BUT the nested objects share the same memory address:
console.log(inventory[1] === backupInventory[1]); // true

// Modifying a primitive in the new array doesn't affect the old one
backupInventory[0] = "Mallet";
console.log(inventory[0]); // "Hammer" (Safe)

// Modifying the nested object affects BOTH, because the pointers match
backupInventory[1].item = "Power Drill";
console.log(inventory[1].item); // "Power Drill" (Data leak!)




3. Rest (...): Allocating a "Sweep-Up" Container :::

Similar to spread, the rest operator creates a brand new container in memory to hold the gathered items. And just like spread, it only populates this new container with shallow copies (primitives and pointers).


const user = {
  id: 42,
  username: "alok",
  preferences: { theme: "dark", lang: "en" }
};

// Memory allocation:
// 'id' gets a primitive copy.
// 'rest' gets a NEW object in memory to hold the remaining properties.
const { id, ...rest } = user;

// The 'rest' object is completely separate from the 'user' object:
console.log(rest === user); // false

// However, the 'preferences' object inside 'rest' points to the original memory address:
console.log(rest.preferences === user.preferences); // true










The Deep Copy Solution :::

Because spread and rest only handle the first layer of memory, you need a different approach if you want to completely sever the memory link for deeply nested objects.

Historically, developers used JSON.parse(JSON.stringify(object)) to force a deep copy, which is slow and strips out functions. Modern JavaScript (Node 17+ and modern browsers) includes a built-in global function specifically for allocating entirely new memory for deep structures:


const deepClone = structuredClone(inventory);

// Now, even the nested objects have entirely new memory addresses
console.log(inventory[1] === deepClone[1]); // false


*/























