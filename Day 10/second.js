// second.js

const name = "Mythili";
const department = "Computer Science";

function greet() {
    return `Hello from ${name} - ${department}`;
}

module.exports = {
    name,
    department,
    greet
};