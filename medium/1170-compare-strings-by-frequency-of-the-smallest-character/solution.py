from typing import List


class Solution:
    def numSmallerByFrequency(self, queries: List[str], words: List[str]) -> List[int]:
        def f(s: str) -> int:
            return s.count(min(s))

        # f(word) is at most 10, so bucket the words by f and build suffix counts:
        # greater[v] = how many words have f(word) > v.
        size = 12
        cnt = [0] * size
        for w in words:
            cnt[f(w)] += 1
        greater = [0] * size
        for v in range(size - 2, -1, -1):
            greater[v] = greater[v + 1] + cnt[v + 1]
        return [greater[min(f(q), size - 1)] for q in queries]
