from typing import List


class Solution:
    def findAllConcatenatedWordsInADict(self, words: List[str]) -> List[str]:
        # Process words from short to long: a concatenated word is built only from
        # strictly shorter words, so the dictionary holds exactly the usable pieces.
        known = set()
        result = []
        for word in sorted(words, key=len):
            if word and self._can_build(word, known):
                result.append(word)
            known.add(word)
        return result

    @staticmethod
    def _can_build(word: str, known: set) -> bool:
        if not known:
            return False
        n = len(word)
        ok = [False] * (n + 1)  # ok[i]: word[:i] splits into known words
        ok[0] = True
        for i in range(1, n + 1):
            for j in range(i):
                if ok[j] and word[j:i] in known:
                    ok[i] = True
                    break
        return ok[n]
