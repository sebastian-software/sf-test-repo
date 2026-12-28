# Snippets

The snippets of a public page. Each snippet is a Markdown file in one directory. The page calls these
functions with that directory and the `name` from the page address, as the visitor entered it.

- `snippetPath(root, name)` returns the file of a snippet.
- `readSnippet(root, name)` returns the text of a snippet.
