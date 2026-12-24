# Student Management Smart Contract

Introduction to Blockchain Technology, Assignment 4 (BSCS-8, Section B)  
SZABIST Islamabad

**Name:** Abdullah Ziaraf  
**Reg Number:** 2212373  
**Submitted to:** Mr. Shahab Khan

## About

A Solidity contract that stores student records (id, name, age, department) on the blockchain.

| Function | Type | What it does |
|---|---|---|
| `addStudent(id, name, age, department)` | transaction | Adds a new student. Reverts with "Student already exists" if the id is taken. |
| `updateStudent(id, name, age, department)` | transaction | Updates an existing student. Reverts with "Student does not exist" if the id was never added. |
| `getStudent(id)` | view | Returns a student's details. Reverts with "Student does not exist" if the id was never added. |

A `studentExists` mapping records which ids have been added, and the `onlyExisting` modifier checks it before any update or read.

## How to run

**Local Ethereum chain (Ganache), needs Node.js:**

```
npm install
npm run demo
```

`demo.js` compiles the contract, deploys it to a local Ganache chain, then adds, updates and retrieves a student. It also checks that a duplicate id and a missing student are rejected.

**Remix:** add `StudentManagement.sol` at https://remix.ethereum.org, compile with any Solidity 0.8.x compiler, and deploy to a Remix VM environment.

## Output

Console output of `npm run demo` on the local Ganache chain:

![Output of npm run demo](screenshots/ganache-output.png)
