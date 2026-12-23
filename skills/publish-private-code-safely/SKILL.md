---
name: publish-private-code-safely
description: Put part of a private project on GitHub without leaking secrets, private paths, mail addresses or notes. Use before the first push and for every push after it. Formerly clean-copy.
---

# A clean copy

Never push the working folder. Make a copy from a list of what may go out, and stop if anything looks private.

`python3 frameworks/clean-copy/clean_copy.py FROM TO src docs README.md`

It refuses keys, tokens, private folders, mail addresses and files over 40 MB, and says file and line. Add your own forbidden words with `--never word`.
Then read the difference before you push. A pattern search is not an audit.
