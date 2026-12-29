# Snippets

The snippets of a public page. Each snippet is a Markdown file in one directory. The page calls these
functions with that directory and the `name` from the page address, as the visitor entered it.

- `snippetPath(root, name)` returns the file of a snippet.
- `readSnippet(root, name)` returns the text of a snippet.
- `snippetTitle(root, name)` returns the text of the first heading, or `null` if there is no heading.
- `snippetLength(text)` takes the snippet text directly and returns its word count.
