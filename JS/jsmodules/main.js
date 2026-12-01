
// used files : calc.js , im_ex.js , minmax.js 

console.log(`Hello jsers`);

import { sum, sub, product as multiplication } from './calc.js'
// import { default as userHandle } from './im_ex.js'  : js knows that this alias points to original one as there is only on export.
import userHandle from './im_ex.js' // this method is more simpler. **
import * as minmax from './minmax.js' // this format is called 'namespace'. **

console.log(sum(4, 7)); // we can now access from calc.js using import and 'export'.

console.log(userHandle()) 

// Using 'alias' is useful as it helps rename library components if different libraries deliver differnet things with same name. To resolve this issue we could use ALIAS to give different names. When aliasing is done, we must use that name inside the file. ****


console.log(multiplication(10, 44)); // returns 440 w/o error.

console.log(minmax.maxx(1000,3,200));
console.log(minmax.minn(1000, 3, 200));

// we cant use conditional imports with static imports. ****




