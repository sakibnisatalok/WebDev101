# JavaScript Notes

## Table of Contents

1. [Run a Segment of a File](#1-run-a-segment-of-a-file)
2. [Scope: Lexical vs Function vs Block](#2-scope-lexical-vs-function-vs-block)
3. [How Node.js Runs a `.js` File](#3-how-nodejs-runs-a-js-file)
4. [Fake Data Sites](#4-fake-data-sites)

---

## 1. Run a Segment of a File

Execute only specific lines of a JS file with Node:

```bash
sed -n '74,82p' filename.js | node
```

| Part        | Meaning                                         |
| ----------- | ----------------------------------------------- |
| `-n`        | Don't print every line by default               |
| `74,82`     | Line range — **inclusive** (`[74, 82]`)         |
| `p`         | Print the lines in that range                   |
| `\| node`   | Pipe the printed lines into Node to execute     |

---

## 2. Scope: Lexical vs Function vs Block

| Feature                 | Lexical Scope                              | Function Scope                     | Block Scope                        |
| ----------------------- | ------------------------------------------ | ---------------------------------- | ---------------------------------- |
| **Category**            | Scope **resolution rule** (static ruleset) | Scope **boundary** (unit of space) | Scope **boundary** (unit of space) |
| **Defined by**          | Physical placement of code in the file     | `function () {}`                   | Curly braces `{}`                  |
| **Keywords**            | N/A (governs all declarations)             | `var` (plus `let` / `const`)       | `let`, `const`, `class`            |
| **Lookup direction**    | Inside → outside (static chain)            | Confined within the function       | Confined within the block          |
| **Runtime sensitivity** | Independent of the call stack              | Created on function entry          | Created on block entry             |

---

## 3. How Node.js Runs a `.js` File

When you run `node app.js`, Node processes the file through a **4-step pipeline**:

```text
[.js file on disk]
        │
        ▼
1. Resolution & Module Classification   (CJS vs ESM)
        │
        ▼
2. Scope Isolation                      (implicit module wrapping)
        │
        ▼
3. V8 Engine Compilation                (AST → Bytecode → Machine Code)
        │
        ▼
4. Execution                            (single thread + libuv event loop)
```

### Step 1 — Resolution & Module Classification

Node locates the file and decides how to parse it:

| Module System        | Activated by                                                        | Syntax                          |
| -------------------- | ------------------------------------------------------------------- | ------------------------------- |
| **CommonJS (CJS)**   | Default for `.js` (when package isn't ESM), or `.cjs` extension      | `require()` / `module.exports`  |
| **ES Modules (ESM)** | `.mjs` extension, or `"type": "module"` in `package.json`           | `import` / `export`             |

### Step 2 — Scope Isolation (Implicit Wrapping)

For **CommonJS** files, Node wraps your code in a function before running it:

```javascript
(function (exports, require, module, __filename, __dirname) {
  // Your app.js code runs here
});
```

**Why?** It gives each file its own **module-level scope**:

- Top-level variables in `app.js` do **not** become globals.
- Your code gets these local variables for free: `exports`, `require`, `module`, `__filename`, `__dirname`.

> **Note:** This wrapper is conceptual — Node doesn't rewrite your file on disk.

### Step 3 — V8 Engine Compilation

Node hands the code to Google's **V8** JavaScript engine (written in C++):

| Stage                   | What it does                                                                 |
| ----------------------- | ---------------------------------------------------------------------------- |
| **Parser**              | Turns source code into an **Abstract Syntax Tree (AST)**                     |
| **Ignition** (interpreter) | Converts the AST into **bytecode** and starts executing it                |
| **TurboFan** (JIT compiler) | Compiles frequently run ("hot") code into optimized **machine code**     |

```text
Source → Parser → AST → Ignition → Bytecode → TurboFan → Optimized Machine Code
```

### Step 4 — Execution & libuv

JavaScript runs on a **single main thread**.

**Synchronous code** is pushed onto the **call stack** and runs line by line:

```text
JavaScript → Call Stack → Execute
```

**Asynchronous I/O** — file system, network requests, timers, and other potentially blocking work — is handed off to **libuv**, Node's cross-platform async I/O library. Depending on the task, the work is done by the **OS** or libuv's **thread pool**. When it finishes, its callback is queued, and the **event loop** pushes it back onto the call stack once the stack is free.

```text
Call Stack ──(async task)──► OS / libuv thread pool
    ▲                                │
    │                        operation completes
    │                                ▼
    └────────── Event Loop ◄──── Callback Queue
```

> **Key idea:** Node.js is single-threaded **from JavaScript's point of view**, but Node itself is not. It uses V8 to run JS and libuv/the OS — including a thread pool — to handle async work in the background.

---

## 4. Fake Data Sites

| Site                                                       | Use it for                                      |
| ---------------------------------------------------------- | ----------------------------------------------- |
| [JSONPlaceholder](https://jsonplaceholder.typicode.com)    | Free fake REST API for testing `fetch` calls    |
| [Faker.js](https://fakerjs.dev/)                           | Library to generate fake data in code           |
| [Generatedata](https://generatedata.com/)                  | Build custom datasets (CSV, JSON, SQL, etc.)    |
