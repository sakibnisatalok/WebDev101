

// using files : greetings.js , dynamicmain2.js as reference .

// This file is the final part.

const { greetAtEnd, greetAtStart } = await import("./greetings.js");

console.log(greetAtStart());
console.log(greetAtEnd());

console.log("end of file");



const promises = Promise.all(
  [
    await import('./calc.js'),
    await import('./minmax.js')
  ]
);

console.log(promises);

promises.then((result) => {
  //console.log(result)
  console.log(result[0].product(10, 33));
  console.log(result[1].maxx(2, 14, -1));
});

// 'promises' is resolved when all the sub promises are resolved and the result is an array of the fulfilled promised elements. Using this we can dynamically combine imports with a namespace(result here) to use it like an object. **** 





/*


 Tree shaking concept is part of production level, where unused portion of imported modules are unloaded from the production bundle.

 Tree shaking is a dead-code elimination technique used by JavaScript bundlers (like Webpack, Rollup, Vite, and esbuild) to remove unused exports from our final bundle.

 Think of our application's dependency graph as a tree: the code we actually import and use are the healthy leaves, while unused functions, variables, or classes are dead leaves. Shaking the tree drops the dead code so users only download what the app needs.


how it works ::
 
-- Requires ES Modules (import/export): Tree shaking relies on the static structure of ES6 modules. Because import and export statements cannot be placed inside conditionals or dynamically computed at runtime, the bundler can analyze the dependency graph at build time and safely prove which exports are never referenced.

-- Why CommonJS (require) Fails: CommonJS modules are dynamic—you can call require() inside an if statement or build the module path from a variable. Because the bundler cannot reliably predict what will be imported until the code runs, it usually includes the entire CommonJS module.



*/







