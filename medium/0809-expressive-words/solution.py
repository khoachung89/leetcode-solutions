from typing import List


class Solution:
    def expressiveWords(self, s: str, words: List[str]) -> int:
        def stretchy(word: str) -> bool:
            i = j = 0
            while i < len(s) and j < len(word):
                if s[i] != word[j]:
                    return False
                ch = s[i]
                i0, j0 = i, j
                while i < len(s) and s[i] == ch:
                    i += 1
                while j < len(word) and word[j] == ch:
                    j += 1
                run_s, run_w = i - i0, j - j0
                # A run may only grow, and only to a length of 3 or more.
                if run_s < run_w or (run_s != run_w and run_s < 3):
                    return False
            return i == len(s) and j == len(word)

        return sum(1 for w in words if stretchy(w))
