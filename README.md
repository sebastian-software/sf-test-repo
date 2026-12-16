# greet

A tiny command-line greeter.

## Requirements

Node.js 20 or later. There are no dependencies to install.

## Usage

From a checkout, link the command once and run it:

```sh
npm link
greet          # Hello, World!
greet Ada      # Hello, Ada!
```

Or run it directly without linking:

```sh
node bin/greet.js [name]
```

Behavior:

- Only the first argument is used as the name.
- Surrounding whitespace is trimmed.
- An empty or whitespace-only name falls back to `World`.
- The command exits with code 0.
- There are no options or flags.

## Tests

```sh
npm test
```

Tests run on the built-in `node:test` runner, so nothing needs to be installed.

## Notes

The package is private and is not published to npm.
