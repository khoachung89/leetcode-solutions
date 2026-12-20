from typing import List


class Solution:
    def letterCasePermutation(self, s: str) -> List[str]:
        # Build the strings prefix by prefix: a digit extends every prefix one way,
        # a letter extends every prefix two ways (lower and upper case).
        results = [""]
        for ch in s:
            if ch.isalpha():
                results = [p + c for p in results for c in (ch.lower(), ch.upper())]
            else:
                results = [p + ch for p in results]
        return results
