# 2227. Encrypt and Decrypt Strings

**Difficulty:** Hard · **Tags:** Array, Hash Table, String, Design, Trie · [Problem on LeetCode](https://leetcode.com/problems/encrypt-and-decrypt-strings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Design a class `Encrypter` built from a list of characters, a list of two-letter codes (one per character) and a dictionary of words. `encrypt` replaces each character of a word by its code, and returns an empty string if some character has no code. `decrypt` takes an encrypted string and counts how many dictionary words could have produced it.

## Idea

Encryption is a direct lookup. Decryption looks hard because several characters may share a code, so one encrypted string can split into many candidate words; enumerating them explodes.

Turn it around: `decrypt(s)` only counts dictionary words, and a dictionary word `w` counts exactly when `encrypt(w) == s`. Encryption is deterministic, so encrypt every dictionary word once in the constructor and count how often each result appears. `decrypt` is then a single hash map lookup. Words with a character that has no code encrypt to nothing and are skipped.

## Steps

1. Constructor: map each key character to its code. Encrypt every dictionary word and increment `counts[encrypted]` (skip words that cannot be encrypted).
2. `encrypt(word)`: append the code of each character; return `""` as soon as a character has none.
3. `decrypt(word)`: return `counts[word]`, or 0 if it is absent.

## Complexity

- **Time:** constructor O(total length of the dictionary); `encrypt` O(length of the word); `decrypt` O(length of the word) for hashing.
- **Space:** O(total length of the dictionary) for the counts.

## Tests

The tests are design cases. Besides the sample, they cover a character with no code (encrypt returns `""`), dictionary words that cannot be encrypted, many characters sharing one code so several words decrypt to the same string, decrypting a string of odd length or one nothing maps to, and a word encrypted through a single key.
