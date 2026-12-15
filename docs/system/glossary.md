# Glossary

## Command line

- **greet**: The command-line program a developer starts with `node greet.js <name>` to be greeted by name. Avoid: greeter app, binary, executable, CLI tool
- **Name**: The single command-line argument that greet prints back unchanged in the greeting. Avoid: input, parameter, username
- **Greeting**: The line `Hello, <name>!` followed by a newline that greet writes to standard output. Avoid: message, salutation, output
- **Usage error**: A call of greet with a missing, empty or whitespace-only name, more than one argument, or an argument starting with `-`. Avoid: invalid input, bad call, error case
- **Usage line**: The one fixed line naming the correct call that greet writes to standard error on a usage error. Avoid: help text, help message, error message
