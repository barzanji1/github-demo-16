function add(a, b) {
    return a + b;
}
console.log("All tests passed.");

name: Node CI 
on:
push:
Branches: [ "main" ]
pull_request:
branches: [ "main" ]
jobs:
build:
runs-on: ubuntu-latest
steps:
- uses: actions/checkout@v4

- name: Use Node.js 
uses: actions/setup-node@v4
with
node-version: 18
- name: Run tests
run: node app.js

if (add(2, 3) !== 5) {
    throw new Error("Test failed");
}       
