from typing import List


class Solution:
    def shortestCompletingWord(self, licensePlate: str, words: List[str]) -> str:
        need = [0] * 26
        for ch in licensePlate:
            if ch.isalpha():
                need[ord(ch.lower()) - 97] += 1
        ans = None
        for w in words:
            if ans is not None and len(w) >= len(ans):
                continue
            have = [0] * 26
            for ch in w:
                have[ord(ch) - 97] += 1
            if all(have[i] >= need[i] for i in range(26)):
                ans = w
        return ans
