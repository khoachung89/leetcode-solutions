from typing import List


class Solution:
    def wordSubsets(self, words1: List[str], words2: List[str]) -> List[str]:
        def counts(word: str) -> List[int]:
            c = [0] * 26
            for ch in word:
                c[ord(ch) - 97] += 1
            return c

        # need[c] = the most copies of letter c that any single word of words2 asks for
        need = [0] * 26
        for w in words2:
            for i, k in enumerate(counts(w)):
                if k > need[i]:
                    need[i] = k

        result = []
        for w in words1:
            have = counts(w)
            if all(have[i] >= need[i] for i in range(26)):
                result.append(w)
        return result
