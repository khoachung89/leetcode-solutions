from typing import List


class Solution:
    def countMagicalPairs(self, s: str) -> int:
        n = len(s)

        def counts_ending(t: str) -> List[List[int]]:
            # res[j][d] = number of substrings t[i..j] with exactly d distinct letters
            last = [-1] * 26
            res = []
            for j, ch in enumerate(t):
                last[ord(ch) - 97] = j
                starts = sorted((p for p in last if p >= 0), reverse=True)
                row = [0] * 27
                for d in range(len(starts)):
                    lower = starts[d + 1] if d + 1 < len(starts) else -1
                    row[d + 1] = starts[d] - lower  # i in (lower, starts[d]]
                res.append(row)
            return res

        left = counts_ending(s)  # substrings ending at j
        right = counts_ending(s[::-1])[::-1]  # right[k] = substrings starting at k
        total = 0
        for j in range(n - 1):
            lj, rj = left[j], right[j + 1]
            for d in range(1, 27):
                total += lj[d] * rj[d]
        return total
