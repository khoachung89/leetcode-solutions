from typing import List


class Solution:
    def countPairs(self, words: List[str]) -> int:
        groups = {}
        pairs = 0
        for w in words:
            base = ord(w[0])
            # Shift the word so it starts with 'a': similar words get the same key.
            key = "".join(chr(97 + (ord(c) - base) % 26) for c in w)
            seen = groups.get(key, 0)
            pairs += seen  # pair this word with every earlier word of its class
            groups[key] = seen + 1
        return pairs
