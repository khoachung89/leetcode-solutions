from typing import Dict, List


class Solution:
    def wordBreak(self, s: str, wordDict: List[str]) -> List[str]:
        words = set(wordDict)
        n = len(s)
        memo: Dict[int, List[str]] = {}

        def sentences_from(start: int) -> List[str]:
            """All ways to split the suffix s[start:] into words."""
            if start == n:
                return [""]
            if start in memo:
                return memo[start]
            result = []
            for end in range(start + 1, n + 1):
                word = s[start:end]
                if word in words:
                    for rest in sentences_from(end):
                        result.append(word + (" " + rest if rest else ""))
            memo[start] = result
            return result

        return sentences_from(0)
