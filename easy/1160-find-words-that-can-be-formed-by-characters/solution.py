from typing import List


class Solution:
    def countCharacters(self, words: List[str], chars: str) -> int:
        have = [0] * 26
        for c in chars:
            have[ord(c) - 97] += 1
        total = 0
        for w in words:
            need = [0] * 26
            ok = True
            for c in w:
                i = ord(c) - 97
                need[i] += 1
                if need[i] > have[i]:  # this letter is used more often than we own it
                    ok = False
                    break
            if ok:
                total += len(w)
        return total
