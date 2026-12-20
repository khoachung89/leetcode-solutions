from typing import List


class Solution:
    def countConsistentStrings(self, allowed: str, words: List[str]) -> int:
        mask = 0
        for ch in allowed:
            mask |= 1 << (ord(ch) - 97)
        count = 0
        for w in words:
            if all(mask >> (ord(ch) - 97) & 1 for ch in w):
                count += 1
        return count
