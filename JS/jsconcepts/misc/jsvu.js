

const arr = [5, 1, 5]
//  % DebugPrint(arr)


/*

command1 :  jsvu --os=mac64arm --engines=v8-debug
-- this command is used to install specific engine for apple sillicon chips.

command2 :  v8-debug --allow-natives-syntax 
-- this takes us into d8's REPL where we execute code.

If command2 doesnt work like 'zsh: command not found: v8-debug',  use command3 : 'export PATH="${HOME}/.jsvu/bin:${PATH}" ' for enviornment variables.

Here, v8-debug is an executable.**

                                   (Packed)
arrays in js have two variants : Continuous and Holey.
 -- SMI (small integer)
 -- Packed element
 -- Double (float, string, function)
 Each variation has these types.


*/







const arr1 = [2, 4, 5, 6, 1] // packed_SMI_ELEMENTS(most optimized)

arr1.push(4.1); // packed_DOUBLE_ELEMENTS
arr1.push('3'); // packed_ELEMENTS

//console.log(arr1);
//console.table(arr1);

// if the type of array is transformed it cannot be reversed. we cannot go back to packed_DOUBLE_ELEMENTS from packed_ELEMENTS(which is the current).****


arr1[11] = 44; // arr1 is now HOLEY_ELEMENT type as it has many types as well as gaps. ****

console.table(arr1);

console.log();
console.log(arr1);
console.log(arr1.length);
console.log(arr1[9]); // constly operation [1]

/*
checks for [1] :

--- bound check
--- hasOwnProperty(arr1,9)
--- hasOwnProperty(arr1.prototype,9)
--- hasOwnProperty(object.prototype,9)

holes are very expensive.


Most optimized(Continuous) : SMI > DOUBLE > PACKED_ELEMENT.
Most optimized(Holey) : H_SMI > H_DOUBLE > H_PACKED_ELEMENT.


*/




const arre = new Array(3); // 3 holes; HOLEY_SMI_ELEMENTS.
arre[1] = 'ff'; // H_PACKED_ELEMENT [least optimized]
arre[1] = 'fg'; // H_PACKED_ELEMENT 
arre[1] = 'fh'; // H_PACKED_ELEMENT 
console.log(arre);



const arree = []; // empty array;SMI
arree[0] = 'ff'  // PACKED_ELEMENTS
arree[1] = 'fg'  // PACKED_ELEMENTS
arree[2] = 'fh'  // PACKED_ELEMENTS
console.log(arree);

// for-of,forEach, for, etc.  loop methods are more optimized for browser than custom made loops with 2/3 optimized cases. In each chrome update, these methods become even  more optimized than before globally.














