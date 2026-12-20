from typing import List


class Solution:
    def spellchecker(self, wordlist: List[str], queries: List[str]) -> List[str]:
        def devowel(word: str) -> str:
            # Any vowel may stand for any other, so blank them all out.
            return "".join("*" if ch in "aeiou" else ch for ch in word)

        exact = set(wordlist)
        by_lower = {}  # lowercase form -> first word with that form
        by_shape = {}  # lowercase, vowels masked -> first word with that shape
        for word in wordlist:
            low = word.lower()
            by_lower.setdefault(low, word)
            by_shape.setdefault(devowel(low), word)

        answer = []
        for q in queries:
            if q in exact:
                answer.append(q)
                continue
            low = q.lower()
            if low in by_lower:
                answer.append(by_lower[low])
            else:
                answer.append(by_shape.get(devowel(low), ""))
        return answer
