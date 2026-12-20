from typing import List


class Solution:
    def removeAnagrams(self, words: List[str]) -> List[str]:
        result = []
        prev_key = None
        for w in words:
            key = "".join(sorted(w))  # anagrams share the same sorted letters
            # A word is removed exactly when it is an anagram of the last kept word.
            if key != prev_key:
                result.append(w)
                prev_key = key
        return result
