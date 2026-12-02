



// Optional chaining :: 

/*

-Optional chaining is a safe way to access deeply nested properties in an object without having to explicitly verify that every intermediate property exists.
-To understand it, imagine a series of electrical relays in a circuit. If you send a signal down a path where a wire is missing, a traditional circuit shorts out and sparks (a JavaScript TypeError: Cannot read properties of undefined). Optional chaining replaces this with a smart trip switch: if a connection is missing anywhere along the path, it safely halts the current and quietly returns 0 volts (undefined) instead of crashing the system.

The purpose ::


-APIs and databases often return incomplete data. A user might not have a profile, or their profile might not have an address. Without optional chaining, you are forced to write a "Pyramid of Doom" of && checks to avoid crashing the app.

*/


// before  ::


const user = { name: "Sakib" }; // No profile attached

// Tedious and repetitive checks to avoid crashing
const zip = user && user.profile && user.profile.address && user.profile.address.zipCode;


// after ::

// Clean and readable
const zip1 = user?.profile?.address?.zipCode; // Returns undefined

// How it works internally :

// When the JavaScript engine parses A?.B, it compiles down to short-circuit evaluation that strictly checks for nullish values. Under the hood, it operates essentially like a ternary operator:
//  [[ let result = (A === null || A === undefined) ? undefined : A.B; ]] *****



// Array index access *****
const firstFriend = user.friends?.[0]; 

// Function call (only invokes if the function exists) *****
// user.getAvatar?.(); 





/*

2. Nullish Coalescing (??) ::

Nullish coalescing is an operator that provides a fallback value only when the value on its left is strictly null or undefined.****

Imagine an Uninterruptible Power Supply (UPS) connected to a computer. The UPS only kicks in to provide backup power if the main power is completely disconnected or physically missing (null or undefined). However, if the main system is intentionally sending a 0-volt "off" signal (0, false, or ""), the UPS respects that intentional state and stays quiet. ****

The Purpose ::

Historically, JavaScript developers used the logical OR (||) operator to set default values. The flaw is that || falls back on any falsy value. If you were building a game and a player's score was 0, the || operator would treat 0 as a failure and overwrite it with the default value. ?? fixes this by respecting valid falsy values. ****
 
*/



const userSettings = {
  volume: 0,           // Intentionally muted
  notifications: false, // Intentionally turned off
  theme: null          // No theme selected
};

// Logical OR (||) overwrites valid falsy values:
const brokenVolume = userSettings.volume || 100;           // Becomes 100 (Overwrote 0!)
const brokenNotifs = userSettings.notifications || true;   // Becomes true (Overwrote false!)

// Nullish Coalescing (??) respects valid falsy values:
const safeVolume = userSettings.volume ?? 100;           // Stays 0
const safeNotifs = userSettings.notifications ?? true;   // Stays false
const theme = userSettings.theme ?? "dark";              // Becomes "dark" (Because theme was null)

/*
How it works internally:

When the engine executes A ?? B, it performs a strict equality check on the memory reference of A.

[[ let result = (A !== null && A !== undefined) ? A : B; ]]  *****

Unlike ||, it does not perform type coercion (converting variables to booleans to check if they are "truthy" or "falsy"). It strictly checks if the pointer leads to a nullish primitive. ****


The Ultimate Combination ::

Because they solve two halves of the same problem—safely navigating missing data and providing a default if it's missing—they are almost always used together in modern web development.


const apiResponse = {
  data: {
    // metadata is missing
  }
};

// 1. ?. safely tries to dig down to the timeout setting, returns undefined.
// 2. ?? catches that undefined and provides the fallback of 3000.
const timeoutSetting = apiResponse?.data?.metadata?.timeout ?? 3000;

console.log(timeoutSetting); // 3000


*/








//    nullish coalescing assignment operator (??=) :::


/*

The nullish coalescing assignment operator (??=) assigns a value to a variable only if that variable is currently null or undefined. ****

Think of standard assignment (=) as a bulldozer—it blindly overwrites whatever is currently stored in memory. The ??= operator acts as a polite default-setter. It checks the variable first: "Is this completely empty (null or undefined)? If yes, I'll fill it. If there is already a value here—even a 0, "", or false—I will leave it alone."



let score = 0; // Player intentionally has zero points

// Standard Assignment: Blindly overwrites
score = 100; // score is now 100 (Game logic is ruined)

score = 0; // Reset back to 0

// Nullish Coalescing Assignment: Respects existing values
score ??= 100; // score remains 0 because it wasn't null/undefined

let playerTwoScore; // Currently undefined
playerTwoScore ??= 100; // playerTwoScore becomes 100




Short-Circuit Evaluation ::

[[ Internally, x ??= y evaluates similarly to x ?? (x = y). ]]  *****

Because it short-circuits, if the left side is already defined, the JavaScript engine completely ignores the right side. This is highly efficient if your default value requires a heavy calculation or API call:

let settings = { theme: "dark" };

// fetchDefaultTheme() is NEVER executed, saving CPU cycles and network requests.  ****
settings.theme ??= fetchDefaultTheme(); 





*/
