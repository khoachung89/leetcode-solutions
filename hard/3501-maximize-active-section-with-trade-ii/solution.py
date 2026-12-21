from bisect import bisect_left, bisect_right
from typing import List


class Solution:
    def maxActiveSectionsAfterTrade(self, s: str, queries: List[List[int]]) -> List[int]:
        n = len(s)
        ones = s.count("1")
        starts, ends = [], []  # the maximal blocks of '0's, as [start, end]
        i = 0
        while i < n:
            if s[i] == "0":
                j = i
                while j < n and s[j] == "0":
                    j += 1
                starts.append(i)
                ends.append(j - 1)
                i = j
            else:
                i += 1
        lens = [e - b + 1 for b, e in zip(starts, ends)]
        m = len(lens)

        # pair[i] = lens[i] + lens[i + 1]; sparse table for range maximum
        pair = [lens[i] + lens[i + 1] for i in range(m - 1)]
        table = [pair]
        step = 1
        while 2 * step <= len(pair):
            prev = table[-1]
            table.append([max(prev[i], prev[i + step]) for i in range(len(prev) - step)])
            step *= 2

        def range_max(lo: int, hi: int) -> int:
            if lo > hi:
                return 0
            lvl = (hi - lo + 1).bit_length() - 1
            return max(table[lvl][lo], table[lvl][hi - (1 << lvl) + 1])

        answer = []
        for l, r in queries:
            a = bisect_left(ends, l)  # first zero run reaching into [l, r]
            b = bisect_right(starts, r) - 1  # last zero run starting inside [l, r]
            gain = 0
            if b - a >= 1:
                len_a = ends[a] - max(starts[a], l) + 1  # first run, clipped at l
                len_b = min(ends[b], r) - starts[b] + 1  # last run, clipped at r
                if b == a + 1:
                    gain = len_a + len_b
                else:
                    gain = max(len_a + lens[a + 1], lens[b - 1] + len_b, range_max(a + 1, b - 2))
            answer.append(ones + gain)
        return answer
