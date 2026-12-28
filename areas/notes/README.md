# Notes

The notes of a public page. Each note is a Markdown file in one directory. The page calls these
functions with that directory and the `name` from the page address, as the visitor entered it.

- `notePath(root, name)` returns the file of a note.
- `readNote(root, name)` returns the text of a note.
