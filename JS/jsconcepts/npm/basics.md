
## basic commands ::

- 'npm run <specific_script_key>' in script segment of package.json.
- 'npm install' runs all devDendencies and dependencies. Used when we fork/replicate a project.
- 'npm vite@latest <project_name>' kickstarts the project directory adn its base contents.
- 'npm dev' starts the server.
- '--save-dev' flag in npm installs a package and records it under the "devDependencies" section of package.json file.
- 'npm install <package-name>' saves the package_name to dependencies segment of package.json
- 'dependencies' : required for the app to run in production.
- 'devDependencies' :Only needed for local development and testing.
- node_modules is where all (dev)dependencies live.
- package.json is the dependency config file for the project.
- 'npm ls' displays a tree of installed packages (--depth=0 shows only top-level packages).
- 'npm view <pkg>' shows metadata (versions, dependencies, maintainer) for a package on the registry.
- 'npm uninstall <pkg>' removes a package from node_modules and package.json.
- 'npm ci' (clean Install) deletes node_modules and installs exact versions from package-lock.json (used in CI/CD).


## about files ::

- package.json: The project manifest. Lists metadata, runnable scripts, and required package version ranges.
- package-lock.json: Auto-generated file recording the exact version, download URL, and integrity hash of every installed package and sub-dependency to guarantee identical installs across machines.
- node_modules/: The local directory where npm downloads and stores all package source code. Never commit this folder to Git.
- .npmrc: Configuration file used to set custom registry URLs, authentication tokens, or default flags per project or user.


## Versioning & Registry Concepts ::

-SemVer (Semantic Versioning): The MAJOR.MINOR.PATCH format (e.g., 4.18.2):
 -MAJOR: Breaking changes.
 -MINOR: Backward-compatible new features.
 -PATCH: Backward-compatible bug fixes.
 
-Version Range Symbols (^ and ~):
 -Caret (^1.2.3): Allows updates to MINOR and PATCH versions (< 2.0.0). This is the npm default.
 -Tilde (~1.2.3): Allows updates only to PATCH versions (< 1.3.0).
 
-Registry: The online database hosting public or private JavaScript packages (defaults to registry.npmjs.org).
-Scoped Package: A package grouped under a namespace using an @ symbol (e.g., @angular/core, @types/node).
-Workspaces: Built-in feature for managing multiple packages (a monorepo) within a single root package.json.


