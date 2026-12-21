from typing import List


class Solution:
    def longestCommonPrefix(self, words: List[str]) -> List[int]:
        n = len(words)

        def lcp(a: str, b: str) -> int:
            i = 0
            while i < len(a) and i < len(b) and a[i] == b[i]:
                i += 1
            return i

        pairs = [lcp(words[i], words[i + 1]) for i in range(n - 1)]
        # prefix[i]: best of pairs[0..i-1]; suffix[i]: best of pairs[i..]
        prefix = [0] * n
        for i in range(1, n):
            prefix[i] = max(prefix[i - 1], pairs[i - 1])
        suffix = [0] * (n + 1)
        for i in range(n - 2, -1, -1):
            suffix[i] = max(suffix[i + 1], pairs[i])

        ans = []
        for i in range(n):
            best = 0
            if i >= 2:
                best = prefix[i - 1]  # pairs fully left of i: pairs[0..i-2]
            if i + 1 < n:
                best = max(best, suffix[i + 1])  # pairs fully right of i
            if 0 < i < n - 1:
                best = max(best, lcp(words[i - 1], words[i + 1]))  # the new pair across the gap
            ans.append(best)
        return ans
