from typing import Dict


class Solution:
    def maxFreq(self, s: str, maxLetters: int, minSize: int, maxSize: int) -> int:
        # Any valid longer substring contains a valid substring of length minSize that
        # occurs at least as often, so only windows of length minSize matter.
        letters = [0] * 26
        distinct = 0
        seen: Dict[str, int] = {}
        best = 0
        for i, ch in enumerate(s):
            idx = ord(ch) - 97
            if letters[idx] == 0:
                distinct += 1
            letters[idx] += 1
            if i >= minSize:  # drop the character that left the window
                out = ord(s[i - minSize]) - 97
                letters[out] -= 1
                if letters[out] == 0:
                    distinct -= 1
            if i >= minSize - 1 and distinct <= maxLetters:
                sub = s[i - minSize + 1:i + 1]
                seen[sub] = seen.get(sub, 0) + 1
                best = max(best, seen[sub])
        return best
