# Snippets

The snippets of a public page. Each snippet is a Markdown file in one directory. The page calls these
functions with that directory and the `name` from the page address, as the visitor entered it.

- `snippetPath(root, name)` returns the file of a snippet.
- `readSnippet(root, name)` returns the text of a snippet.
- `snippetSlug(title)` derives an address segment from a title and returns an empty string for titles without letters or digits.
- `snippetTitle(root, name)` returns the first nonempty hash-style heading in the snippet, or `null` if there is none. Choose an allowed snippet name and render the returned title as text.
- `snippetLength(text)` counts words in already-read snippet source text. JavaScript whitespace separates words, so standalone Markdown markers and punctuation count as words and blank text returns `0`.
