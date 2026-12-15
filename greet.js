// Entry module of greet: run as `node greet.js <name>`.
// Only a single valid name has defined behavior.

const name = process.argv[2];

// One explicit newline, so standard output holds exactly the greeting.
process.stdout.write(`Hello, ${name}!\n`);
