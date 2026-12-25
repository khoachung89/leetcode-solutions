# 4131. Decrypt the Message

**Difficulty:** Medium · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/decrypt-the-message/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
The input is a space-separated list of tokens of the form `letters#key`. Undo a Caesar shift on each token: move every letter `key` places back in the alphabet (wrapping from `a` to `z`), drop the `#key` part, and join the words with single spaces.

## Idea
Shifting by 26 changes nothing, so only `key mod 26` matters; this keeps the arithmetic small even when the key is close to `10^9`. For a letter with alphabet index `x`, the decrypted index is `(x - shift) mod 26`; in languages whose `%` can return a negative number, add 26 before taking the remainder.

## Steps
1. Split the string on spaces.
2. For each token, split at `#` into the letters and the key; compute `shift = key mod 26`.
3. Map every letter `c` to `(c - 'a' - shift + 26) mod 26 + 'a'`.
4. Join the decrypted words with single spaces.

## Complexity
- **Time:** O(|s|).
- **Space:** O(|s|) for the output.
