from typing import List


class Solution:
    def getWordsInLongestSubsequence(self, words: List[str], groups: List[int]) -> List[str]:
        n = len(words)

        def one_apart(a: str, b: str) -> bool:
            if len(a) != len(b):
                return False
            diff = 0
            for x, y in zip(a, b):
                if x != y:
                    diff += 1
                    if diff > 1:
                        return False
            return diff == 1

        dp = [1] * n        # dp[i]: longest valid subsequence ending at word i
        parent = [-1] * n   # previous word in that subsequence
        for i in range(n):
            for j in range(i):
                if groups[i] != groups[j] and dp[j] + 1 > dp[i] and one_apart(words[i], words[j]):
                    dp[i] = dp[j] + 1
                    parent[i] = j
        best = max(range(n), key=lambda i: dp[i])
        result = []
        while best != -1:
            result.append(words[best])
            best = parent[best]
        return result[::-1]
